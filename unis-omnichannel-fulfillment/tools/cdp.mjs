// usage: node tools/cdp.mjs <slide> [waitMs] [js-to-run-after-wait] [waitAfterJs]
// Launches headless Chrome, opens index.html#<slide>, logs console errors, screenshots to /tmp/deckshots/c<slide>.png
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [slide = '1', wait = '4000', js = '', wait2 = '2500', tag = ''] = process.argv.slice(2);
const port = 9300 + Math.floor(Math.random() * 500);
mkdirSync('/tmp/deckshots', { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  `--user-data-dir=/tmp/deck-cdp-${port}`, '--allow-file-access-from-files',
  '--window-size=1920,1080', '--force-device-scale-factor=1', `--remote-debugging-port=${port}`, 'about:blank'
], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pend = new Map();
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
try {
  let target;
  for (let t = 0; t < 50 && !target; t++) {
    await sleep(150);
    try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); target = l.find(x => x.type === 'page'); } catch {}
  }
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') console.log('EXC', JSON.stringify(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 600));
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'log'].includes(m.params.type)) console.log('CON', m.params.type, m.params.args.map(a => a.value ?? a.description).join(' ').slice(0, 400));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') console.log('LOG', m.params.entry.text.slice(0, 300));
  };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `file://${root}/index.html#${slide}` });
  await sleep(+wait);
  if (js.startsWith('@mouse:')) {
    const [mx, my] = js.slice(7).split(',').map(Number);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: mx, y: my });
    await sleep(+wait2);
  } else if (js) {
    const r = await send('Runtime.evaluate', { expression: js, awaitPromise: true, returnByValue: true });
    if (r?.result?.value !== undefined) console.log('JS', JSON.stringify(r.result.value).slice(0, 2000));
    if (r?.exceptionDetails) console.log('JSERR', r.exceptionDetails.exception?.description?.slice(0, 400));
    await sleep(+wait2);
  }
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const out = `/tmp/deckshots/c${slide}${tag}.png`;
  writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log(out);
} finally { try { ws?.close(); } catch {} chrome.kill('SIGKILL'); }

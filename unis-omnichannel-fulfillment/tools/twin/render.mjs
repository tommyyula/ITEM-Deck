// Renders the closing-slide backdrop to still images: assets/twin-1920.webp (1x screens) and assets/twin-2880.webp (HiDPI).
// The deck shows these as a plain <img>; three.js and the scene only run here, never in the deck.
//
// usage: node tools/twin/render.mjs [--view '{"az":0.8,"pol":1}'] [--out <dir>] [--raw] [--png]
//   --view  overrides for TWIN_VIEW (tools/twin/scene.js); once a framing is chosen, write it into scene.js
//   --out   where the files go (default: assets)
//   --raw   full-strength drawing, without the opacity and mask of render.html (for inspection)
//   --png   keep the PNG screenshots too
// needs Google Chrome (with GPU) and cwebp
import { spawn, execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name, dflt) => { const i = process.argv.indexOf('--' + name); return i < 0 ? dflt : process.argv[i + 1]; };
const has = name => process.argv.includes('--' + name);
const out = resolve(arg('out', resolve(here, '../../assets')));
const query = new URLSearchParams();
if (arg('view')) query.set('view', arg('view'));
if (has('raw')) query.set('raw', '1');
const SIZES = [[1920, 1], [2880, 1.5]];   // [file name, device pixel ratio]

mkdirSync(out, { recursive: true });
const port = 9300 + Math.floor(Math.random() * 500), profile = `/tmp/twin-render-${port}`;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${profile}`,
  '--allow-file-access-from-files', '--window-size=1920,1080', `--remote-debugging-port=${port}`, 'about:blank'
], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
try {
  let target;
  for (let t = 0; t < 60 && !target; t++) {
    await sleep(150);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); } catch {}
  }
  if (!target) throw new Error('Chrome did not start');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result ?? m.error); pend.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable');
  for (const [w, dpr] of SIZES) {
    await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: dpr, mobile: false });
    await send('Page.navigate', { url: `file://${here}/render.html?${query}` });
    let state;
    for (let t = 0; t < 100 && !state; t++) {
      await sleep(100);
      state = (await send('Runtime.evaluate', { expression: 'window.__twin && JSON.stringify(window.__twin)', returnByValue: true })).result?.value;
    }
    if (!state || JSON.parse(state).error) throw new Error('render failed: ' + state);
    await sleep(400);   // let the frame reach the screen
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const png = resolve(out, `twin-${w}.png`), webp = resolve(out, `twin-${w}.webp`);
    writeFileSync(png, Buffer.from(shot.data, 'base64'));
    execFileSync('cwebp', ['-quiet', '-q', '82', '-m', '6', '-sharp_yuv', png, '-o', webp]);   // flat white stays exactly #fff at this quality
    if (!has('png')) rmSync(png);
    console.log(webp, state);
  }
} finally { try { ws?.close(); } catch {} chrome.kill('SIGKILL'); rmSync(profile, { recursive: true, force: true }); }

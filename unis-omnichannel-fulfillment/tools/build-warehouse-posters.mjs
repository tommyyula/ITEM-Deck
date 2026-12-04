// usage: node tools/build-warehouse-posters.mjs [view ...]      (default: every warehouse view in index.html)
//
// Re-renders the static posters that sit under each live 3D warehouse canvas (.warehouse-plate).
// The canvas fades in over the poster, so the poster must be the canvas's first frame: same camera,
// same framing. Run this after any change to assets/warehouse-{cover,scene,layout}.js.
// Renders index.html?still (motion frozen at t=0) at the 1920×1080 stage, captures only the canvas,
// and overwrites assets/<poster>.webp (PNG from Chrome → WebP via Pillow).
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2);

// view (data-warehouse-view, '' = cover) → poster file, as wired in assets/warehouse-cover.css
const css = readFileSync(resolve(root, 'assets/warehouse-cover.css'), 'utf8');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const slides = [...html.matchAll(/<section class="slide[^"]*" data-id="([^"]+)"[\s\S]*?(?=<section class="slide|$)/g)];
const targets = [];
slides.forEach((m, index) => {
  const view = /class="warehouse-view"([^>]*)>/.exec(m[0]);
  if (!view) return;
  const name = /data-warehouse-view="([^"]+)"/.exec(view[1])?.[1] || 'cover';
  const id = m[1];
  const rule = new RegExp(`\\.warehouse-module\\[data-id="${id}"\\]\\s*\\{\\s*--warehouse-poster:\\s*url\\("([^"?]+)`).exec(css);
  const poster = rule ? rule[1] : 'warehouse-poster.webp';
  if (!only.length || only.includes(name)) targets.push({ index, id, name, poster });
});
if (!targets.length) { console.error('no matching warehouse views'); process.exit(1); }

const port = 9400 + Math.floor(Math.random() * 300);
const profile = `/tmp/deck-posters-${port}`;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--allow-file-access-from-files',
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', `--user-data-dir=${profile}`,
  '--window-size=1920,1080', '--force-device-scale-factor=1', `--remote-debugging-port=${port}`, 'about:blank'
], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pend = new Map();
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expression => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;

try {
  let t; for (let k = 0; k < 60 && !t; k++) { await sleep(150); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); } catch {} }
  ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result ?? m.error); pend.delete(m.id); } };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });

  for (const { index, id: slideId, name, poster } of targets) {
    await send('Page.navigate', { url: 'about:blank' });   // a hash-only change would not reload the deck
    await sleep(200);
    await send('Page.navigate', { url: `file://${root}/index.html?still&lang=zh#${index + 1}` });
    await sleep(1500);
    const rect = await ev(`(async () => {
      const view = document.querySelector('.slide[data-id="${slideId}"] .warehouse-view');
      for (let i = 0; i < 200 && view.dataset.warehouse !== 'ready'; i++) await new Promise(r => setTimeout(r, 100));
      if (view.dataset.warehouse !== 'ready') return { error: view.dataset.warehouse };
      const style = document.createElement('style');   // canvas only: no scrim, labels, plate, copy or chrome
      style.textContent = 'body *{visibility:hidden!important;transition:none!important}' +
        '.slide[data-id="${slideId}"] .warehouse-view canvas{visibility:visible!important;opacity:1!important}';
      document.head.append(style);
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const r = view.querySelector('canvas').getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height, scale: document.getElementById('stage').getBoundingClientRect().width / 1920 };
    })()`);
    if (!rect || rect.error) throw new Error(`${name}: 3D view never became ready (${rect?.error})`);
    if (Math.abs(rect.scale - 1) > .001) throw new Error(`${name}: stage scale ${rect.scale}, expected 1`);
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: rect.x, y: rect.y, width: rect.width, height: rect.height, scale: 1 }, captureBeyondViewport: false });
    execFileSync('python3', ['-c', `
import base64, sys
from PIL import Image
from io import BytesIO
im = Image.open(BytesIO(base64.b64decode(sys.stdin.read()))).convert('RGB')
im.save(sys.argv[1], 'WEBP', quality=82, method=6)
print(sys.argv[1].rsplit('/', 1)[-1], im.size)`, resolve(root, 'assets', poster)], { input: shot.data, stdio: ['pipe', 'inherit', 'inherit'] });
  }
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}

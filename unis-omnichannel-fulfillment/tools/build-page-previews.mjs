// Run after editing or reordering slides: node tools/build-page-previews.mjs
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const columns = 6;

async function build(language) {
  const directory = mkdtempSync(join(tmpdir(), 'deck-previews-'));
  const chrome = spawn(chromePath, [
    '--headless=new', '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files',
    `--user-data-dir=${directory}`, '--remote-debugging-port=0', 'about:blank'
  ], { stdio: 'ignore' });
  let socket;
  try {
    let port;
    for (let attempt = 0; attempt < 50 && !port; attempt++) {
      await pause(100);
      try { port = readFileSync(join(directory, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {}
    }
    if (!port) throw new Error('Chrome did not start');
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });

    let sequence = 0;
    const pending = new Map();
    socket.onmessage = event => {
      const message = JSON.parse(event.data);
      const request = pending.get(message.id);
      if (!request) return;
      pending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++sequence;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async expression => {
      const reply = await send('Runtime.evaluate', { expression, returnByValue: true });
      if (reply.exceptionDetails) throw new Error(reply.exceptionDetails.exception?.description);
      return reply.result.value;
    };

    await send('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 1, mobile: false });
    const url = new URL('../index.html', import.meta.url);
    url.searchParams.set('lang', language);
    await send('Page.navigate', { url: url.href });
    let pageCount = 0;
    for (let attempt = 0; attempt < 50 && !pageCount; attempt++) {
      await pause(100);
      pageCount = await evaluate(`document.querySelector('.slide.on') ? document.querySelectorAll('.slide').length : 0`);
    }
    if (!pageCount) throw new Error('The deck did not open');
    await evaluate(`(() => {
      const captureTimer = window.setTimeout.bind(window);
      window.setTimeout = (callback, delay, ...args) => captureTimer(callback, Math.min(delay ?? 0, 70), ...args);
      const style = document.createElement('style');
      style.textContent = \`
        * { transition: none !important; animation: none !important }
        .chrome, .hint, .progress, .unis-masthead { display: none !important }
        .iso .f, .iso .d, .iso .fz, .iso .pin { opacity: 1 !important }
        .iso .fp { stroke-dashoffset: 0 !important }
        .iso .pin .pi { transform: none !important }
      \`;
      document.head.append(style);
    })()`);

    const frames = [];
    for (let page = 0; page < pageCount; page++) {
      if (page) await evaluate(`{
        document.querySelector('#ovBtn').click();
        document.querySelector('[data-page="${page}"]').click();
      }`);
      await pause(240);
      const screenshot = await send('Page.captureScreenshot', { format: 'png' });
      const frame = join(directory, `frame-${page}.png`);
      writeFileSync(frame, Buffer.from(screenshot.data, 'base64'));
      frames.push(frame);
    }

    const output = fileURLToPath(new URL(`../assets/page-previews-${language}.webp`, import.meta.url));
    const rows = Math.ceil(pageCount / columns);
    const packed = spawnSync('magick', [
      'montage', ...frames, '-background', 'white', '-geometry', '256x144+0+0',
      '-tile', `${columns}x${rows}`, '-quality', '79', output
    ], { stdio: 'inherit' });
    if (packed.status !== 0) throw new Error(`Could not pack ${language} previews`);
    console.log(`Saved ${pageCount} ${language} slide previews to ${output}`);
  } finally {
    socket?.close();
    chrome.kill();
    await new Promise(resolve => chrome.once('exit', resolve));
    rmSync(directory, { force: true, recursive: true });
  }
}

await Promise.all(['zh', 'en', 'ja'].map(build));

#!/usr/bin/env node
/**
 * Generate 6-column WebP page-preview sprite sheets via Headless Chrome + ImageMagick.
 *
 * Usage:
 *   node build_previews.mjs <deck_dir> [--entry index.html] [--langs zh,en]
 *                           [--themes light,dark] [--cols 6]
 *                           [--chrome <path>] [--out-prefix assets/page-previews]
 */
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const DEFAULT_CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const pause = ms => new Promise(r => setTimeout(r, ms));

function printHelp() {
  console.log(`Usage: node build_previews.mjs <deck_dir> [options]

Options:
  --entry <file>        Entry HTML filename (default: index.html)
  --langs <list>        Comma-separated: default | zh | en | zh,en (default: default)
  --themes <list>       Comma-separated: light | dark | light,dark (default: light)
  --cols <n>            Grid columns (default: 6)
  --out-prefix <rel>    Relative output prefix (default: assets/page-previews)
  --chrome <path>       Chrome executable path
  --help                Show help`);
}

function parseArgs(argv) {
  if (argv.includes('--help') || argv.includes('-h') || argv.length === 0) {
    printHelp();
    process.exit(argv.includes('--help') || argv.includes('-h') ? 0 : 1);
  }
  const opts = {
    deckDir: resolve(argv[0]),
    entry: 'index.html',
    langs: ['default'],
    themes: ['light'],
    cols: 6,
    outPrefix: 'assets/page-previews',
    chrome: DEFAULT_CHROME,
  };
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--entry') opts.entry = argv[++i];
    else if (a === '--langs') opts.langs = argv[++i].split(',').map(s => s.trim()).filter(Boolean);
    else if (a === '--themes') opts.themes = argv[++i].split(',').map(s => s.trim()).filter(Boolean);
    else if (a === '--cols') opts.cols = Number(argv[++i]);
    else if (a === '--out-prefix') opts.outPrefix = argv[++i];
    else if (a === '--chrome') opts.chrome = argv[++i];
    else { console.error(`Unknown option: ${a}`); process.exit(1); }
  }
  return opts;
}

async function buildOne(opts, language, theme) {
  const entryPath = join(opts.deckDir, opts.entry);
  if (!existsSync(entryPath)) throw new Error(`Entry HTML not found: ${entryPath}`);

  const profileDir = mkdtempSync(join(tmpdir(), 'deck-previews-'));
  const chrome = spawn(opts.chrome, [
    '--headless=new', '--no-first-run', '--no-default-browser-check',
    '--hide-scrollbars', '--allow-file-access-from-files',
    `--user-data-dir=${profileDir}`, '--remote-debugging-port=0', 'about:blank'
  ], { stdio: 'ignore' });

  let socket;
  try {
    let port;
    for (let attempt = 0; attempt < 60 && !port; attempt++) {
      await pause(100);
      try { port = readFileSync(join(profileDir, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); } catch {}
    }
    if (!port) throw new Error('Headless Chrome did not expose DevToolsActivePort');

    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found in Chrome');

    socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((res, rej) => { socket.onopen = res; socket.onerror = rej; });

    let seq = 0;
    const pending = new Map();
    socket.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      const req = pending.get(msg.id);
      if (!req) return;
      pending.delete(msg.id);
      if (msg.error) req.reject(new Error(msg.error.message));
      else req.resolve(msg.result);
    };
    const send = (method, params = {}) => new Promise((res, rej) => {
      const id = ++seq;
      pending.set(id, { resolve: res, reject: rej });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async expression => {
      const reply = await send('Runtime.evaluate', { expression, returnByValue: true });
      if (reply.exceptionDetails) throw new Error(reply.exceptionDetails.exception?.description || 'Eval error');
      return reply.result.value;
    };

    await send('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 1, mobile: false });
    const url = pathToFileURL(entryPath);
    if (language !== 'default') url.searchParams.set('lang', language);
    url.searchParams.set('theme', theme);
    url.searchParams.set('still', '1');
    await send('Page.navigate', { url: url.href });

    let pageCount = 0;
    for (let attempt = 0; attempt < 60 && !pageCount; attempt++) {
      await pause(100);
      pageCount = await evaluate(`document.querySelector('.slide.on') ? document.querySelectorAll('.slide').length : 0`);
    }
    if (!pageCount) throw new Error('Deck failed to initialize (.slide.on missing)');

    await evaluate(`(() => {
      const orig = window.setTimeout.bind(window);
      window.setTimeout = (cb, delay, ...args) => orig(cb, Math.min(delay ?? 0, 70), ...args);
      const style = document.createElement('style');
      style.textContent = \`
        * { transition: none !important; animation: none !important }
        .chrome, .hint, .progress { display: none !important }
        .iso .f, .iso .d, .iso .fz, .iso .pin { opacity: 1 !important }
        .iso .fp { stroke-dashoffset: 0 !important }
        .iso .pin .pi { transform: none !important }
      \`;
      document.head.append(style);
    })()`);

    const frames = [];
    for (let page = 0; page < pageCount; page++) {
      if (page > 0) {
        await evaluate(`{ window.DECK?.go(${page}, 1); }`);
      }
      await pause(200);
      await evaluate(`document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))`);
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const frame = join(profileDir, `frame-${page}.png`);
      writeFileSync(frame, Buffer.from(shot.data, 'base64'));
      frames.push(frame);
    }

    const langPart = language === 'default' ? '' : `-${language}`;
    const themePart = theme === 'dark' ? '-dark' : '';
    const outPath = resolve(opts.deckDir, `${opts.outPrefix}${langPart}${themePart}.webp`);
    mkdirSync(dirname(outPath), { recursive: true });
    const rows = Math.ceil(pageCount / opts.cols);
    const packed = spawnSync('magick', [
      'montage', ...frames,
      '-background', theme === 'dark' ? '#0E0D12' : '#FFFFFF',
      '-geometry', '256x144+0+0',
      '-tile', `${opts.cols}x${rows}`,
      '-quality', '79',
      outPath
    ], { encoding: 'utf8' });
    if (packed.status !== 0) {
      throw new Error(`magick montage failed: ${packed.stderr || packed.stdout}`);
    }
    return { language, theme, pages: pageCount, cols: opts.cols, rows, output: outPath };
  } finally {
    try { socket?.close(); } catch {}
    chrome.kill('SIGKILL');
    await new Promise(r => chrome.once('exit', r));
    rmSync(profileDir, { force: true, recursive: true, maxRetries: 5, retryDelay: 120 });
  }
}

const opts = parseArgs(process.argv.slice(2));
if (!existsSync(opts.chrome)) {
  console.error(`Chrome not found at ${opts.chrome}. Pass --chrome <path>.`);
  process.exit(1);
}
const magickCheck = spawnSync('which', ['magick'], { encoding: 'utf8' });
if (magickCheck.status !== 0) {
  console.error('ImageMagick `magick` not found in PATH. Install via `brew install imagemagick`.');
  process.exit(1);
}

const jobs = [];
for (const theme of opts.themes) {
  for (const lang of opts.langs) {
    jobs.push([lang, theme]);
  }
}

const concurrency = Math.min(2, jobs.length || 1);
const results = new Array(jobs.length);
let cursor = 0;
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    while (cursor < jobs.length) {
      const i = cursor++;
      const [lang, theme] = jobs[i];
      results[i] = await buildOne(opts, lang, theme);
    }
  }),
);
console.log(JSON.stringify({ ok: true, previews: results }, null, 2));

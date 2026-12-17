#!/usr/bin/env node
/**
 * Headless Chrome visual & structural verifier for Keynote HTML Decks (file:// or http://).
 *
 * Checks across requested lang x theme combinations:
 *   1. Zero runtime exceptions / console errors / failed log entries
 *   2. Zero broken visible <img> elements (complete && naturalWidth > 0)
 *   3. Zero visible content overflowing 1920x1080 stage or invading bottom 84px chrome (y > 998)
 *   4. Zero inner container clipping (.fc.on .fin and overflow:hidden text/card containers)
 *   5. Zero major sibling layout overlaps (> 400 px^2) on .slide.on
 *   6. Zero unintended bright white backgrounds inside dark-mode non-.light-island rendered cards
 *   7. Consistency of [data-node] .eyebrow vertical position and fontSize across header groups
 *   8. Actual language and theme match the requested combination, with i18n and theme toggle checks
 *   9. Zero severe bottom/internal layout voids (layoutVoids) & low-detail SVG diagnostic (overviewSvgWarnings)
 *  10. PagePicker open/close smoke check & optional step-by-step interactive inspection (--steps)
 *  11. Optional offline single-file check for resource requests outside the HTML (--offline)
 *
 * Usage:
 *   node verify_deck.mjs <html_path_or_url> [--langs default] [--themes light]
 *                        [--slides cover,screens] [--steps] [--no-shots] [--offline]
 *                        [--expect-brand #753BBD] [--shots-dir /tmp/deck-verify]
 *                        [--max-shots 12] [--chrome <path>]
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const DEFAULT_CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const pause = ms => new Promise(r => setTimeout(r, ms));

function printHelp() {
  console.log(`Usage: node verify_deck.mjs <html_path_or_url> [options]

Options:
  --langs <list>        Comma-separated: default | zh | en | zh,en (default: default)
  --themes <list>       Comma-separated: light | dark | light,dark (default: light)
                      Checking both themes also tests the deck's theme button
  --slides <list>       Comma-separated slide data-ids or 1-based numbers for targeted fast check
  --steps               Step through interactive hooks/substeps on visited slides and verify/capture each step
  --step-wait <ms>      Wait after advancing each substep for animations/Coverflow to settle (default: 1100)
  --no-shots            Do not write PNG screenshots
  --offline             Disable network access and fail on external or sidecar resource requests (file:// only)
  --expect-brand <hex>  Assert light-mode CSS --brand matches hex (e.g. #753BBD)
  --shots-dir <dir>     Directory to save PNG inspection shots (default: /tmp/deck-verify)
  --max-shots <n>       Max key-slide screenshots per combo when --slides/--steps omitted (default: 6)
  --chrome <path>       Chrome executable path
  --help                Show help`);
}

function normalizeColor(c) {
  if (!c) return '';
  const s = c.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(s)) return s;
  if (/^#[0-9a-f]{3}$/.test(s)) return '#' + s.slice(1).split('').map(ch => ch + ch).join('');
  const m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(s);
  if (m) return '#' + [m[1], m[2], m[3]].map(v => Number(v).toString(16).padStart(2, '0')).join('');
  return s;
}

function parseArgs(argv) {
  if (argv.includes('--help') || argv.includes('-h') || argv.length === 0) {
    printHelp();
    process.exit(argv.includes('--help') || argv.includes('-h') ? 0 : 1);
  }
  const target = argv[0];
  const opts = {
    target,
    langs: ['default'],
    themes: ['light'],
    slides: null,
    steps: false,
    stepWait: 1100,
    noShots: false,
    offline: false,
    expectBrand: null,
    shotsDir: '/tmp/deck-verify',
    maxShots: 6,
    chrome: DEFAULT_CHROME,
  };
  let i = 1;
  const nextVal = flag => {
    const v = argv[++i];
    if (v == null || v.startsWith('--')) {
      console.error(`Missing value for ${flag} (hint: quote values like '#753BBD' in shell)`);
      process.exit(1);
    }
    return v;
  };
  for (; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--langs') opts.langs = nextVal(a).split(',').map(s => s.trim()).filter(Boolean);
    else if (a === '--themes') opts.themes = nextVal(a).split(',').map(s => s.trim()).filter(Boolean);
    else if (a === '--slides') opts.slides = nextVal(a).split(',').map(s => s.trim()).filter(Boolean);
    else if (a === '--steps') opts.steps = true;
    else if (a === '--step-wait') opts.stepWait = Number(nextVal(a));
    else if (a === '--no-shots') opts.noShots = true;
    else if (a === '--offline') opts.offline = true;
    else if (a === '--expect-brand') opts.expectBrand = nextVal(a);
    else if (a === '--shots-dir') opts.shotsDir = nextVal(a);
    else if (a === '--max-shots') opts.maxShots = Number(nextVal(a));
    else if (a === '--chrome') opts.chrome = nextVal(a);
    else { console.error(`Unknown option: ${a}`); process.exit(1); }
  }
  for (const [flag, values, allowed] of [
    ['--langs', opts.langs, ['default', 'zh', 'en', 'ja']],
    ['--themes', opts.themes, ['light', 'dark']],
  ]) {
    if (!values.length || values.some(value => !allowed.includes(value))) {
      console.error(`${flag} requires a comma-separated list of ${allowed.join(', ')}.`);
      process.exit(1);
    }
  }
  return opts;
}

const SLIDE_INSPECT_FN = String.raw`((idx, stepIndex, themeMode) => {
  const s = document.querySelector('.slide.on');
  if (!s) return { id: 'slide-' + idx, badImgs: [], ovs: [], clips: [], overlaps: [], darkViolations: [], headerMeta: null, hasSteps: false };
  const id = s.dataset.id || 'slide-' + idx;

  // 1. Broken images
  const imgs = [...s.querySelectorAll('img')].filter(img => {
    const st = getComputedStyle(img);
    return st.display !== 'none' && st.visibility !== 'hidden' && img.offsetWidth > 0;
  });
  const badImgs = imgs
    .filter(img => !img.complete || img.naturalWidth === 0)
    .map(img => img.getAttribute('alt') || img.src.slice(0, 80));

  // 2. Stage boundary overflows (1920x1080 stage, bottom 84px chrome)
  const stage = document.getElementById('stage').getBoundingClientRect();
  const ovs = [];
  const boundSel = 'h1,h2,h3,h4,h5,p,li,dt,dd,figure.fc.on,.stage-card,.pn,.scale-kpis,.intg-arch,.band,[data-check-bounds]';
  for (const el of s.querySelectorAll(boundSel)) {
    if (el.closest('[aria-hidden="true"], [data-check-bounds="off"], .warehouse-labels')) continue;
    if (!el.matches('figure.fc.on') && el.closest('.fs-stage') && !el.closest('figure.fc.on')) continue;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const relLeft = r.left - stage.left;
    const relTop = r.top - stage.top;
    const relRight = r.right - stage.left;
    const relBottom = r.bottom - stage.top;
    if (relLeft < -4 || relTop < -4 || relRight > 1924 || relBottom > 1002) {
      ovs.push({
        id,
        step: stepIndex,
        cls: el.className || el.tagName,
        left: Math.round(relLeft),
        top: Math.round(relTop),
        right: Math.round(relRight),
        bottom: Math.round(relBottom),
      });
    }
  }

  // 3. Inner container clipping checks
  const clips = [];
  const checkClipContainer = container => {
    const st = getComputedStyle(container);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return;
    if (container.clientHeight <= 0 || container.clientWidth <= 0) return;
    if (container.scrollHeight > container.clientHeight + 3 || container.scrollWidth > container.clientWidth + 3) {
      clips.push({
        id,
        step: stepIndex,
        cls: container.className || container.tagName,
        scrollW: container.scrollWidth,
        clientW: container.clientWidth,
        scrollH: container.scrollHeight,
        clientH: container.clientHeight,
      });
      return;
    }
    const cr = container.getBoundingClientRect();
    for (const child of container.querySelectorAll('h1,h2,h3,h4,h5,p,li,dt,dd,.con-warn,.btn,footer')) {
      if (child.closest('[aria-hidden="true"], [data-allow-clip]')) continue;
      const cst = getComputedStyle(child);
      if (cst.display === 'none' || cst.visibility === 'hidden' || Number(cst.opacity) === 0) continue;
      const r = child.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.bottom > cr.bottom + 3 || r.right > cr.right + 3) {
        clips.push({
          id,
          step: stepIndex,
          cls: child.className || child.tagName,
          childBottom: Math.round(r.bottom - cr.top),
          boxH: Math.round(cr.height),
        });
        break;
      }
    }
  };
  for (const fin of s.querySelectorAll('figure.fc.on .fin')) {
    if (!fin.closest('[data-allow-clip]')) checkClipContainer(fin);
  }
  const clipTargets = new Set(s.querySelectorAll(
    '[data-check-clip], .pn dl, .bar-lbl, .bar-name, .bench-lbl, .bench-card, .dec-card, .spec-wrap, .card'
  ));
  for (const el of s.querySelectorAll('*')) {
    if (el.closest('svg, canvas, [aria-hidden="true"], [data-allow-clip], .fs-stage, .scene.film, .fc:not(.on), .chrome, .hint, .cv-flow, .scale-ph, .rph')) continue;
    const st = getComputedStyle(el);
    if (st.textOverflow === 'ellipsis' || ((st.overflowX === 'hidden' || st.overflowY === 'hidden' || st.overflowX === 'clip' || st.overflowY === 'clip') && el.children.length === 0 && (el.textContent || '').trim().length > 0)) {
      clipTargets.add(el);
    }
  }
  for (const el of clipTargets) {
    if (el.closest('[aria-hidden="true"], [data-allow-clip], .fs-stage, .scene.film, .fc:not(.on), .chrome, .hint')) continue;
    checkClipContainer(el);
  }

  // 4. Major sibling overlap check (> 400 px^2) + floating pin vs pin/copy collision check
  const overlaps = [];
  const topRegions = [...s.children].filter(el => {
    if (el.matches('script,style,[aria-hidden="true"],[data-allow-overlap],.cv-flow,.bg-layer')) return false;
    if (el.querySelector('canvas')) return false;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    if (r.width >= 1700 && r.height >= 900) return false;
    return r.width > 12 && r.height > 12;
  });
  for (let i = 0; i < topRegions.length; i++) {
    for (let j = i + 1; j < topRegions.length; j++) {
      const a = topRegions[i].getBoundingClientRect();
      const b = topRegions[j].getBoundingClientRect();
      const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ow > 12 && oh > 12 && ow * oh > 400) {
        overlaps.push({
          id,
          step: stepIndex,
          a: topRegions[i].className || topRegions[i].tagName,
          b: topRegions[j].className || topRegions[j].tagName,
          area: Math.round(ow * oh),
        });
      }
    }
  }
  const pinEls = [...s.querySelectorAll('.cv3d-tag, .warehouse-pin')].filter(el => {
    if (el.closest('[aria-hidden="true"], [data-allow-overlap]')) return false;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 8 && r.height > 8;
  });
  for (let i = 0; i < pinEls.length; i++) {
    const a = pinEls[i].getBoundingClientRect();
    for (let j = i + 1; j < pinEls.length; j++) {
      const b = pinEls[j].getBoundingClientRect();
      const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ow > 4 && oh > 4 && ow * oh > 100) {
        overlaps.push({
          id,
          step: stepIndex,
          a: pinEls[i].textContent?.trim() || pinEls[i].className,
          b: pinEls[j].textContent?.trim() || pinEls[j].className,
          area: Math.round(ow * oh),
        });
      }
    }
    const cvCopy = s.querySelector('.cv-copy');
    if (cvCopy && !cvCopy.closest('[data-allow-overlap]')) {
      const b = cvCopy.getBoundingClientRect();
      const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ow > 8 && oh > 8 && ow * oh > 250) {
        overlaps.push({
          id,
          step: stepIndex,
          a: pinEls[i].textContent?.trim() || pinEls[i].className,
          b: 'cv-copy',
          area: Math.round(ow * oh),
        });
      }
    }
  }
  const cvCopyEl = s.querySelector('.cv-copy');
  if (cvCopyEl && !cvCopyEl.closest('[data-allow-overlap]')) {
    const cr = cvCopyEl.getBoundingClientRect();
    for (const dot of s.querySelectorAll('.cv3d-ldr .dot-node')) {
      if (dot.closest('[data-allow-overlap]')) continue;
      const ldrSvg = dot.closest('svg');
      if (ldrSvg) {
        const lst = getComputedStyle(ldrSvg);
        if (lst.display === 'none' || lst.visibility === 'hidden' || Number(lst.opacity) === 0) continue;
      }
      const dr = dot.getBoundingClientRect();
      if (dr.width <= 0 || dr.height <= 0) continue;
      const cx = (dr.left + dr.right) * 0.5;
      const cy = (dr.top + dr.bottom) * 0.5;
      if (cx > cr.left + 4 && cx < cr.right - 4 && cy > cr.top + 4 && cy < cr.bottom - 4) {
        overlaps.push({
          id,
          step: stepIndex,
          a: 'cv3d-dot',
          b: 'cv-copy',
          area: 16,
        });
      }
    }
  }

  // 5. Dark mode unintended white card / surface check (>= 24000 px^2)
  const darkViolations = [];
  if (themeMode === 'dark') {
    const parseBg = str => {
      const m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)/.exec(str || '');
      if (!m) return null;
      return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] == null ? 1 : Number(m[4]) };
    };
    const seenDark = new Set();
    const inspectDarkCard = (card, root) => {
      if (card.closest('.light-island, [data-allow-light]')) return;
      const rootRect = root.getBoundingClientRect();
      if (rootRect.width <= 0 || rootRect.height <= 0) return;
      const rootArea = rootRect.width * rootRect.height;
      const imgsInCard = [...root.querySelectorAll('img, canvas, svg')].filter(el => {
        const st = getComputedStyle(el);
        return st.display !== 'none' && el.getBoundingClientRect().width > 0;
      });
      const coveredByMedia = imgsInCard.some(el => {
        const ir = el.getBoundingClientRect();
        return (ir.width * ir.height) / rootArea >= 0.55;
      });
      if (coveredByMedia) return;
      const candidates = [card, root, ...root.querySelectorAll('div,section,article,header,table,th,td,.wbar')];
      for (const node of candidates) {
        if (seenDark.has(node)) continue;
        if (node.closest('.light-island, [data-allow-light]')) continue;
        const st = getComputedStyle(node);
        if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
        const nr = node.getBoundingClientRect();
        const nArea = nr.width * nr.height;
        if (nArea < Math.max(24000, rootArea * 0.15)) continue;
        if (nr.width >= 1700 && nr.height >= 900) continue;
        const bg = parseBg(st.backgroundColor);
        if (bg && bg.a > 0.5 && (bg.r + bg.g + bg.b) / 3 >= 215) {
          seenDark.add(node);
          darkViolations.push({
            id,
            step: stepIndex,
            cls: node.className || node.tagName,
            bg: st.backgroundColor,
          });
          break;
        }
      }
    };
    for (const fc of s.querySelectorAll('figure.fc.on')) {
      inspectDarkCard(fc, fc.querySelector('.fin') || fc);
    }
    for (const dc of s.querySelectorAll('[data-check-dark], .card, .bench-card, .dec-card, .spec-wrap, table, .pn, .ia-hub, .scale-clients')) {
      inspectDarkCard(dc, dc);
    }
    for (const el of s.querySelectorAll('div, section, article, table')) {
      if (el.closest('.light-island, [data-allow-light], svg, [aria-hidden="true"]')) continue;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width * r.height < 24000 || (r.width >= 1700 && r.height >= 900)) continue;
      const bg = parseBg(st.backgroundColor);
      if (bg && bg.a > 0.5 && (bg.r + bg.g + bg.b) / 3 >= 215) {
        inspectDarkCard(el, el);
      }
    }
  }

  // 6. Header consistency metadata
  let headerMeta = null;
  if (s.hasAttribute('data-node')) {
    const eb = s.querySelector('.eyebrow');
    const hd = s.querySelector('.hd');
    if (eb && hd) {
      const hr = hd.getBoundingClientRect();
      const group = s.dataset.headerGroup ||
        (s.classList.contains('warehouse-module') && s.dataset.pageRole === 'module' ? 'chapter-opener' : 'node-detail');
      headerMeta = {
        id,
        group,
        top: Math.round(hr.top - stage.top),
        fontSize: getComputedStyle(eb).fontSize,
      };
    }
  }

  // 7. Layout void detection (#mmap bottom void, .bench-card internal/slack void, stage wrapper bottom void)
  const layoutVoids = [];
  const isVis = el => {
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  };
  const mmapEl = s.querySelector('#mmap');
  if (mmapEl && isVis(mmapEl) && !mmapEl.closest('[data-allow-void]')) {
    const children = [...mmapEl.querySelectorAll(':scope > .band, :scope > .stage-card')].filter(isVis);
    if (children.length) {
      const maxBottom = Math.max(...children.map(el => el.getBoundingClientRect().bottom - stage.top));
      const voidPx = 996 - maxBottom;
      if (voidPx > 180) {
        layoutVoids.push({
          id,
          step: stepIndex,
          kind: 'mmap-bottom-void',
          voidPx: Math.round(voidPx),
          contentBottom: Math.round(maxBottom),
        });
      }
    }
  }
  for (const card of s.querySelectorAll('.bench-card')) {
    if (!isVis(card) || card.closest('[data-allow-void]')) continue;
    const head = card.querySelector('.bench-head');
    const axis = card.querySelector('.bench-axis');
    const rows = [...card.querySelectorAll('.bench-row')].filter(isVis);
    if (head && rows.length) {
      const hr = head.getBoundingClientRect();
      const firstRowTop = rows[0].getBoundingClientRect().top;
      const axisH = axis && isVis(axis) ? axis.getBoundingClientRect().height : 0;
      const gap = firstRowTop - hr.bottom - axisH;
      if (gap > 72) {
        layoutVoids.push({
          id,
          step: stepIndex,
          kind: 'bench-head-gap',
          gapPx: Math.round(gap),
        });
      }
    }
    const cardFoot = card.querySelector('.bench-card-foot');
    const lowEl = (cardFoot && isVis(cardFoot)) ? cardFoot : rows[rows.length - 1];
    if (lowEl) {
      const cr = card.getBoundingClientRect();
      const pb = parseFloat(getComputedStyle(card).paddingBottom) || 0;
      const slack = (cr.bottom - pb) - lowEl.getBoundingClientRect().bottom;
      if (slack > 120) {
        layoutVoids.push({
          id,
          step: stepIndex,
          kind: 'bench-bottom-slack',
          slackPx: Math.round(slack),
        });
      }
    }
  }
  for (const wrap of s.querySelectorAll('.bench-stage, .spec-stage, .dec-stage')) {
    if (!isVis(wrap) || wrap.closest('[data-allow-void]')) continue;
    const parts = [...wrap.querySelectorAll('.bench-card, .bench-foot, .spec-wrap, .spec-note, .dec-card')].filter(isVis);
    if (parts.length) {
      const maxBottom = Math.max(...parts.map(el => el.getBoundingClientRect().bottom - stage.top));
      const voidPx = 996 - maxBottom;
      if (voidPx > 180) {
        layoutVoids.push({
          id,
          step: stepIndex,
          kind: 'stage-bottom-void',
          cls: wrap.className,
          voidPx: Math.round(voidPx),
        });
      }
    }
  }

  // 8. Overview card SVG craft diagnostic (non-blocking warning)
  const overviewSvgWarnings = [];
  if (mmapEl && isVis(mmapEl)) {
    const ills = [...mmapEl.querySelectorAll('.stage-card .ill')];
    ills.forEach((ill, cardIndex) => {
      const svg = ill.querySelector('svg');
      if (!svg) return;
      const primitives = svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon').length;
      const animated = Boolean(svg.querySelector('.k-dash,.k-dash-rev,.k-pulse,.k-ring,.k-float,.k-scan,.k-spin,.k-spin-rev,.k-blink,.k-bar,.k-wave,.k-draw,.draw,.lk,animate,animateMotion,animateTransform'));
      if (primitives < 6 || !animated) {
        overviewSvgWarnings.push({ id, cardIndex, primitives, animated });
      }
    });
  }

  const hasSteps = Boolean(window.DECK?.state?.().hasSteps ?? window.DECK?.hooks?.[id]?.hasSteps);
  return { id, badImgs, ovs, clips, overlaps, darkViolations, layoutVoids, overviewSvgWarnings, headerMeta, hasSteps };
})`;

async function verifyCombo(opts, baseUrl, language, theme) {
  const u = new URL(baseUrl);
  if (language !== 'default') u.searchParams.set('lang', language);
  u.searchParams.set('theme', theme);
  const entryRequest = u.href.split('#')[0];

  const profileDir = mkdtempSync(join(tmpdir(), 'deck-verify-'));
  const chrome = spawn(opts.chrome, [
    '--headless=new', '--no-first-run', '--no-default-browser-check',
    '--hide-scrollbars', ...(!opts.offline ? ['--allow-file-access-from-files'] : []),
    '--window-size=1920,1080', '--force-device-scale-factor=1',
    `--user-data-dir=${profileDir}`, '--remote-debugging-port=0', 'about:blank'
  ], { stdio: 'ignore' });

  let socket;
  const runtimeErrors = [];
  const consoleErrors = [];
  const offlineRequests = new Set();
  const shots = [];

  try {
    let port;
    for (let i = 0; i < 60 && !port; i++) {
      await pause(100);
      try { port = readFileSync(join(profileDir, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); } catch {}
    }
    if (!port) throw new Error('Chrome failed to start');

    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const pageTarget = targets.find(t => t.type === 'page');
    socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((res, rej) => { socket.onopen = res; socket.onerror = rej; });

    let seq = 0;
    const pending = new Map();
    socket.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const req = pending.get(m.id);
        pending.delete(m.id);
        if (m.error) req.reject(new Error(m.error.message));
        else req.resolve(m.result);
      }
      if (m.method === 'Runtime.exceptionThrown') {
        runtimeErrors.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 300));
      } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        consoleErrors.push(m.params.args.map(a => a.value ?? a.description).join(' ').slice(0, 300));
      } else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
        consoleErrors.push(m.params.entry.text.slice(0, 300));
      } else if (opts.offline && m.method === 'Network.requestWillBeSent') {
        const { url } = m.params.request;
        const isEntry = m.params.type === 'Document' && url === entryRequest;
        if (!isEntry && /^(?:https?|file):/i.test(url)) offlineRequests.add(url);
      } else if (opts.offline && m.method === 'Network.webSocketCreated') {
        offlineRequests.add(m.params.url);
      }
    };

    const send = (method, params = {}) => new Promise((res, rej) => {
      const id = ++seq;
      pending.set(id, { resolve: res, reject: rej });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evalJS = async expr => {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'Eval exception');
      return r.result.value;
    };

    await send('Runtime.enable');
    await send('Log.enable');
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
    if (opts.offline) {
      await send('Network.enable');
      await send('Network.emulateNetworkConditions', {
        offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1,
      });
    }
    await send('Page.navigate', { url: u.href });

    let slideIds = [];
    for (let i = 0; i < 60 && !slideIds.length; i++) {
      await pause(120);
      slideIds = await evalJS(`document.querySelector('.slide.on') ? [...document.querySelectorAll('.slide')].map((s, idx) => s.dataset.id || String(idx + 1)) : []`);
    }
    if (!slideIds.length) throw new Error('No active .slide.on rendered');
    await pause(350);

    const { actualLanguage, actualTheme, hasI18n } = await evalJS(`({
      actualLanguage: document.documentElement.lang,
      actualTheme: document.documentElement.dataset.theme || 'light',
      hasI18n: typeof window.I18N?.missing === 'function'
    })`);
    const languageOk = language === 'default' || actualLanguage.toLowerCase().split('-')[0] === language;
    const themeOk = actualTheme === theme;
    const needsI18n = opts.langs.includes('zh') && opts.langs.includes('en');
    const i18nOk = !needsI18n || hasI18n;

    const totalSlides = slideIds.length;
    let indices = slideIds.map((_, i) => i);
    if (opts.slides?.length) {
      const matched = new Set();
      for (const token of opts.slides) {
        if (/^\d+$/.test(token)) {
          const n = Number(token) - 1;
          if (n >= 0 && n < totalSlides) matched.add(n);
        } else {
          const idx = slideIds.indexOf(token);
          if (idx >= 0) matched.add(idx);
        }
      }
      if (!matched.size) {
        throw new Error(`No slides matched --slides=${opts.slides.join(',')} (available: ${slideIds.join(', ')})`);
      }
      indices = [...matched].sort((a, b) => a - b);
    }

    const brokenImages = [];
    const overflows = [];
    const clippings = [];
    const overlaps = [];
    const darkModeViolations = [];
    const layoutVoids = [];
    const overviewSvgWarnings = [];
    const nodeHeaders = [];

    const shotSet = new Set(opts.slides ? indices : [0, totalSlides - 1]);
    if (!opts.slides) {
      if (totalSlides > 2) shotSet.add(1);
      if (totalSlides > 3) shotSet.add(Math.floor(totalSlides / 2));
      for (let k = 0; k < totalSlides && shotSet.size < opts.maxShots; k++) shotSet.add(k);
    }

    const captureShot = async (fname) => {
      if (opts.noShots) return;
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const fpath = join(opts.shotsDir, fname);
      writeFileSync(fpath, Buffer.from(shot.data, 'base64'));
      shots.push(fpath);
    };

    const recordCheck = (check) => {
      if (check.badImgs.length) brokenImages.push({ slide: check.id, images: check.badImgs });
      if (check.ovs.length) overflows.push(...check.ovs);
      if (check.clips.length) clippings.push(...check.clips);
      if (check.overlaps.length) overlaps.push(...check.overlaps);
      if (check.darkViolations.length) darkModeViolations.push(...check.darkViolations);
      if (check.layoutVoids?.length) layoutVoids.push(...check.layoutVoids);
      if (check.overviewSvgWarnings?.length) overviewSvgWarnings.push(...check.overviewSvgWarnings);
      if (check.headerMeta) nodeHeaders.push(check.headerMeta);
    };

    const i18nMissingSet = new Set();
    const collectI18nMissing = async () => {
      if (language !== 'en' || !hasI18n) return;
      const items = await evalJS('window.I18N.missing(false)');
      for (const item of items || []) i18nMissingSet.add(item);
    };

    for (let pos = 0; pos < indices.length; pos++) {
      const idx = indices[pos];
      await evalJS(`{
        if (window.DECK?.go) window.DECK.go(${idx}, 1);
        else { document.querySelectorAll('.slide').forEach((el, j) => el.classList.toggle('on', j === ${idx})); }
      }`);
      await pause(240);

      let stepNum = 1;
      const check0 = await evalJS(`(${SLIDE_INSPECT_FN})(${idx}, ${stepNum}, ${JSON.stringify(theme)})`);
      recordCheck(check0);
      await collectI18nMissing();

      const hasFailure0 = check0.badImgs.length || check0.ovs.length || check0.clips.length || check0.overlaps.length || check0.darkViolations.length || check0.layoutVoids?.length;
      const wantStepShots = opts.steps && check0.hasSteps && (Boolean(opts.slides) || shotSet.has(idx));
      if (wantStepShots) {
        await captureShot(`${language}-${theme}-s${String(idx + 1).padStart(2, '0')}-${check0.id}-step01.png`);
      } else if (shotSet.has(idx) || hasFailure0) {
        await captureShot(`${language}-${theme}-s${String(idx + 1).padStart(2, '0')}-${check0.id}.png`);
      }

      if (opts.steps && check0.hasSteps) {
        for (let sIdx = 2; sIdx <= 12; sIdx++) {
          const advanced = await evalJS(`(() => {
            if (window.DECK?.step) return Boolean(window.DECK.step(1));
            const curSlide = document.querySelector('.slide.on');
            const cid = curSlide?.dataset.id;
            return Boolean(cid && window.DECK?.hooks?.[cid]?.step?.(1));
          })()`);
          if (!advanced) break;
          await pause(opts.stepWait);
          const checkStep = await evalJS(`(${SLIDE_INSPECT_FN})(${idx}, ${sIdx}, ${JSON.stringify(theme)})`);
          checkStep.headerMeta = null;
          recordCheck(checkStep);
          await collectI18nMissing();
          const stepFailed = checkStep.badImgs.length || checkStep.ovs.length || checkStep.clips.length || checkStep.overlaps.length || checkStep.darkViolations.length || checkStep.layoutVoids?.length;
          if (wantStepShots || stepFailed) {
            await captureShot(`${language}-${theme}-s${String(idx + 1).padStart(2, '0')}-${checkStep.id}-step${String(sIdx).padStart(2, '0')}.png`);
          }
        }
      }
    }

    const byGroup = {};
    for (const h of nodeHeaders) {
      (byGroup[h.group] ??= { tops: new Set(), sizes: new Set() });
      byGroup[h.group].tops.add(h.top);
      byGroup[h.group].sizes.add(h.fontSize);
    }
    const headerGroups = Object.fromEntries(
      Object.entries(byGroup).map(([g, v]) => [g, { tops: [...v.tops], sizes: [...v.sizes] }])
    );
    const headerConsistent = Object.values(byGroup).every(v => v.tops.size <= 1 && v.sizes.size <= 1);
    const headerTops = [...new Set(nodeHeaders.map(h => h.top))];
    const headerSizes = [...new Set(nodeHeaders.map(h => h.fontSize))];

    const i18nMissing = [...i18nMissingSet];

    const brandColor = await evalJS(`getComputedStyle(document.documentElement).getPropertyValue('--brand').trim()`);
    const brandOk = opts.expectBrand && theme === 'light'
      ? normalizeColor(brandColor) === normalizeColor(opts.expectBrand)
      : null;

    const pickerOk = await evalJS(`(async () => {
      const btn = document.getElementById('ovBtn');
      const dlg = document.getElementById('pagePicker');
      if (!btn) return true;
      if (!dlg) return false;
      btn.click();
      const opened = dlg.open;
      if (opened) await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      document.getElementById('pagePickerClose')?.click();
      return opened && !dlg.open;
    })()`);

    let themeToggleOk = null;
    if (opts.themes.includes('light') && opts.themes.includes('dark')) {
      const nextTheme = theme === 'light' ? 'dark' : 'light';
      themeToggleOk = await evalJS(`new Promise(resolve => {
        const button = document.getElementById('themeBtn');
        if (!button || button.disabled) return resolve(false);
        const root = document.documentElement;
        const readTheme = () => root.dataset.theme || 'light';
        const observer = new MutationObserver(() => {
          if (readTheme() === ${JSON.stringify(nextTheme)}) finish(true);
        });
        function finish(ok) {
          clearTimeout(timer);
          observer.disconnect();
          resolve(ok);
        }
        const timer = setTimeout(() => finish(false), 1500);
        observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
        button.click();
      })`);
    }

    return {
      language,
      actualLanguage,
      languageOk,
      theme,
      actualTheme,
      themeOk,
      themeToggleOk,
      totalSlides,
      checkedSlides: indices.map(i => slideIds[i]),
      runtimeErrors,
      consoleErrors,
      offlineRequests: [...offlineRequests],
      brokenImages,
      overflows,
      clippings,
      overlaps,
      darkModeViolations,
      layoutVoids,
      overviewSvgWarnings,
      headerConsistent,
      headerGroups,
      headerTops,
      headerSizes,
      i18nOk,
      i18nMissingCount: i18nMissing.length,
      i18nMissingSample: i18nMissing.slice(0, 5),
      brandColor,
      brandOk,
      pickerOk,
      shots
    };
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
const baseUrl = /^https?:|^file:/i.test(opts.target)
  ? opts.target
  : pathToFileURL(resolve(opts.target)).href;
if (opts.offline && new URL(baseUrl).protocol !== 'file:') {
  console.error('--offline requires a local HTML file.');
  process.exit(1);
}

if (!opts.noShots) mkdirSync(opts.shotsDir, { recursive: true });

const jobs = [];
for (const theme of opts.themes) {
  for (const lang of opts.langs) {
    jobs.push({ theme, lang });
  }
}

const results = new Array(jobs.length);
const concurrency = Math.min(2, jobs.length || 1);
let nextJob = 0;
await Promise.all(Array.from({ length: concurrency }, async () => {
  while (true) {
    const idx = nextJob++;
    if (idx >= jobs.length) break;
    const { lang, theme } = jobs[idx];
    results[idx] = await verifyCombo(opts, baseUrl, lang, theme);
  }
}));

let failed = false;
for (const r of results) {
  if (
    r.runtimeErrors.length ||
    r.consoleErrors.length ||
    r.offlineRequests.length ||
    r.brokenImages.length ||
    r.overflows.length ||
    r.clippings.length ||
    r.overlaps.length ||
    r.darkModeViolations.length ||
    r.layoutVoids?.length ||
    !r.headerConsistent ||
    !r.languageOk ||
    !r.themeOk ||
    r.themeToggleOk === false ||
    !r.i18nOk ||
    r.i18nMissingCount > 0 ||
    r.brandOk === false ||
    !r.pickerOk
  ) {
    failed = true;
  }
}

console.log(JSON.stringify({ ok: !failed, target: baseUrl, results }, null, 2));
if (failed) process.exit(1);

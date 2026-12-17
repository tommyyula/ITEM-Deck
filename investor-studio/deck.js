/* ============================================================
   Keynote HTML Deck — Core Engine (v3)
   Zero-dependency 1920x1080 presentation runtime:
   - viewport scaling & modular x / x.y numbering
   - slide lifecycle (enter/leave/step/shortcut) + SMIL pause
   - 6-column static sprite Page Picker (O / G)
   - snake/lane process maps, stepper accordion & Coverflow stage
   ============================================================ */
(() => {
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const h = (tag, attrs = {}, html = '') => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v;
    else if (v != null) el.setAttribute(k, v);
  }
  if (html) el.innerHTML = html;
  return el;
};
const s = (tag, attrs = {}, html = '') => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (html) el.innerHTML = html;
  return el;
};

/* ================= ICONS ================= */
const ICONS = {
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18.1A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5"/>',
  sync: '<path d="M21 12a9 9 0 0 0-15.5-6.4L3 8m0-5v5h5M3 12a9 9 0 0 0 15.5 6.4L21 16m0 5v-5h-5"/>',
  chart: '<path d="M4 19h16M7 15v-4m5 4V7m5 8v-6"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Zm6-2v14m6-12v14"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  ai: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/>',
  box: '<path d="m12 2 9 4.5v11L12 22l-9-4.5v-11L12 2Zm0 9 9-4.5M12 11v11M12 11 3 6.5"/>',
  scan: '<path d="M4 7V5a1 1 0 0 1 1-1h2m10 0h2a1 1 0 0 1 1 1v2m0 10v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M4 12h16"/>',
  truck: '<path d="M10 17h4V5H2v12h3m10 0h2l3-4v-3h-5v7Zm-7.5 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm10 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3-10 2 2 4-4"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 6h3M1 9h3m-3 6h3"/>',
  sparkles: '<path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Zm6 12 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15ZM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6L5 16Z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>'
};
const icon = (name, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.box}</svg>`;

/* ================= ENGINE ================= */
const stage = $('#stage');
if (new URLSearchParams(location.search).get('still') === '1') {
  document.documentElement.classList.add('still');
}
const slides = $$('.slide');
const ids = slides.map(slide => slide.dataset.id || '');
let moduleNumber = 0;
let detailNumber = 0;
const pageNumbers = slides.map(slide => {
  const role = slide.dataset.pageRole;
  if (!role) return '';
  if (role !== 'detail') {
    moduleNumber += 1;
    detailNumber = 0;
  }
  const number = role === 'module' ? String(moduleNumber) : `${moduleNumber}.${++detailNumber}`;
  const eyebrow = $('.eyebrow', slide);
  if (eyebrow && !$('b', eyebrow)) eyebrow.prepend(h('b', {}, number));
  return number;
});

const pickerButton = $('#ovBtn');
const pagePicker = h('dialog', { id: 'pagePicker', 'aria-labelledby': 'pagePickerTitle' }, `
  <div class="page-picker-inner">
    <header class="page-picker-head">
      <div class="page-picker-caption"><h2 id="pagePickerTitle">页面总览</h2><p><span id="pagePickerCount"></span> <span>页</span></p></div>
      <button type="button" class="page-picker-close" id="pagePickerClose">关闭</button>
    </header>
    <div class="page-picker-list" id="pagePickerList"></div>
  </div>`);
stage.after(pagePicker);
if (pickerButton) {
  pickerButton.setAttribute('aria-haspopup', 'dialog');
  pickerButton.setAttribute('aria-controls', pagePicker.id);
  pickerButton.setAttribute('aria-expanded', 'false');
}

let cur = -1;
const hooks = {};

function fit() {
  const scale = Math.min(innerWidth / 1920, innerHeight / 1080);
  document.documentElement.style.setProperty('--s', scale);
}
addEventListener('resize', fit);
fit();
slides.forEach(slide => slide.setAttribute('aria-hidden', 'true'));

function go(n, direction = n < cur ? -1 : 1) {
  n = clamp(n, 0, slides.length - 1);
  if (n === cur) return;
  const previous = cur;
  cur = n;
  if (previous >= 0) {
    slides[previous].classList.remove('on');
    slides[previous].setAttribute('aria-hidden', 'true');
    hooks[ids[previous]]?.leave?.();
  }
  slides[n].classList.add('on');
  slides[n].setAttribute('aria-hidden', 'false');
  hooks[ids[n]]?.enter?.(direction);
  const pg = $('#pg');
  if (pg) pg.innerHTML = pageNumbers[n] ? `<b>${pageNumbers[n]}</b>` : '';
  const pgs = $('#pgs');
  if (pgs && !hooks[ids[n]]?.hasSteps) pgs.textContent = '';
  const prog = $('.progress i');
  if (prog) prog.style.width = `${(n + 1) / slides.length * 100}%`;
  stage.classList.toggle('chrome-hide', n === 0);
  history.replaceState(null, '', '#' + (n ? ids[n] : 1));
  window.onTurn(n, previous);
}
const goId = id => { const i = ids.indexOf(id); if (i >= 0) go(i); };
const nav = d => go(cur + d);

$('#prevBtn')?.addEventListener('click', () => nav(-1));
$('#nextBtn')?.addEventListener('click', () => nav(1));
$$('[data-go]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); goId(button.dataset.go); }));

/* ---------- page picker (6-col sprite) ---------- */
const previewColumns = 6;
const previewRows = Math.max(1, Math.ceil(slides.length / previewColumns));
pagePicker.style.setProperty('--preview-size', `${100 * previewColumns}% ${100 * previewRows}%`);
const pageChoices = slides.map((slide, index) => {
  const heading = $('h1,h2',slide) ?? $('h1, h2', slide);
  const parts = [...(heading?.childNodes ?? [])]
    .filter(node => node.nodeType === Node.TEXT_NODE)
    .map(node => node.textContent.trim()).filter(Boolean);
  const label = h('span', { class: 'page-picker-label' });
  if (parts.length > 1) {
    const section = h('span', { class: 'page-picker-section' });
    section.textContent = parts[0];
    label.append(section);
  }
  const name = h('span', { class: 'page-picker-name' });
  name.textContent = parts.at(-1) ?? heading?.textContent.trim() ?? slide.dataset.id;
  label.append(name);
  const column = index % previewColumns;
  const row = Math.floor(index / previewColumns);
  const posX = previewColumns > 1 ? 100 * column / (previewColumns - 1) : 0;
  const posY = previewRows > 1 ? 100 * row / (previewRows - 1) : 0;
  const preview = h('span', {
    class: 'page-picker-preview', 'aria-hidden': 'true',
    style: `--preview-position:${posX}% ${posY}%`
  });
  const summary = h('span', { class: 'page-picker-summary' });
  if (pageNumbers[index]) summary.append(h('span', { class: 'page-picker-number' }, pageNumbers[index]));
  summary.append(label);
  const button = h('button', { class: 'page-picker-item', type: 'button', 'data-page': index });
  button.append(preview, summary);
  button.onclick = () => closePagePicker(index);
  return button;
});
$('#pagePickerList')?.append(...pageChoices);
const countEl = $('#pagePickerCount');
if (countEl) countEl.textContent = slides.length;

function openPagePicker() {
  if (cur < 0 || pagePicker.open) return;
  const current = pageChoices[cur];
  $('[aria-current="page"]', pagePicker)?.removeAttribute('aria-current');
  current.setAttribute('aria-current', 'page');
  pagePicker.showModal();
  stage.hidden = true;
  pickerButton?.setAttribute('aria-expanded', 'true');
  current.focus({ preventScroll: true });
  current.scrollIntoView({ block: 'nearest' });
}

function closePagePicker(page = cur) {
  if (!pagePicker.open) return;
  stage.hidden = false;
  go(page, 1);
  pickerButton?.setAttribute('aria-expanded', 'false');
  pagePicker.close();
  slides[page].focus({preventScroll:true});
}

if (pickerButton) pickerButton.onclick = openPagePicker;
$('#pagePickerClose')?.addEventListener('click', () => closePagePicker());
pagePicker.addEventListener('cancel', event => { event.preventDefault(); closePagePicker(); });

/* ---------- keyboard & touch ---------- */
addEventListener('keydown', event => {
  const openModal = $$('dialog[open]').some(d => d !== pagePicker);
  if (openModal || event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.target.closest?.('input, textarea, select')) return;
  const key = event.key;
  const pickerShortcut = key === 'o' || key === 'O' || key === 'g';
  if (pagePicker.open) {
    if (pickerShortcut) { event.preventDefault(); closePagePicker(); }
    return;
  }
  if ((key === ' ' || key === 'Enter') && event.target.closest?.('button, summary, a[href]')) return;
  if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(key)) { event.preventDefault(); nav(1); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(key)) { event.preventDefault(); nav(-1); }
  else if (key === 'Home') go(0);
  else if (key === 'End') go(slides.length - 1);
  else if (pickerShortcut) { event.preventDefault(); openPagePicker(); }
  else if (key === 'd' || key === 'D') window.DeckTheme?.toggle();
  else if (key === 'f' || key === 'F') {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  } else {
    hooks[ids[cur]]?.shortcut?.(event);
  }
});

let touchStart = null;
addEventListener('touchstart', event => {
  touchStart = $$('dialog[open]').length || event.target.closest('input,button,select') ? null : event.touches[0];
}, { passive: true });
addEventListener('touchend', event => {
  if (touchStart == null) return;
  if(event.target.closest(".frame") && event.target.closest(".frame").scrollWidth > event.target.closest(".frame").clientWidth+3){touchStart=null;return;}
  const delta = event.changedTouches[0].clientX - touchStart.clientX;
  if(Math.abs(event.changedTouches[0].clientY - touchStart.clientY) > Math.abs(delta)) {touchStart=null;return;}
  touchStart = null;
  if (!$$('dialog[open]').length && Math.abs(delta) > 60) nav(delta < 0 ? 1 : -1);
});

const hint = $('#hint');
if (hint) setTimeout(() => { hint.style.opacity = 0; }, 6500);

/* ---------- offscreen SMIL animation pause ---------- */
const SMIL = 'animate,animateMotion,animateTransform,set';
const holdSmil = slide => {
  const showing = slide.classList.contains('on');
  for (const svg of slide.querySelectorAll('svg')) {
    if (svg.ownerSVGElement || !svg.querySelector(SMIL)) continue;
    if (showing) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }
};
const smilWatch = new MutationObserver(changes => { for (const c of changes) holdSmil(c.target); });
slides.forEach(slide => {
  holdSmil(slide);
  smilWatch.observe(slide, { attributes: true, attributeFilter: ['class'] });
});

/* ================= TEMPLATES ================= */
const SW = 1000;

const state = () => ({ cur, id: ids[cur] || '', total: slides.length, hasSteps: Boolean(hooks[ids[cur]]?.hasSteps) });
const step = d => Boolean(hooks[ids[cur]]?.step?.(d));
window.DECK = { $, $$, h, s, clamp, icon, ICONS, hooks, slides, go, goId, nav, state, step, openPagePicker };

/* ================= BOOT ================= */
const boot = () => {
  const key = location.hash.slice(1);
  const n = ids.includes(key) ? ids.indexOf(key)+1 : parseInt(key,10);
  go(Number.isFinite(n) && n >= 1 && n <= slides.length ? n - 1 : 0, 1);
};
addEventListener('hashchange', boot);
boot();
})();

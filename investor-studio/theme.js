/* ============================================================
   Theme toggle (light <-> dark) with View Transitions reveal.
   Load conditionally when dark/light toggle is enabled.
   ============================================================ */
(() => {
'use strict';

const STORE = STORE_LANG+'.theme';
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const current = () => root.dataset.theme === 'dark' ? 'dark' : 'light';
const zh = () => !/^en/i.test(root.lang);

let button;
function label() {
  if (!button) return;
  const dark = current() === 'dark';
  button.setAttribute('aria-pressed', String(dark));
  if (root.lang==='ja'){button.setAttribute('aria-label',dark?'ライトモード':'ダークモード');return;}
  button.setAttribute('aria-label', zh() ? (dark ? '切换为浅色模式' : '切换为深色模式') : (dark ? 'Switch to light mode' : 'Switch to dark mode'));
}

function apply(theme) {
  if (theme === 'dark') root.dataset.theme = 'dark';
  else delete root.dataset.theme;
  label();
  document.dispatchEvent(new CustomEvent('deck-theme', { detail: { theme } }));
}

function set(theme, origin) {
  theme = theme === 'dark' ? 'dark' : 'light';
  if (theme === current()) return;
  try { localStorage.setItem(STORE, theme); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has('theme')) {
    url.searchParams.set('theme', theme);
    history.replaceState(history.state, '', url);
  }

  if (!document.startViewTransition || reduced.matches || document.hidden) {
    apply(theme);
    return;
  }
  const box = origin?.getBoundingClientRect?.();
  const x = box ? box.left + box.width / 2 : innerWidth / 2;
  const y = box ? box.top + box.height / 2 : innerHeight / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('theme-switching');
  const transition = document.startViewTransition(() => apply(theme));
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 620, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
    );
  }).catch(() => {});
  transition.finished.finally(() => root.classList.remove('theme-switching'));
}

const toggle = origin => set(current() === 'dark' ? 'light' : 'dark', origin);

(function mount() {
  const pager = document.querySelector('.chrome .pager');
  if (!pager) return;
  button = document.createElement('button');
  button.type = 'button';
  button.className = 'navbtn theme-tg';
  button.id = 'themeBtn';
  button.dataset.i18n = 'skip';
  button.innerHTML = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
    <mask id="themeMoon"><rect width="24" height="24" fill="#fff"/><circle class="theme-bite" cx="24" cy="4" r="7" fill="#000"/></mask>
    <circle class="theme-core" cx="12" cy="12" r="4.4" mask="url(#themeMoon)"/>
    <g class="theme-rays"><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.35 5.35l1.5 1.5M17.15 17.15l1.5 1.5M5.35 18.65l1.5-1.5M17.15 6.85l1.5-1.5"/></g>
  </svg>`;
  button.addEventListener('click', event => { event.stopPropagation(); toggle(button); });
  const langBtn = pager.querySelector('#langBtn');
  if (langBtn) pager.insertBefore(button, langBtn);
  else pager.appendChild(button);
  label();
  new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();

window.DeckTheme = {
  get theme() { return current(); },
  get dark() { return current() === 'dark'; },
  set, toggle
};
})();

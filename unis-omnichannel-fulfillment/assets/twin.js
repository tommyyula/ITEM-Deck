/* ============================================================
   Closing slide backdrop — a still line drawing of a real
   twin-building site (layout and inventory snapshot; the caption
   gives the pallet count only as a rounded-down floor, no customer identifiers), full-bleed behind the copy.

   It is one pre-rendered image: nothing is drawn or animated by
   script here, and the deck loads no 3D code. The image comes from
   tools/twin/ (scene.js draws it, render.mjs saves it); its opacity
   and the fade behind the headline are part of the image.
   The fade-in on entering the slide is in assets/twin.css.
   ============================================================ */
(() => {
'use strict';
const slide = document.querySelector('[data-id=end]');
if (!slide) return;

const img = document.createElement('img');
img.className = 'twin-bg';
img.alt = '';
img.decoding = 'async';
img.setAttribute('aria-hidden', 'true');
img.setAttribute('fetchpriority', 'low');
img.srcset = 'assets/twin-1920.webp 1x, assets/twin-2880.webp 1.5x';
img.src = 'assets/twin-1920.webp';
slide.prepend(img);

// rounded-down pallet count: keep in step with tools/build-twin.py (floor check) and the dictionary in i18n.js
const note = document.createElement('p');
note.className = 'twin-note';
note.textContent = '背景：某消费电子客户双子仓库存快照 · 1.6 万+ 托';
slide.appendChild(note);
})();

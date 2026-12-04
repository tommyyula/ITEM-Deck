/* ISO — isometric line-art engine for the deck.
   World axes: x → screen right-down, y → screen left-down, z → up.
   Boxes are depth-sorted (separating axis + topological sort) and emitted as SVG strings.
   Draw-in classes: .f = face (stroke draws, fill fades in), .d = detail line, .fz = fade only. */
(() => {
'use strict';
const C = Math.cos(Math.PI / 6), E = 1e-6;
const BR = '#753BBD', INK = '#1D1D1F';
const TONE = {
  ink:   { s: INK, t: '#FFFFFF', l: '#F4F4F6', r: '#E7E7EB' },
  soft:  { s: '#8E8E93', t: '#FFFFFF', l: '#F7F7F9', r: '#EFEFF2' },
  brand: { s: BR, t: '#FBF8FE', l: '#EEE5F9', r: '#E0D0F4' },
  solid: { s: '#5E2E9A', t: '#8A55CC', l: '#753BBD', r: '#63309F' },
  dark:  { s: INK, t: '#6E6E73', l: '#48484A', r: '#363638' },
  gray:  { s: INK, t: '#ECECEF', l: '#DEDEE3', r: '#D1D1D7' },
  mid:   { s: INK, t: '#B4B4BA', l: '#9D9DA3', r: '#8A8A90' },
  glass: { s: BR, t: 'rgba(247,243,253,.86)', l: 'rgba(234,225,246,.9)', r: 'rgba(214,197,238,.9)' }
};
const r1 = v => Math.round(v * 10) / 10;

/* -1: a drawn before b, 1: after, 0: no constraint */
function order(a, b) {
  if (a[3] <= b[0] + E) return -1; if (b[3] <= a[0] + E) return 1;
  if (a[4] <= b[1] + E) return -1; if (b[4] <= a[1] + E) return 1;
  if (a[5] <= b[2] + E) return -1; if (b[5] <= a[2] + E) return 1;
  return 0;
}

function Scene(k) {
  const items = [], extra = [];
  let ctx = {};
  const P = (x, y, z = 0) => [(x - y) * C * k, (x + y) * .5 * k - z * k];
  const d = (pts, close) => pts.map((p, i) => { const q = P(...p); return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join('') + (close ? 'Z' : '');
  const H = {
    k, P, d,
    ln: (pts, o = {}) => `<path class="d" d="${d(pts, o.close)}" fill="none" stroke="${o.s || INK}" stroke-width="${o.sw || .7}"${o.op ? ` stroke-opacity="${o.op}"` : ''} stroke-linecap="round" pathLength="1"/>`,
    poly: (pts, fill, o = {}) => `<path class="f" d="${d(pts, true)}" fill="${fill}" stroke="${o.s || INK}" stroke-width="${o.sw || .7}" stroke-linejoin="round" pathLength="1"/>`,
    circ: (c, rad, ax, n = 30) => {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const t = i / n * Math.PI * 2, a = Math.cos(t) * rad, b = Math.sin(t) * rad;
        pts.push(ax === 'x' ? [c[0], c[1] + a, c[2] + b] : ax === 'y' ? [c[0] + a, c[1], c[2] + b] : [c[0] + a, c[1] + b, c[2]]);
      }
      return pts;
    },
    /* text painted on plane z, reading along +x */
    text: (x, y, z, str, size, o = {}) => {
      const [ex, ey] = P(x, y, z);
      return `<text class="fz" transform="matrix(${r1(C * k * 100) / 100} ${r1(k * 50) / 100} ${r1(-C * k * 100) / 100} ${r1(k * 50) / 100} ${r1(ex)} ${r1(ey)})" font-size="${size}" font-weight="${o.w || 600}" fill="${o.fill || INK}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''} style="letter-spacing:${o.ls || 0}">${str}</text>`;
    }
  };
  function add(b, svg, o = {}) {
    const cs = [];
    for (const x of [b[0], b[3]]) for (const y of [b[1], b[4]]) for (const z of [b[2], b[5]]) cs.push(P(x, y, z));
    const xs = cs.map(c => c[0]), ys = cs.map(c => c[1]);
    items.push({ b, svg, layer: o.layer ?? ctx.layer ?? 1, cls: [ctx.cls, o.cls].filter(Boolean).join(' '), vars: (ctx.vars || '') + (o.vars || ''), bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], i: items.length });
  }
  function box(x, y, z, w, dd, h, o = {}) {
    const t = typeof o.tone === 'object' ? o.tone : TONE[o.tone || 'ink'];
    const st = { s: t.s, sw: o.sw || .9 }, X = x + w, Y = y + dd, Z = z + h;
    let s = '';
    if (!o.ghost) {
      if (h > 0 && dd > 0) s += H.poly([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]], t.r, st);
      if (h > 0 && w > 0) s += H.poly([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], t.l, st);
      if (w > 0 && dd > 0) s += H.poly([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], t.t, st);
    }
    if (o.deco) s += o.deco(H, { x, y, z, X, Y, Z, w, d: dd, h, t });
    add([x, y, z, X, Y, Z], s, o);
  }
  /* free-form item with explicit world bounds */
  const raw = (b, svg, o) => add(b, svg, o);
  /* unsorted screen-space overlay (pins, links) */
  const over = svg => extra.push(svg);
  /* everything added inside fn shares cls / css vars / layer (used for step states and motion offsets) */
  const group = (o, fn) => {
    const prev = ctx;
    ctx = { cls: [prev.cls, o.cls].filter(Boolean).join(' '), vars: (prev.vars || '') + (o.vars || ''), layer: o.layer ?? prev.layer };
    try { fn(); } finally { ctx = prev; }
  };
  /* css translate (svg units) equal to a world-space offset — for slide-in motion */
  const off = (dx, dy = 0, dz = 0) => { const a = P(dx, dy, dz), b = P(0, 0, 0); return `--sx:${r1(a[0] - b[0])}px;--sy:${r1(a[1] - b[1])}px;`; };

  function render(o = {}) {
    const t0 = o.t0 ?? .1, span = o.span ?? 1.4, pad = o.pad ?? 12;
    const layers = [...new Set(items.map(i => i.layer))].sort((a, b) => a - b);
    const seq = [];
    for (const L of layers) {
      const arr = items.filter(i => i.layer === L), N = arr.length;
      const adj = arr.map(() => []), indeg = new Array(N).fill(0);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = arr[i], b = arr[j];
        if (a.bb[2] <= b.bb[0] || b.bb[2] <= a.bb[0] || a.bb[3] <= b.bb[1] || b.bb[3] <= a.bb[1]) continue;
        const r = order(a.b, b.b);
        if (r < 0) { adj[i].push(j); indeg[j]++; } else if (r > 0) { adj[j].push(i); indeg[i]++; }
      }
      const key = i => { const b = arr[i].b; return b[0] + b[3] + b[1] + b[4] + (b[2] + b[5]) * .5; };
      const done = new Array(N).fill(false);
      for (let n = 0; n < N; n++) {
        let pick = -1;
        for (let i = 0; i < N; i++) if (!done[i] && !indeg[i] && (pick < 0 || key(i) < key(pick) - E || (Math.abs(key(i) - key(pick)) <= E && arr[i].i < arr[pick].i))) pick = i;
        if (pick < 0) for (let i = 0; i < N; i++) if (!done[i] && (pick < 0 || key(i) < key(pick))) pick = i; // cycle fallback
        done[pick] = true; adj[pick].forEach(j => indeg[j]--); seq.push(arr[pick]);
      }
    }
    const M = Math.max(1, seq.length - 1);
    let html = '', cur = null;
    seq.forEach((it, n) => {
      if (it.layer !== cur) { if (cur !== null) html += '</g>'; html += `<g class="L L${String(it.layer).replace('.', '_')}">`; cur = it.layer; }
      html += `<g${it.cls ? ` class="${it.cls}"` : ''} style="--d:${(t0 + n / M * span).toFixed(2)}s;${it.vars}">${it.svg}</g>`;
    });
    if (cur !== null) html += '</g>';
    html += extra.join('');
    const bx = items.map(i => i.bb);
    let vb = o.vb || [Math.min(...bx.map(b => b[0])) - pad, Math.min(...bx.map(b => b[1])) - pad, 0, 0];
    if (!o.vb) { vb[2] = Math.max(...bx.map(b => b[2])) + pad - vb[0]; vb[3] = Math.max(...bx.map(b => b[3])) + pad - vb[1]; }
    /* fit: centre the drawing in a W×H box so that 1 svg unit = 1 css px of a W×H container */
    if (o.fit) { const [W, Hh] = o.fit, sh = o.shift || [0, 0]; vb = [vb[0] + vb[2] / 2 - W / 2 - sh[0], vb[1] + vb[3] / 2 - Hh / 2 - sh[1], W, Hh]; }
    vb = vb.map(r1);
    const at = (x, y, z = 0) => { const p = P(x, y, z); return [r1(p[0] - vb[0]), r1(p[1] - vb[1])]; };
    return { html, vb, at };
  }
  return { k, P, H, box, raw, over, group, off, render, d };
}

/* ---------------- objects (kept deliberately simple: silhouettes, few details) ---------------- */
function wheel(S, c, rad, ax, o = {}) {
  const b = ax === 'y' ? [c[0] - rad, c[1], c[2] - rad, c[0] + rad, c[1] + .02, c[2] + rad] : [c[0], c[1] - rad, c[2] - rad, c[0] + .02, c[1] + rad, c[2] + rad];
  const { H } = S;
  S.raw(b, H.poly(H.circ(c, rad, ax), '#2C2C2E', { sw: .6 }) + H.poly(H.circ(c, rad * .45, ax, 20), '#D1D1D6', { sw: .4 }), o);
}

function pallet(S, x, y, z = 0, o = {}) {
  const w = o.w || 1.2, d = o.d || 1, bh = .12, lh = o.lh ?? .8, tone = o.tone || 'ink';
  S.box(x, y, z, w, d, bh, { tone: 'soft', sw: .7, cls: o.cls, layer: o.layer });
  if (lh > 0) S.box(x + .05, y + .05, z + bh, w - .1, d - .1, lh, {
    tone, cls: o.cls, layer: o.layer, sw: o.sw || .9,
    deco: o.label ? (H, b) => (o.label === 'toggle' ? '<g class="lbl">' : '<g>') + H.poly([[b.X - .36, b.Y, b.z + .1], [b.X - .1, b.Y, b.z + .1], [b.X - .1, b.Y, b.z + .3], [b.X - .36, b.Y, b.z + .3]], '#fff', { s: BR, sw: .6 }) + '</g>' : null
  });
  return z + bh + lh;
}

function rack(S, x, y, bays, o = {}) {
  const bw = 2.7, d = 1.1, h = o.h || 4.1, up = .1, lv = o.levels || [0, 1.4, 2.8];
  for (let i = 0; i <= bays; i++) {
    const xi = x + i * bw;
    S.box(xi, y, 0, up, up, h, { tone: 'ink', sw: .7 });
    S.box(xi, y + d - up, 0, up, up, h, { tone: 'ink', sw: .7 });
  }
  for (let i = 0; i < bays; i++) {
    const xi = x + i * bw + up, w = bw - up;
    lv.forEach((z, li) => {
      if (z > 0) {
        S.box(xi, y, z - .12, w, .08, .12, { tone: o.beam || 'soft', sw: .6 });
        S.box(xi, y + d - .08, z - .12, w, .08, .12, { tone: o.beam || 'soft', sw: .6 });
      }
      [0, 1].forEach(sl => { const t = o.fill ? o.fill(i, li, sl) : 'ink'; if (t) pallet(S, xi + .1 + sl * 1.3, y + .05, z, { tone: t, lh: .78 }); });
    });
  }
}

/* forklift facing +x. o.lift = fork height, o.load = tone of carried pallet */
function forklift(S, x, y, o = {}) {
  const L = o.lift ?? .3, c = o.cls;
  const B = (a, b, z, w, d, h, t) => S.box(x + a, y + b, z, w, d, h, { tone: t, sw: .7, cls: c });
  B(-.3, .1, .2, .3, .75, .72, 'dark');                      // counterweight
  B(0, .05, .2, 1.25, .85, .6, o.body || 'brand');            // chassis
  B(.3, .3, .8, .36, .36, .3, 'dark');                        // seat
  for (const [px, py] of [[.02, .1], [.02, .78], [.98, .1], [.98, .78]]) B(px, py, .8, .06, .06, 1.22, 'ink');
  B(-.02, .07, 2.02, 1.12, .83, .06, 'ink');                  // overhead guard
  const mh = Math.max(2.3, L + 1.1);                          // mast extends with a raised load
  B(1.28, .14, .08, .1, .1, mh, 'dark'); B(1.28, .72, .08, .1, .1, mh, 'dark');     // mast
  B(1.38, .12, L, .06, .78, .55, 'dark');                     // carriage
  B(1.44, .2, L, 1.12, .12, .05, 'dark'); B(1.44, .66, L, 1.12, .12, .05, 'dark');   // forks
  wheel(S, [x + .18, y + .92, .24], .24, 'y', { cls: c }); wheel(S, [x + 1.05, y + .92, .26], .26, 'y', { cls: c });
  if (o.load) pallet(S, x + 1.5, y - .02, L + .05, { tone: o.load, w: 1.1, d: .94, lh: .72, cls: c, label: o.label });
}

/* tractor-trailer, trailer floor at z = 0, ground at z = o.g.
   ax 'x': rear at x, body along +x.  ax '-x': rear at x facing +x (open rear visible), body along -x.  ax 'y': rear at y, body along +y. */
function truck(S, x, y, ax, o = {}) {
  const L = o.L || 5.6, W = 2.5, g = o.g ?? -1.1, c = o.cls, cab = o.cab !== false;
  const Wp = (u, v, z) => ax === 'x' ? [x + u, y + v, z] : ax === '-x' ? [x - u, y + v, z] : ax === '-y' ? [x + v, y - u, z] : [x + v, y + u, z];
  const B = (u, v, z, lu, lv, h, t, deco, sw = .8) => {
    const o2 = { tone: t, sw, cls: c, deco };
    if (ax === 'x') S.box(x + u, y + v, z, lu, lv, h, o2);
    else if (ax === '-x') S.box(x - u - lu, y + v, z, lu, lv, h, o2);
    else if (ax === '-y') S.box(x + v, y - u - lu, z, lv, lu, h, o2);
    else S.box(x + v, y + u, z, lv, lu, h, o2);
  };
  const nax = ax === 'y' || ax === '-y' ? 'x' : 'y', wr = .44, wz = g + wr, front = ax === 'x' || ax === 'y';
  B(.3, .35, -.25, L - .2, W - .7, .25, 'dark', null, .6);                            // chassis rail
  B(0, 0, 0, L, W, 2.6, 'ink', H => {
    const sd = (u, z) => Wp(u, W, z);
    let s = H.ln([sd(.35, .45), sd(L - .35, .45)], { s: BR, sw: 1.6 });
    if (!front && o.open !== false) { const rr = (v, z) => Wp(0, v, z); s += H.poly([rr(.14, .06), rr(W - .14, .06), rr(W - .14, 2.48), rr(.14, 2.48)], '#2C2C2E', { sw: .6 }); }
    return s;
  }, .9);
  B(L - 1.25, .45, g, .08, .08, -g, 'dark', null, .5); B(L - 1.25, W - .53, g, .08, .08, -g, 'dark', null, .5);   // landing gear
  for (const u of [.85, 1.9]) wheel(S, Wp(u, W + .02, wz), wr, nax, { cls: c });
  if (!cab) return;
  const cu = L + .3;
  B(cu, .1, g + .4, 1.5, W - .2, 2.25 - g - .4, 'ink', H => {
    const sd = (u, z) => Wp(u, W - .1, z), fr = (v, z) => Wp(cu + 1.5, v, z);
    return H.poly([sd(cu + .62, 1.05), sd(cu + 1.38, 1.05), sd(cu + 1.38, 1.85), sd(cu + .62, 1.85)], '#3A3A3C', { sw: .5 })
      + (front ? H.poly([fr(.35, 1.05), fr(W - .45, 1.05), fr(W - .45, 1.85), fr(.35, 1.85)], '#3A3A3C', { sw: .5 }) : '');
  }, .9);
  B(cu + 1.5, .2, g + .4, .85, W - .4, .8 - g - .4, 'ink', null, .9);
  for (const u of [cu + .65, cu + 2.0]) wheel(S, Wp(u, W + .02, wz), wr, nax, { cls: c });
}

/* gate booth with a window band and a thin roof */
function booth(S, x, y, z, o = {}) {
  S.box(x, y, z, 1.3, 1.2, 2.1, { tone: 'ink', sw: .8, deco: (H, b) => H.poly([[b.x + .15, b.Y, z + 1.1], [b.X - .15, b.Y, z + 1.1], [b.X - .15, b.Y, z + 1.75], [b.x + .15, b.Y, z + 1.75]], '#3A3A3C', { sw: .5 }) + H.poly([[b.X, b.y + .15, z + 1.1], [b.X, b.Y - .15, z + 1.1], [b.X, b.Y - .15, z + 1.75], [b.X, b.y + .15, z + 1.75]], '#3A3A3C', { sw: .5 }) });
  S.box(x - .12, y - .12, z + 2.1, 1.54, 1.44, .1, { tone: o.roof || 'brand', sw: .7 });
}

window.ISO = { Scene, TONE, pallet, rack, forklift, truck, wheel, booth, C };
})();

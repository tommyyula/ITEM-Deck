/* ILLUS — isometric illustrations for the cover and the overview cards (built on ISO). */
(() => {
'use strict';
const { Scene, pallet, rack, forklift, truck, booth } = window.ISO, ISO = window.ISO;
const BR = '#753BBD', SOFT = '#C7C7CC';
const r1 = v => Math.round(v * 10) / 10;

/* world polyline on plane z → screen path with rounded corners */
function route(S, pts, z = 0, r = .7) {
  const p = (x, y) => S.P(x, y, z).map(r1).join(' ');
  let d = 'M' + p(...pts[0]);
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), rr = Math.min(r, l1 / 2, l2 / 2);
    d += ' L' + p(b[0] - (b[0] - a[0]) / l1 * rr, b[1] - (b[1] - a[1]) / l1 * rr) + ' Q' + p(...b) + ' ' + p(b[0] + (c[0] - b[0]) / l2 * rr, b[1] + (c[1] - b[1]) / l2 * rr);
  }
  return d + ' L' + p(...pts[pts.length - 1]);
}
/* floor marking: dashed rectangle with optional tint */
function zone(S, x0, y0, x1, y1, o = {}) {
  const d = S.d([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], true);
  S.raw([x0, y0, 0, x1, y1, 0], `<path class="fz" d="${d}" fill="${o.fill || 'none'}" stroke="${o.s || SOFT}" stroke-width="${o.sw || 1}" stroke-dasharray="${o.dash || '5 4'}"/>`, { layer: .5 });
}
const floorText = (S, x, y, str, size, o = {}) => S.raw([x, y, 0, x, y, 0], S.H.text(x, y, 0, str, size, o), { layer: .5 });
/* slab with a light floor grid */
function slab(S, w, d, t, o = {}) {
  S.box(0, 0, -t, w, d, t, {
    tone: 'ink', sw: .9, layer: 0, deco: H => {
      let s = '';
      const g = o.grid || 2, st = { s: '#ECECF0', sw: .5 };
      for (let x = g; x < w - .01; x += g) s += H.ln([[x, 0, 0], [x, d, 0]], st);
      for (let y = g; y < d - .01; y += g) s += H.ln([[0, y, 0], [w, y, 0]], st);
      return s + (o.deco ? o.deco(H) : '');
    }
  });
}
/* back wall along y = 0 with one continuous clerestory band */
function backWall(S, x0, x1, h) {
  S.box(x0, -.3, 0, x1 - x0, .3, h, {
    tone: { s: '#1D1D1F', t: '#FFFFFF', l: '#F8F8FA', r: '#EFEFF2' }, sw: .9,
    deco: H => H.poly([[x0 + .4, 0, h - .9], [x1 - .4, 0, h - .9], [x1 - .4, 0, h - .5], [x0 + .4, 0, h - .5]], '#F4F0FA', { s: '#A1A1A6', sw: .5 })
  });
}

/* ================= COVER ================= */
function cover() {
  const S = Scene(26), H = S.H, g = -1.1;
  // yard stripes
  const yard = (pts) => S.raw([Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), g, Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1])), g], `<path class="fz" d="${S.d(pts.map(p => [p[0], p[1], g]))}" fill="none" stroke="#D8D8DD" stroke-width=".9"/>`, { layer: 0 });
  yard([[-8.7, 7.7], [-.2, 7.7]]); yard([[-8.7, 11.0], [-.2, 11.0]]);
  yard([[20.2, 7.75], [29.6, 7.75]]); yard([[20.2, 10.9], [29.6, 10.9]]);
  slab(S, 20, 13, 1.1, {
    deco: H => {
      let s = '';
      for (const y of [7.85, 10.65]) s += H.poly([[20, y, -.6], [20, y + .22, -.6], [20, y + .22, -.18], [20, y, -.18]], '#3A3A3C', { sw: .4 });
      s += H.ln([[20, 8.1, 0], [20, 10.55, 0]], { s: BR, sw: 2 });
      return s;
    }
  });
  backWall(S, 0, 20, 4.8);
  // racks along back wall
  rack(S, 2.4, .45, 5, { fill: (i, li, sl) => ((i * 5 + li * 3 + sl * 2) % 7 === 3 ? null : 'ink') });
  // inbound trailer docked at the left edge (rear visible, doors open)
  truck(S, 0, 8.2, '-x', { L: 5.6 });
  S.box(0, 8.45, 0, 1.0, 2.0, .03, { tone: 'ink', sw: .6 });
  // receiving
  zone(S, 1.0, 11.0, 6.0, 12.85);
  floorText(S, 1.3, 12.75, '收货区', .48, { fill: '#8E8E93', w: 500 });
  pallet(S, 1.4, 11.2); pallet(S, 2.8, 11.2, 0, { lh: .55 }); pallet(S, 4.3, 11.2, 0, { label: true });
  pallet(S, .15, 8.95, .03, { tone: 'brand', label: true });
  // zones A / B
  zone(S, 6.6, 2.7, 12.8, 6.6, { s: BR, fill: 'rgba(117,59,189,.045)' });
  floorText(S, 6.85, 6.35, '库区 A', .55, { fill: BR });
  [[6.9, 3.0, 2], [8.3, 3.0, 2], [9.7, 3.0, 1], [11.1, 3.0, 2], [6.9, 4.6, 1], [8.3, 4.6, 2], [11.1, 4.6, 1]].forEach(([x, y, n]) => { let z = 0; for (let i = 0; i < n; i++) z = pallet(S, x, y, z, { tone: 'brand' }); });
  zone(S, 6.6, 9.6, 12.8, 12.8);
  floorText(S, 6.85, 10.15, '库区 B', .55, { fill: '#6E6E73' });
  [[9.7, 10.35, 1], [11.1, 10.35, 1], [6.9, 11.65, 2], [8.3, 11.65, 1], [9.7, 11.65, 2], [11.1, 11.65, 2]].forEach(([x, y, n]) => { let z = 0; for (let i = 0; i < n; i++) z = pallet(S, x, y, z); });
  // staging lanes
  [14.0, 15.6, 17.2].forEach((x, li) => {
    zone(S, x, 2.5, x + 1.4, 6.6, { s: BR, dash: '3 3', sw: .9 });
    (li === 1 ? [2.8, 4.1] : [2.8, 4.1, 5.4]).forEach(y => pallet(S, x + .1, y, 0, { label: true }));
  });
  // forklift + outbound
  forklift(S, 16.25, 8.86, { load: 'brand', lift: .35, label: true });
  S.box(19.1, 8.33, 0, .9, 2.0, .03, { tone: 'ink', sw: .6 });
  truck(S, 20, 8.08, 'x', { L: 5.6 });
  // flow on the floor
  const flow = route(S, [[.5, 9.45], [5.0, 9.45], [5.0, 7.95], [15.4, 7.95], [15.4, 9.33], [19.95, 9.33]], 0, .8);
  S.raw([0, 7.9, 0, 20, 9.5, 0], `<path class="fz" d="${flow}" fill="none" stroke="#D1D1D6" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/><path class="fp" d="${flow}" fill="none" stroke="${BR}" stroke-width="3" stroke-linecap="round" pathLength="1"/>
    <g class="tok" opacity="0"><set attributeName="opacity" to="1" begin="3.2s"/><ellipse rx="${r1(.42 * 26 * 1.2247)}" ry="${r1(.42 * 26 * .7071)}" fill="${BR}" opacity=".18"><animate attributeName="opacity" values=".28;0;.28" dur="1.6s" repeatCount="indefinite"/></ellipse><ellipse rx="${r1(.2 * 26 * 1.2247)}" ry="${r1(.2 * 26 * .7071)}" fill="${BR}"/>
      <animateMotion dur="7.5s" begin="3.2s" repeatCount="indefinite" path="${flow}" keyPoints="0;1;1" keyTimes="0;.88;1" calcMode="linear"/></g>`, { layer: .6 });
  // data layer (floating) — customer systems
  const dz = 7.2;
  S.box(10.6, -4.6, dz, 7.6, 4.4, .12, {
    tone: 'glass', sw: .9, layer: 8, deco: H => {
      let s = '';
      for (let x = 11.6; x < 18.1; x += 1) s += H.ln([[x, -4.6, dz + .12], [x, -.2, dz + .12]], { s: BR, sw: .4, op: .25 });
      for (let y = -3.6; y < -.2; y += 1) s += H.ln([[10.6, y, dz + .12], [18.2, y, dz + .12]], { s: BR, sw: .4, op: .25 });
      return s;
    }
  });
  [[11.3, -3.9, 'EDI 944'], [13.7, -3.9, 'EDI 754'], [16.1, -3.9, 'EDI 945']].forEach(([x, y, t], i) => {
    S.box(x, y, dz + .12, 1.7, 1.25, .1, {
      tone: i === 1 ? 'brand' : 'ink', sw: .8, layer: 8, deco: H => {
        let s = ''; const z = dz + .22;
        for (let j = 0; j < 3; j++) s += H.ln([[x + .25, y + .32 + j * .27, z], [x + (j === 2 ? .9 : 1.4), y + .32 + j * .27, z]], { sw: .6, op: .55, s: i === 1 ? BR : '#1D1D1F' });
        return s;
      }
    });
  });
  // pins
  const pins = [
    { n: '01', t: '入库', at: [-2.8, 9.45, 2.6], h: 46, side: 'l' },
    { n: '02', t: '智能上架', at: [9.75, 7.95, 0], h: 150, side: 'r' },
    { n: '03', t: '按约备货', at: [16.3, 4.7, .95], h: 64, side: 'r' },
    { n: '04', t: '整托直装', at: [16.85, 9.33, 2.08], h: 58, side: 'r' },
    { n: '05', t: '出库交接', at: [23.2, 9.33, 2.6], h: 46, side: 'r' },
    { n: '06', t: '数据回传', at: [14.4, -2.4, dz + .12], h: 40, side: 'r' }
  ];
  const html = S.render({ t0: .1, span: 1.5, pad: 16 });
  const scr = pins.map(p => S.P(...p.at));
  // data links: receipts / appointments / shipments rise to the data layer
  const tgt = [S.P(12.15, -2.65, dz), S.P(14.55, -2.65, dz), S.P(16.95, -2.65, dz)];
  const links = [[0, 0], [2, 1], [4, 2]].map(([pi, ti], i) => {
    const [ax, ay] = scr[pi], [bx, by] = tgt[ti];
    return `<path class="lk" style="--d:${(2.6 + i * .25).toFixed(2)}s" d="M${r1(ax)} ${r1(ay - 6)} C${r1(ax)} ${r1(ay - 160)} ${r1(bx)} ${r1(by + 160)} ${r1(bx)} ${r1(by + 4)}" fill="none" stroke="${BR}" stroke-width="1.2" stroke-dasharray="3 5" stroke-linecap="round"/>`;
  }).join('');
  const pinsHtml = pins.map((p, i) => {
    const [x, y] = scr[i], w = 30 + p.t.length * 17 + 16, top = -p.h;
    const lx = p.side === 'l' ? -w + 15 : -15;
    return `<g class="pin" style="--d:${(1.7 + i * .32).toFixed(2)}s" transform="translate(${r1(x)} ${r1(y)})"><g class="pi">
      <line x1="0" y1="0" x2="0" y2="${top + 15}" stroke="${BR}" stroke-width="1.2"/><circle r="3.5" fill="#fff" stroke="${BR}" stroke-width="1.6"/>
      <g transform="translate(${lx} ${top - 15})"><rect width="${w}" height="30" rx="15" fill="#fff" stroke="#D2D2D7" stroke-width="1"/>
      <circle cx="15" cy="15" r="11" fill="${BR}"/><text x="15" y="19.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="#fff" style="font-variant-numeric:tabular-nums">${p.n}</text>
      <text x="32" y="20.2" font-size="15" font-weight="600" fill="#1D1D1F">${p.t}</text></g></g></g>`;
  }).join('');
  return { html: html.html + `<g class="links">${links}</g>` + pinsHtml, vb: html.vb };
}

/* ================= CARD VIGNETTES ================= */
const V = {
  inbound() {
    const S = Scene(17);
    slab(S, 5.6, 4.4, .9, { grid: 1.4 });
    backWall(S, 0, 5.6, 2.6);
    truck(S, 0, 1.0, '-x', { L: 3.4, g: -.9 });
    S.box(0, 1.25, 0, .9, 2.0, .03, { tone: 'ink', sw: .6 });
    pallet(S, 2.4, 3.0); pallet(S, 3.8, 3.0, 0, { lh: .55 });
    pallet(S, .15, 1.75, .03, { tone: 'brand', label: true, cls: 'act' });
    return { s: S, ax: [1.6, 0] };
  },
  slotting() {
    const S = Scene(17);
    slab(S, 6.6, 4.6, .7, { grid: 1.65 });
    zone(S, .3, .4, 3.1, 4.2, { s: BR, fill: 'rgba(117,59,189,.05)' });
    zone(S, 3.5, .4, 6.3, 4.2);
    floorText(S, .5, 4.0, 'A', 1.1, { fill: BR });
    floorText(S, 3.7, 4.0, 'B', 1.1, { fill: '#8E8E93' });
    [[.5, .6, 2], [1.8, .6, 1], [.5, 2.0, 1]].forEach(([x, y, n]) => { let z = 0; for (let i = 0; i < n; i++) z = pallet(S, x, y, z, { tone: 'brand' }); });
    [[3.7, .6, 2], [5.0, .6, 2], [3.7, 2.0, 1], [5.0, 2.0, 2]].forEach(([x, y, n]) => { let z = 0; for (let i = 0; i < n; i++) z = pallet(S, x, y, z); });
    zone(S, 1.8, 2.0, 3.0, 3.0, { s: BR, dash: '2 2' });
    pallet(S, 1.8, 2.0, 2.7, { tone: 'brand', label: true, cls: 'act', layer: 2 });
    const [ax, ay] = S.P(2.4, 2.5, 2.7), [bx, by] = S.P(2.4, 2.5, 0);
    S.over(`<path class="fz drop" d="M${r1(ax)} ${r1(ay + 4)} L${r1(bx)} ${r1(by - 4)}" stroke="${BR}" stroke-width="1.2" stroke-dasharray="3 4"/>`);
    return { s: S, ax: [0, 0, -2.7] };
  },
  prestage() {
    const S = Scene(17);
    slab(S, 7, 4.6, .7, { grid: 1.75 });
    backWall(S, 0, 7, 2.9);
    rack(S, .3, .35, 1, { levels: [0, 1.35], h: 2.5, fill: (i, li, sl) => (li === 0 && sl === 1 ? null : 'ink') });
    zone(S, 3.6, 2.6, 6.8, 3.8, { s: BR, dash: '3 3' });
    floorText(S, 3.7, 4.3, '备货区', .48, { fill: BR, w: 500 });
    pallet(S, 5.5, 2.7, 0, { label: true }); pallet(S, 4.2, 2.7, 0, { label: true });
    pallet(S, 1.8, 2.7, 0, { tone: 'brand', label: true, cls: 'act' });
    return { s: S, ax: [1.0, 0] };
  },
  p2l() {
    const S = Scene(15);
    slab(S, 6.0, 3.6, .9, { grid: 1.5, deco: H => H.ln([[6, .6, 0], [6, 3.0, 0]], { s: BR, sw: 1.8 }) });
    forklift(S, .7, 1.33, { load: 'brand', lift: .3, label: true, cls: 'act' });
    S.box(5.1, .8, 0, .9, 2.0, .03, { tone: 'ink', sw: .6 });
    truck(S, 6.0, .55, 'x', { L: 3.4, g: -.9 });
    return { s: S, ax: [1.3, 0] };
  },
  outbound() {
    const S = Scene(15), g = -1.1;
    const ln = (a, b) => S.raw([Math.min(a[0], b[0]), Math.min(a[1], b[1]), g, Math.max(a[0], b[0]), Math.max(a[1], b[1]), g], `<path class="fz" d="${S.d([[...a, g], [...b, g]])}" stroke="#D8D8DD" stroke-width=".9"/>`, { layer: 0 });
    ln([-1, -.4], [10.5, -.4]); ln([-1, 3.3], [10.5, 3.3]);
    truck(S, 0, .4, 'x', { L: 4.6, cls: 'act' });
    // floating BOL with seal check
    const z = 4.1;
    S.box(1.0, -1.6, z, 2.4, 1.8, .06, {
      tone: 'ink', sw: .8, layer: 3, deco: H => {
        let s = ''; const t = z + .06;
        for (let j = 0; j < 4; j++) s += H.ln([[1.3, -1.25 + j * .3, t], [1.3 + (j === 3 ? .8 : 1.5), -1.25 + j * .3, t]], { sw: .6, op: .5 });
        s += H.poly(H.circ([2.95, -.15, t], .3, 'z'), BR, { s: BR, sw: .6 });
        s += `<path class="d" d="${S.d([[2.8, -.2, t], [2.92, -.08, t], [3.12, -.28, t]])}" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" pathLength="1"/>`;
        return s;
      }
    });
    return { s: S, ax: [1.2, 0] };
  },
  xdock() {
    const S = Scene(15);
    slab(S, 6.6, 3.4, .9, { grid: 1.65, deco: H => H.ln([[6.6, .5, 0], [6.6, 2.9, 0]], { s: BR, sw: 1.8 }) });
    truck(S, 0, .45, '-x', { L: 3.0, g: -.9, cab: false });
    truck(S, 6.6, .45, 'x', { L: 3.0, g: -.9, cab: false });
    S.box(0, .7, 0, .8, 2.0, .03, { tone: 'ink', sw: .6 }); S.box(5.8, .7, 0, .8, 2.0, .03, { tone: 'ink', sw: .6 });
    S.raw([.8, 1.7, 0, 5.8, 1.7, 0], `<path class="fz" d="${route(S, [[.9, 1.7], [5.7, 1.7]])}" stroke="${BR}" stroke-width="1.6" stroke-dasharray="3 4" fill="none"/>`, { layer: .6 });
    pallet(S, 1.0, 1.2, 0, { tone: 'brand', label: true, cls: 'act' });
    return { s: S, ax: [3.6, 0] };
  },
  b2c() {
    const S = Scene(17);
    slab(S, 6.4, 4.2, .9, { grid: 1.6, deco: H => H.ln([[6.4, .9, 0], [6.4, 3.1, 0]], { s: BR, sw: 1.8 }) });
    S.box(.5, 1.4, 0, 2.6, 1.0, .85, { tone: 'ink', sw: .8 });
    S.box(.9, 1.55, .85, .9, .7, .55, { tone: 'brand', sw: .7, cls: 'act', deco: (H, b) => H.poly([[b.x + .15, b.Y, b.z + .15], [b.X - .2, b.Y, b.z + .15], [b.X - .2, b.Y, b.z + .4], [b.x + .15, b.Y, b.z + .4]], '#fff', { s: BR, sw: .5 }) });
    S.box(2.2, 1.6, .85, .6, .5, .3, { tone: 'dark', sw: .6 });
    [[3.9, 1.5, 0], [4.6, 1.5, 0], [3.9, 2.2, 0], [4.2, 1.7, .5]].forEach(([x, y, z]) => S.box(x, y, z, .65, .55, .5, { tone: 'ink', sw: .7 }));
    truck(S, 6.4, .8, 'x', { L: 2.4, g: -.9 });
    return { s: S, ax: [3.2, 0] };
  },
  d2c() {
    const S = Scene(17);
    slab(S, 6.4, 4.2, .9, { grid: 1.6, deco: H => H.ln([[6.4, .9, 0], [6.4, 3.1, 0]], { s: BR, sw: 1.8 }) });
    S.box(.5, 1.5, 0, 2.0, .9, .85, { tone: 'ink', sw: .8 });
    S.box(.8, 1.65, .85, .7, .55, .45, { tone: 'brand', sw: .7, cls: 'act' });
    S.box(3.3, 1.2, 0, 1.5, .22, 1.05, { tone: 'ink', sw: .7 });
    S.box(3.3, 1.7, 0, 1.5, .22, 1.05, { tone: 'dark', sw: .6 });
    S.box(3.5, 2.5, 0, .6, .5, .45, { tone: 'ink', sw: .7 });
    truck(S, 6.4, .8, 'x', { L: 2.4, g: -.9 });
    return { s: S, ax: [3.2, 0] };
  },
  yard() {
    const S = Scene(15), g = 0;
    S.box(-.4, -.4, -.25, 9.6, 6.2, .25, { tone: 'ink', sw: .8, layer: 0, deco: H => { let s = ''; for (const y of [.6, 3.0, 5.4]) s += H.ln([[3.4, y, 0], [8.8, y, 0]], { s: '#C7C7CC', sw: .7 }); return s; } });
    S.raw([3.4, 3.0, 0, 8.8, 5.4, 0], `<path class="fz" d="${S.d([[3.4, 3.05, 0], [8.8, 3.05, 0], [8.8, 5.35, 0], [3.4, 5.35, 0]], true)}" fill="rgba(117,59,189,.1)" stroke="${BR}" stroke-width="1.2" stroke-dasharray="3 3"/>`, { layer: .5 });
    booth(S, .2, 3.6, 0);
    S.box(.2, 2.9, .9, 2.6, .08, .08, { tone: 'brand', sw: .6 });
    truck(S, 8.6, .75, '-x', { L: 4.8, cab: false, open: false, g: 0 });
    truck(S, 1.6, .15, 'y', { L: 2.6, open: false, g: 0, cls: 'act' });
    return { s: S, ax: [0, 2.2] };
  },
  returns() {
    const S = Scene(17);
    slab(S, 6.4, 4.4, .8, { grid: 1.6 });
    S.box(.4, .6, 0, 2.8, 1.1, .85, { tone: 'ink', sw: .8 });
    S.box(.8, .8, .85, 1.5, .12, .9, { tone: 'dark', sw: .6 });
    S.box(2.5, .8, .85, .5, .45, .3, { tone: 'brand', sw: .6, cls: 'act' });
    [['rgba(117,59,189,.12)', BR, 'brand'], ['rgba(29,29,31,.04)', '#1D1D1F', 'ink'], ['rgba(142,142,147,.1)', '#AEAEB2', 'gray']].forEach(([f, st, t], i) => {
      const y = 2.2 + i * .7;
      S.raw([3.6, y, 0, 6.2, y + .55, 0], `<path class="fz" d="${S.d([[3.6, y, 0], [6.2, y, 0], [6.2, y + .55, 0], [3.6, y + .55, 0]], true)}" fill="${f}" stroke="${st}" stroke-width="1"/>`, { layer: .5 });
      S.box(3.8, y + .05, 0, .55, .45, .4, { tone: t, sw: .6 });
    });
    return { s: S, ax: [1.2, 0] };
  },
  network() {
    const S = Scene(17);
    S.box(0, 0, -.18, 6.4, 4.6, .18, { tone: 'ink', sw: .9, layer: 0, deco: H => { let s = ''; for (let x = 1.6; x < 6.4; x += 1.6) s += H.ln([[x, 0, 0], [x, 4.6, 0]], { s: '#ECECF0', sw: .5 }); for (let y = 1.15; y < 4.6; y += 1.15) s += H.ln([[0, y, 0], [6.4, y, 0]], { s: '#ECECF0', sw: .5 }); return s; } });
    const dcs = [[.6, .7], [4.4, .6], [2.3, 3.0]];
    const dots = [[2.0, .5, 0], [.5, 2.4, 0], [1.6, 1.9, 0], [5.8, 1.9, 1], [5.2, 3.6, 1], [3.6, 1.8, 1], [4.6, 4.1, 2], [1.0, 4.1, 2], [3.4, 4.2, 2]];
    let o = '';
    dots.forEach(([x, y, i]) => { const [ax, ay] = S.P(x, y, 0), [bx, by] = S.P(dcs[i][0] + .55, dcs[i][1] + .45, 0); o += `<path class="lk" style="--d:${(1 + i * .2).toFixed(2)}s" d="M${r1(ax)} ${r1(ay)} L${r1(bx)} ${r1(by)}" stroke="${BR}" stroke-width="1" stroke-dasharray="3 5" fill="none"/>`; });
    dots.forEach(([x, y]) => { const [ax, ay] = S.P(x, y, 0); o += `<ellipse class="fz" cx="${r1(ax)}" cy="${r1(ay)}" rx="4.2" ry="2.4" fill="${BR}"/>`; });
    S.raw([0, 0, 0, 6.4, 4.6, 0], o, { layer: .6 });
    dcs.forEach(([x, y], i) => { S.box(x, y, 0, 1.1, .9, .75, { tone: i === 2 ? 'brand' : 'ink', sw: .8 }); S.box(x - .06, y - .06, .75, 1.22, 1.02, .08, { tone: i === 2 ? 'solid' : 'ink', sw: .7 }); });
    return { s: S, ax: [0, 0] };
  },
  integration() {
    const S = Scene(17);
    const plate = (z, tone, label, lc) => S.box(0, 0, z, 4.6, 4.6, .22, {
      tone, sw: .9, layer: z > 1 ? 3 : 1, deco: H => {
        let s = ''; const t = z + .22;
        for (let i = 1; i < 4; i++) s += H.ln([[i * 1.15, .15, t], [i * 1.15, 4.45, t]], { s: tone === 'glass' ? BR : '#1D1D1F', sw: .4, op: .22 }) + H.ln([[.15, i * 1.15, t], [4.45, i * 1.15, t]], { s: tone === 'glass' ? BR : '#1D1D1F', sw: .4, op: .22 });
        return s + H.text(.4, 4.25, t, label, .62, { fill: lc });
      }
    });
    plate(0, 'ink', 'UNIS', '#1D1D1F');
    [[.5, .6], [1.9, .6], [3.3, .6]].forEach(([x, y], i) => S.box(x, y, .22, .9, .8, .7 + (i % 2) * .25, { tone: 'ink', sw: .8, deco: H => H.ln([[x + .15, y + .8, .22 + .35], [x + .45, y + .8, .22 + .35]], { s: BR, sw: 1 }) }));
    plate(3.0, 'glass', '客户系统', BR);
    const cols = [[1.3, 2.9], [2.5, 2.9], [3.7, 2.9]];
    let o = '';
    cols.forEach(([x, y], i) => {
      const [ax, ay] = S.P(x, y, .22), [bx, by] = S.P(x, y, 3.0);
      o += `<path class="fz" d="M${r1(ax)} ${r1(ay)} L${r1(bx)} ${r1(by)}" stroke="${BR}" stroke-width="1" stroke-dasharray="2 4" opacity=".7"/>`;
      o += `<g class="pkt p${i}" style="--y0:${r1(ay - 10)}px;--y1:${r1(by + 10)}px"><rect x="${r1(ax - 5)}" y="-5" width="10" height="10" rx="2.5" fill="${i === 1 ? '#fff' : BR}" stroke="${BR}" stroke-width="1.2"/></g>`;
    });
    S.raw([0, 0, .22, 4.6, 4.6, 3.0], o, { layer: 2 });
    return { s: S, ax: [0, 0] };
  }
};
function card(key) {
  const { s, ax } = V[key]();
  const r = s.render({ t0: .05, span: 1.0, pad: 10 });
  const [dx, dy] = s.P(ax[0] || 0, ax[1] || 0, ax[2] || 0), [ox, oy] = s.P(0, 0, 0);
  return { html: r.html, vb: r.vb, move: [r1(dx - ox), r1(dy - oy)] };
}

/* ================= DEMO SCENES =================
   State items carry classes read by deck.js: .sv (fade/slide in) or .sg (stroke draws),
   r<a>-<b> = visible for steps a..b, q<key>-<val> = visible only when state[key] === val. */
const stack = (S, x, y, n, tone, o = {}) => { let z = 0; for (let i = 0; i < n; i++) z = pallet(S, x, y, z, { tone, ...o }); return z; };
const tint = (S, x0, y0, x1, y1, fill, o = {}) => S.raw([x0, y0, 0, x1, y1, 0], `<path d="${S.d([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], true)}" fill="${fill}" stroke="${o.s || 'none'}" stroke-width="${o.sw || 1.2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`, { layer: o.layer ?? .55 });
const floorLine = (S, pts, o = {}) => S.raw([Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), 0, Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1])), 0], `<path d="${route(S, pts, o.z || 0, o.r ?? .6)}" fill="none" stroke="${o.s || BR}" stroke-width="${o.sw || 2.5}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ' pathLength="1"'}/>`, { layer: o.layer ?? .6 });

/* ambient flow: drawn route + a token looping along it (SMIL, restarted by isoPlay) */
function flow(S, pts, o = {}) {
  const d = route(S, pts, o.z || 0, o.r ?? .6), k = S.k, b0 = o.begin ?? 2.4;
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  S.raw([Math.min(...xs), Math.min(...ys), o.z || 0, Math.max(...xs), Math.max(...ys), o.z || 0],
    `<path class="fz" d="${d}" fill="none" stroke="${o.s || BR}" stroke-width="${o.sw || 2.2}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} opacity="${o.op || .9}"/>` +
    (o.tok === false ? '' : `<g opacity="0"><set attributeName="opacity" to="1" begin="${b0}s"/><ellipse rx="${r1(.36 * k * 1.2247)}" ry="${r1(.36 * k * .7071)}" fill="${o.s || BR}" opacity=".16"/><ellipse rx="${r1(.15 * k * 1.2247)}" ry="${r1(.15 * k * .7071)}" fill="${o.s || BR}"/><animateMotion dur="${o.dur || 3.4}s" begin="${b0}s" repeatCount="indefinite" path="${d}" keyPoints="0;1;1" keyTimes="0;.82;1" calcMode="linear"/></g>`),
    { layer: o.layer ?? .6 });
}
const outline = (S, x0, y0, x1, y1, o = {}) => tint(S, x0, y0, x1, y1, 'none', { s: BR, sw: 1.5, layer: .6, ...o });

/* SLOTTING — two channels, two docks, two zones */
function slotting(fit) {
  const S = Scene(31), X = 13, Y = 10, doors = { A: 2.9, B: 8.1 };
  slab(S, X, Y, 1.1, { grid: 2 });
  backWall(S, 0, X, 3.2);
  for (const k in doors) S.box(0, doors[k] - 1, 0, .9, 2.0, .03, { tone: 'solid', sw: .6 });
  zone(S, 2.4, .5, 12.7, 3.75, { s: BR, fill: 'rgba(117,59,189,.035)' });
  zone(S, 2.4, 5.7, 12.7, 8.95);
  floorText(S, 2.7, 3.5, '库区 A', .5, { fill: BR });
  floorText(S, 2.7, 8.7, '库区 B', .5, { fill: '#6E6E73' });
  const cols = [3.0, 4.4, 5.8, 7.2, 8.6, 10.0, 11.4];
  [[.8, [1, 2, 1, 0, 1, 2, 1], 'brand', [2]], [2.4, [0, 0, 0, 1, 1, 2, 1], 'brand', [5]],
   [6.0, [1, 1, 2, 0, 1, 2, 1], 'gray', [1, 4]], [7.6, [0, 0, 0, 0, 1, 2, 1], 'gray', [6]]]
    .forEach(([y, hs, tone, shared]) => hs.forEach((n, i) => n && stack(S, cols[i], y, n, shared.includes(i) ? 'ink' : tone)));
  const slot = { A: [5.8, 2.4, 'solid'], B: [7.2, 7.6, 'mid'] };
  for (const k in slot) {
    const [sx, sy, tone] = slot[k];
    tint(S, 2.6, sy - .1, 12.6, sy + 1.1, 'rgba(117,59,189,.08)', { layer: .58 });
    flow(S, [[.45, doors[k]], [sx - .15, doors[k]]], { begin: k === 'A' ? 2.2 : 2.9, dur: 2.6 });
    outline(S, sx - .12, sy - .12, sx + 1.32, sy + 1.12);
    pallet(S, sx, sy, 0, { tone, label: true });
    S.group({ layer: -1 }, () => truck(S, 0, doors[k] - 1.25, '-x', { L: 5.2 }));
  }
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [40, 30] });
  return { ...r, pins: [[12.4, .5, 3.0], null, [.45, 2.9, 0], [6.4, 2.9, 1.0]] };
}

/* yard marking line on the ground plane (z = g) */
const yardLine = (S, a, b, g, o = {}) => S.raw([Math.min(a[0], b[0]), Math.min(a[1], b[1]), g, Math.max(a[0], b[0]), Math.max(a[1], b[1]), g], `<path class="fz" d="${S.d([[a[0], a[1], g], [b[0], b[1], g]])}" stroke="${o.s || '#D8D8DD'}" stroke-width="${o.sw || .9}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} fill="none"/>`, { layer: -2 });

/* INBOUND hero: gate → yard → dock → receive & label → put-away, all at once */
function inbound(fit, k = 30) {
  const S = Scene(k), g = -1.1, X = 13, Y = 9;
  slab(S, X, Y, 1.1, { grid: 2 });
  backWall(S, 0, X, 3.4);
  rack(S, 6.2, .45, 2, { h: 3.0, levels: [0, 1.45], fill: (i, li, sl) => ((i + li + sl) % 3 === 2 ? null : 'ink') });
  zone(S, 6.9, 3.0, 12.8, 4.6);
  floorText(S, 7.1, 4.45, '存储区', .42, { fill: '#8E8E93', w: 500 });
  [[8.6, 2], [10.0, 1], [11.4, 2]].forEach(([x, n]) => stack(S, x, 3.3, n, 'ink'));
  zone(S, 1.0, 5.4, 5.8, 8.6, { s: BR, fill: 'rgba(117,59,189,.03)' });
  floorText(S, 1.2, 8.45, '收货区', .42, { fill: BR, w: 500 });
  S.box(0, 5.95, 0, .9, 2.0, .03, { tone: 'solid', sw: .6 });
  yardLine(S, [-7.7, 7.4], [-7.7, 16], g); yardLine(S, [-4.6, 9.4], [-4.6, 16], g);
  yardLine(S, [-7.2, 1.3], [-.5, 1.3], g, { dash: '4 4' }); yardLine(S, [-7.2, 4.4], [-.5, 4.4], g, { dash: '4 4' });
  S.group({ layer: -1 }, () => {
    booth(S, -9.3, 8.2, g); S.box(-7.7, 8.7, g + .95, 3.1, .1, .1, { tone: 'brand', sw: .6 });
    truck(S, -7.4, 15.6, '-y', { L: 4.4, open: false });
    truck(S, -1.0, 1.6, '-x', { L: 4.8, cab: false, open: false });
    truck(S, 0, 5.7, '-x', { L: 4.8, cab: false });
  });
  [[1.4, 6.0], [2.8, 6.0], [1.4, 7.4]].forEach(([x, y]) => pallet(S, x, y, 0, { label: true }));
  flow(S, [[4.4, 6.5], [4.9, 6.5], [4.9, 3.8], [6.9, 3.8]], { begin: 2.4 });
  forklift(S, 5.5, 3.33, { load: 'solid', lift: .3, label: true });
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 6] });
  return { ...r, calls: { appt: [-6.15, 11.5, 2.6], gate: [-8.65, 8.8, g + 2.2], dock: [-1.4, 6.95, 2.6], recv: [2.1, 6.5, .95], put: [7.3, 3.85, 1.0] } };
}

/* CROSS-DOCK: receiving dock (left) → outbound dock (right), storage skipped */
function xdock(fit) {
  const S = Scene(31), X = 14, Y = 9;
  slab(S, X, Y, 1.1, { grid: 2, deco: H => H.ln([[X, 6.2, 0], [X, 8.2, 0]], { s: BR, sw: 2 }) });
  backWall(S, 0, X, 3.4);
  zone(S, 3.6, .6, 10.4, 3.9);
  floorText(S, 3.8, 3.75, '存储区', .42, { fill: '#8E8E93', w: 500 });
  [[.9, [8.7, 2], [7.3, 1], [5.9, 2], [4.5, 1]], [2.5, [8.7, 1], [7.3, 2]]].forEach(([y, ...st]) => st.forEach(([x, n]) => stack(S, x, y, n, 'ink')));
  zone(S, .9, 5.4, 5.6, 8.7, { s: BR, fill: 'rgba(117,59,189,.03)' });
  floorText(S, 1.1, 8.55, '收货区', .42, { fill: BR, w: 500 });
  zone(S, 7.6, 5.4, 11.4, 8.7, { s: BR, dash: '3 3' });
  floorText(S, 7.8, 8.55, '出库暂存', .42, { fill: BR, w: 500 });
  S.box(0, 6.2, 0, .9, 2.0, .03, { tone: 'ink', sw: .6 }); S.box(X - .9, 6.2, 0, .9, 2.0, .03, { tone: 'ink', sw: .6 });
  S.group({ layer: -1 }, () => truck(S, 0, 5.95, '-x', { L: 4.8, cab: false }));
  truck(S, X, 5.95, 'x', { L: 4.2 });
  // matched pallet waiting at receiving, the unmatched one heads to storage
  outline(S, 1.15, 5.75, 2.55, 7.1);
  pallet(S, 1.3, 5.9, 0, { tone: 'brand' });
  pallet(S, 2.7, 7.3, 0);
  flow(S, [[2.4, 6.4], [7.7, 6.4]], { begin: 2.2, dur: 3 });
  flow(S, [[3.4, 7.9], [3.4, 4.6], [4.3, 3.6]], { s: '#AEAEB2', sw: 1.8, dash: '3 5', tok: false });
  [[8.0, 5.9], [9.4, 5.9], [8.0, 7.3]].forEach(([x, y]) => pallet(S, x, y, 0, { tone: 'solid', label: true }));
  flow(S, [[11.0, 7.1], [13.3, 7.1]], { sw: 1.8, dash: '3 5', tok: false });
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 4] });
  return { ...r, pins: [[-2.4, 7.2, 2.6], [1.9, 6.4, 1.0], [8.6, 6.4, 1.0], [4.4, 3.0, 0]] };
}

/* shared outbound building: racks + storage (back), build station (middle), staging lanes + dock (front-right) */
function outBase(S, X = 14, Y = 9) {
  slab(S, X, Y, 1.1, { grid: 2, deco: H => H.ln([[X, 6.2, 0], [X, 8.2, 0]], { s: BR, sw: 2 }) });
  backWall(S, 0, X, 3.4);
  rack(S, 1.0, .45, 3, { h: 3.0, levels: [0, 1.45], fill: (i, li, sl) => ((i * 3 + li * 2 + sl) % 5 === 4 ? null : 'ink') });
  zone(S, 8.9, 5.4, 11.7, 8.7, { s: BR, dash: '3 3' });
  floorText(S, 9.1, 8.55, '月台备货区', .4, { fill: BR, w: 500 });
  zone(S, 4.6, 5.4, 7.6, 8.7);
  floorText(S, 4.8, 8.55, '组托区', .4, { fill: '#8E8E93', w: 500 });
  S.box(6.3, 7.4, 0, 1.0, .8, .75, { tone: 'ink', sw: .7 }); S.box(6.45, 7.5, .75, .6, .55, .32, { tone: 'dark', sw: .6, deco: (H, b) => H.poly([[b.x + .1, b.y + .1, b.Z], [b.X - .1, b.y + .1, b.Z], [b.X - .1, b.y + .3, b.Z], [b.x + .1, b.y + .3, b.Z]], BR, { s: BR, sw: .4 }) });
  S.box(X - .9, 6.2, 0, .9, 2.0, .03, { tone: 'solid', sw: .6 });
  truck(S, X, 5.95, 'x', { L: 4.2 });
}
/* mixed pallet: cases picked by piece, wrapped, labelled */
function mixedPallet(S, x, y) {
  pallet(S, x, y, 0, { lh: 0 });
  [[0, 0, .45, 'ink'], [.6, 0, .45, 'brand'], [0, .5, .45, 'brand'], [.6, .5, .45, 'ink'], [.1, .1, .4, 'ink', .45]].forEach(([dx, dy, h, t, z]) => S.box(x + .05 + dx, y + .05 + dy, .12 + (z || 0), .5, .4, h, { tone: t, sw: .7 }));
  S.box(x + .02, y + .02, .12, 1.16, .96, .9, { tone: 'glass', sw: .8, deco: (H, b) => H.poly([[b.X - .36, b.Y, .25], [b.X - .1, b.Y, .25], [b.X - .1, b.Y, .45], [b.X - .36, b.Y, .45]], '#fff', { s: BR, sw: .6 }) });
}

/* PRE-STAGING + PICK TO LOAD */
function prestage(fit) {
  const S = Scene(32);
  outBase(S);
  stack(S, 5.4, 2.9, 2, 'ink');
  [[1.2, 2.9], [2.6, 2.9]].forEach(([x, y]) => pallet(S, x, y, 0, { tone: 'brand' }));
  outline(S, 1.05, 2.75, 3.95, 4.05);
  flow(S, [[2.6, 4.4], [8.3, 4.4], [8.9, 5.0]], { begin: 2.2, dash: '4 5', sw: 2 });
  [[9.15, 5.75], [10.45, 5.75], [9.15, 7.15]].forEach(([x, y]) => pallet(S, x, y, 0, { tone: 'brand', label: true }));
  forklift(S, 11.0, 6.6, { load: 'brand', lift: .3, label: true });
  mixedPallet(S, 4.9, 5.75);
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 4] });
  return { ...r, pins: [[2.5, 3.4, .95], [9.8, 6.3, .95], [13.0, 7.1, 1.0], [5.5, 6.2, 1.1]] };
}

/* pallet of small cases (tones cycle) */
function casePallet(S, x, y, tones, o = {}) {
  pallet(S, x, y, 0, { lh: 0 });
  [[0, 0], [.6, 0], [0, .5], [.6, .5]].forEach(([dx, dy], i) => S.box(x + .05 + dx, y + .05 + dy, .12, .5, .4, o.h || .5, { tone: tones[i % tones.length], sw: .7 }));
}
/* small carton */
const carton = (S, x, y, z, o = {}) => S.box(x, y, z, o.w || .7, o.d || .55, o.h || .45, { tone: o.tone || 'ink', sw: .7, deco: o.tape === false ? null : (H, b) => H.ln([[b.x, b.y + b.d / 2, b.Z], [b.X, b.y + b.d / 2, b.Z]], { s: '#C7C7CC', sw: .6 }) });

/* RETAIL COMPLIANCE: mixed pallet stopped, right labels, scan to load, ship confirm matches */
function compliance(fit) {
  const S = Scene(32);
  outBase(S);
  [[1.2, 2.9, 1], [2.6, 2.9, 2], [5.4, 2.9, 1]].forEach(([x, y, n]) => stack(S, x, y, n, 'ink'));
  tint(S, 4.75, 5.6, 6.25, 6.9, 'rgba(29,29,31,.04)', { s: '#1D1D1F', sw: 1.1, dash: '3 3', layer: .6 });
  casePallet(S, 4.9, 5.75, ['ink', 'gray', 'gray', 'ink']);
  [[9.15, 5.75], [10.45, 5.75], [9.15, 7.15]].forEach(([x, y]) => pallet(S, x, y, 0, { tone: 'brand', label: true }));
  outline(S, 9.0, 5.6, 11.75, 8.45, { dash: '4 3' });
  flow(S, [[10.6, 7.65], [13.4, 7.65]], { begin: 2.4, dur: 2.2 });
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 4] });
  return { ...r, pins: [[5.5, 6.2, 1.0], [10.4, 5.9, 1.0], [12.4, 7.65, 0], [17.4, 7.2, 2.6]] };
}

/* OUTBOUND hero: one outbound building at true scale (metres) — dispatch office, high-bay racks,
   pallet build with stretch wrapper, staging lanes in front of five dock doors, 53' trailers on the apron.
   The open (near) walls and the roof are drawn as phantom lines so the interior stays visible. */
function outHero(fit, k = 12) {
  const S = Scene(k), X = 30, Y = 24, WH = 7.0, g = -1.2, TL = 16;
  const DOORS = [3.0, 7.5, 12.0, 16.5, 21.0], LOAD = 12.0;       // door centres on the dock face (x = X); LOAD = trailer being loaded
  const PH = { s: '#C7C7CC', sw: .8 }, soft = 'soft';

  /* ---- apron: concrete, trailer stalls, drive lane ---- */
  const gp = (x, y) => [x, y, g];
  S.raw([X, -1, g, X + 18, 19.5, g], `<path class="fz" d="${S.d([gp(X, -1), gp(X + 18, -1), gp(X + 18, 19.5), gp(X, 19.5)], true)}" fill="#FFFFFF" fill-opacity=".7" stroke="#E2E2E7" stroke-width=".8"/>`, { layer: -3 });
  const stripe = (a, b, o = {}) => yardLine(S, gp(...a), gp(...b), g, o);
  [.75, 5.25, 9.75, 14.25, 18.75].forEach(y => stripe([X + 1.2, y], [X + 17, y]));

  /* ---- building: dock-high slab, two solid walls, phantom near walls and roof ---- */
  slab(S, X, Y, -g, {
    grid: 6, deco: H => {
      let s = '';
      DOORS.forEach(c => [-1.35, 1.1].forEach(dy => { const y = c + dy; s += H.poly([[X, y, -.75], [X, y + .25, -.75], [X, y + .25, -.2], [X, y, -.2]], '#3A3A3C', { sw: .4 }); }));   // dock bumpers
      return s;
    }
  });
  backWall(S, 0, X, WH);
  S.box(-.3, -.3, 0, .3, Y + .3, WH, {
    tone: { s: '#1D1D1F', t: '#FFFFFF', l: '#F8F8FA', r: '#EFEFF2' }, sw: .9,
    deco: H => H.poly([[0, .4, WH - 1.3], [0, Y - .4, WH - 1.3], [0, Y - .4, WH - .7], [0, .4, WH - .7]], '#F4F0FA', { s: '#A1A1A6', sw: .5 })
  });
  const ph = pts => S.H.ln(pts, PH).replace('class="d"', 'class="d" stroke-dasharray="5 4"');
  let walls = ph([[0, Y, 0], [0, Y, WH], [X, Y, WH], [X, 0, WH], [X, 0, 0]]) + ph([[X, Y, 0], [X, Y, WH]]);
  DOORS.forEach(c => { walls += ph([[X, c - 1.5, 0], [X, c - 1.5, 3.4], [X, c + 1.5, 3.4], [X, c + 1.5, 0]]); });
  S.raw([X, 0, 0, X, Y, WH], walls, { layer: 1.8 });
  // closed overhead doors at the two idle docks
  [DOORS[0], DOORS[4]].forEach(c => S.raw([X, c - 1.5, 0, X, c + 1.5, 3.4],
    S.H.poly([[X, c - 1.5, 0], [X, c + 1.5, 0], [X, c + 1.5, 3.4], [X, c - 1.5, 3.4]], '#F2F2F5', { s: '#8E8E93', sw: .6 }) +
    [.6, 1.2, 1.8, 2.4, 3.0].map(z => S.H.ln([[X, c - 1.5, z], [X, c + 1.5, z]], { s: '#C7C7CC', sw: .5 })).join(''), { layer: 1.8 }));

  /* ---- storage: five rows of selective rack, 4 beam levels, aisles run toward the docks ---- */
  const BW = 2.7, RD = 1.1, LV = [0, 1.65, 3.3, 4.95], RH = 6.4, BAYS = 7, RX = 1.4, PICK = { row: 4, bay: 4, lv: 2, sl: 1 };
  [.35, 4.75, 5.85, 10.25, 11.35].forEach((ry, row) => {
    for (let i = 0; i <= BAYS; i++) {
      const xi = RX + i * BW;
      S.box(xi, ry, 0, .1, .1, RH, { tone: soft, sw: .6 }); S.box(xi, ry + RD - .1, 0, .1, .1, RH, { tone: soft, sw: .6 });
    }
    for (let i = 0; i < BAYS; i++) {
      const xi = RX + i * BW + .1;
      LV.forEach((z, li) => {
        if (z > 0) { S.box(xi, ry, z - .12, BW - .1, .08, .12, { tone: soft, sw: .5 }); S.box(xi, ry + RD - .08, z - .12, BW - .1, .08, .12, { tone: soft, sw: .5 }); }
        [0, 1].forEach(sl => {
          const hit = row === PICK.row && i === PICK.bay && li === PICK.lv && sl === PICK.sl;
          if (hit) return;                                                            // just lifted out
          if ((row * 7 + i * 5 + li * 3 + sl * 2) % 9 === 4) return;      // a few empty slots
          pallet(S, xi + .1 + sl * 1.3, ry + .05, z, { tone: soft, lh: 1.25, sw: .6 });
        });
      });
    }
  });
  const pk = [RX + PICK.bay * BW + .2 + PICK.sl * 1.3, 11.35 + RD, LV[PICK.lv]];   // pick slot, aisle face
  S.raw([pk[0] - .1, pk[1], pk[2], pk[0] + 1.3, pk[1], pk[2] + 1.45],
    S.H.poly([[pk[0] - .1, pk[1] + .02, pk[2] - .05], [pk[0] + 1.3, pk[1] + .02, pk[2] - .05], [pk[0] + 1.3, pk[1] + .02, pk[2] + 1.45], [pk[0] - .1, pk[1] + .02, pk[2] + 1.45]], 'rgba(117,59,189,.06)', { s: BR, sw: 1.3 }).replace('class="f"', 'class="f" stroke-dasharray="3 2"'), { layer: 1.5 });

  /* ---- forklifts: one lifting the picked pallet out of the rack, one running it to staging ---- */
  forklift(S, pk[0] + .1, 12.75, { load: 'brand', lift: LV[PICK.lv] + .05, label: true });
  forklift(S, 18.6, 14.3, { load: 'brand', lift: .3 });
  flow(S, [[pk[0] + 1.5, 14.75], [20.9, 14.75], [20.9, 12.0], [21.6, 12.0]], { begin: 2.2, dash: '4 5', sw: 2, tok: false });

  /* ---- dispatch office (front-left corner) ---- */
  S.box(.8, 17.6, 0, 6.2, 5.6, 3.0, {
    tone: 'ink', sw: .8, deco: (H, b) => {
      let s = '';
      for (let x = b.x + .5; x < b.X - .6; x += 1.45) s += H.poly([[x, b.Y, 1.1], [x + 1.15, b.Y, 1.1], [x + 1.15, b.Y, 2.4], [x, b.Y, 2.4]], '#ECE6F5', { s: '#8E8E93', sw: .5 });
      for (let y = b.y + .5; y < b.Y - .6; y += 1.3) s += H.poly([[b.X, y, 1.1], [b.X, y + 1.0, 1.1], [b.X, y + 1.0, 2.4], [b.X, y, 2.4]], '#E2D9F0', { s: '#8E8E93', sw: .5 });
      return s;
    }
  });
  S.box(.65, 17.45, 3.0, 6.5, 5.9, .14, { tone: 'brand', sw: .7 });

  /* ---- pallet build: pack stations, label printer, stretch wrapper ---- */
  zone(S, 8.6, 17.2, 19.6, 23.4);
  casePallet(S, 9.3, 18.0, ['ink', 'brand', 'brand', 'ink'], { h: .55 });
  casePallet(S, 9.3, 20.4, ['brand', 'ink', 'gray', 'brand'], { h: .55 });
  carton(S, 11.0, 18.3, 0, { tone: 'brand' }); carton(S, 11.0, 19.0, 0); carton(S, 11.05, 18.6, .45, { tone: 'brand' });
  S.box(12.6, 18.0, 0, 1.0, .8, .9, { tone: 'ink', sw: .7 });
  S.box(12.75, 18.1, .9, .6, .55, .32, { tone: 'dark', sw: .6, deco: (H, b) => H.poly([[b.x + .1, b.Y, b.z + .08], [b.X - .1, b.Y, b.z + .08], [b.X - .1, b.Y, b.z + .22], [b.x + .1, b.Y, b.z + .22]], '#fff', { s: BR, sw: .6 }) });
  const wc = [16.1, 20.3];                                        // stretch wrapper: turntable, mast, wrapped mixed pallet
  S.raw([wc[0] - 1.2, wc[1] - 1.2, 0, wc[0] + 1.2, wc[1] + 1.2, .14], S.H.poly(S.H.circ([wc[0], wc[1], .14], 1.2, 'z', 40), '#F4F4F6', { sw: .7 }), { layer: .9 });
  S.box(wc[0] + 1.35, wc[1] - .25, 0, .35, .5, 2.6, { tone: 'dark', sw: .6 });
  S.box(wc[0] + 1.1, wc[1] - .35, 1.1, .25, .7, .55, { tone: 'brand', sw: .6 });
  mixedPallet(S, wc[0] - .6, wc[1] - .5);

  /* ---- staging lanes in front of each door; the lane for the door being loaded is full ---- */
  const FILL = [2, 5, 6, 6, 0];
  DOORS.forEach((c, di) => {
    const on = c === LOAD;
    zone(S, 21.3, c - 1.3, 29.6, c + 1.3, on ? { s: BR, dash: '3 3', fill: 'rgba(117,59,189,.04)' } : { s: '#D1D1D6', dash: '3 3' });
    for (let n = 0; n < FILL[di]; n++) {
      const col = Math.floor(n / 2), side = n % 2;
      pallet(S, (on ? 24.4 : 28.1) - col * 1.45, c - 1.15 + side * 1.2, 0, { tone: on ? 'brand' : 'ink', lh: 1.1 + ((n * 7) % 3) * .1, sw: .7, w: 1.2, d: 1.05, label: on && n < 2 });
    }
    S.box(X - 1.8, c - 1.0, 0, 1.8, 2.0, .03, { tone: on ? 'solid' : 'gray', sw: .5 });         // dock leveller
  });

  /* ---- trailers backed onto the docks; the one being loaded is shown cut open ---- */
  S.group({ layer: 2 }, () => {
    truck(S, X + .1, DOORS[1] - 1.25, 'x', { L: TL, cab: false, open: false, g });
    truck(S, X + .1, DOORS[3] - 1.25, 'x', { L: TL, open: false, g });                         // just backed in, tractor still hooked
    const x0 = X + .1, y0 = LOAD - 1.25, W = 2.5, TH = 2.75;
    S.box(x0 + .3, y0 + .35, -.25, TL - .2, W - .7, .25, { tone: 'dark', sw: .6 });
    S.box(x0, y0, -.08, TL, W, .08, { tone: 'gray', sw: .7 });
    S.box(x0, y0, 0, TL, .08, TH, { tone: 'ink', sw: .8 });                                     // far wall
    S.box(x0 + TL - .08, y0 + .08, 0, .08, W - .16, TH, { tone: 'ink', sw: .8 });              // nose
    for (let n = 0; n < 12; n++) pallet(S, x0 + TL - 1.4 - Math.floor(n / 2) * 1.3, y0 + .14 + (n % 2) * 1.12, 0, { tone: 'brand', w: 1.2, d: 1.05, lh: 1.15, sw: .7 });
    S.box(x0, y0 + W - .08, 0, TL, .08, TH, {
      tone: 'glass', sw: .9, deco: H => H.ln([[x0 + .35, y0 + W, .45], [x0 + TL - .35, y0 + W, .45]], { s: BR, sw: 1.6 })
    });
    S.box(x0, y0, TH, TL, W, .001, { ghost: true, deco: H => H.ln([[x0, y0, TH], [x0 + TL, y0, TH], [x0 + TL, y0 + W, TH], [x0, y0 + W, TH]], { s: BR, sw: .8, op: .5 }) });
    for (const u of [.85, 1.9]) ISO.wheel(S, [x0 + u, y0 + W + .02, g + .44], .44, 'y');
  });
  forklift(S, 27.0, LOAD - .45, { load: 'brand', lift: .3, label: true });
  flow(S, [[29.0, LOAD + .05], [40.0, LOAD + .05]], { dash: '4 5', sw: 2, tok: false });

  const r = S.render({ t0: .1, span: 1.5, fit });
  // Intake and dispatch share the office, followed by picking, packing, staging and loading.
  return { ...r, pins: [
    [2.2, 21.5, 3.14], [5.6, 19.2, 3.14], [pk[0] + .6, pk[1], pk[2] + .7],
    [wc[0], wc[1], 1.6], [23.6, LOAD - .6, 1.3], [36.5, LOAD + 1.25, 2.75]
  ] };
}

/* DTC PRE-RATE: order → estimated parcel → rated → weigh & label → carrier */
function dtc(fit) {
  const S = Scene(32), X = 13, Y = 8.5, cy = 4.4;
  slab(S, X, Y, 1.1, { grid: 2, deco: H => H.ln([[X, 5.6, 0], [X, 7.6, 0]], { s: BR, sw: 2 }) });
  backWall(S, 0, X, 3.4);
  rack(S, .8, .45, 3, { h: 3.0, levels: [0, 1.45], fill: (i, li, sl) => ((i * 3 + li * 2 + sl) % 5 === 4 ? null : 'ink') });
  S.box(.6, cy, 0, 10.2, 1.0, .7, { tone: 'soft', sw: .7, deco: H => { let s = ''; for (let x = 1.0; x < 10.8; x += .45) s += H.ln([[x, cy + .08, .7], [x, cy + .92, .7]], { s: '#D1D1D6', sw: .5 }); return s; } });
  S.box(7.0, cy + .05, .7, 1.1, .9, .06, { tone: 'dark', sw: .6 });                           // in-line scale
  S.box(7.2, cy + 1.35, 0, .9, .7, 1.05, { tone: 'ink', sw: .7 });                            // printer stand
  S.box(7.3, cy + 1.42, 1.05, .7, .55, .32, { tone: 'dark', sw: .6, deco: (H, b) => H.poly([[b.x + .12, b.Y, b.z + .08], [b.X - .12, b.Y, b.z + .08], [b.X - .12, b.Y, b.z + .2], [b.x + .12, b.Y, b.z + .2]], '#fff', { s: BR, sw: .6 }) });
  carton(S, 1.2, cy + .2, .7);
  carton(S, 3.6, cy + .22, .7, { tone: 'brand', w: .75, d: .58, h: .5 });
  S.raw([3.45, cy + .08, .7, 4.5, cy + .95, 1.35], S.H.poly([[3.45, cy + .08, 1.35], [4.5, cy + .08, 1.35], [4.5, cy + .95, 1.35], [3.45, cy + .95, 1.35]], 'none', { s: BR, sw: .9 }).replace('class="f"', 'class="f" stroke-dasharray="3 3"'), { layer: 1.2 });
  carton(S, 7.2, cy + .2, .76, { tone: 'brand', w: .75, d: .58, h: .5 });
  carton(S, 9.6, cy + .2, .7, { tone: 'brand' });
  [[11.0, 5.4], [11.0, 6.4], [11.9, 5.4]].forEach(([x, y], i) => { carton(S, x, y, 0, { tone: i ? 'ink' : 'brand' }); if (i === 1) carton(S, x, y, .45, { tone: 'brand' }); });
  truck(S, X, 5.35, 'x', { L: 3.4 });
  flow(S, [[.9, cy + .5], [10.6, cy + .5]], { z: .7, begin: 2.3, dur: 4.2 });
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 4] });
  return { ...r, pins: [[1.55, cy + .45, 1.5], [4.0, cy + .5, 1.6], [5.8, cy + .5, 1.1], [7.65, cy + 1.7, 1.6]], at2: { order: [1.55, cy + .45, 1.2], rate: [5.8, cy + .5, .8] } };
}

/* INVENTORY ACCURACY: count by location, compare, serial-tracked pallet out */
function accuracy(fit) {
  const S = Scene(32), X = 13, Y = 8.5;
  slab(S, X, Y, 1.1, { grid: 2, deco: H => H.ln([[X, 5.6, 0], [X, 7.6, 0]], { s: BR, sw: 2 }) });
  backWall(S, 0, X, 3.6);
  rack(S, .8, .45, 4, { h: 3.2, levels: [0, 1.5], fill: (i, li, sl) => (i === 2 && li === 1 && sl === 0 ? null : (i === 1 && li === 0 && sl === 1) ? 'brand' : 'ink') });
  // counted location (bay 1, level 0, slot 1) and the reported empty slot (bay 2, level 1, slot 0)
  S.raw([4.95, .4, 0, 6.35, 1.6, 1.1], S.H.poly([[4.95, 1.55, 0], [6.35, 1.55, 0], [6.35, 1.55, 1.1], [4.95, 1.55, 1.1]], 'rgba(117,59,189,.06)', { s: BR, sw: 1.4 }), { layer: 1.5 });
  S.raw([6.4, .4, 1.5, 7.8, 1.6, 2.6], S.H.poly([[6.4, 1.55, 1.5], [7.8, 1.55, 1.5], [7.8, 1.55, 2.6], [6.4, 1.55, 2.6]], 'none', { s: '#8E8E93', sw: 1 }).replace('class="f"', 'class="f" stroke-dasharray="3 3"'), { layer: 1.5 });
  zone(S, 1.0, 2.6, 11.6, 3.6, { s: '#D8D8DD' });
  // serial-tracked pallet heading out
  zone(S, 8.6, 5.3, 11.8, 8.2, { s: BR, dash: '3 3' });
  floorText(S, 8.8, 8.05, '发运暂存', .4, { fill: BR, w: 500 });
  casePallet(S, 9.0, 5.7, ['brand'], { h: .55 });
  [[9.05, 5.75], [9.65, 5.75], [9.05, 6.25], [9.65, 6.25]].forEach(([x, y]) => S.box(x + .5, y + .3, .25, .001, .1, .14, { tone: { s: BR, t: '#fff', l: '#fff', r: '#fff' }, sw: .5 }));
  pallet(S, 10.4, 6.9, 0, { tone: 'ink', label: true });
  S.box(X - .9, 5.6, 0, .9, 2.0, .03, { tone: 'solid', sw: .6 });
  truck(S, X, 5.35, 'x', { L: 4.0 });
  flow(S, [[10.4, 6.3], [13.3, 6.3]], { begin: 2.6, dur: 2.2 });
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 10] });
  return { ...r, pins: [null, [5.65, 1.55, 1.35], null, [9.6, 6.2, 1.2]], at2: { slot: [5.65, 1.55, .55], empty: [7.1, 1.55, 2.05] } };
}

/* RETURNS: receive & match → inspect → disposition lanes → back to stock */
function returns(fit) {
  const S = Scene(31), X = 13.5, Y = 9;
  slab(S, X, Y, 1.1, { grid: 2 });
  backWall(S, 0, X, 3.4);
  rack(S, 7.6, .45, 2, { h: 3.0, levels: [0, 1.45], fill: (i, li, sl) => ((i + li + sl) % 3 === 2 ? null : 'ink') });
  S.box(0, 5.95, 0, .9, 2.0, .03, { tone: 'solid', sw: .6 });
  S.group({ layer: -1 }, () => truck(S, 0, 5.7, '-x', { L: 4.4, cab: false }));
  zone(S, 1.0, 5.5, 3.8, 8.6, { s: BR, fill: 'rgba(117,59,189,.03)' });
  floorText(S, 1.2, 8.45, '退货收货', .4, { fill: BR, w: 500 });
  casePallet(S, 1.4, 5.9, ['ink', 'gray']);
  carton(S, 1.5, 7.4, 0); carton(S, 2.4, 7.5, 0, { tone: 'gray' }); carton(S, 1.6, 7.45, .45, { w: .6, d: .5, h: .35 });
  // inspection bench with a flat-panel unit and accessories
  S.box(4.4, 4.3, 0, 2.8, 1.2, .9, { tone: 'ink', sw: .7 });
  S.box(4.7, 4.55, .9, 1.5, .12, .95, { tone: 'dark', sw: .6, deco: (H, b) => H.poly([[b.x + .06, b.Y, b.z + .08], [b.X - .06, b.Y, b.z + .08], [b.X - .06, b.Y, b.Z - .06], [b.x + .06, b.Y, b.Z - .06]], '#3A3A3C', { sw: .4 }) });
  S.box(5.25, 4.5, .9, .4, .4, .04, { tone: 'dark', sw: .5 });
  [[6.4, 4.5, .35, .25], [6.4, 4.95, .25, .3], [6.85, 4.6, .2, .45]].forEach(([x, y, w, d]) => S.box(x, y, .9, w, d, .12, { tone: 'brand', sw: .5 }));
  flow(S, [[3.3, 6.4], [4.1, 6.4], [4.1, 5.8]], { begin: 2.2, dur: 1.6, tok: false, sw: 1.8 });
  // three disposition lanes
  const lanes = [[5.7, 'rgba(117,59,189,.07)', BR, 'brand', '回库'], [6.95, 'rgba(29,29,31,.035)', '#1D1D1F', 'ink', '维修'], [8.2, 'rgba(142,142,147,.06)', '#AEAEB2', 'gray', '暂扣']];
  lanes.forEach(([y, f, s, t, name], i) => {
    tint(S, 7.6, y - .5, 12.8, y + .55, f, { s, sw: 1, dash: i === 2 ? '3 3' : null, layer: .56 });
    floorText(S, 11.3, y + .38, name, .4, { fill: i === 2 ? '#8E8E93' : s, w: 600 });
    pallet(S, 8.0, y - .45, 0, { tone: t, lh: .6, label: i < 2 });
  });
  flow(S, [[9.3, 5.4], [10.2, 5.4], [10.2, 3.8], [9.8, 3.0]], { begin: 2.6, dur: 2.4 });
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 8] });
  return { ...r, pins: [[2.1, 6.4, 1.0], [5.4, 4.6, 1.9], [8.6, 7.0, .9], [9.2, 1.0, 3.0]], at2: { bench: [5.8, 4.9, 1.9] } };
}

/* YARD (YMS) hero: gate → yard grid → dock, all visible */
function yard(fit, k = 26) {
  const S = Scene(k), g = -1.1, X = 7, Y = 15;
  slab(S, X, Y, 1.1, { grid: 2 });
  backWall(S, 0, X, 3.4);
  const doors = [1.6, 4.9, 8.2, 11.5];
  doors.forEach(y => S.box(0, y - .25, 0, .9, 2.0, .03, { tone: y === 8.2 ? 'solid' : 'ink', sw: .6 }));
  [[2.4, 1.8], [4.0, 5.1], [2.4, 11.7]].forEach(([x, y]) => stack(S, x, y, 1, 'ink'));
  // yard: one row of parking slots (rear at x = -7), status by fill
  const slots = [[1.4, 'occ'], [4.4, 'occ'], [7.4, 'res'], [10.4, 'free'], [13.4, 'off']];
  for (const [y0, st] of slots) {
    const x0 = -12.4, x1 = -7.0, y1 = y0 + 2.6;
    S.raw([x0, y0, g, x1, y1, g], `<path class="fz" d="${S.d([[x0, y0, g], [x1, y0, g], [x1, y1, g], [x0, y1, g]], true)}" fill="${st === 'res' ? 'rgba(117,59,189,.09)' : st === 'off' ? 'rgba(142,142,147,.12)' : 'none'}" stroke="${st === 'res' ? BR : '#C7C7CC'}" stroke-width="${st === 'res' ? 1.4 : 1}"${st === 'res' || st === 'off' ? ' stroke-dasharray="4 3"' : ''}/>`, { layer: -2 });
  }
  S.group({ layer: -1 }, () => {
    truck(S, -7.3, 1.45, '-x', { L: 4.8, cab: false, open: false });
    truck(S, -7.3, 4.45, '-x', { L: 4.8, cab: false, open: false });
    truck(S, 0, 1.35, '-x', { L: 4.8, cab: false });
    truck(S, 0, 7.95, '-x', { L: 4.8, cab: false });
    booth(S, -15.2, 17.6, g); S.box(-13.4, 18.1, g + .95, 3.0, .1, .1, { tone: 'brand', sw: .6 });
    S.box(-14.0, 16.7, g, .12, .12, 3.0, { tone: 'dark', sw: .5 }); S.box(-14.05, 16.55, g + 2.85, .5, .4, .28, { tone: 'dark', sw: .5, deco: (H, b) => H.poly([[b.X, b.y + .1, b.z + .07], [b.X, b.Y - .1, b.z + .07], [b.X, b.Y - .1, b.Z - .07], [b.X, b.y + .1, b.Z - .07]], BR, { s: BR, sw: .4 }) });
    truck(S, -12.2, 23.4, '-y', { L: 4.4, open: false });
    truck(S, -4.0, 11.2, '-x', { L: 2.2, open: false });     // yard tractor shunting a short trailer
  });
  [[-12.4, 7.0], [-4.6, 7.0], [-4.6, 1.5], [-12.4, 21]].forEach(() => 0);
  yardLine(S, [-16.5, 15.8], [-.5, 15.8], g); yardLine(S, [-5.4, .2], [-5.4, 15.4], g, { dash: '4 4' });
  flow(S, [[-11.0, 17.6], [-11.0, 16.4], [-6.2, 16.4], [-6.2, 8.7], [-7.0, 8.7]], { z: g, begin: 2.4, dur: 4.2 });
  flow(S, [[-6.6, 9.3], [-1.4, 9.3]], { z: g, begin: 3.2, dur: 2.4, dash: '3 5', tok: false, sw: 1.8 });
  const r = S.render({ t0: .1, span: 1.3, fit, shift: [0, 0] });
  return { ...r, pins: [[-10.95, 18.6, 2.4], [-13.95, 16.75, g + 3.2], [-9.7, 8.7, g], [-9.7, 14.7, g], [-6.0, 12.45, 1.6]] };
}

window.ILLUS = { cover, card, slotting, inbound, outHero, xdock, prestage, compliance, dtc, accuracy, returns, yard, kit: { slab, zone, floorText, route, backWall } };
})();

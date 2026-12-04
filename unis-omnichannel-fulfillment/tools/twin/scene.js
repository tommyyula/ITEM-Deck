/* ============================================================
   Build-time only: draws the closing-slide backdrop, one still frame.
   A real twin-building site (layout and inventory snapshot, no
   customer identifiers) as a line drawing: white faces, hairline
   edges, distance fading to white. Each storage lane is one block,
   as long and as tall as its stock.

   Site model taken from the "双子仓实录" film (dops-new/work/cinema/src/app.js).
   Needs window.THREE (three.min.js) and window.TWIN_DATA (twin-data.js).
   The deck itself never loads this file: tools/twin/render.mjs renders it
   to assets/twin-1920.webp and assets/twin-2880.webp.
   ============================================================ */
'use strict';
/* orbit camera around (tx, 0, tz) at distance d, az from the south, pol from straight above, roll around the view axis;
   ox / oy move the picture right / down by that share of the frame; fog = distances between which the drawing fades out;
   hour = time of day that decides which docks have a trailer */
const TWIN_VIEW = { tx: 34, tz: 14, d: 330, az: .785, pol: 1.02, roll: 0, ox: .03, oy: .1, fog: [400, 900], hour: 10.5 };
const TWIN_INK = [.36, .36, .38];   // line colour before the layer's opacity

/* canvas: its width / height are the drawing buffer; line = stroke width in buffer pixels */
function renderTwin(canvas, view, line) {
  const THREE = window.THREE, D = window.TWIN_DATA, V = { ...TWIN_VIEW, ...view };
  const W = canvas.width, H = canvas.height;
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, preserveDrawingBuffer: true });
  if (!gl) throw new Error('WebGL 2 is not available');
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl });
  THREE.ColorManagement.enabled = false;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0xffffff, 1);
  renderer.setSize(W, H, false);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, W / H, 2, 9000);

  const U = {
    uFog: { value: new THREE.Vector2(V.fog[0], V.fog[1]) }, uLine: { value: line },
    uInk: { value: new THREE.Vector3(...TWIN_INK) }
  };
  /* instanced boxes drawn as line art: near-white faces, stroked edges. aW = stroke weight */
  class Boxes {
    constructor(cap) {
      const g = new THREE.InstancedBufferGeometry();
      const b = new THREE.BoxGeometry(1, 1, 1); b.translate(0, .5, 0);
      g.index = b.index; g.setAttribute('position', b.attributes.position); g.setAttribute('normal', b.attributes.normal);
      this.pos = new Float32Array(cap * 3); this.size = new Float32Array(cap * 3); this.w = new Float32Array(cap);
      g.setAttribute('aPos', new THREE.InstancedBufferAttribute(this.pos, 3));
      g.setAttribute('aSize', new THREE.InstancedBufferAttribute(this.size, 3));
      g.setAttribute('aW', new THREE.InstancedBufferAttribute(this.w, 1));
      g.instanceCount = 0; this.g = g; this.n = 0;
      this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
        uniforms: U,
        vertexShader: `
attribute vec3 aPos,aSize; attribute float aW;
varying vec3 vN,vL,vS,vW; varying float vK;
void main(){
  vec3 wp=aPos+position*aSize;
  vN=normal; vL=position; vS=aSize; vW=wp; vK=aW;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,
        fragmentShader: `
uniform vec2 uFog; uniform float uLine; uniform vec3 uInk;
varying vec3 vN,vL,vS,vW; varying float vK;
void main(){
  vec3 q=vec3(vL.x+.5,vL.y,vL.z+.5)*vS; vec3 m=min(q,vS-q);
  float e=abs(vN.y)>.5?min(m.x,m.z):(abs(vN.x)>.5?min(m.y,m.z):min(m.x,m.y));
  float px=fwidth(e)+1e-6;
  // a box narrower than a few pixels drops its edges instead of filling in
  float fit=clamp((min(vS.x,vS.z)/px-2.5)*.5,0.,1.);
  float line=(1.-smoothstep(px*(uLine-.5),px*(uLine+.5),e))*vK*fit;
  float sh=clamp(dot(vN,normalize(vec3(-.42,.82,.38)))*.5+.5,0.,1.);
  vec3 c=mix(vec3(mix(.955,1.,sh)),uInk,line);
  gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(uFog.x,uFog.y,length(vW-cameraPosition))),1.);
}` }));
      this.mesh.frustumCulled = false;
      scene.add(this.mesh);
    }
    add(x, y, z, sx, sy, sz, weight = 1) {
      const i = this.n++, p = this.pos, s = this.size;
      p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
      s[i * 3] = sx; s[i * 3 + 1] = sy; s[i * 3 + 2] = sz;
      this.w[i] = weight;
      this.g.instanceCount = this.n;
    }
  }
  /* floor markings are thin slabs: only the outline of the top face shows.
     Slabs that lie on each other get different heights, so no two faces share a plane. */
  const FLAT = .02, FLAT2 = .06;

  /* ---- site: two buildings (floor slab, low walls, gate), yard outline, storage rows ---- */
  const B = [D.site.b4, D.site.b5];
  const GROUND = -1.25, WALL_H = 1.15, LANE_L = 14.6304, PITCH = 1.27, GATE_Z = 150;
  B.forEach(b => { b.cx = (b.x0 + b.x1) / 2; b.cz = (b.z0 + b.z1) / 2; b.w = b.x1 - b.x0; b.l = b.z1 - b.z0; });
  const lanes = D.lanes.map(a => ({ b: a[0], x: a[1], z: a[2], lp: a[3], sku: a[4], ph: a[5], cap: a[6], dir: a[7] }));
  const rows = new Map();   // lanes that share a building and a cross-aisle
  lanes.forEach(l => { const k = l.b + ':' + l.z, r = rows.get(k); if (r) { r.x0 = Math.min(r.x0, l.x); r.x1 = Math.max(r.x1, l.x); } else rows.set(k, { z: l.z, x0: l.x, x1: l.x }); });
  const S = new Boxes(64 + rows.size + D.trailers.length * 2 + D.docks.length);
  B.forEach(b => {
    const t = .6;
    S.add(b.x1 + 32, GROUND, b.cz + 22, 64, FLAT, b.l + 70, .55);
    S.add(b.cx, GROUND, b.cz, b.w, 1.25, b.l);
    S.add(b.x0 + t / 2, 0, b.cz, t, WALL_H, b.l); S.add(b.x1 - t / 2, 0, b.cz, t, WALL_H, b.l);
    S.add(b.cx, 0, b.z0 + t / 2, b.w - 2 * t, WALL_H, t); S.add(b.cx, 0, b.z1 - t / 2, b.w - 2 * t, WALL_H, t);
    S.add(b.x1 + 29.5, GROUND, GATE_Z, 3.6, 3, 3.6);
    S.add(b.x1 + 23, GROUND + 4.425, GATE_Z, 15, .35, 6.4);
    S.add(b.x1 + 16.2, GROUND, GATE_Z, .5, 4.5, .5);
  });
  rows.forEach(r => S.add((r.x0 + r.x1) / 2, 0, r.z, r.x1 - r.x0 + PITCH, FLAT, LANE_L, .5));

  /* ---- stock: one block per lane, as long as its occupied floor slots and as tall as its stack ---- */
  const P = new Boxes(lanes.length);
  lanes.forEach(L => {
    if (!L.lp) return;
    const layers = Math.max(1, Math.ceil(L.lp / L.cap)), cols = Math.ceil(L.lp / layers);
    const h = Math.min(L.ph || Math.min(1.9, Math.max(.9, .55 + ((L.sku >= 0 && D.sizes[L.sku]) || 55) * .016)), 4.75 / layers);
    const len = cols * (LANE_L / L.cap);
    P.add(L.x, FLAT, L.z - L.dir * (LANE_L - len) / 2, PITCH, layers * (h + .05), len);
  });

  /* ---- trailers: parked in the yard, and at the docks that are busy at V.hour (a day from the real hourly volumes) ---- */
  function rng(seed) { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  { const r = rng(77);
    D.trailers.forEach(t => {
      S.add(t[0], GROUND, t[1], t[2], FLAT2, t[3], .5);
      if (r() <= .56) S.add(t[0], GROUND + .3, t[1], 15.6, 3.7, 2.55);
    });
  }
  { const docks = D.docks.map(d => ({ x: B[d[1]].x1 + .5 + 8.1, z: d[0], visits: [] })), r = rng(20261202);
    const free = (d, s, e) => d.visits.every(v => { for (const k of [-24, 0, 24]) if (s + k < v.e + .2 && e + k > v.s - .2) return false; return true; });
    for (let h = 0; h < 24; h++) {
      const ex = (D.hoursOut[h] + D.hoursIn[h]) / 61, n = Math.floor(ex) + (r() < ex % 1 ? 1 : 0);
      for (let k = 0; k < n; k++) {
        const s = h + r(), e = s + .8 + r() * 1.5;
        for (let t = 0; t < 60; t++) { const d = docks[Math.floor(r() * docks.length)]; if (free(d, s, e)) { d.visits.push({ s, e }); break; } }
      }
    }
    for (const d of docks) if (d.visits.some(v => [-24, 0, 24].some(k => V.hour + k >= v.s && V.hour + k < v.e))) S.add(d.x, GROUND + .3, d.z, 16.1, 3.7, 2.6);
  }

  /* ---- camera ---- */
  const sp = Math.sin(V.pol), cp = Math.cos(V.pol);
  cam.position.set(V.tx + V.d * sp * Math.sin(V.az), V.d * cp, V.tz + V.d * sp * Math.cos(V.az));
  cam.lookAt(V.tx, 0, V.tz);
  if (V.roll) cam.rotateZ(V.roll);
  cam.near = Math.min(40, Math.max(.5, V.d * .045)); cam.far = V.d * 5 + 2600;
  cam.setViewOffset(W, H, -V.ox * W, -V.oy * H, W, H); cam.updateProjectionMatrix();
  renderer.render(scene, cam);
  return { boxes: S.n + P.n };
}

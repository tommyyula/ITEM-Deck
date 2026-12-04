import os
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')

p = 'deck.js'; s = open(p).read()
rep = [
 ("b.onclick = () => { type = t.k; $$('.pk', picker).forEach(x => x.classList.toggle('on', x === b)); if (t.k === 'sh') { flip = !flip; shareTo = flip ? 'BU4' : 'BU5'; } seq.select(Math.max(1, Math.min(3, seq.i < 1 ? 1 : seq.i)) === seq.i ? seq.i : 1); };",
  "b.onclick = async () => { type = t.k; $$('.pk', picker).forEach(x => x.classList.toggle('on', x === b)); if (t.k === 'sh') { flip = !flip; shareTo = flip ? 'BU4' : 'BU5'; } await seq.select(1); if (seq.i === 1) seq.play(); };"),
 ("b.onclick = () => { mode = k; $$('.pk', picker).forEach(x => x.classList.toggle('on', x === b)); seq.select(seq.i < 1 ? 1 : seq.i); };",
  "b.onclick = async () => { mode = k; $$('.pk', picker).forEach(x => x.classList.toggle('on', x === b)); await seq.select(1); if (seq.i === 1) seq.play(); };"),
 ("const picker = h('div', { class: 'picker', style: 'left:auto;right:28px;top:220px' }, '<span>交接方式：</span>');",
  "const picker = h('div', { class: 'picker', style: 'left:auto;right:28px;top:578px' }, '<span>交接方式：</span>');"),
 ("const tx = mode === 'pre' ? DOOR + 104 : DOOR + 4;", "const tx = DOOR + 4;"),
 ("display:inline-block\"></i>Walmart 专供`, 64, 290)", "display:inline-block\"></i>Walmart 专供`, 60, 280)"),
 ("Costco · Best Buy 专供`, 64, 334)", "Costco · Best Buy 专供`, 60, 324)"),
 ("多家共享`, 64, 378)", "多家共享`, 60, 368)"),
 ('<path class="route" id="slR0" d="M200,380 L410,380"/>', '<path class="route" id="slR0" d="M155,440 L155,396 Q155,380 172,380 L410,380"/>'),
 ("sc.place(pal, 150, 380); pal.style.opacity = 1;", "sc.place(pal, 155, 448); pal.style.opacity = 1;"),
 ("await sc.move(pal, [[150, 380], [470, 380]], 900, inst, ep);", "await sc.move(pal, [[155, 448], [155, 380], [470, 380]], 1000, inst, ep);"),
 ("const door = R(tb() ? 'd5_1' : 'd4_2');", "const door = R(tb() ? 'd5_1' : 'd4_1');"),
 ("bol.style.top = (tb() ? 230 : 560) + 'px'; bol.style.left = '330px';", "bol.style.top = (tb() ? 236 : 452) + 'px'; bol.style.left = '300px';"),
 ('<rect id="hlStack" x="${stacks[6][0] - 26}" y="${stacks[6][1] - 38}"', '<rect id="hlStack" x="${stacks[3][0] - 26}" y="${stacks[3][1] - 38}"'),
 ("sc.place(full, ...stacks[6]); full.style.opacity = 1;", "sc.place(full, ...stacks[3]); full.style.opacity = 1;"),
 ("sc.place(b, stacks[13][0] - 6 + i * 6, stacks[13][1] - 10 + i * 8);", "sc.place(b, stacks[15][0] - 6 + i * 6, stacks[15][1] - 10 + i * 8);"),
 ("await sc.move(full, [[...stacks[6]], [stacks[6][0], 250], [930, 250]], 1500, inst, ep);", "await sc.move(full, [[...stacks[3]], [332, stacks[3][1]], [332, 250], [930, 250]], 1500, inst, ep);"),
 ("await sc.move(b, [[b._x, b._y], [b._x, 470], [560 + i * 26, 470], [586 + i * 14, 470 + (i % 2) * 6]], 1300, inst, ep);", "await sc.move(b, [[b._x, b._y], [332, b._y], [332, 470], [560 + i * 26, 470], [586 + i * 14, 470 + (i % 2) * 6]], 1300, inst, ep);"),
 ("note.style.left = '770px'; note.style.top = '120px'; note.classList.remove('off'); },\n    () => { showDoc('pallet'); retailHL(true); note.innerHTML = '<b>客户 × 零售商 × 标签代码</b>三者一起决定用哪套模板。'; note.style.left = '770px'; note.style.top = '120px';",
  "note.style.left = '640px'; note.style.top = '110px'; note.classList.remove('off'); },\n    () => { showDoc('pallet'); retailHL(true); note.innerHTML = '<b>客户 × 零售商 × 标签代码</b>三者一起决定用哪套模板。'; note.style.left = '640px'; note.style.top = '110px';"),
 ("const top = 90 + 10 + (v[1] + v[3] / 2) * PH - 40;", "const top = 90 + (v[1] + v[3] / 2) * PH - 40;"),
 ('font-weight="700" fill="#17121F" font-family="var(--sans)">', 'font-weight="700" fill="#17121F" style="font-family:var(--sans)">'),
 ("const colW = W / cols, rowH = H / R;\n  const pos = steps.map((st, k) => { const r = Math.floor(k / cols); let c = k % cols; if (r % 2) c = cols - 1 - c; return { x: colW * (c + .5), y: r * rowH + 52, r }; });",
  "const colW = W / cols, rowH = Math.min(H / R, 300), y0 = Math.max(52, (H - ((R - 1) * rowH + 190)) / 2 + 40);\n  const pos = steps.map((st, k) => { const r = Math.floor(k / cols); let c = k % cols; if (r % 2) c = cols - 1 - c; return { x: colW * (c + .5), y: r * rowH + y0, r }; });"),
 ("const b = h('button', { class: 'node', style: `left:${pos[k].x - colW / 2 + 14}px;",
  "const b = h('button', { class: 'node', style: `--k:${k};left:${pos[k].x - colW / 2 + 14}px;"),
 ("      if (f.dataset.b) { focus('BU4'); setTimeout(() => focus('BU5'), 0); $$('.bld', svg).forEach(g => g.classList.remove('dim')); card.classList.remove('show'); }\n",
  "      if (f.dataset.b) $$('.hit', svg).forEach(p => p.setAttribute('fill-opacity', '.12'));\n"),
]
for a, b in rep:
    if a not in s: print('MISSING js:', a[:90])
    s = s.replace(a, b)
start = s.index("  const focus = b => {"); end = s.index("  $$('.bld', svg).forEach(g => { g.addEventListener('mouseenter'")
s = s[:start] + """  const focus = b => {
    $$('.bld', svg).forEach(g => g.classList.toggle('dim', !!b && g.dataset.b !== b));
    if (!b) { card.classList.remove('show'); return; }
    card.innerHTML = `<b>${info[b].t}</b>${info[b].d}<br><em>${info[b].e}</em>`;
    card.style.left = b === 'BU4' ? '24px' : '820px'; card.style.top = '24px';
    card.classList.add('show');
  };
""" + s[end:]
open(p, 'w').write(s)

p = 'index.html'; s = open(p).read()
rep = [
 ("transition:transform .45s var(--ease),box-shadow .45s var(--ease),border-color .3s;display:flex;flex-direction:column}",
  "transition:opacity .8s var(--ease) calc(var(--i,0)*80ms + 180ms),filter .8s var(--ease) calc(var(--i,0)*80ms + 180ms),transform .7s var(--ease),box-shadow .45s var(--ease),border-color .3s;display:flex;flex-direction:column}"),
 (".stage-card:hover{transform:translateY(-10px);", ".slide.on .stage-card:hover{transform:translateY(-10px);"),
 (".stepper{position:absolute;left:1300px;top:318px;width:520px;height:660px;", ".stepper{position:absolute;left:1300px;top:312px;width:520px;height:680px;"),
 (".st{display:grid;grid-template-columns:44px 1fr;column-gap:16px;padding:12px 16px;", ".st{display:grid;grid-template-columns:40px 1fr;column-gap:14px;padding:9px 14px;"),
 (".st .k{width:36px;height:36px;border-radius:12px;", ".st .k{width:34px;height:34px;border-radius:11px;"),
 (".st h4{font-size:21px;font-weight:600;line-height:36px;", ".st h4{font-size:20px;font-weight:600;line-height:34px;"),
 (".st .more p{padding-top:6px;font-size:17px;line-height:1.65;", ".st .more p{padding-top:4px;font-size:16.5px;line-height:1.62;"),
 (".st .more .tags{display:flex;gap:8px;flex-wrap:wrap;padding:12px 0 6px}", ".st .more .tags{display:flex;gap:8px;flex-wrap:wrap;padding:10px 0 4px}"),
 ("flex-direction:column;gap:4px;overflow:hidden}", "flex-direction:column;gap:2px;overflow:hidden}"),
 (".ph-cap{position:absolute;left:96px;top:1000px;", ".ph-cap{position:absolute;left:330px;top:276px;"),
 ("八类信息沿着实物流程自动往返", "各类信息沿着实物流程自动往返"),
 (".node:hover .ic{", ".slide.on .node{animation:nodeIn .8s var(--ease) both;animation-delay:calc(var(--k,0)*70ms + 380ms)}\n@keyframes nodeIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}\n.node:hover .ic{"),
]
for a, b in rep:
    if a not in s: print('MISSING html:', a[:80])
    s = s.replace(a, b)
open(p, 'w').write(s)
print('patched')

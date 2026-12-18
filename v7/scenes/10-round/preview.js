'use strict';
const { baseline, calculateRound, allocations, copy } = ItemRound;
const $ = id => document.getElementById(id);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let language = 'en';
let round = calculateRound();
let step = 0;
let timer = null;
let scenario = false;
let statusKey = '';
let inputState = 'applied';
const money = value => new Intl.NumberFormat(language, { style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 2 }).format(value);
const headlineMoney = value => `USD ${new Intl.NumberFormat(language, { maximumFractionDigits: 6 }).format(value / 1000000)}M`;
function pause() { clearInterval(timer); timer = null; $('play').textContent = copy[language].play; $('play').setAttribute('aria-pressed', 'false'); }
function selectStep(next) {
  step = (next + allocations.length) % allocations.length;
  document.querySelectorAll('article').forEach((card, i) => {
    if (i === step) card.setAttribute('aria-current', 'step');
    else card.removeAttribute('aria-current');
  });
  $('step-status').textContent = `${copy[language].step}: ${step + 1} / 3 — ${copy[language].cards[step][0]}`;
}
function render() {
  const t = copy[language];
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
  document.title = `ITEM · ${t.title}`;
  document.querySelector('nav').setAttribute('aria-label', t.edition);
  document.querySelectorAll('[data-text]').forEach(el => { el.textContent = t[el.dataset.text]; });
  $('pre').textContent = headlineMoney(round.preMoney);
  $('raise').textContent = headlineMoney(round.primary);
  $('post').textContent = headlineMoney(round.postMoney);
  $('stake').textContent = new Intl.NumberFormat(language, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(round.ownership.value);
  $('formula').textContent = `${money(round.ownership.numerator)} / ${money(round.ownership.denominator)} = ${round.ownership.numerator} / ${round.ownership.denominator}`;
  $('scenario-status').textContent = inputState === 'applied' ? (statusKey ? t[statusKey] : '') : t[inputState === 'invalid' ? 'unapplied' : inputState];
  $('error').textContent = inputState === 'invalid' ? t.invalid : '';
  $('allocations').replaceChildren(...allocations.map((percent, i) => {
    const card = document.createElement('article');
    const [name, role, goal, evidence] = t.cards[i];
    // All content comes from the local, public-safe dictionary, never form input.
    card.innerHTML = `<span class="badge"></span><h3></h3><p class="amount"></p><p class="goal"></p><dl><dt></dt><dd></dd><dt class="detail"></dt><dd class="detail"></dd></dl>`;
    card.querySelector('.badge').textContent = t.pending;
    card.querySelector('h3').textContent = name;
    card.querySelector('.amount').textContent = `${percent}% · ${money(round.primary * percent / 100)}`;
    card.querySelector('.goal').textContent = goal;
    const dt = card.querySelectorAll('dt'), dd = card.querySelectorAll('dd');
    dt[0].textContent = t.owner; dd[0].textContent = role;
    dt[1].textContent = t.proof; dd[1].textContent = evidence;
    return card;
  }));
  $('total').textContent = `${t.total}: 100% · ${money(round.primary)}`;
  $('motion-note').hidden = !motion.matches;
  $('play').disabled = motion.matches;
  $('play').setAttribute('aria-pressed', String(timer !== null));
  if (timer !== null) $('play').textContent = t.pause;
  selectStep(step);
}
$('language').addEventListener('change', event => { language = event.target.value; render(); });
$('edition').addEventListener('change', event => { document.body.dataset.edition = event.target.value; });
$('play').addEventListener('click', () => {
  if (timer !== null) return pause();
  if (motion.matches) return;
  timer = setInterval(() => { if (step === 2) pause(); else selectStep(step + 1); }, 2500);
  $('play').textContent = copy[language].pause;
  $('play').setAttribute('aria-pressed', 'true');
});
$('replay').addEventListener('click', () => { pause(); selectStep(0); });
for (const [id, delta] of [['previous', -1], ['next', 1]]) $(id).addEventListener('click', () => { pause(); selectStep(step + delta); });
document.addEventListener('keydown', event => {
  if (/INPUT|SELECT|TEXTAREA/.test(event.target.tagName) || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); pause(); selectStep(step + (event.key === 'ArrowRight' ? 1 : -1)); }
});
$('scenario-form').addEventListener('input', () => {
  if (inputState !== 'invalid') inputState = 'draft';
  render();
});
$('scenario-form').addEventListener('submit', event => {
  event.preventDefault();
  try {
    const updated = calculateRound($('pre-input').valueAsNumber, $('raise-input').valueAsNumber);
    round = updated;
    scenario = updated.preMoney !== baseline.preMoney || updated.primary !== baseline.primary;
    statusKey = scenario ? 'scenario' : 'baseline';
    inputState = 'applied';
    pause(); selectStep(0); render();
  } catch { inputState = 'invalid'; render(); }
});
$('reset').addEventListener('click', () => {
  round = calculateRound(); scenario = false; statusKey = 'baseline';
  $('pre-input').value = baseline.preMoney; $('raise-input').value = baseline.primary;
  inputState = 'applied'; pause(); step = 0; render();
});
$('print').addEventListener('click', () => { pause(); window.print(); });
window.addEventListener('beforeprint', pause);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
motion.addEventListener('change', () => { pause(); render(); });
render();

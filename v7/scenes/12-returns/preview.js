'use strict';
const copy = {
  en: {
    kicker:'12 / Exit return sensitivity', language:'Language', edition:'Reading mode', full:'Full', brief:'Brief', print:'Print',
    title:'What must an exit be worth?', intro:'Start with this round’s exact ownership. Then separate the effects of dilution, time and capital loss.',
    status:'Illustrative gross model · not a return promise', source:'Source: public VC Pitch 74062d9; proposed round from scene 10, pinned at 36b7d2c. USD throughout. Scenarios are arithmetic illustrations, not verified outcomes.',
    multiple:'Gross multiple', capital:'Capital structure', base:'No future dilution', diluted:'Two new equity rounds', years:'Holding period', five:'5 years', eight:'8 years', reset:'Restore defaults',
    equity:'Required distributable equity value at exit', equityNote:'Equity available for pro rata distribution to shareholders, not enterprise value or the next financing valuation.',
    stake:'Investor ownership', proceeds:'Gross proceeds to investor', gross:'Before preferences, tax and fees.', annualized:'Annualized gross return',
    riskTitle:'0.5× means losing half the principal', risk:'On USD 30 million invested, 0.5× returns USD 15 million: a USD 15 million loss. The investment may also lose all its principal. Neither this model nor a future financing guarantees liquidity or returns.',
    comparison:'Same investment. Different exit thresholds.', tableNote:'Each threshold uses full-precision ownership. Values in USD billions; decimal half-up rounding at display only. The selected holding period does not change these thresholds.',
    walkthrough:'Follow the calculation', play:'Play', pause:'Pause', replay:'Replay', previous:'Previous step', next:'Next step',
    steps:['Read proposed terms: USD 600m pre-money + USD 30m primary = USD 630m post-money. Ownership is exactly 30/630, not 4.76%.','Apply dilution only when selected: retain 1,200/1,300 × 2,100/2,250 of the original holding. No follow-on investment by this investor.','Divide invested principal × target multiple by the exact exit ownership. This gives distributable equity value, not a financing valuation.','Apply time separately: gross annualized return = multiple^(1/years) − 1. The exit threshold stays the same.'],
    methodTitle:'Reproducible assumptions', method:'Pro rata proceeds = distributable exit equity value × ownership. Target equity value = original investment × gross multiple / exact ownership. Scene 10 supplies integer USD terms and the exact ownership fraction; both reading modes use the same model.',
    dilutionMath:'Illustration: raise USD 100m at USD 1.2bn pre-money, then USD 150m at USD 2.1bn pre-money. Without participating, ownership becomes (30/630) × (1,200/1,300) × (2,100/2,250) ≈ 4.10%. These are new share issues, not exits.',
    timeMath:'At 5×, holding for 5 years gives about 38.0% annualized gross return; 8 years gives about 22.3%. Exit equity value is unchanged. Interim distributions are not modeled.',
    limitsTitle:'Scope and evidence limits', limits:'Assumes pro rata distribution. Excludes option pools, convertibles, liquidation preferences, debt waterfalls, taxes, fees and other rights. No probability of achieving an exit is estimated. Proposed terms and illustrative future rounds remain unverified; no return is promised.',
    technology:'Headless Neuro-Symbolic AI retained. New AI OS remains UAT. This preview has no live-system connection.', keys:'Keyboard: Tab to controls; Enter or Space to activate. Left/Right arrows outside selectors step through the calculation.',
    changed:'Scenario updated; previous results are invalid. All values now use the conditions below.', restored:'Defaults restored: 5×, no future dilution, 5 years.', reduced:'Reduced motion: automatic playback disabled. Use Previous and Next.', step:'Calculation step', ownershipBase:'Exact holding: 30 / 630.', ownershipDiluted:'No follow-on: (30 / 630) × (1,200 / 1,300) × (2,100 / 2,250).', currency:'USD', billion:'bn', yearSuffix:'years'
  },
  zh: {
    kicker:'12 / 退出回报敏感性', language:'语言', edition:'阅读模式', full:'完整版', brief:'简版', print:'打印', title:'退出多大，才能达到目标回报？', intro:'从本轮精确持股出发，分开查看后续稀释、持有时间与本金损失的影响。',
    status:'示例毛回报模型 · 不承诺回报', source:'来源：公开 VC Pitch 74062d9；拟议融资取自场景 10，固定版本 36b7d2c。全部金额为美元。情景仅作算术模拟，不是已验证结果。',
    multiple:'毛回报倍数', capital:'股本结构', base:'无后续稀释', diluted:'两轮新增股权融资', years:'持有期限', five:'5 年', eight:'8 年', reset:'恢复默认', equity:'退出时所需可分配股权价值', equityNote:'指可按比例分配给股东的股权价值，不是企业价值或下一轮融资估值。',
    stake:'投资人持股', proceeds:'投资人所得毛额', gross:'未计优先权、税费。', annualized:'年化毛回报', riskTitle:'0.5 倍意味着损失一半本金', risk:'投入 3000 万美元，0.5 倍仅收回 1500 万美元，即损失 1500 万美元。也可能损失全部本金。本模型及未来融资均不保证流动性或回报。',
    comparison:'同一投资，不同退出门槛。', tableNote:'所有门槛使用全精度持股。表内单位为亿美元；仅展示时按十进制四舍五入。所选期限不改变退出门槛。', walkthrough:'逐步查看计算', play:'播放', pause:'暂停', replay:'重播', previous:'上一步', next:'下一步',
    steps:['读取拟议条款：6 亿美元投前加 3000 万美元新股融资，投后 6.3 亿美元。精确持股为 30/630，而非 4.76%。','仅在选定时应用稀释：保留原持股的 1200/1300 × 2100/2250。本轮投资人不跟投。','投入本金乘目标倍数，再除以精确退出持股。所得为可分配股权价值，不是下一轮融资估值。','时间单独计算：年化毛回报＝倍数^(1/年数)－1。退出价值门槛保持不变。'],
    methodTitle:'可复算的假设', method:'按比例所得＝可分配退出股权价值×持股。目标股权价值＝本轮本金×毛回报倍数／精确持股。场景 10 提供整数美元条款与精确持股分数；两种阅读模式使用同一模型。',
    dilutionMath:'示例：先按 12 亿美元投前增发 1 亿美元，再按 21 亿美元投前增发 1.5 亿美元。不跟投时持股为 (30/630) × (1200/1300) × (2100/2250)，约 4.10%。这是新增股权融资，不是退出。',
    timeMath:'5 倍回报在 5 年时年化毛回报约 38.0%，8 年时约 22.3%；退出股权价值不变。未模拟中途分红。', limitsTitle:'范围与证据限制', limits:'假设按比例分配。未计期权池、可转债、清算优先权、债务分配顺序、税费及其他权利。未估计达成退出的概率。拟议条款及后续融资示例尚未验证，不承诺回报。',
    technology:'保留 Headless Neuro-Symbolic AI。新版 AI OS 仍为 UAT。本预览不连接真实系统。', keys:'键盘：Tab 移动到控件，Enter 或空格操作；选择框外用左右箭头逐步查看。', changed:'情景已更新，旧结果失效。所有数值均使用下方条件。', restored:'已恢复默认：5 倍，无后续稀释，5 年。', reduced:'减动模式：自动播放已禁用，请使用上一步与下一步。', step:'计算步骤', ownershipBase:'精确持股：30 / 630。', ownershipDiluted:'不跟投：(30 / 630) × (1200 / 1300) × (2100 / 2250)。', currency:'美元', billion:'亿美元', yearSuffix:'年'
  },
  ja: {
    kicker:'12 / エグジットの感応度', language:'言語', edition:'表示モード', full:'詳細版', brief:'要約版', print:'印刷', title:'目標リターンに必要な売却価値は？', intro:'今回の正確な持分から、希薄化、保有期間、元本損失の影響を分けて確認する。',
    status:'グロス収益の試算 · リターンの約束ではない', source:'出典：公開 VC Pitch 74062d9。調達案はシーン 10 の固定版 36b7d2c。すべて米ドル。計算例であり検証済みの成果ではない。', multiple:'グロス倍率', capital:'資本構成', base:'追加の希薄化なし', diluted:'新株調達を2回実施', years:'保有期間', five:'5年', eight:'8年', reset:'初期条件に戻す', equity:'売却時に必要な分配可能株式価値', equityNote:'持分に応じて株主に分配できる株式価値。企業価値や次回調達時の評価額ではない。',
    stake:'投資家の持分', proceeds:'投資家へのグロス分配額', gross:'優先権、税金、手数料の控除前。', annualized:'年率グロス収益', riskTitle:'0.5倍は元本の半分を失うこと', risk:'3,000万米ドルを投資して0.5倍なら、回収は1,500万米ドル、損失も1,500万米ドル。元本の全額を失う可能性もある。本モデルも将来の調達も換金やリターンを保証しない。',
    comparison:'同じ投資でも売却の必要価値は変わる。', tableNote:'持分は全精度で計算。単位は10億米ドル。表示時のみ十進四捨五入。保有期間を変えても必要価値は変わらない。', walkthrough:'計算を順に確認', play:'再生', pause:'一時停止', replay:'最初から', previous:'前へ', next:'次へ',
    steps:['調達案：調達前6億米ドル＋新株3,000万米ドル＝調達後6.3億米ドル。正確な持分は30/630であり、4.76%を計算入力にしない。','選択時のみ希薄化を適用：元の持分に1200/1300 × 2100/2250を掛ける。今回の投資家は追加投資しない。','元本×目標倍率を売却時の正確な持分で割る。分配可能株式価値であり、次回の調達評価額ではない。','期間を別に計算：年率グロス収益＝倍率^(1/年数)−1。必要な売却価値は変わらない。'],
    methodTitle:'再計算できる前提', method:'比例分配額＝売却時の分配可能株式価値×持分。必要株式価値＝今回の元本×グロス倍率／正確な持分。シーン10の整数米ドル条件と正確な持分を使い、両表示モードで同じモデルを共有。', dilutionMath:'例：調達前12億米ドルで1億米ドルを新株調達し、次に調達前21億米ドルで1.5億米ドルを調達。追加投資なしの持分は (30/630) × (1200/1300) × (2100/2250) ≈ 4.10%。新株調達であり売却ではない。', timeMath:'5倍の場合、5年保有なら年率グロス収益は約38.0%、8年なら約22.3%。必要株式価値は同じ。途中の分配は計算しない。',
    limitsTitle:'範囲と証拠の限界', limits:'持分に比例した分配を仮定。オプションプール、転換証券、清算優先権、債務の分配順位、税金、手数料、その他の権利は除外。売却を達成する確率は推定しない。提示条件と将来の調達例は未検証。リターンを約束しない。', technology:'Headless Neuro-Symbolic AIを維持。新AI OSは引き続きUAT。実システムに接続しない。', keys:'キーボード：Tabで移動、Enterまたはスペースで操作。選択欄の外では左右矢印で手順を切り替え。', changed:'条件を更新。以前の結果は無効。すべての数値は以下の条件で再計算。', restored:'初期条件に復帰：5倍、追加希薄化なし、5年。', reduced:'動きを減らす設定：自動再生は無効。前へ・次へを使用。', step:'計算手順', ownershipBase:'正確な持分：30 / 630。', ownershipDiluted:'追加投資なし：(30 / 630) × (1200 / 1300) × (2100 / 2250)。', currency:'米ドル', billion:'bn', yearSuffix:'年'
  }
};
const $ = id => document.getElementById(id);
let language = 'en', edition = 'full', scenario = { multiple:5, diluted:false, years:5 }, step = 0, timer = null, changed = false;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const equityText = result => language === 'zh' ? `${result.equityHundredMillion} 亿美元` : `USD ${result.equityBillion}bn`;
function pause() { clearInterval(timer); timer = null; $('play').setAttribute('aria-pressed','false'); }
function renderStep() {
  const c = copy[language];
  $('steps').replaceChildren(...c.steps.map((text, i) => { const li = document.createElement('li'); li.textContent = text; if(i === step) li.setAttribute('aria-current','step'); return li; }));
  $('step-status').textContent = `${c.step} ${step + 1} / 4`;
}
function render() {
  const c = copy[language], result = ItemReturns.calculate(scenario);
  document.documentElement.lang = language;
  document.title = `ITEM · ${c.title}`;
  document.body.dataset.edition = edition;
  document.querySelectorAll('[data-copy]').forEach(el => { el.textContent = c[el.dataset.copy]; });
  $('revision').textContent = changed ? c.changed : c.restored;
  $('equity').textContent = equityText(result);
  $('active-scenario').textContent = `${scenario.multiple}× · ${scenario.diluted ? c.diluted : c.base} · ${scenario.years} ${c.yearSuffix}`;
  $('stake').textContent = `${(result.ownership.value * 100).toFixed(2)}%`;
  $('stake-basis').textContent = scenario.diluted ? c.ownershipDiluted : c.ownershipBase;
  $('proceeds').textContent = `${c.currency} ${result.proceedsUSD.toLocaleString(language)}`;
  $('annualized').textContent = `${(result.grossAnnualized * 100).toFixed(1)}%`;
  $('annual-basis').textContent = `${scenario.multiple}× · ${scenario.years} ${c.yearSuffix}`;
  $('comparison').replaceChildren(...ItemReturns.multiples.map(multiple => {
    const row = document.createElement('tr');
    for (const value of [`${multiple}×`, ...[false,true].map(diluted => { const r = ItemReturns.calculate({ ...scenario, multiple, diluted }); return language === 'zh' ? r.equityHundredMillion : r.equityBillion; })]) { const cell = document.createElement(row.children.length ? 'td':'th'); cell.textContent = value; if(!row.children.length) cell.scope = 'row'; row.append(cell); }
    return row;
  }));
  $('play').disabled = motion.matches;
  $('motion-note').textContent = motion.matches ? c.reduced : '';
  renderStep();
}
for(const id of ['multiple','capital','years']) $(id).addEventListener('change', () => {
  pause(); step = 0; changed = true;
  scenario = { multiple:Number($('multiple').value), diluted:$('capital').value === 'diluted', years:Number($('years').value) }; render();
});
$('language').addEventListener('change', () => { language = $('language').value; render(); });
$('edition').addEventListener('change', () => { edition = $('edition').value; render(); });
$('reset').addEventListener('click', () => { pause(); step = 0; changed = false; scenario = { multiple:5, diluted:false, years:5 }; $('multiple').value='5'; $('capital').value='base'; $('years').value='5'; render(); });
function advance(delta) { pause(); step = Math.max(0,Math.min(3,step+delta)); renderStep(); }
$('previous').addEventListener('click',()=>advance(-1)); $('next').addEventListener('click',()=>advance(1));
$('pause').addEventListener('click',pause);
$('replay').addEventListener('click',()=>{pause();step=0;renderStep();});
$('play').addEventListener('click',()=>{ if(motion.matches || timer) return; if(step===3)step=0; renderStep(); $('play').setAttribute('aria-pressed','true'); timer=setInterval(()=>{ step++;renderStep();if(step===3)pause(); },2500); });
$('print').addEventListener('click',()=>{ pause(); window.print(); });
motion.addEventListener('change',()=>{pause();render();});
document.addEventListener('keydown',event=>{if(event.target.closest('select,input,textarea') || !['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();advance(event.key==='ArrowRight'?1:-1);});
window.addEventListener('beforeprint',pause);
render();

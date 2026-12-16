(function (global) {
  'use strict';
  const copy = {
    en: {
      title: 'One call. Trace the payment.', intro: 'Start with a payment question. Verify the caller, match the order, then follow the receipt through invoice allocations.',
      badge: 'Composite simulation · simulated data', scope: 'Source: local fictional fixtures. Scope: payment reconciliation only; no ERP connection or posting.',
      conditions: '01 / Check the context', identity: 'Caller identity', wrong: 'Unverified caller', verified: 'Verified demo customer C-001',
      order: 'Order relationship', match: 'SO-DEMO-05 belongs to C-001', mismatch: 'Order belongs to another customer',
      access: 'Access permission', allowed: 'Authorized to view payment records', denied: 'No permission',
      paid: 'Payment condition', partial: 'Original receipt only · $10,000', full: 'With supplemental receipt · +$1,000',
      phone: 'A telephone number is a contact clue, never proof of payer identity. Verification is a simulated assertion, not real authentication.',
      playback: '02 / Follow the evidence', stages: ['Customer service call', 'Verify identity and permission', 'Confirm customer and order', 'Reconcile receipt to invoices', 'Answer payment status'],
      messages: ['“I sent the payment. Is there still a balance?” Begin with verified customer evidence.', 'Identity and access checks passed for demo customer C-001.', 'Order SO-DEMO-05 is confirmed for C-001. Both invoices belong to this order.', 'Trace R-DEMO-01 ($10,000) → INV-DEMO-A ($6,000) + INV-DEMO-B ($4,000).', 'The answer is limited to payment status. Shipping requires a separate decision.'],
      extra: 'Supplemental R-DEMO-02 ($1,000) → INV-DEMO-B ($1,000).',
      stop: 'Stopped · hand off to a human', reasons: ['Identity is unverified. Do not expose payment records.', 'Order does not match this customer. Do not expose payment records.', 'Permission is missing. Do not expose payment records.'],
      next: 'Next step', back: 'Previous', play: 'Play', pause: 'Pause', replay: 'Replay', print: 'Print',
      reduced: 'Reduced motion: automatic playback is disabled. Use Next step.', running: 'Playing · one step every 4 seconds', paused: 'Paused · advance at your own pace', complete: 'Complete',
      invoice: 'Invoice', billed: 'Billed', applied: 'Applied', balance: 'Open', ledger: 'Simulated allocations · USD',
      outstanding: 'Still due', settled: 'Paid in full', withheld: 'Payment result unavailable until all checks and reconciliation complete.',
      boundary: 'Payment status only. No shipment release is issued.', invalidated: 'Conditions changed. Previous result is invalid; verify again.',
      footer: 'Headless Neuro-Symbolic AI · illustrated workflow. New AI OS: UAT, not a claim of production capability.',
      step: 'Step', of: 'of', resultSource: 'Evidence: simulated receipt-to-invoice relationships for SO-DEMO-05. This is a read-only calculation, not an accounting transaction.',
      language: 'Language', scenario: 'Current simulated conditions'
    },
    zh: {
      title: '一通来电，追到一笔收款。', intro: '从付款疑问出发，核实来电者、匹配订单，再沿收款与发票核销关系核对余额。',
      badge: '综合模拟 · 模拟数据', scope: '来源：本地虚构样例。范围：仅付款核对，不连接 ERP，不执行入账。',
      conditions: '01 / 核对上下文', identity: '来电者身份', wrong: '身份未核实', verified: '已核实模拟客户 C-001',
      order: '订单关系', match: 'SO-DEMO-05 属于 C-001', mismatch: '订单属于其他客户',
      access: '访问权限', allowed: '有权查看付款记录', denied: '无权限', paid: '付款条件', partial: '仅原始收款 · 10,000 美元', full: '加上补充收款 · 1,000 美元',
      phone: '电话号码只是联系线索，不能作为付款人身份凭据。此处的核实状态是模拟条件，并非真实身份认证。',
      playback: '02 / 沿关系核对证据', stages: ['客服来电', '核实身份与权限', '确认客户与订单', '收款与发票核销', '回答付款状态'],
      messages: ['“我已经付款了，还有欠款吗？”先从经核实的客户证据开始。', '模拟客户 C-001 的身份与访问权限核验通过。', '已确认订单 SO-DEMO-05 属于 C-001，两张发票均关联该订单。', '收款 R-DEMO-01（10,000 美元）→ INV-DEMO-A（6,000 美元）及 INV-DEMO-B（4,000 美元）。', '这里只回答付款状态。发运放行需要另行判断。'],
      extra: '补充收款 R-DEMO-02（1,000 美元）→ INV-DEMO-B（1,000 美元）。',
      stop: '已停止 · 转交人工', reasons: ['身份未核实，不展示付款记录。', '订单与该客户不匹配，不展示付款记录。', '缺少权限，不展示付款记录。'],
      next: '下一步', back: '上一步', play: '播放', pause: '暂停', replay: '重播', print: '打印',
      reduced: '减动模式：已停用自动播放，请使用下一步。', running: '播放中 · 每四秒推进一步', paused: '已暂停 · 可逐步查看', complete: '已完成',
      invoice: '发票', billed: '应收', applied: '已核销', balance: '未结', ledger: '模拟核销 · 美元',
      outstanding: '仍有欠款', settled: '已付清', withheld: '全部核验与核销完成后才提供付款结果。',
      boundary: '仅为付款状态，不签发发运放行。', invalidated: '条件已改变，旧结果已失效，请重新核验。',
      footer: 'Headless Neuro-Symbolic AI · 工作流示意。新版 AI OS 仍为 UAT，不代表已具备生产能力。',
      step: '步骤', of: '/', resultSource: '依据：SO-DEMO-05 的模拟收款与发票核销关系。这里只读计算，不执行会计入账。',
      language: '语言', scenario: '当前模拟条件'
    },
    ja: {
      title: '一本の電話から、入金をたどる。', intro: '支払いの問い合わせから始め、本人と受注を確認し、入金と請求書の消込関係から未払額を調べます。',
      badge: '複合シミュレーション・模擬データ', scope: '出典：ローカルの架空データ。対象：支払照合のみ。ERP 接続や計上は行いません。',
      conditions: '01 / 前提を確認', identity: '発信者の本人確認', wrong: '本人未確認', verified: '模擬顧客 C-001 を確認済み',
      order: '受注との関係', match: 'SO-DEMO-05 は C-001 に帰属', mismatch: '別の顧客に属する受注',
      access: 'アクセス権限', allowed: '支払記録の閲覧権限あり', denied: '権限なし', paid: '支払条件', partial: '当初の入金のみ・10,000 米ドル', full: '追加入金あり・1,000 米ドル',
      phone: '電話番号は連絡の手掛かりであり、支払者の本人確認の証拠ではありません。確認済みの状態は模擬条件であり、実際の認証ではありません。',
      playback: '02 / 証拠の関係をたどる', stages: ['問い合わせの電話', '本人と権限を確認', '顧客と受注を確認', '入金を請求書に消込', '支払状況を回答'],
      messages: ['「支払い済みですが、未払額はありますか？」確認された顧客の証拠から始めます。', '模擬顧客 C-001 の本人確認と権限確認が完了しました。', '受注 SO-DEMO-05 は C-001 に属し、両請求書はこの受注に紐付きます。', '入金 R-DEMO-01（10,000 米ドル）→ INV-DEMO-A（6,000 米ドル）と INV-DEMO-B（4,000 米ドル）。', '回答は支払状況に限定します。出荷許可には別の判断が必要です。'],
      extra: '追加入金 R-DEMO-02（1,000 米ドル）→ INV-DEMO-B（1,000 米ドル）。',
      stop: '停止・担当者に引き継ぐ', reasons: ['本人未確認のため、支払記録は表示しません。', '受注と顧客が一致しないため、支払記録は表示しません。', '権限がないため、支払記録は表示しません。'],
      next: '次のステップ', back: '戻る', play: '再生', pause: '一時停止', replay: '最初から', print: '印刷',
      reduced: '動きを抑える設定：自動再生は無効です。次のステップを使用してください。', running: '再生中・4 秒ごとに進む', paused: '一時停止中・手動で確認できます', complete: '完了',
      invoice: '請求書', billed: '請求額', applied: '消込済', balance: '未払', ledger: '模擬消込・米ドル',
      outstanding: '未払額あり', settled: '全額支払済み', withheld: '確認と消込がすべて完了した後に支払結果を表示します。',
      boundary: '支払状況のみ。出荷許可は発行しません。', invalidated: '条件が変わったため、以前の結果は無効です。再確認してください。',
      footer: 'Headless Neuro-Symbolic AI・業務フローの例示。新 AI OS は UAT 段階であり、本番稼働の主張ではありません。',
      step: 'ステップ', of: '/', resultSource: '根拠：SO-DEMO-05 の模擬入金と請求書の消込関係。読み取り専用の計算であり、会計計上ではありません。',
      language: '言語', scenario: '現在の模擬条件'
    }
  };

  // Amounts are integer cents; every view is derived from the same fictional fixtures.
  const invoices = Object.freeze([{ id: 'INV-DEMO-A', cents: 600000 }, { id: 'INV-DEMO-B', cents: 500000 }].map(Object.freeze));
  function calculate(supplemental) {
    let available = 1000000 + (supplemental ? 100000 : 0);
    const rows = invoices.map(invoice => {
      const applied = Math.min(invoice.cents, available);
      available -= applied;
      return { ...invoice, applied, open: invoice.cents - applied };
    });
    return { rows, openCents: rows.reduce((sum, row) => sum + row.open, 0), receiptCents: supplemental ? 1100000 : 1000000 };
  }

  function mount(root, options = {}) {
    let lang = Object.hasOwn(copy, options.lang) ? options.lang : 'en';
    let step = 0, stopped = false, invalidated = false, timer = null, destroyed = false;
    let conditions = { identity: false, order: true, access: true, paid: false };
    const motion = global.matchMedia('(prefers-reduced-motion: reduce)');
    root.classList.add('receipt-scene');
    const t = () => copy[lang];
    const money = cents => new Intl.NumberFormat({ en: 'en-US', zh: 'zh-CN', ja: 'ja-JP' }[lang], { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(cents / 100);
    function getResult() {
      if (destroyed || step !== 4 || stopped) return null;
      const result = calculate(conditions.paid);
      return { version: 1, evidence: 'composite-simulation', customerId: 'C-001', orderId: 'SO-DEMO-05', currency: 'USD', receiptCents: result.receiptCents, openCents: result.openCents, paymentStatus: result.openCents === 0 ? 'paid' : 'outstanding', shipmentDecision: null };
    }
    function notify() { root.dispatchEvent(new CustomEvent('receipt:result', { bubbles: true, detail: getResult() })); }
    function pause() { global.clearInterval(timer); timer = null; }
    function reason() { return !conditions.identity ? 0 : !conditions.order ? 1 : !conditions.access ? 2 : -1; }
    function advance() {
      if (stopped || step === 4) return;
      if (reason() !== -1) { stopped = true; pause(); }
      else { step += 1; if (step === 4) pause(); }
      invalidated = false;
      render(); notify();
    }
    function select(name, label, yes, no) {
      return `<label for="receipt-${name}">${label}</label><select id="receipt-${name}" data-condition="${name}"><option value="false" ${!conditions[name] ? 'selected' : ''}>${no}</option><option value="true" ${conditions[name] ? 'selected' : ''}>${yes}</option></select>`;
    }
    function render() {
      const c = t(), result = calculate(conditions.paid);
      const active = root.contains(document.activeElement) ? document.activeElement.id : '';
      const ledger = step >= 3 && !stopped ? `<p>${c.messages[3]}</p>${conditions.paid ? `<p>${c.extra}</p>` : ''}<table><caption>${c.ledger}</caption><thead><tr><th scope="col">${c.invoice}</th><th scope="col">${c.billed}</th><th scope="col">${c.applied}</th><th scope="col">${c.balance}</th></tr></thead><tbody>${result.rows.map(row => `<tr><th scope="row">${row.id}</th><td>${money(row.cents)}</td><td>${money(row.applied)}</td><td>${money(row.open)}</td></tr>`).join('')}</tbody></table><p class="source">${c.resultSource}</p>` : '';
      root.lang = lang === 'zh' ? 'zh-CN' : lang;
      root.innerHTML = `<header><span class="brand">ITEM / V7 / 05</span><nav class="languages" aria-label="${c.language}">${[['en','English'],['zh','中文'],['ja','日本語']].map(([code, label]) => `<button id="receipt-lang-${code}" data-lang="${code}" aria-pressed="${lang === code}">${label}</button>`).join('')}</nav></header>
        <h1>${c.title}</h1><span class="badge">${c.badge}</span><p class="intro">${c.intro}</p><p class="source">${c.scope}</p>
        <div class="grid"><section class="panel" aria-label="${c.scenario}"><h2>${c.conditions}</h2>
        ${select('identity', c.identity, c.verified, c.wrong)}${select('order', c.order, c.match, c.mismatch)}${select('access', c.access, c.allowed, c.denied)}${select('paid', c.paid, c.full, c.partial)}<p class="footnote">${c.phone}</p></section>
        <section class="panel"><h2>${c.playback}</h2><ol>${c.stages.map((label, i) => `<li ${i === step ? 'aria-current="step"' : ''}>${label}</li>`).join('')}</ol>
        <div id="receipt-live" role="status" aria-live="polite" aria-atomic="true"><p class="stage">${c.step} ${step + 1} ${c.of} 5 · ${stopped ? c.stop : step === 4 ? c.complete : timer ? c.running : c.paused}</p>
        ${invalidated ? `<p>${c.invalidated}</p>` : ''}<p>${stopped ? c.reasons[reason()] : c.messages[step === 3 ? 2 : step]}</p>${ledger}
        ${step === 4 && !stopped ? `<div class="result"><strong>${result.openCents ? c.outstanding : c.settled}</strong><p class="amount" data-open-cents="${result.openCents}">${money(result.openCents)}</p><p>${c.boundary}</p></div>` : `<p class="source">${c.withheld}</p>`}</div>
        <div class="controls"><button id="receipt-back" ${step === 0 || stopped ? 'disabled' : ''}>${c.back}</button><button class="primary" id="receipt-next" ${step === 4 || stopped ? 'disabled' : ''}>${c.next}</button><button id="receipt-play" ${motion.matches || stopped || step === 4 ? 'disabled' : ''}>${timer ? c.pause : c.play}</button><button id="receipt-replay">${c.replay}</button><button id="receipt-print">${c.print}</button></div>${motion.matches ? `<p class="footnote">${c.reduced}</p>` : ''}</section></div><footer class="footnote">${c.footer}</footer>`;
      if (active) {
        const target = root.querySelector(`#${active}`);
        (target?.disabled ? root.querySelector('#receipt-replay') : target)?.focus({ preventScroll: true });
      }
    }
    function click(event) {
      const button = event.target.closest('button');
      if (!button || !root.contains(button)) return;
      if (button.dataset.lang) { pause(); lang = button.dataset.lang; render(); return; }
      switch (button.id) {
        case 'receipt-next': pause(); advance(); break;
        case 'receipt-back': pause(); step = Math.max(0, step - 1); render(); notify(); break;
        case 'receipt-replay': pause(); step = 0; stopped = false; invalidated = false; render(); notify(); break;
        case 'receipt-play':
          if (timer) pause();
          else if (!motion.matches) timer = global.setInterval(advance, 4000);
          render(); break;
        case 'receipt-print': pause(); render(); global.print(); break;
      }
    }
    function change(event) {
      const name = event.target.dataset.condition;
      if (!Object.hasOwn(conditions, name)) return;
      pause(); conditions = { ...conditions, [name]: event.target.value === 'true' };
      step = 0; stopped = false; invalidated = true; render(); notify();
    }
    function onMotion() { pause(); render(); }
    function keydown(event) {
      const select = event.target;
      if (!select.dataset.condition || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const value = ['ArrowDown', 'End'].includes(event.key) ? 'true' : 'false';
      if (select.value === value) return;
      select.value = value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    root.addEventListener('click', click);
    root.addEventListener('change', change);
    root.addEventListener('keydown', keydown);
    motion.addEventListener('change', onMotion);
    render(); notify();
    return { getResult, destroy() { if (destroyed) return; destroyed = true; step = 0; pause(); root.removeEventListener('click', click); root.removeEventListener('change', change); root.removeEventListener('keydown', keydown); motion.removeEventListener('change', onMotion); root.replaceChildren(); notify(); } };
  }
  global.ITEMReceipt = Object.freeze({ mount });
})(window);

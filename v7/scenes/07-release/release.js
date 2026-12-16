(function (global) {
  'use strict';
  const copy = {
    en: {
      title:'Paid in full. Can the goods ship?', badge:'Composite simulation · fictional data',
      intro:'Continue the same call and order from scene 05. Payment is one prerequisite; release requires separate authority and execution evidence.',
      scope:'Source: reviewed scene 05 payment evidence + local fictional release rules. Scope: one simulated order; no real UAT, ERP, warehouse or transport connection. Cross-system links are simulated assertions, not verified production integrations.',
      systems:['Customer service','Finance','Order management','Warehouse','Transport'], conditions:'01 / Release prerequisites', flow:'02 / Decision and execution',
      labels:['Order and customer links','Release approval','Order freeze','Warehouse readiness','Transport departure','Business receipt'],
      choices:[['Unverified relationship','Verified simulated SO-DEMO-05 / C-001 links'],['No release authority · human approval needed','Human approval granted · simulation'],['Still frozen','Freeze explicitly cleared'],['Goods incomplete','Goods ready'],['Missed departure · reschedule required','Within approved departure window'],['Missing receipt','Valid receipt','Stale receipt','Wrong order receipt']],
      stages:['Receive payment evidence','Verify five-system relationship','Check release rules and approval','Request accepted · awaiting verification','Verify business execution receipt'],
      reasons:{payment:'Payment evidence unavailable. Complete scene 05 below; no release decision.',outstanding:'Balance outstanding. Return to finance; release blocked.',link:'Relationship not verified. Hand off to a human; release blocked.',approval:'No release authority. Ask an authorized human to approve.',freeze:'Order remains frozen. Paid does not automatically unfreeze it.',ready:'Goods are not ready. Wait for warehouse confirmation.',window:'Departure missed. Reschedule and obtain a fresh approval before retrying.'},
      waiting:'Ready to inspect. No execution has occurred.', eligible:'Prerequisites satisfied. Continue to the simulated release request.', pending:'Request accepted. Business execution is still unverified.', missing:'No valid receipt. Keep pending and reconcile with the executing system.', rejected:'Receipt rejected: stale, mismatched or unrelated to this request. Keep pending.', done:'Execution verified · simulated business receipt',
      next:'Next step',back:'Previous',replay:'Replay',play:'Play',pause:'Pause',print:'Print',brief:'Brief',detail:'Due diligence',paused:'Paused · manual steps available',playing:'Playing · 4 seconds per step',reduced:'Reduced motion: autoplay disabled; use Next step.',
      source:'Payment source: scene 05 controller, reviewed fixed version. SO-DEMO-05 / C-001 · USD. No parallel payment fixture.', noPayment:'No current payment evidence', paid:'Paid in full', outstanding:'Still due',
      invalid:'Previous decision and receipt invalidated. Verify again.', audit:'Event → rule → authority → result', rules:['Current payment evidence → zero balance required → finance evidence only → no shipping permission','Verified order/customer links → same order in all systems → simulated relationship check → eligible for rule evaluation','Approval + freeze cleared + goods ready + valid window → human approval required → no automatic unfreeze','Idempotent request → same business action reused on replay → accepted request is not completion','Receipt → current request, revision, order and executed status must match → otherwise pending'],
      request:'Simulated execution requests', receipt:'Receipt verification', revision:'Premise revision', boundary:'All outcomes are composite simulation. No enterprise records are changed. Replay reuses the same simulated business request. Changing conditions, stepping back, or changing payment evidence invalidates the displayed result.',
      footer:'Headless Neuro-Symbolic AI · illustrated workflow. New AI OS remains UAT. Production integration and authorization remain to be verified.', language:'Language', mode:'Presentation', step:'Step'
    },
    zh: {
      title:'付清之后，货能发吗？',badge:'综合模拟 · 虚构数据',intro:'延续场景05的同一通来电和订单。付款只是前提之一，放行仍需单独授权和执行证据。',
      scope:'来源：已复审的场景05付款证据及本地虚构放行规则。范围：一笔模拟订单，不连接真实 UAT、ERP、仓库或运输系统。跨系统关系为模拟断言，尚非经核实的生产集成。',
      systems:['客服','财务','订单管理','仓储','运输'],conditions:'01 / 放行前提',flow:'02 / 判断与执行',labels:['订单与客户关系','放行审批','订单冻结','仓库备货','运输班次','业务回执'],
      choices:[['关系未核实','模拟 SO-DEMO-05 与 C-001 关系已核实'],['无放行权限，需人工审批','人工审批已通过，模拟'],['仍有冻结','冻结已明确解除'],['货未备齐','货已备齐'],['错过班次，必须重新安排','在已批准班次时限内'],['回执缺失','有效回执','旧回执','其他订单回执']],
      stages:['接收付款证据','核实五系统关联','核对放行规则与审批','请求成功，等待执行核验','核验业务执行回执'],
      reasons:{payment:'付款证据不可用，请先完成下方场景05，暂不判断放行。',outstanding:'余额不足，退回财务，禁止放行。',link:'关联未核实，转交人工，禁止放行。',approval:'无放行权限，请有权人员审批。',freeze:'订单仍有冻结，已付款不会自动解冻。',ready:'货未备齐，等待仓库确认。',window:'已错过班次，请重新安排并取得新审批后重试。'},
      waiting:'可以开始核对，尚未执行。',eligible:'前提满足，可继续发起模拟放行请求。',pending:'请求成功，但业务执行仍待核验。',missing:'未收到有效回执，保持待核验并向执行系统对账。',rejected:'回执被拒绝，版本过期、订单不匹配或不属于本次请求，保持待核验。',done:'执行已核验 · 模拟业务回执',
      next:'下一步',back:'上一步',replay:'重播',play:'播放',pause:'暂停',print:'打印',brief:'简版',detail:'尽调详版',paused:'已暂停，可逐步查看',playing:'播放中，每四秒一步',reduced:'减动模式已停用自动播放，请使用下一步。',
      source:'付款来源：场景05控制器的已复审固定版本。SO-DEMO-05 与 C-001，美元。没有另建付款样例。',noPayment:'暂无有效付款证据',paid:'已付清',outstanding:'仍有欠款',invalid:'旧判断与回执已失效，请重新核验。',
      audit:'事件 → 规则 → 授权 → 结果',rules:['当前付款证据 → 余额必须为零 → 仅为财务证据 → 不代表发运许可','订单客户关联已核实 → 五系统必须指向同一订单 → 模拟关联核对 → 才可判断规则','审批通过、明确解冻、货齐、班次有效 → 需人工授权 → 不会自动解冻','幂等请求 → 重播复用同一业务动作 → 请求成功不代表完成','回执 → 本次请求、前提版本、订单及执行状态必须一致 → 否则保持待核验'],
      request:'模拟执行请求数',receipt:'回执核验',revision:'前提版本',boundary:'所有结果均为综合模拟，不修改企业记录。重播复用同一模拟业务请求。改变条件、回退或改变付款证据均使展示结果失效。',footer:'Headless Neuro-Symbolic AI · 工作流示意。新版 AI OS 仍为 UAT，生产集成与鉴权待验证。',language:'语言',mode:'展示版本',step:'步骤'
    },
    ja: {
      title:'全額支払い済み。出荷できますか？',badge:'複合シミュレーション・架空データ',intro:'シーン05と同じ電話と受注を引き継ぎます。支払いは前提の一つであり、出荷には別の承認と実行証拠が必要です。',
      scope:'出典：レビュー済みシーン05の支払証拠とローカルの架空ルール。対象：模擬受注一件。実際の UAT、ERP、倉庫、輸送には接続しません。システム間の関係は模擬設定であり、本番連携の検証結果ではありません。',
      systems:['顧客対応','財務','受注管理','倉庫','輸送'],conditions:'01 / 出荷の前提',flow:'02 / 判断と実行',labels:['受注と顧客の関係','出荷承認','受注凍結','倉庫の準備','輸送便','業務応答'],
      choices:[['関係未確認','模擬 SO-DEMO-05 と C-001 の関係確認済み'],['出荷権限なし・担当者の承認が必要','担当者の承認済み・模擬'],['凍結中','明示的に凍結解除済み'],['商品未準備','商品準備済み'],['便に間に合わず・再手配が必要','承認された便の期限内'],['応答なし','有効な応答','古い応答','別受注の応答']],
      stages:['支払証拠を受信','五システムの関係確認','出荷ルールと承認確認','要求受付・実行確認待ち','業務実行応答を検証'],
      reasons:{payment:'支払証拠がありません。下のシーン05を完了してください。出荷判断は保留です。',outstanding:'未払額あり。財務へ戻し、出荷を停止します。',link:'関係未確認。担当者に引き継ぎ、出荷を停止します。',approval:'出荷権限なし。権限を持つ担当者の承認が必要です。',freeze:'受注凍結中。支払いだけでは自動解除されません。',ready:'商品未準備。倉庫の確認を待ちます。',window:'便に間に合いません。再手配と新しい承認が必要です。'},
      waiting:'確認を開始できます。まだ実行していません。',eligible:'前提を満たしています。模擬出荷要求へ進めます。',pending:'要求を受け付けました。業務実行は未確認です。',missing:'有効な応答がありません。確認待ちのまま実行システムと照合します。',rejected:'応答を拒否しました。古い版、受注不一致、または別要求の応答です。確認待ちです。',done:'実行確認済み・模擬業務応答',
      next:'次のステップ',back:'戻る',replay:'最初から',play:'再生',pause:'一時停止',print:'印刷',brief:'簡易版',detail:'詳細確認版',paused:'一時停止中・手動で確認できます',playing:'再生中・4秒ごとに進む',reduced:'動きを抑える設定：自動再生は無効です。次のステップを使用してください。',
      source:'支払出典：レビュー済み固定版のシーン05コントローラー。SO-DEMO-05 と C-001、米ドル。別の支払データは作成しません。',noPayment:'現在の支払証拠なし',paid:'全額支払済み',outstanding:'未払額あり',invalid:'以前の判断と応答は無効です。再確認してください。',
      audit:'イベント → ルール → 権限 → 結果',rules:['現在の支払証拠 → 未払ゼロが必要 → 財務証拠のみ → 出荷許可ではない','受注と顧客の関係確認 → 五システムで同じ受注 → 模擬関係確認 → ルール評価へ進む','承認・凍結解除・商品準備・有効な便 → 担当者の権限が必要 → 自動解除しない','冪等な要求 → 再生では同じ業務操作を再利用 → 受付は完了ではない','応答 → 現在の要求・前提版・受注・実行状態が一致 → それ以外は確認待ち'],
      request:'模擬実行要求数',receipt:'応答の検証',revision:'前提の版',boundary:'すべて複合シミュレーションです。企業の記録は変更しません。再生では同じ模擬要求を再利用します。条件変更、戻る操作、支払証拠の変更で表示結果は無効になります。',footer:'Headless Neuro-Symbolic AI・業務フローの例示。新 AI OS は UAT 段階です。本番連携と認証は未検証です。',language:'言語',mode:'表示版',step:'ステップ'
    }
  };
  const keys = ['link','approval','freeze','ready','window','receipt'];
  function validPayment(p) {
    return p?.version === 1 && p.evidence === 'composite-simulation' && p.orderId === 'SO-DEMO-05' && p.customerId === 'C-001' && p.currency === 'USD' && p.shipmentDecision === null &&
      ((p.paymentStatus === 'paid' && p.openCents === 0 && p.receiptCents === 1100000) || (p.paymentStatus === 'outstanding' && p.openCents === 100000 && p.receiptCents === 1000000));
  }
  function mount(root, options = {}) {
    let lang = Object.hasOwn(copy, options.lang) ? options.lang : 'en', mode = options.mode === 'detail' ? 'detail' : 'brief';
    let payment = null, step = 0, revision = 0, timer = null, destroyed = false, invalid = false, request = null, verified = false;
    let conditions = {link:1,approval:0,freeze:0,ready:1,window:1,receipt:0};
    const sessionId = global.crypto.randomUUID();
    const requests = new Map(), motion = global.matchMedia('(prefers-reduced-motion: reduce)');
    root.classList.add('release-scene');
    const t = () => copy[lang];
    function pause() { global.clearInterval(timer); timer = null; }
    function reason() {
      if (!payment) return 'payment';
      if (payment.openCents) return 'outstanding';
      return keys.slice(0,5).find(k => !conditions[k]) || null;
    }
    function getResult() {
      return !destroyed && verified && !reason() && step === 4 ? {version:1,evidence:'composite-simulation',orderId:payment.orderId,customerId:payment.customerId,revision,requestId:request.id,status:'execution-verified'} : null;
    }
    function notify() { root.dispatchEvent(new CustomEvent('release:result',{bubbles:true,detail:getResult()})); }
    function invalidate() { pause(); revision++; step=0; request=null; verified=false; invalid=true; }
    function setPayment(value) {
      if (destroyed) return;
      payment = validPayment(value) ? {...value} : null;
      invalidate(); render(); notify();
    }
    function acceptReceipt(receipt) {
      if (destroyed || step !== 4 || reason() || !request) return false;
      verified = receipt?.requestId === request.id && receipt.revision === revision && receipt.orderId === payment.orderId && receipt.status === 'executed';
      render(); notify(); return verified;
    }
    function advance() {
      if (destroyed || reason() || step === 4) { pause(); render(); return; }
      invalid=false; step++;
      if (step === 3) {
        const key = payment.orderId + ':release';
        if (!requests.has(key)) requests.set(key,{id:'SIM-RELEASE-'+sessionId+'-'+(requests.size+1)});
        request = {...requests.get(key), revision};
      }
      if (step === 4) {
        pause();
        const receipt = {requestId:request.id,revision,orderId:payment.orderId,status:'executed'};
        if (conditions.receipt === 2) receipt.revision--;
        if (conditions.receipt === 3) receipt.orderId='OTHER-DEMO-ORDER';
        if (conditions.receipt) { acceptReceipt(receipt); return; }
      }
      render(); notify();
    }
    function render() {
      const c=t(), active=root.contains(document.activeElement)?document.activeElement.id:'';
      const stop=reason();
      const status=stop?c.reasons[stop]:step===4?(verified?c.done:conditions.receipt?c.rejected:c.missing):step===3?c.pending:step===2?c.eligible:c.waiting;
      root.lang=lang==='zh'?'zh-CN':lang;
      root.innerHTML=`<header><b>ITEM / V7 / 07</b><div class="toolbar"><nav aria-label="${c.language}">${[['en','English'],['zh','中文'],['ja','日本語']].map(([code,label])=>`<button id="release-lang-${code}" data-lang="${code}" aria-pressed="${lang===code}">${label}</button>`).join('')}</nav><nav aria-label="${c.mode}">${['brief','detail'].map(m=>`<button id="release-mode-${m}" data-mode="${m}" aria-pressed="${mode===m}">${c[m]}</button>`).join('')}</nav></div></header>
      <h1>${c.title}</h1><span class="badge">${c.badge}</span><p>${c.intro}</p><p class="source">${c.scope}</p><ol class="systems">${c.systems.map(s=>`<li>${s}</li>`).join('')}</ol>
      <div class="release-grid"><section><h2>${c.conditions}</h2><p class="source">${c.source}</p><p id="release-payment">${payment?`${payment.orderId} · ${payment.customerId} · ${payment.openCents?c.outstanding:c.paid} · ${new Intl.NumberFormat({en:'en-US',zh:'zh-CN',ja:'ja-JP'}[lang],{style:'currency',currency:'USD',maximumFractionDigits:0}).format(payment.openCents/100)}`:c.noPayment}</p>
      ${keys.map((key,i)=>`<label for="release-${key}">${c.labels[i]}</label><select id="release-${key}" data-condition="${key}">${c.choices[i].map((label,n)=>`<option value="${n}" ${conditions[key]===n?'selected':''}>${label}</option>`).join('')}</select>`).join('')}</section>
      <section><h2>${c.flow}</h2><ol>${c.stages.map((s,i)=>`<li ${step===i?'aria-current="step"':''}>${s}</li>`).join('')}</ol><div class="result" role="status" aria-live="polite" aria-atomic="true"><p>${c.step} ${step+1} / 5 · ${timer?c.playing:c.paused}</p>${invalid?`<p>${c.invalid}</p>`:''}<strong data-status="${stop|| (verified?'verified':step>=3?'pending':'ready')}">${status}</strong><p>${c.revision}: ${revision} · ${c.request}: <span id="request-count">${requests.size}</span></p>${request?`<p>${request.id} · ${c.receipt}: ${verified?'✓':'…'}</p>`:''}</div>
      <div class="actions"><button id="release-back" ${step===0?'disabled':''}>${c.back}</button><button id="release-next" class="primary" ${stop||step===4?'disabled':''}>${c.next}</button><button id="release-play" ${motion.matches||stop||step===4?'disabled':''}>${timer?c.pause:c.play}</button><button id="release-replay">${c.replay}</button><button id="release-print">${c.print}</button></div>${motion.matches?`<p>${c.reduced}</p>`:''}<p class="source">${c.boundary}</p></section></div>
      <aside class="audit" ${mode==='detail'?'':'hidden'}><h2>${c.audit}</h2><ol>${c.rules.map(r=>`<li>${r}</li>`).join('')}</ol></aside><footer class="source">${c.footer}</footer>`;
      if(active){const target=root.querySelector('#'+active); (target?.disabled?root.querySelector('#release-replay'):target)?.focus({preventScroll:true});}
    }
    function click(event) {
      const b=event.target.closest('button'); if(!b||!root.contains(b))return;
      if(b.dataset.lang){pause();lang=b.dataset.lang;render();root.dispatchEvent(new CustomEvent('release:language',{bubbles:true,detail:lang}));return;}
      if(b.dataset.mode){pause();mode=b.dataset.mode;render();return;}
      switch(b.id){
        case 'release-next':pause();advance();break;
        case 'release-back':{const previous=Math.max(0,step-1), oldRequest=request;invalidate();step=previous;if(step===3&&oldRequest)request={...oldRequest,revision};render();notify();break;}
        case 'release-replay':invalidate();render();notify();break;
        case 'release-play':if(timer)pause();else if(!motion.matches&&!reason()&&step<4)timer=global.setInterval(advance,4000);render();break;
        case 'release-print':pause();render();global.print();break;
      }
    }
    function change(event){const k=event.target.dataset.condition;if(!keys.includes(k))return;const value=Number(event.target.value);if(!Number.isInteger(value)||value<0||value> (k==='receipt'?3:1))return;conditions={...conditions,[k]:value};if(k==='window')conditions.approval=0;invalidate();render();notify();}
    function keydown(event){
      const key=event.target.dataset.condition;
      if(!keys.includes(key)||!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
      event.preventDefault();
      const max=key==='receipt'?3:1, current=Number(event.target.value);
      const value=event.key==='Home'?0:event.key==='End'?max:Math.max(0,Math.min(max,current+(event.key==='ArrowDown'?1:-1)));
      if(value===current)return;
      event.target.value=String(value);event.target.dispatchEvent(new Event('change',{bubbles:true}));
    }
    function onMotion(){pause();render();}
    root.addEventListener('click',click);root.addEventListener('change',change);root.addEventListener('keydown',keydown);motion.addEventListener('change',onMotion);
    render();notify();
    return {setPayment,getResult,acceptReceipt,destroy(){if(destroyed)return;destroyed=true;pause();payment=null;verified=false;root.removeEventListener('click',click);root.removeEventListener('change',change);root.removeEventListener('keydown',keydown);motion.removeEventListener('change',onMotion);root.replaceChildren();notify();}};
  }
  global.ITEMRelease=Object.freeze({mount});
})(window);

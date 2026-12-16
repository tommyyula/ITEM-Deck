/* Shared offline content and state for both V7 presentations. No live connectors. */
(function () {
  const L = (en, zh, ja) => ({en, zh, ja});
  const copy = {
    title:L('The tractor leaves. The container stays.','车头离开，货柜还在。','トラクターが出ても、コンテナは残る。'),
    intro:L('A driver’s departure is not a receipt for a container’s departure. Follow one arrival, then inspect each business object.','司机离场不是货柜离场凭据。跟随同一次入场，逐一核对业务对象。','運転手の退場はコンテナ搬出の証跡ではありません。一度の入場から各業務対象を追います。'),
    theme:L('Headless Neuro-Symbolic AI · New AI OS: UAT','Headless Neuro-Symbolic AI · 新版 AI OS：UAT','Headless Neuro-Symbolic AI · 新 AI OS：UAT'),
    evidence:L('Report 05 · qualitative production finding, reconstructed with synthetic IDs. No production replay or live connection.','报告 05 · 生产事实的定性重现，编号为合成。非生产录像，无实时连接。','レポート 05・本番の定性的知見を合成 ID で再構成。本番映像や実接続ではありません。'),
    scope:L('Scope: one illustrative arrival. The report describes a coordinated dashboard update; its aggregate changes cannot be attributed to this one vehicle.','范围：一次示意入场。报告描述的是协调发布的整板更新，不能将汇总变化归因于这一辆车。','範囲：入場 1 件の例示。報告の集計変化は協調した全体更新であり、この車両 1 台の成果ではありません。'),
    arrived:L('Arrive together','一同入场','一緒に入場'), split:L('Tractor gate-out','车头出门','トラクター出場'), both:L('Container also leaves','货柜也离场','コンテナも搬出'),
    driver:L('Driver D-DEMO','司机 D-DEMO','運転手 D-DEMO'),tractor:L('Tractor T-DEMO','车头 T-DEMO','トラクター T-DEMO'),container:L('Container C-DEMO','货柜 C-DEMO','コンテナ C-DEMO'),task:L('Receiving R-DEMO','收货任务 R-DEMO','入荷タスク R-DEMO'),
    inside:L('Inside yard','场内','場内'),outside:L('Outside yard','场外','場外'),active:L('Retained · receipt pending','保留 · 待收货凭据','保持・入荷証跡待ち'),
    pending:L('Departure unverified · receiving retained','离场未核实 · 收货任务保留','搬出未確認・入荷タスク保持'),verified:L('Container departure verified · receiving still needs WMS completion','货柜离场已核实 · 收货完成仍需 WMS 凭据','コンテナ搬出確認済み・入荷完了には WMS 証跡が必要'),
    containerProof:L('Matching container ID + YMS gate-out receipt (synthetic)','匹配货柜编号与 YMS 出门凭据（合成）','コンテナ ID 一致と YMS 出場証跡（合成）'),
    invalid:L('Condition changed: prior decision and receipts invalidated. Re-evaluate this revision.','条件已变：旧判断与旧凭据失效，请重新核验本版本。','条件変更：以前の判断と証跡は無効です。この版を再判定してください。'),
    next:L('Next step','下一步','次へ'), replay:L('Replay / reset','重播与重置','再生をリセット'),play:L('Play','播放','再生'),pause:L('Pause','暂停','一時停止'),reduce:L('Reduce motion','减少动态','動きを減らす'),
    trace:L('Proposal → Coordinator publishes under version lock → Auditor checks counts, duplicates, exceptions and audit trail → rollback version retained. This is a report-described mechanism; the trace below is simulated.','提案 → 协调者以版本锁统一发布 → 独立审计核对数量、重复、异常和审计轨迹 → 保留回滚版本。这是报告描述的机制，以下轨迹为模拟。','提案 → Coordinator が版ロックで一括公開 → Auditor が件数・重複・例外・監査記録を確認 → ロールバック版を保持。報告に記載された仕組みで、以下の履歴は模擬です。'),
    traceWait:L('No publication · awaiting evidence','尚未发布 · 等待证据','未公開・証跡待ち'),traceDone:L('Simulated proposal P → Coordinator publication V → independent Auditor A verified this revision. No production write.','模拟提案 P → 协调发布 V → 独立审计 A 已核对此版本。未写入生产。','模擬提案 P → Coordinator 公開 V → 独立 Auditor A がこの版を確認。本番書込みなし。'),
    rules:L('Separate event · V6 pickup rule simulation','独立事件 · V6 提货规则模拟','別の事象・V6 集荷ルールの模擬'),
    ruleScope:L('Synthetic pickup T-PICK / B-PICK. This is not the receiving event above. V6 rule illustration, not a production outcome.','合成提货 T-PICK／B-PICK，与上方收货事件无关。V6 规则示意，非生产成果。','合成の集荷 T-PICK／B-PICK。上の入荷事象とは別です。V6 ルールの例示で、本番成果ではありません。'),
    booking:L('Appointment valid','预约有效','予約有効'),hold:L('Shipment hold active','货物冻结中','貨物保留中'),auth:L('Driver / trailer release authorized','司机及挂车已获放行授权','運転手とトレーラーの搬出許可あり'),receipt:L('Matching actual passage receipt (synthetic)','匹配的实际通过凭据（合成）','一致する実通過証跡（合成）'),
    evaluate:L('Evaluate current revision','核验当前版本','現在の版を判定'),blocked:L('Gate CLOSED · appointment, hold or authorization prevents release','闸门关闭 · 预约、冻结或授权阻止放行','ゲート閉鎖・予約、保留または権限により搬出不可'),allow:L('Gate authorized · actual passage unconfirmed','已授权开闸 · 实际通过未确认','開門許可・実通過は未確認'),complete:L('Passage confirmed · matching receipt retained','通过已确认 · 保留匹配凭据','通過確認済み・一致する証跡を保持'),
    foot:L('Evidence boundary: reconstructed finding ≠ rule simulation ≠ verified deployment. New AI OS remains in UAT. All identifiers, decisions and receipts here are illustrative.','证据边界：事实重现不等于规则模拟，不等于部署验证。新版 AI OS 仍为 UAT。此处编号、决策和凭据均为示意。','証拠の境界：知見の再構成、ルール模擬、導入検証は別です。新 AI OS は UAT 段階です。ID・判断・証跡はすべて例示です。')
  };
  function mount(root, options = {}) {
    let lang = ['en','zh','ja'].includes(options.lang) ? options.lang : 'en';
    let step = 0, proof = false, revision = 1, published = false, timer;
    let reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ruleRevision = 1;
    let rule = {booking:true,hold:true,auth:false,receipt:false}, result = null;
    const t = key => copy[key][lang];
    const events = new AbortController();
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    function stop(){clearInterval(timer);timer = null;}
    function invalidate(){revision++;published=false;stop();}
    function invalidateRule(){ruleRevision++;result=null;rule.receipt=false;}
    function render() {
      const active = root.contains(document.activeElement) ? document.activeElement : null;
      const focusTarget = active?.id ? `#${active.id}` : active?.dataset.step !== undefined
        ? `[data-step="${active.dataset.step}"]` : active?.dataset.key
        ? `[data-key="${active.dataset.key}"]` : null;
      const oldStep = root.dataset.frame;
      root.dataset.frame = String(step);
      root.classList.toggle('reduced',reduced);
      root.lang=lang;
      const field = (key,checked) => `<label><input type="checkbox" data-key="${key}" ${checked?'checked':''}> ${t(key)}</label>`;
      root.innerHTML = `<div class="toolbar"><b>ITEM / 01</b><label>Language / 语言 / 言語 <select id="language"><option value="en">English</option><option value="zh">中文</option><option value="ja">日本語</option></select></label><button id="reduce" aria-pressed="${reduced}">${t('reduce')}</button></div>
      <p class="tag">${t('theme')}</p><h1>${t('title')}</h1><p>${t('intro')}</p>
      <section class="panel"><p class="tag">${t('evidence')}</p><p>${t('scope')}</p><div class="controls">${['arrived','split','both'].map((k,i)=>`<button data-step="${i}" aria-pressed="${step===i}">${t(k)}</button>`).join('')}</div>
      <h2>${step+1} / 3 · ${t(['arrived','split','both'][step])}</h2><div class="yard" aria-hidden="true"><div class="object tractor ${step>0?'outside':''}">${t('tractor')}<br>${t(step>0?'outside':'inside')}</div><div class="object ${step===2?'outside':''}">${t('container')}<br>${t(step===2?'outside':'inside')}</div><div class="gate">YMS</div></div>
      <div class="records">${['driver','tractor','container','task'].map((k,i)=>`<article><strong>${t(k)}</strong>${t(i===3?'active':i===2?(step===2?'outside':'inside'):(step>0?'outside':'inside'))}</article>`).join('')}</div>
      ${field('containerProof',proof)}<p class="result" id="yard-result" role="status">${t(step===2&&proof?'verified':'pending')}</p>
      <div class="controls"><button id="play" ${reduced?'disabled':''}>${t(timer?'pause':'play')}</button><button id="next" ${step===2?'disabled':''}>${t('next')}</button><button id="replay">${t('replay')}</button></div>
      <p>${t('trace')}</p><p id="trace">${t(published?'traceDone':'traceWait')} · DEMO v${revision}${published?' / P'+revision+' / V'+revision+' / A'+revision:''}</p></section>
      <section class="panel"><h2>${t('rules')}</h2><p class="tag">${t('ruleScope')}</p><div class="checks">${Object.entries(rule).map(([key,value])=>field(key,value)).join('')}</div><button id="evaluate">${t('evaluate')}</button><p id="rule-result" class="result" role="status">${t(result||'invalid')} · DEMO ${ruleRevision}</p></section><footer>${t('foot')}</footer>`;
      root.querySelector('#language').value=lang;
      if (focusTarget) root.querySelector(focusTarget)?.focus({preventScroll:true});
      if (!reduced && oldStep !== undefined && Number(oldStep) !== step) {
        const distance = root.querySelector('.yard').clientWidth * .62;
        const delta = step > Number(oldStep) ? -distance : distance;
        for (const [index, object] of [...root.querySelectorAll('.object')].entries()) {
          const threshold = index === 0 ? 1 : 2;
          if ((Number(oldStep) >= threshold) !== (step >= threshold)) {
            object.animate([{transform:`translateX(${delta}px)`},{transform:'translateX(0)'}], {duration:700});
          }
        }
      }
    }
    function advance(){if(step<2){step++;proof=false;invalidate();}render();}
    root.addEventListener('change', e=>{
      if(e.target.id==='language'){lang=e.target.value;render();root.querySelector('#language').focus();return;}
      const key=e.target.dataset.key;
      if(key==='containerProof'){invalidate();proof=e.target.checked;published=step===2&&proof;}
      else if(key in rule){const value=e.target.checked;invalidateRule();rule[key]=value;}
      render();
      root.querySelector(`[data-key="${key}"]`)?.focus();
    }, {signal:events.signal});
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.step!==undefined){step=Number(b.dataset.step);proof=false;invalidate();}
      if(b.id==='next'){advance();root.querySelector(step===2?'#replay':'#next').focus();return;}
      if(b.id==='replay'){step=0;proof=false;rule={booking:true,hold:true,auth:false,receipt:false};invalidateRule();invalidate();}
      if(b.id==='reduce'){reduced=!reduced;stop();}
      if(b.id==='play'){
        if(timer){stop();root.getAnimations({subtree:true}).forEach(a=>a.pause());b.textContent=t('play');return;}else{if(step===2){step=0;proof=false;invalidate();}timer=setInterval(()=>{step++;proof=false;revision++;published=false;if(step>=2)stop();render();},2200);}
      }
      if(b.id==='evaluate') result=!rule.booking||rule.hold||!rule.auth?'blocked':rule.receipt?'complete':'allow';
      render();
      // Keep keyboard focus on the equivalent control after updating translated content.
      const target=b.dataset.step!==undefined?`[data-step="${b.dataset.step}"]`:`#${b.id}`;
      root.querySelector(target)?.focus();
    }, {signal:events.signal});
    function motion(e){if(e.matches){reduced=true;stop();render();}}
    media.addEventListener('change',motion);
    render();
    return {destroy(){events.abort();stop();media.removeEventListener('change',motion);root.replaceChildren();}};
  }
  window.YardScene = Object.freeze({mount,copy});
})();

(function (global) {
  'use strict';
  const tr = (en, zh, ja) => ({ en, zh, ja });
  // Public-safe scope statements; no source documents or enterprise records are bundled.
  const content = {
    title: tr('Connection is a starting point. Authority is earned.', '接通只是起点，执行权限需逐步取得。', '接続は出発点。実行権限は段階的に得る。'),
    intro: tr('Third-party paid-pilot value: trace a question to a bounded record, then show what still needs proof before action.', '第三方付费试点的业务价值：把问题追溯到有限范围的记录，再说明执行前仍需补齐的证据。', '外部システムの有償試行が目指す価値は、問いを限定された記録にたどり、実行前に必要な証拠を示すこと。'),
    caveat: tr('Value hypothesis, not a quantified commercial outcome. First-adoption cost reduction remains unverified.', '价值假设，尚非量化商业成果。首次采用成本下降仍待验证。', '価値仮説であり、定量的な商業成果ではありません。初回導入コストの低減は未検証です。'),
    brief: tr('Brief', '简版', '簡易版'), full: tr('Evidence view', '核查版', '証拠確認版'),
    scope: tr('Scope', '范围', '範囲'), value: tr('Business question', '业务问题', '業務上の問い'),
    source: tr('Source and environment', '来源与环境', '出典と環境'),
    limit: tr('Cannot conclude or execute', '不能推断或执行', '推論・実行できないこと'),
    first: tr('First acceptable result', '首个可验收结果', '最初の検収結果'),
    expand: tr('Before expanding authority', '扩权条件', '権限拡大の条件'),
    labels: tr('Evidence labels', '证据标签', '証拠ラベル'),
    ledger: tr('All five connections · scope ledger', '五种接入 · 范围台账', '五つの接続・範囲台帳'),
    demo: tr('Anonymous walkthrough', '匿名走查', '匿名の確認フロー'),
    synthetic: tr('SIMULATED · no enterprise connection', '综合模拟 · 未连接企业系统', 'シミュレーション・企業システムへの接続なし'),
    redraw: tr('Illustrative redraw: generic nodes and synthetic IDs. Object names and links below are not the observed schema.', '匿名重绘：通用节点与模拟编号。下方对象名称和关系并非实测结构。', '匿名の再描画：汎用ノードと架空ID。以下の対象名と関係は実測スキーマではありません。'),
    call: tr('Trace one call', '查看一通电话', '通話を1件確認'), payment: tr('Trace one payment', '查看一笔收款', '入金を1件確認'),
    env: tr('Walkthrough condition', '走查条件', '確認条件'),
    test: tr('Test scope · simulated', '测试范围 · 模拟', 'テスト範囲・模擬'),
    production: tr('Production request · blocked', '生产请求 · 阻止', '本番要求・停止'),
    blocked: tr('Blocked: production access and write authority are not established. No result is valid under this condition.', '已阻止：未确立生产访问与写入权限。当前条件下无有效结果。', '停止：本番アクセスと書込み権限は未確立。この条件では有効な結果はありません。'),
    invalid: tr('Conditions changed. Previous result invalidated; restart the simulated walkthrough.', '条件已变更，旧结果失效；请重新开始模拟走查。', '条件変更により以前の結果は無効です。模擬フローを再開してください。'),
    ready: tr('Ready · step through the simulated evidence', '已就绪 · 逐步查看模拟证据', '準備完了・模擬証拠を順に確認'),
    play: tr('Play', '播放', '再生'), pause: tr('Pause', '暂停', '一時停止'),
    replay: tr('Replay', '重播', '最初から再生'), next: tr('Next step', '下一步', '次へ'), back: tr('Previous step', '上一步', '前へ'),
    reduce: tr('Reduced motion', '减少动态', '動きを減らす'), print: tr('Print', '打印', '印刷'),
    steps: [tr('01 · Bound the source', '01 · 限定来源', '01・出典を限定'), tr('02 · Follow a link', '02 · 沿关系查找', '02・関係をたどる'), tr('03 · Inspect result', '03 · 查看结果', '03・結果を確認'), tr('04 · Stop at the boundary', '04 · 在边界停止', '04・範囲で停止')],
    noResult: tr('No vendor result is simulated for this connection. Read the first-result acceptance gate below.', '此接入不模拟结果，请查看下方首个结果验收条件。', 'この接続の結果は模擬しません。以下の初回検収条件を確認してください。'),
    stopped: tr('Paused', '已暂停', '一時停止中'), playing: tr('Playing', '播放中', '再生中'), finished: tr('Complete · simulated only', '已完成 · 仅模拟', '完了・模擬のみ'),
    sourceNote: tr('Scope claims are team-reported, not independently reverified here. The internal guides and screenshots are not distributed in this artifact. Synthetic redraws illustrate navigation, not evidence of outcomes.', '范围声明来自团队记录，本页未独立复核。内部指南与截图不随产物分发。匿名重绘只示意查找过程，不证明业务结果。', '範囲の主張はチーム記録によるもので、本ページでは独立に再検証していません。内部ガイドと画面画像は配布しません。模擬図は確認手順を示し、業務成果の証拠ではありません。'),
    maturity: tr('Headless Neuro-Symbolic AI · AI OS remains in UAT. Read, analyze and execute require separate evidence and permissions.', 'Headless Neuro-Symbolic AI · 新版 AI OS 仍处于 UAT。可查、可分析、可执行需要各自的证据与授权。', 'Headless Neuro-Symbolic AI・新版 AI OS は引き続き UAT 段階。参照・分析・実行には、それぞれ証拠と権限が必要です。'),
    offline: tr('Offline preview · no network requests · keyboard: Tab / Shift+Tab, Enter / Space; native selects use arrow keys. Playback starts only on request. Print includes the full scope ledger.', '离线预览 · 无网络请求 · 键盘：Tab 与 Shift+Tab，Enter 与空格；下拉框用方向键。播放仅由用户启动。打印包含完整范围台账。', 'オフライン表示・通信なし・キーボード：Tab、Shift+Tab、Enter、Space。選択欄は矢印キー。再生は操作時のみ開始。印刷には範囲台帳をすべて含みます。')
  };
  const connections = [
    {
      id: 'genesys', name: 'Genesys',
      status: tr('Team-reported · test environment', '团队记录 · 测试环境', 'チーム記録・テスト環境'),
      metrics: [[4, tr('object types', '类对象', '種類の対象')], [3, tr('relationships', '条关联', '件の関係')], [5, tr('calls in one return', '条通话，一次返回', '件の通話を1回で取得')]],
      value: tr('Can a call be traced to related records before investigating a complaint?', '能否先从一通电话找到相关记录，再调查投诉？', '苦情を調べる前に、通話から関連記録をたどれるか。'),
      source: tr('Team record citing Genesys guide, pages 1–4; test environment. One bounded return, not a production benchmark.', '团队记录引用 Genesys 指南第 1–4 页；测试环境。仅一次有限返回，并非生产基准。', 'チーム記録が参照する Genesys ガイド1〜4頁。テスト環境の限定された1回の取得であり、本番の基準値ではありません。'),
      scope: tr('4 object types and 3 relationships; one request returned 5 calls. Data synchronization and business metrics await recheck.', '4 类对象、3 条关联；一次请求返回 5 条通话。数据同步与业务指标待复核。', '4種類の対象と3件の関係。1回の要求で通話5件を取得。データ同期と業務指標は再確認が必要。'),
      limit: tr('No complete complaint attribution from screenshots. No verified synchronization, business KPI, production coverage or writeback.', '不能由截图推断完整投诉归因。尚未验证同步、业务指标、生产覆盖或写回。', '画面画像から苦情の完全な原因特定はできません。同期、業務指標、本番範囲、書戻しは未検証。'),
      first: tr('Reproduce one authorized test query with its returned calls and traceable relationships; verify environment, freshness and expected count.', '复现一条获准的测试查询，保留返回通话及可追溯关系；核对环境、新鲜度与预期数量。', '許可済みテスト照会を1件再現し、取得通話と関係を追跡。環境、鮮度、期待件数を照合。'),
      expand: tr('Reconcile synchronization and KPIs; approve field-level access and privacy; separately authorize any production action with audit and rollback.', '复核同步与指标，批准字段权限与隐私边界；生产动作须另行授权，并具备审计及回滚。', '同期と指標を照合し、項目権限とプライバシーを承認。本番操作には別途承認、監査、復旧手順が必要。')
    },
    {
      id: 'netsuite', name: 'NetSuite',
      status: tr('Team-reported · read-only queries', '团队记录 · 只读查询', 'チーム記録・読取り専用照会'),
      metrics: [[89, tr('objects in team inventory', '个对象，团队记录', '対象、チームの一覧')], [11, tr('read-only queries run', '条只读查询跑通', '件の読取り専用照会を実行')]],
      value: tr('Which document relates to a payment through a settlement link?', '能否沿核销关系找到一笔收款对应的单据？', '消込関係をたどり、入金に関連する伝票を探せるか。'),
      source: tr('Team record citing NetSuite query examples, pages 1–4; read-only test scope. Full environment and query coverage require recheck.', '团队记录引用 NetSuite 查询示例第 1–4 页；只读测试范围。完整环境及查询覆盖仍待复核。', 'チーム記録が参照する NetSuite 照会例1〜4頁。読取り専用テスト範囲。環境の詳細と照会範囲は再確認が必要。'),
      scope: tr('89 objects are an inventory count, not 89 tested queries. 11 read-only queries ran. Settlement traversal below is illustrative.', '89 个对象是目录记录，不等于 89 条已测试查询。跑通 11 条只读查询。下方核销追溯仅为示意。', '89対象は一覧の件数で、検証済み照会89件ではありません。読取り専用照会11件を実行。以下の消込追跡は例示です。'),
      limit: tr('Sensitive financial data is not open to Agent Factory. No production writeback, posting, refund or automated settlement is demonstrated.', '敏感财务数据尚未开放给 Agent Factory。未演示生产写回、记账、退款或自动核销。', '機微な財務データは Agent Factory に未開放。本番書戻し、仕訳、返金、自動消込の実証ではありません。'),
      first: tr('Reproduce an authorized read-only payment-to-document lookup using approved test data, query receipt and reconciled expected result.', '用获准测试数据复现收款到单据的只读查找，保留查询回执并对照预期结果。', '承認済みテストデータで入金から伝票への読取り専用照会を再現し、照会記録と期待結果を照合。'),
      expand: tr('Approve finance data access and masking first. Any write needs separate finance authorization, policy checks, audit, reconciliation and rollback.', '先批准财务数据权限与脱敏。任何写入均需独立财务授权、规则校验、审计、对账与回滚。', '財務データのアクセスと匿名化を先に承認。書込みには別途財務承認、規則検証、監査、照合、復旧が必要。')
    },
    {
      id: 'shipping', name: 'Salesforce Shipping',
      status: tr('Existing connection · scope to reverify', '现有接入 · 范围待复核', '既存接続・範囲は再検証待ち'),
      value: tr('Can an authorized shipment be located without implying broader CRM access?', '能否找到获准运单，同时不暗示已取得完整 CRM 权限？', 'CRM全体の権限を意味せず、許可された出荷を探せるか。'),
      source: tr('Team-reported existing Shipping connection; no reproducible receipt is included here. Environment and coverage remain unverified.', '团队记录的现有 Shipping 接入；本页无可复现回执。环境与覆盖范围待验证。', 'チーム記録上の既存 Shipping 接続。本ページに再現可能な記録はなく、環境と範囲は未検証。'),
      scope: tr('Shipping only. An existing Shipping connection does not establish Salesforce CRM coverage.', '仅 Shipping。现有 Shipping 接入不代表 Salesforce CRM 已覆盖。', 'Shipping のみ。既存 Shipping 接続は Salesforce CRM の対応を証明しません。'),
      limit: tr('No verified CRM record access, shipment mutation or production write authority.', '未验证 CRM 记录访问、运单修改或生产写入权限。', 'CRM記録へのアクセス、出荷変更、本番書込み権限は未検証。'),
      first: tr('Reproduce one approved read-only shipment lookup with an expected status and a timestamped source receipt.', '复现一条获准的只读运单查询，核对预期状态及带时间的来源回执。', '承認済み出荷参照を1件再現し、期待状態と時刻付きの出典記録を照合。'),
      expand: tr('Verify environment and fields; approve each new object and action, least-privilege credentials, audit and rollback before changing shipments.', '核对环境与字段，逐项批准新增对象和动作；修改运单前落实最小权限、审计及回滚。', '環境と項目を確認し、追加対象と操作を個別承認。出荷変更前に最小権限、監査、復旧を整備。')
    },
    {
      id: 'crm', name: 'Salesforce CRM',
      status: tr('Candidate · not validated', '候选接入 · 待验证', '接続候補・未検証'),
      value: tr('Can an approved CRM record be mapped to the enterprise ontology?', '能否把一条获准的 CRM 记录映射到企业本体？', '承認済みCRM記録を企業オントロジーに対応付けられるか。'),
      source: tr('Candidate integration plan only. No test environment, executed query or customer result is claimed.', '仅候选接入计划。不声称已有测试环境、跑通查询或客户结果。', '接続候補の計画のみ。テスト環境、照会の実行、顧客成果の実績は主張しません。'),
      scope: tr('Proposed CRM access, separate from existing Shipping.', '拟议 CRM 接入，与现有 Shipping 分开。', '既存 Shipping とは別のCRM接続構想。'),
      limit: tr('No live CRM connection, analysis result or writeback has been demonstrated here.', '本页未证明 CRM 实际接通、分析结果或写回。', '本ページではCRMの実接続、分析成果、書戻しを実証していません。'),
      first: tr('In an approved sandbox, read one synthetic CRM record and validate its identity, field mapping and access receipt.', '在获准沙箱读取一条模拟 CRM 记录，核对身份、字段映射与访问回执。', '承認済みサンドボックスで架空CRM記録を1件参照し、ID、項目対応、アクセス記録を検証。'),
      expand: tr('Obtain tenant consent, approve object and field scopes, verify privacy and reconciliation; authorize writes separately with audit and rollback.', '取得租户同意，批准对象与字段范围，验证隐私及对账；写入另行授权并落实审计和回滚。', 'テナント同意、対象・項目範囲の承認、プライバシーと照合を確認。書込みは監査・復旧とともに別途承認。')
    },
    {
      id: 'sap', name: 'SAP',
      status: tr('Candidate · not validated', '候选接入 · 待验证', '接続候補・未検証'),
      value: tr('Can an approved business document be read with reconciled identity and meaning?', '能否读取获准业务单据，并核对其身份与业务含义？', '承認済み業務伝票を参照し、IDと業務上の意味を照合できるか。'),
      source: tr('Candidate integration plan only. No specific module, tenant or production capability is asserted.', '仅候选接入计划。不声称已覆盖特定模块、租户或生产能力。', '接続候補の計画のみ。特定モジュール、テナント、本番機能への対応は未確認。'),
      scope: tr('Proposed document access; module and connector scope must be agreed first.', '拟议单据访问，须先约定模块与连接器范围。', '伝票参照の構想。モジュールとコネクターの範囲合意が先決。'),
      limit: tr('No live SAP read, posting, payment or production action is demonstrated.', '未证明 SAP 实际读取、过账、支付或生产动作。', 'SAPの実参照、転記、支払、本番操作は実証していません。'),
      first: tr('In an approved test environment, reproduce one read-only synthetic document lookup and reconcile the expected fields.', '在获准测试环境复现一条模拟单据只读查询，并核对预期字段。', '承認済みテスト環境で架空伝票を1件参照し、期待する項目と照合。'),
      expand: tr('Approve module, data and role scopes; verify mappings and reconciliation; require separate action approval, audit and rollback for any posting.', '批准模块、数据及角色范围，验证映射与对账；任何过账均须另行批准并具备审计及回滚。', 'モジュール、データ、ロール範囲を承認し、対応付けと照合を検証。転記は操作の別途承認、監査、復旧が必要。')
    }
  ];
  const walkthrough = {
    genesys: [
      tr('Start with synthetic CALL-DEMO-01 in test scope. No real recording or personal data is present.', '从测试范围内模拟 CALL-DEMO-01 开始，不含真实录音或个人数据。', 'テスト範囲の架空 CALL-DEMO-01 から開始。実録音や個人情報は含みません。'),
      tr('Follow three illustrative links across four generic object types. This drawing does not identify the actual test schema.', '沿三条示意关联连接四类通用对象，此图不代表实际测试结构。', '4種類の汎用対象を3本の例示関係で接続。実際のテストスキーマを示す図ではありません。'),
      tr('Five synthetic call IDs illustrate the reported single return of 5 calls. They are not retrieved records or a synchronized dataset.', '五个模拟通话编号示意团队记录的一次返回 5 条；并非实际检索记录或已同步数据集。', '架空の通話ID5件で、報告上の1回5件の取得を例示。実取得記録や同期済みデータではありません。'),
      tr('Stop before complaint attribution or any action. Synchronization and business metrics must be rechecked against primary evidence.', '在投诉归因与动作前停止。数据同步及业务指标须对照原始证据复核。', '苦情の原因特定と実行の前で停止。同期と業務指標は一次証拠で再確認が必要。')
    ],
    netsuite: [
      tr('Start with synthetic PAYMENT-DEMO-01. No balance, amount, account or live finance data is included.', '从模拟 PAYMENT-DEMO-01 开始。不含余额、金额、账户或真实财务数据。', '架空 PAYMENT-DEMO-01 から開始。残高、金額、口座、実際の財務データは含みません。'),
      tr('Illustratively follow a settlement link to DOC-DEMO-01. This is a proposed read-only trace, not a demonstrated finance operation.', '示意沿核销关系找到 DOC-DEMO-01。这是拟议的只读追溯，不是已验证的财务操作。', '消込関係から DOC-DEMO-01 を探す例。読取り専用追跡の構想であり、検証済み財務操作ではありません。'),
      tr('The synthetic document illustrates navigation only. Keep the 89-object inventory separate from the 11 executed read-only queries.', '模拟单据仅示意查找。89 个对象的目录记录须与跑通的 11 条只读查询分开。', '架空伝票は確認手順の例に限定。89対象の一覧と、実行した読取り専用照会11件は区別します。'),
      tr('Stop here. Sensitive finance data is not open to Agent Factory. Do not post, refund, settle or write back to production.', '在此停止。敏感财务数据尚未开放给 Agent Factory。不得记账、退款、核销或生产写回。', 'ここで停止。機微な財務データは Agent Factory に未開放。仕訳、返金、消込、本番書戻しは行いません。')
    ]
  };

  function mount(host, options = {}) {
    if (!host) throw new Error('VendorsScene.mount requires a host element');
    const state = { language: ['en','zh','ja'].includes(options.language) ? options.language : 'en', mode: options.mode === 'full' ? 'full' : 'brief', id:'genesys', env:'test', step:0, stale:false, playing:false, reduced:false };
    const media = global.matchMedia('(prefers-reduced-motion: reduce)');
    state.reduced = media.matches;
    let timer;
    let printOpen;
    const t = value => value[state.language];
    const c = key => t(content[key]);
    const selected = () => connections.find(item => item.id === state.id);
    const stop = () => { global.clearInterval(timer); timer = undefined; state.playing = false; };
    const map = () => state.id === 'genesys'
      ? '<span>CALL-DEMO-01</span><i>→</i><span>TYPE-B</span><i>→</i><span>TYPE-C</span><i>→</i><span>TYPE-D</span>'
      : '<span>PAYMENT-DEMO-01</span><i>→</i><span>LINK-DEMO</span><i>→</i><span>DOC-DEMO-01</span>';
    function render(focusKey, ledgerOpen = host.querySelector('[data-ledger]')?.open ?? state.mode === 'full') {
      const focused = document.activeElement;
      if (!focusKey && host.contains(focused)) {
        const key = ['action','language','mode','connection','trace'].find(name => focused.dataset[name]);
        focusKey = key ? `[data-${key}="${focused.dataset[key]}"]`
          : focused.matches('[data-condition]') ? '[data-condition]'
          : focused.matches('summary') ? '[data-ledger] > summary' : undefined;
      }
      const item = selected();
      const hasDemo = Boolean(walkthrough[state.id]);
      const invalid = state.env !== 'test' || state.stale;
      const detail = (entry, key) => `<p class="v-meta"><b>${c(key)}</b></p><p>${t(entry[key])}</p>`;
      host.classList.add('vendors');
      host.lang = state.language === 'zh' ? 'zh-CN' : state.language;
      host.innerHTML = `
        <div class="v-eyebrow">ITEM / 11 / CONNECT</div>
        <div class="v-toolbar">
          <div role="group" aria-label="Language / 语言 / 言語">${[['en','English'],['zh','中文'],['ja','日本語']].map(([id,label]) => `<button data-language="${id}" aria-pressed="${state.language === id}">${label}</button>`).join('')}</div>
          <div role="group" aria-label="${c('labels')}">${['brief','full'].map(mode => `<button data-mode="${mode}" aria-pressed="${state.mode === mode}">${c(mode)}</button>`).join('')}<button data-action="print">${c('print')}</button></div>
        </div>
        <h1>${c('title')}</h1><p class="v-intro">${c('intro')}</p><p class="v-meta">${c('caveat')}</p>
        <nav class="v-tabs" aria-label="${c('scope')}">${connections.map(entry => `<button data-connection="${entry.id}" aria-pressed="${entry.id === state.id}">${entry.name}</button>`).join('')}</nav>
        <div class="v-grid">
          <section class="v-card v-primary" aria-labelledby="v-connection-title"><span class="v-badge">${t(item.status)}</span><h2 id="v-connection-title">${item.name}</h2>
            ${item.metrics ? `<div class="v-metric">${item.metrics.map(([number,label]) => `<div><strong>${number}</strong><span>${t(label)}</span></div>`).join('')}</div>` : ''}
            ${detail(item,'scope')}${detail(item,'source')}
          </section>
          <section class="v-card" aria-labelledby="v-business-title"><h2 id="v-business-title">${c('value')}</h2><p>${t(item.value)}</p><div class="v-boundary">${detail(item,'limit')}</div></section>
        </div>
        <section class="v-card" aria-labelledby="v-demo-title"><span class="v-badge">${c('synthetic')}</span><h2 id="v-demo-title">${c('demo')}</h2>
          <div class="v-controls"><button data-trace="genesys">${c('call')}</button><button data-trace="netsuite">${c('payment')}</button>
          <label>${c('env')} <select data-condition><option value="test" ${state.env === 'test' ? 'selected' : ''}>${c('test')}</option><option value="production" ${state.env === 'production' ? 'selected' : ''}>${c('production')}</option></select></label></div>
          <p class="v-state" role="status" aria-live="polite">${state.env !== 'test' ? c('blocked') : state.stale ? c('invalid') : state.playing ? c('playing') : state.step === 3 ? c('finished') : state.step > 0 ? c('stopped') : c('ready')}</p>
          ${hasDemo ? `<ol class="v-flow">${content.steps.map((label,index) => `<li ${state.step === index && !invalid ? 'aria-current="step"' : ''}>${t(label)}</li>`).join('')}</ol>
          <div class="v-step" aria-live="polite">${invalid ? `<p>${state.env !== 'test' ? c('blocked') : c('invalid')}</p>` : `<h3>${t(content.steps[state.step])}</h3><p>${t(walkthrough[state.id][state.step])}</p>${state.step === 1 ? `<div class="v-map">${map()}</div><p class="v-meta">${c('redraw')}</p>` : ''}${state.step === 2 ? `<ul class="v-records">${(state.id === 'genesys' ? [1,2,3,4,5].map(i => 'CALL-DEMO-0'+i) : ['DOC-DEMO-01']).map(id => `<li>${id}</li>`).join('')}</ul>` : ''}`}</div>
          <div class="v-controls"><button data-action="back" ${invalid || state.step === 0 ? 'disabled' : ''}>${c('back')}</button><button data-action="next" ${invalid || state.step === 3 ? 'disabled' : ''}>${c('next')}</button><button data-action="play" ${state.env !== 'test' || state.stale || state.reduced || state.step === 3 ? 'disabled' : ''}>${c('play')}</button><button data-action="pause" ${!state.playing ? 'disabled' : ''}>${c('pause')}</button><button data-action="replay" ${state.env !== 'test' ? 'disabled' : ''}>${c('replay')}</button></div>` : `<p>${c('noResult')}</p>`}
          <button data-action="reduce" aria-pressed="${state.reduced}">${c('reduce')}</button>
        </section>
        <div class="v-grid"><section class="v-card">${detail(item,'first')}</section><section class="v-card">${detail(item,'expand')}</section></div>
        <details data-ledger ${ledgerOpen ? 'open' : ''}><summary>${c('ledger')}</summary><p class="v-meta">${c('sourceNote')}</p><div class="v-table">${connections.map(entry => `<article><div><h3>${entry.name}</h3><span class="v-badge">${t(entry.status)}</span></div><div>${['scope','source','limit','first','expand'].map(key => detail(entry,key)).join('')}</div></article>`).join('')}</div></details>
        <footer><p>${c('maturity')}</p><p>${c('sourceNote')}</p><p>${c('offline')}</p></footer>`;
      if (focusKey) {
        const target = host.querySelector(focusKey);
        (target?.disabled ? host.querySelector('[data-action="replay"]') : target)?.focus({ preventScroll:true });
      }
    }
    function advance() {
      if (state.step < 3) state.step++;
      if (state.step === 3) stop();
      render();
    }
    function play() {
      if (state.reduced || state.env !== 'test' || state.stale || state.step === 3) return;
      stop(); state.playing = true;
      timer = global.setInterval(advance, 2600);
    }
    function click(event) {
      const button = event.target.closest('button');
      if (!button || !host.contains(button)) return;
      let focusKey;
      if (button.dataset.language) {
        stop(); state.language = button.dataset.language; focusKey = `[data-language="${state.language}"]`;
      } else if (button.dataset.mode) {
        state.mode = button.dataset.mode; focusKey = `[data-mode="${state.mode}"]`;
      } else if (button.dataset.connection || button.dataset.trace) {
        stop(); state.id = button.dataset.connection || button.dataset.trace;
        state.step = 0; state.stale = true;
        focusKey = button.dataset.trace ? `[data-trace="${state.id}"]` : `[data-connection="${state.id}"]`;
      } else {
        const action = button.dataset.action;
        focusKey = `[data-action="${action}"]`;
        if (action === 'next' || action === 'back') { stop(); state.step += action === 'next' ? 1 : -1; }
        if (action === 'pause') stop();
        if (action === 'play') play();
        if (action === 'replay') { stop(); state.step = 0; state.stale = false; play(); }
        if (action === 'reduce') { stop(); state.reduced = !state.reduced; }
        if (action === 'print') { stop(); global.print(); return; }
      }
      render(focusKey, button.dataset.mode ? state.mode === 'full' : undefined);
    }
    function change(event) {
      if (!event.target.matches('[data-condition]')) return;
      stop(); state.env = event.target.value; state.step = 0; state.stale = true;
      render('[data-condition]');
    }
    function mediaChange(event) { stop(); state.reduced = event.matches; render(); }
    function beforePrint() {
      if (printOpen === undefined) printOpen = host.querySelector('[data-ledger]').open;
      stop(); render();
      host.querySelector('[data-ledger]').open = true;
    }
    function afterPrint() {
      if (printOpen === undefined) return;
      host.querySelector('[data-ledger]').open = printOpen;
      printOpen = undefined;
    }
    host.addEventListener('click',click); host.addEventListener('change',change);
    media.addEventListener('change',mediaChange);
    global.addEventListener('beforeprint',beforePrint); global.addEventListener('afterprint',afterPrint);
    render();
    return { destroy() { stop(); host.removeEventListener('click',click); host.removeEventListener('change',change); media.removeEventListener('change',mediaChange); global.removeEventListener('beforeprint',beforePrint); global.removeEventListener('afterprint',afterPrint); host.replaceChildren(); host.classList.remove('vendors'); } };
  }
  global.VendorsScene = Object.freeze({ content, connections, mount });
  const preview = document.getElementById('vendors-preview');
  if (preview) mount(preview);
})(window);

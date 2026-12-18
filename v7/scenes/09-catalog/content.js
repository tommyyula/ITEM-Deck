(function () {
  const T = (en, zh, ja) => ({en, zh, ja});
  window.ITEM_CATALOG_CONTENT = {
    eyebrow: T('09 / UNDERSTAND → CONNECT', '09 / 理解 → 连接', '09 / 理解 → 接続'),
    title: T('When does a definition change a query?', '业务定义改了，查询何时改变？', '定義の変更はいつクエリに反映される？'),
    intro: T('A saved draft is not a live definition. Follow one invoice through a failed publish and a validated release.', '保存草稿不等于生效。追踪同一张发票，观察发布失败与校验后发布的区别。', '草稿の保存だけでは有効になりません。同じ請求書で公開失敗と検証後の公開を確認します。'),
    scope: T('Local simulation · synthetic invoice and amounts · no UAT connection. New AI OS: UAT. ESB: Stage only. AIP: not open.', '本地模拟 · 虚构发票和金额 · 不连接 UAT。新版 AI OS：UAT。ESB：仅 Stage。AIP：尚未开放。', 'ローカル模擬 · 架空の請求書と金額 · UAT 接続なし。新 AI OS：UAT。ESB：Stage のみ。AIP：未開放。'),
    language: T('Language', '语言', '言語'), view: T('Reading depth', '阅读深度', '表示範囲'),
    brief: T('Brief', '简版', '概要'), detail: T('Detail', '详版', '詳細'),
    replay: T('Replay from V1', '从 V1 重播', 'V1 から再生'), next: T('Next step', '下一步', '次へ'),
    play: T('Play', '播放', '再生'), pause: T('Pause', '暂停', '一時停止'),
    motion: T('Reduced motion: use manual steps.', '减动已启用：请手动逐步查看。', '動きを抑制中：手動で進めてください。'),
    steps: [T('Published V1', '已发布 V1', '公開済み V1'), T('Save V2 → query V1', '保存 V2 → 查询 V1', 'V2 保存 → V1 を照会'), T('Publish fails → query V1', '发布失败 → 查询 V1', '公開失敗 → V1 を照会'), T('Validate + publish → query V2', '校验并发布 → 查询 V2', '検証・公開 → V2 を照会')],
    model: T('01 / Definition lifecycle', '01 / 定义生命周期', '01 / 定義のライフサイクル'),
    active: T('Published definition', '生效定义', '有効な定義'), draft: T('Draft V2 total basis', '草稿 V2 总额口径', '草稿 V2 の合計基準'),
    gross: T('Gross · net + tax', '含税 · 净额加税额', '税込 · 税抜額＋税'), net: T('Net · tax excluded', '净额 · 不含税', '税抜 · 税を除外'),
    save: T('Save draft', '保存草稿', '草稿を保存'), validate: T('Validate saved draft', '校验已保存草稿', '保存した草稿を検証'),
    fail: T('Simulate publish failure', '模拟发布失败', '公開失敗を模擬'), publish: T('Publish validated draft', '发布已校验草稿', '検証済み草稿を公開'), query: T('Query published version', '查询生效版本', '有効版を照会'),
    receipts: T('Local definition receipt', '本地定义回执', 'ローカル定義の記録'),
    messages: {
      initial: T('V1 is live. V2 is an unsaved draft.', 'V1 生效。V2 尚未保存。', 'V1 が有効。V2 は未保存の草稿です。'),
      edited: T('Draft edited. Validation and old query result invalidated.', '草稿已改动。校验和旧查询结果均失效。', '草稿を変更。検証と前の照会結果は無効です。'),
      saved: T('Draft saved only. Published definition unchanged.', '仅保存草稿。生效定义未变。', '草稿のみ保存。有効な定義は変わりません。'),
      validated: T('Local checks passed: unique invoice identity, two line identities, valid total basis. This is not production validation.', '本地校验通过：发票身份唯一、两条明细身份、总额口径有效。这不是生产验证。', 'ローカル検証通過：請求書 ID の一意性、明細 ID 2 件、合計基準を確認。実環境の検証ではありません。'),
      failed: T('Simulated publish failure. No version switch. Query still uses the published version.', '模拟发布失败。未切换版本。查询仍使用原生效版本。', '模擬公開に失敗。版は切り替わらず、照会は従来の有効版を使用します。'),
      published: T('Validated draft published locally. Old result invalidated; subsequent queries use this version.', '已校验草稿在本地发布。旧结果失效，后续查询使用此版本。', '検証済み草稿をローカル公開。前の結果は無効となり、以後の照会はこの版を使用します。'),
      invalid: T('Validation failed. The published definition is unchanged.', '校验失败。生效定义未变。', '検証失敗。有効な定義は変わりません。')
    },
    result: T('02 / Query result', '02 / 查询结果', '02 / 照会結果'),
    stale: T('No current result. Query the published definition.', '无有效结果。请查询生效定义。', '有効な結果がありません。有効版を照会してください。'),
    total: T('One invoice total', '一张发票总额', '請求書 1 件の合計'),
    expanded: T('Expand two line items', '展开两条明细', '明細 2 件を表示'),
    identity: T('Object identity', '对象身份', '対象 ID'), amount: T('Net', '净额', '税抜'), tax: T('Tax', '税额', '税'),
    lineage: T('ELT provenance: synthetic ERP fixture → extract/load → typed transform → Invoice INV-DEMO-09. Line L-01 and L-02 each relate to that invoice. Currency: demo USD. Invoice attributes: identity, currency, total basis. Line attributes: identity, invoice relation, net and tax.', 'ELT 来源：模拟 ERP 数据 → 提取与加载 → 类型转换 → 发票 INV-DEMO-09。明细 L-01、L-02 均关联该发票。币种：模拟美元。发票属性：身份、币种、总额口径。明细属性：身份、发票关联、净额和税额。', 'ELT 出所：模擬 ERP データ → 抽出・ロード → 型変換 → 請求書 INV-DEMO-09。明細 L-01・L-02 は同じ請求書に関連。通貨：模擬 USD。請求書属性：ID、通貨、合計基準。明細属性：ID、請求書との関連、税抜額、税。'),
    dedup: T('Aggregate line amounts once, grouped by invoice identity. Expanding a relation changes the view, never the invoice count or total. Do not sum a repeated header total.', '按发票身份分组，对明细金额求和一次。展开关联只改变视图，不改变发票数或总额。禁止累计重复的表头总额。', '請求書 ID ごとに明細金額を一度だけ集計。関連の展開は表示のみを変え、件数・合計は変えません。繰り返されたヘッダー合計を加算しません。'),
    layers: T('03 / V6 vocabulary → new modules', '03 / V6 术语 → 新模块', '03 / V6 用語 → 新モジュール'),
    mappingNote: T('Source: V6 architecture, commit 9074598. Every arrow below is a design hypothesis, not a verified module equivalence or deployment claim. Headless Neuro-Symbolic AI remains the framing; headless APIs are a roadmap, not an available AIP.', '来源：V6 架构，提交 9074598。下列每条对应均为设计假设，不代表已验证的模块等价或部署事实。保留 Headless Neuro-Symbolic AI 定位；Headless API 是路线图，不代表 AIP 已开放。', '出所：V6 構成、コミット 9074598。以下の対応はすべて設計仮説であり、モジュールの同等性や稼働を実証するものではありません。Headless Neuro-Symbolic AI の位置付けを維持。ヘッドレス API は構想であり AIP の開放を示しません。'),
    mappings: [
      [T('Understand · Ontology Studio / living knowledge graph', '理解 · Ontology Studio / 动态知识图谱', '理解 · Ontology Studio / 動的知識グラフ'), T('Object Database / Runtime Catalog', 'Object Database / Runtime Catalog', 'Object Database / Runtime Catalog')],
      [T('Connect · Data Foundry / ITEM.DI / ITEM.BI', '连接 · Data Foundry / ITEM.DI / ITEM.BI', '接続 · Data Foundry / ITEM.DI / ITEM.BI'), T('ELT / Object Database', 'ELT / Object Database', 'ELT / Object Database')],
      [T('Think · decision engine / proposed AR_MODULE', '决策 · 决策引擎 / 拟议 AR_MODULE', '判断 · 意思決定エンジン / 構想中の AR_MODULE'), T('Runtime Catalog / Query API / OSDK', 'Runtime Catalog / Query API / OSDK', 'Runtime Catalog / Query API / OSDK')],
      [T('Act · ITEM.GPT / ITEM.Flow / ITEM.Vision', '执行 · ITEM.GPT / ITEM.Flow / ITEM.Vision', '実行 · ITEM.GPT / ITEM.Flow / ITEM.Vision'), T('Business MCP / authorized actions / receipts', '业务 MCP / 授权动作 / 回执', '業務 MCP / 権限確認済み操作 / 実行記録')],
      [T('Deploy · Harness / IAM / Agent IDE', '部署 · Harness / IAM / Agent IDE', '展開 · Harness / IAM / Agent IDE'), T('Runtime authorization / deployment boundary', '运行时授权 / 部署边界', '実行時の権限確認 / 展開の境界')]
    ],
    hypothesis: T('Design hypothesis', '设计假设', '設計仮説'),
    boundary: T('04 / Discover ≠ query ≠ act', '04 / 发现、查询、执行各有边界', '04 / 発見・照会・実行の境界'),
    boundaries: [
      T('Business MCP discovers object structure and available capabilities. Discovery does not supply query results or grant action permission.', '业务 MCP 发现对象结构与可用能力。发现不等于取得查询结果，也不授予动作权限。', '業務 MCP は対象の構造と利用可能な機能を発見。発見だけでは照会結果も操作権限も得られません。'),
      T('Query API or OSDK retrieves results against a published definition. This preview computes a local result; it calls neither interface.', 'Query API 或 OSDK 基于生效定义取结果。本预览只计算本地结果，不调用接口。', 'Query API または OSDK が有効な定義に基づき結果を取得。この画面はローカル計算のみで、API を呼びません。'),
      T('A business action needs separate identity, permission and policy checks. Its external receipt and result readback must be reconciled. The local publish receipt above proves no business action.', '业务动作另需身份、权限及政策校验。外部回执必须与结果回读对账。上方本地发布回执不能证明任何业务动作。', '業務操作には別途 ID・権限・方針の確認が必要。外部の実行記録と結果の再取得を照合します。上のローカル公開記録は業務操作の証拠ではありません。')
    ],
    history: T('05 / Separate evidence: price-adjustment retrospective', '05 / 独立旁证：调价历史复盘', '05 / 独立した根拠：価格変更履歴の振り返り'),
    counts: T('15,740 rows → 1,741 identity groups · 219 customer records', '15,740 行 → 1,741 个身份分组 · 219 个客户记录', '15,740 行 → ID ごとの 1,741 グループ · 顧客記録 219 件'),
    historyNote: T('Status: reported historical validation only. Source: approved scene brief, retrospective Q36–37. The reference-algorithm comparison applies to that run. Customer records are not paid accounts; no financial-audit conclusion follows. Separate from the NetSuite project and from this synthetic invoice. Raw rows, algorithm output and production receipts are not included; independent reproduction remains unverified.', '状态：仅为已报告的历史验证。来源：本场景获批说明，调价复盘第 36–37 问。参考算法对照仅适用于该次验证。客户记录不是付费账户，不能推断财务审计。与 NetSuite 项目和本页模拟发票分开。未附原始行、算法输出及生产回执；独立重现仍待验证。', '状態：報告された過去の検証のみ。出所：承認済みシーン概要、振り返り Q36–37。参照アルゴリズムとの比較はその実行だけが対象。顧客記録は有料アカウント数ではなく、財務監査の結論も導けません。NetSuite 案件と本画面の模擬請求書とは別です。元データ・計算出力・実環境の記録は未添付。独立した再現は未検証です。'),
    print: T('Replay reference · local simulation', '回放参考 · 本地模拟', '再生の参照 · ローカル模擬'),
    printSteps: T('Start: V1 gross USD 1,200. Save V2 net: query V1 gross USD 1,200. Validated publish fails: query V1 gross USD 1,200. Validate and publish successfully: a new query uses V2 net USD 1,000. Expanding the two lines never doubles either total.', '起点：V1 含税 1,200 美元。保存 V2 净额：查询 V1 含税 1,200 美元。已校验发布失败：查询 V1 含税 1,200 美元。校验并成功发布：重新查询 V2 净额 1,000 美元。展开两条明细均不会使总额翻倍。', '開始：V1 税込 USD 1,200。V2 税抜を保存：V1 税込 USD 1,200 を照会。検証後の公開失敗：V1 税込 USD 1,200 を照会。検証後に公開成功：再照会は V2 税抜 USD 1,000。明細 2 件の展開で合計が倍になることはありません。'),
    invoice: {id: 'INV-DEMO-09', currency: 'USD', lines: [{id: 'L-01', invoiceId: 'INV-DEMO-09', net: 600, tax: 100}, {id: 'L-02', invoiceId: 'INV-DEMO-09', net: 400, tax: 100}]}
  };
})();

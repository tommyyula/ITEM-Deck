function tech(id) {
  const css = `<style>
.tx-box {width:1680px;height:590px;position:relative;color:var(--ink);line-height:1.32;font-variant-numeric:tabular-nums}
.tx-box * {box-sizing:border-box}
.tx-box .tx-label {font-size:22px;color:var(--ink-2);font-weight:600}
.tx-box .tx-h {font-weight:650;line-height:1.12;letter-spacing:-.025em;font-size:39px}
.tx-box .tx-brand {color:var(--brand-ink)}
.tx-box .tx-fine {font-size:21px;color:var(--ink-2)}
.tx-box .tx-main {font-size:27px;color:var(--ink-2);line-height:1.37}
.tx-box .tx-row {display:flex;align-items:center;justify-content:space-between;gap:20px}
.tx-box .tx-lead {font-size:28px;font-weight:630;letter-spacing:-.018em}
.tx-box .tx-plate {border:1px solid var(--line-2);border-radius:20px;background:var(--panel)}
.tx-box .tx-footer {border-top:1px solid var(--line-2);padding-top:18px;color:var(--ink-2);font-size:24px;line-height:1.35}
.tx-box .tx-footer strong {font-weight:650;color:var(--ink)}
.tx-box .tx-change {animation:tx-enter .34s ease-out both}
@keyframes tx-enter {from{opacity:.25;transform:translateY(4px)} to{opacity:1;transform:none}}
@media print,(prefers-reduced-motion:reduce) {.tx-box .tx-change {animation:none}}
</style>`;
  const body = html => css + `<div class="tx-box">${html}</div>`;
  const svg = (w,h,content) => `<svg aria-hidden="true" focusable="false" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;flex:none" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
  const icon = (which,size=56) => `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:block">${[
    '<rect x="5" y="8" width="20" height="15" rx="3"/><rect x="39" y="8" width="20" height="15" rx="3"/><rect x="22" y="41" width="20" height="15" rx="3"/><path d="M15 23V32H49V23M32 32V41M12 15H18M46 15H52M29 48H35"/>',
    '<ellipse cx="26" cy="14" rx="20" ry="8"/><path d="M6 14V44C6 50 18 53 27 52M46 14V26M6 29C6 35 19 38 27 37"/><circle cx="42" cy="42" r="11"/><path d="M50 50L59 59"/>',
    '<path d="M11 29H53V57H11ZM19 29V20A13 13 0 0 1 45 20V29M32 44V49"/><circle cx="32" cy="41" r="3"/>',
    '<path d="M13 6H40L51 17V57L45 53L39 57L32 53L25 57L19 53L13 57ZM40 6V18H51M22 18H31M22 27H42M23 39L29 45L41 33"/>',
    '<path d="M12 6H40L52 18V58H12ZM40 6V18H52M20 18H31M20 27H44M20 36H30M39 36H44M20 45H30M39 45H44"/>'
  ][which]}</svg>`;
  if(id === 'layers') {
    const n=S.txLayer??0;
    const rows=[
      [t('Understand','理解','理解'),'Ontology Studio / Knowledge Fabric','Object Database',
        t('Which records belong to one shipment?','哪些记录属于同一票货？','どの記録が同じ出荷に属するか？'),
        t('An ontology gives a shipment an identity and links it to its invoice. Each invoice line keeps its own identifier.','本体给每票货一个唯一标识，再把它和发票关联起来。发票中的每条明细也有自己的标识。','オントロジーで出荷ごとに識別子を付け、請求書と関連付けます。各明細にも固有の識別子があります。'),
        t('One invoice with two lines still counts as one invoice.','一张发票有两条明细，展开后仍然只算一张。','明細を2件表示しても、請求書は1件のままです。')],
      [t('Connect','连接','接続'),'Data Foundry / ITEM.DI / ITEM.BI','Object ELT',
        t('Where does the balance come from?','应收余额从哪里来？','残高はどこから取得するか？'),
        t('Object ELT can prepare billing records from the existing ERP. The model binds invoice attributes to those records.','Object ELT 可以从现有 ERP 提取并整理账单。本体模型把发票属性绑定到相应的源记录。','Object ELT は既存の ERP の請求データを整えます。モデルは請求書の属性を元のデータに結び付けます。'),
        t('Check when the ERP last updated the balance before using it.','使用余额前，先核对 ERP 最后一次更新时间。','残高を使う前に、ERP の最終更新時刻を確認します。')],
      [t('Think','决策','判断'),t('Decision engine / proposed AR_MODULE','决策引擎 / 拟议 AR_MODULE','意思決定エンジン / 構想中の AR_MODULE'),'Runtime Catalog',
        t('Does this payment clear the hold?','这笔收款够解除冻结吗？','この入金で保留を解除できるか？'),
        t('The catalog selects the published definition. An application can query the balance and apply the customer’s release rule.','目录提供已发布的定义。应用据此查询余额，再按客户约定的放行规则判断。','カタログは公開済みの定義を適用します。アプリは残高を照会し、顧客の出荷条件に照らして判断します。'),
        t('The customer requires full payment. An unpaid balance keeps the hold in place.','客户要求付清货款。只要还有欠款，货物就保持冻结。','全額入金が条件の場合、未払いが残れば出荷を保留します。')],
      [t('Act','执行','実行'),'ITEM.GPT / ITEM.Flow / ITEM.Vision',t('Business MCP and services','业务 MCP 与服务','業務 MCP とサービス'),
        t('Who can lift a shipping hold?','谁有权解除发货冻结？','出荷保留を解除できるのは誰か？'),
        t('Business MCP exposes the model structure. A service would need separate permission to change a shipment in the warehouse system.','业务 MCP 展示模型结构。服务要修改仓储系统中的发货状态，还需要单独取得操作权限。','業務 MCP でモデルの構造を確認できます。サービスが倉庫システムの出荷状態を更新するには、別途の操作権限が必要です。'),
        t('After the request, check the warehouse record for the actual release.','提交请求后，回读仓储系统，核实这票货确实已放行。','依頼後に倉庫の記録を再照会し、解除を確認します。')],
      [t('Deploy','部署','展開'),'Harness / IAM / Agent IDE',t('Runtime permissions','运行时权限','実行時の権限'),
        t('Which rules apply at a second site?','第二个站点适用哪套规则？','次の拠点で適用する規則は？'),
        t('A second site could reuse the object definitions. Its operators still need to confirm the data source, local rules and who may act.','第二个站点可以尝试复用对象定义。当地团队仍需核对数据来源、现场规则和操作权限。','次の拠点では対象の定義を再利用できる可能性があります。現地の担当者がデータの出所、規則、操作権限を確認します。'),
        t('Test the same case under both sites’ policies and compare the receipts.','在两地按各自政策跑同一案例，逐项核对执行回执。','両拠点で同じ事例を試し、実行記録を比較します。')]
    ];
    const layerArt=i=>{
      const active=n===i;
      const color=active?'var(--brand-ink)':'var(--ink-3)';
      const guides=[-1,1].map(dir=>`<path d="M${190+dir*144} 0V${i===4?12:95}" stroke="var(--line-2)" stroke-dasharray="3 5"/>`).join('');
      const path=[
        '<path d="M-90 0H-45L-22 -40H25M-45 0L-22 40H25M-45 0H75"/><rect x="-120" y="-13" width="30" height="26"/><rect x="25" y="-52" width="46" height="24"/><rect x="25" y="28" width="46" height="24"/><rect x="75" y="-13" width="32" height="26"/>',
        '<path d="M-120 0H100M-80 -30H-40L-10 0L-40 30H-80M0 -50V-28L26 0L0 28V50M70 -21L100 0L70 21"/><circle cx="-95" cy="0" r="8"/><circle cx="-85" cy="-30" r="7"/><circle cx="-85" cy="30" r="7"/>',
        '<path d="M-123 0H-43M0 -43L43 0L0 43L-43 0ZM43 0H115M0 -43V-62M0 43V62M-19 -1L-4 15L22 -14"/><circle cx="115" cy="0" r="9"/>',
        '<path d="M-106 0H-56M-56 -33H56V33H-56ZM56 0H106M-30 -14H6M-30 1H6M-30 16H-8M13 3L25 15L42 -10"/><circle cx="-111" cy="0" r="5"/><circle cx="111" cy="0" r="5"/>',
        '<path d="M0 -64L67 -16Q69 30 0 64Q-69 30 -67 -16ZM-20 -9V-16A20 20 0 0 1 20 -16V-9M-27 -9H27V24H-27ZM0 1V11M-107 0H-78M78 0H107"/>'
      ][i];
      return `<g transform="translate(0 ${74+95*i})" stroke="${color}">${guides}
        <path d="M46 0L190 58L334 0V9L190 67L46 9Z" stroke="${active?color:'var(--line-2)'}" fill="${active?'var(--brand-100)':'var(--fill-2)'}"/>
        <path d="M46 0L190 -58L334 0L190 58Z" stroke="${active?color:'var(--line-2)'}" fill="${active?'var(--brand-50)':'var(--paper)'}"/>
        <path d="M334 0H398" stroke="${active?color:'var(--line-2)'}" stroke-dasharray="${active?'none':'3 5'}"/>
        <circle cx="398" cy="0" r="4" fill="${active?color:'var(--paper)'}" stroke="${active?color:'var(--line-2)'}"/>
        <g transform="translate(190 0) scale(.77 .34)" stroke-width="3.3" opacity="${active?1:.75}">${path}</g>
      </g>`;
    };
    const selected=rows[n];
    return {
      title:t('Five layers share one model of the business','五层架构共用一套业务模型','業務モデルを共有する五つの製品層'),
      sub:t('Follow one shipment from the invoice to the release decision. The new AI OS is in user acceptance testing (UAT).','跟着同一票货，从一张发票看到仓库如何决定放行。新版 AI OS 正在进行用户验收测试（UAT）。','同じ出荷について、請求書の確認から出荷の判断までを追います。新しい AI OS はユーザー受入テスト（UAT）中です。'),
      body:body(`<style>
.tx-layers{display:grid;grid-template-columns:410px 462px 1fr;align-items:center;height:590px}
.tx-layers .tx-layer{height:95px;width:100%;text-align:left;padding:0 20px;display:flex;flex-direction:column;justify-content:center;gap:5px;border-bottom:1px solid var(--line-2);position:relative}
.tx-layer:hover{background:var(--fill)}
.tx-layers .tx-layer[aria-pressed=true]{color:var(--brand-ink);background:var(--brand-50);border-bottom:2px solid var(--brand)}
.tx-layer .tx-top{display:flex;gap:18px;align-items:center;font-weight:640;font-size:28px;width:100%}
.tx-layer .tx-top i {font-size:19px;font-weight:540;font-style:normal}
.tx-layer .tx-top span{margin-left:auto;font-size:24px}
.tx-layer .tx-name{font-size:19px;color:var(--ink-2)}
.tx-detail{height:476px;margin-left:66px;padding:32px 36px;display:grid;grid-template-rows:40px 80px 1fr auto;align-items:start}
.tx-detail .tx-h{font-size:41px}
.tx-detail .tx-footer{min-height:94px}
</style>
<div class="tx-layers">
  ${svg(410,526,rows.map((_,i)=>layerArt(i)).join(''))}
  <div style="margin-top:-2px">${rows.map((r,i)=>`<button type="button" class="tx-layer" aria-pressed="${n===i}" data-key="txLayer" data-i="${i}"><span class="tx-top"><i>0${i+1}</i>${r[0]}<span aria-hidden="true">›</span></span><span class="tx-name">${r[1]}</span></button>`).join('')}</div>
  <div class="tx-detail tx-plate" aria-live="polite">
    <div class="tx-label tx-brand">${t('Proposed mapping to the new AI OS','与新版 AI OS 的对应假设','新 AI OS との対応仮説')}</div>
    <div class="tx-h">${selected[2]}</div>
    <div class="tx-change"><div class="tx-lead">${selected[3]}</div><div class="tx-main" style="margin-top:12px">${selected[4]}</div></div>
    <div class="tx-footer"><strong>${t('Example','示例','例')}</strong>　${selected[5]}</div>
  </div>
</div>`),
      foot:t('ITEM architecture and Object Database guides. The proposed links between layers and modules still need testing.','来源为 ITEM 架构与 Object Database 文档。五层与新模块的对应关系属于设计假设，仍需验证。','出典は ITEM の構成資料と Object Database ガイドです。五つの層と新モジュールの対応は設計上の仮説です。'),
      note:t('See slide 11 of ITEM’s V6 investor presentation and the Object Database modeling guide. Select each layer to inspect its role. The catalog supplies published definitions. The application checks business rules.','依据 ITEM 投资人演示 V6 第 11 页及 Object Database 建模指南。逐层查看职责。运行目录提供已发布定义，应用另行核对业务规则。','出典は ITEM 投資家向け資料 V6 の11ページと Object Database モデリングガイドです。各層を選んで役割を確認します。カタログが公開済みの定義を提供し、アプリが業務規則を確認します。')
    };
  }
  if(id==='catalog') {
    const n=S.txCatalog??0, expanded=(S.txLines??1)===1, published=n===3;
    const steps=[t('V1 live','V1 生效','V1 適用中'),t('Save V2','保存 V2','V2 を保存'),t('Publish fails','发布失败','公開失敗'),t('Validate and publish','校验并发布','検証して公開')];
    const status=[
      t('V1 includes tax. Both lines belong to the same invoice, so each amount enters the total once.','V1 采用含税口径。两行明细属于同一张发票，每行金额只计一次。','V1 は税込です。どちらも同じ請求書の明細なので、各金額は一度だけ集計します。'),
      t('The team saves a definition that excludes tax. Queries still use V1 until the team publishes V2.','建模人员保存了不含税的新定义。发布 V2 前，查询仍使用 V1。','担当者が税抜の定義を保存しました。V2 を公開するまで、照会は V1 を使います。'),
      t('V2 fails to publish. The catalog keeps V1 active, so the same query still includes both tax amounts.','V2 发布失败。目录保留生效中的 V1，再次查询时仍计入两行税额。','V2 の公開に失敗しました。V1 が引き続き有効なため、照会には2件分の税が含まれます。'),
      t('The team checks the source bindings and publishes V2. The next query excludes tax. The ERP invoice stays intact.','团队校验数据绑定并发布 V2。下一次查询不含税，ERP 原始发票没有改变。','データの紐付けを検証して V2 を公開しました。次の照会は税抜です。ERP の元の請求書は変わりません。')
    ];
    const items=[{id:'L-01',net:600,tax:100},{id:'L-02',net:400,tax:100}];
    const subtotal=items.reduce((a,r)=>a+r.net,0),tax=items.reduce((a,r)=>a+r.tax,0);
    const money=v=>'$'+v.toLocaleString('en-US');
    const branch=svg(154,248,`<path d="M8 124H54Q70 124 70 108V78Q70 62 86 62H146M54 124Q70 124 70 140V170Q70 186 86 186H146" stroke="var(--brand-ink)" stroke-width="2.5"/><circle cx="8" cy="124" r="5" fill="var(--paper)"/><circle cx="146" cy="62" r="5" fill="var(--brand-ink)"/><circle cx="146" cy="186" r="5" fill="var(--brand-ink)"/>`);
    const label=t('Invoice','发票','請求書');
    const fields=t('Line ID','明细标识','明細 ID');
    return {
      title:t('A new definition takes effect only after publication','只有发布成功，新定义才会改变查询结果','新しい定義が照会に反映されるのは公開後'),
      sub:t('One invoice has two lines. Switch from gross to net in the Runtime Catalog and follow the next query. All amounts are simulated in USD.','同一张发票有两行明细。在 Runtime Catalog 中把含税口径改为不含税，观察下一次查询。金额均为模拟美元数据。','1枚の請求書に明細が2件あります。Runtime Catalog で税込から税抜に変更し、次の照会結果を確認します。金額はすべて架空の米ドルです。'),
      body:body(`<style>
.tx-catalog{display:grid;grid-template-columns:975px 1fr;column-gap:56px;padding:18px 0 0}
.tx-catalog .tx-graph{margin-top:22px;padding:20px 30px 26px}
.tx-object{display:grid;grid-template-columns:288px 154px 1fr;height:284px;align-items:center}
.tx-object .tx-invoice{padding:23px 24px 22px;border:1.5px solid var(--brand);background:var(--brand-50);border-radius:14px}
.tx-lines{display:grid;grid-template-columns:1.2fr 1fr 1fr;align-items:center;font-size:28px;height:124px;column-gap:12px}
.tx-lines>div:not(:first-child){text-align:right}
.tx-lines .tx-fine{margin-bottom:6px}
.tx-query{padding-top:32px;height:385px}
.tx-query .tx-value{font-size:82px;letter-spacing:-.045em;line-height:1.2;font-weight:650;margin:12px 0 2px}
.tx-query .tx-main{border-top:1px solid var(--line-2);padding-top:19px;margin-top:20px}
.tx-guide{display:grid;grid-template-columns:repeat(4,1fr);grid-column:1/-1;margin-top:25px}
.tx-guide>div{border-top:2px solid var(--line-2);padding:16px 0 0 18px;position:relative}
.tx-guide>div::before{content:'';width:12px;height:12px;border-radius:100%;background:var(--line-2);position:absolute;left:0;top:-7px}
.tx-guide>div.tx-brand{border-color:var(--brand-ink)}
.tx-guide>div.tx-brand::before{background:var(--brand-ink)}
.tx-guide>div.tx-brand .tx-fine{color:var(--brand-ink)}
</style>
<div class="tx-catalog">
  <div class="tx-row" style="grid-column:1/-1"><div class="tx-lead">${t('ERP data prepared by Object ELT','Object ELT 整理的 ERP 记录','Object ELT で整えた ERP の記録')}</div>${pick('txCatalog',steps,n)}</div>
  <div class="tx-plate tx-graph">
    <div class="tx-row"><div class="tx-label">${t('One invoice linked to two lines','一张发票关联两条明细','請求書1件に明細2件')}</div>${pick('txLines',[t('Summary','汇总','集計'),t('Line items','展开明细','明細')],+expanded)}</div>
    <div class="tx-object">
      <div class="tx-invoice"><div class="tx-brand">${icon(4,56)}</div>
      <div class="tx-fine" style="margin:12px 0 4px">${label}　USD</div>
      <div class="tx-lead">INV-DEMO-09</div></div>
      ${expanded?branch:svg(154,120,'<path d="M8 60H146" stroke="var(--brand-ink)" stroke-width="2.5"/><circle cx="8" cy="60" r="5" fill="var(--paper)"/><circle cx="146" cy="60" r="5" fill="var(--brand-ink)"/>')}
      <div class="tx-change" style="padding-left:15px">${(expanded?items:[{id:t('2 lines','2 条','2件'),net:subtotal,tax}]).map((r,i)=>`<div class="tx-lines" style="${i?'border-top:1px solid var(--line-2)':''}">
      <div><div class="tx-fine">${expanded?fields:t('Count','行数','件数')}</div><b>${r.id}</b></div>
      <div><div class="tx-fine">${t('Net','净额','税抜')}</div><b>${money(r.net)}</b></div>
      <div style="color:${published?'var(--ink-3)':'var(--brand-ink)'}"><div class="tx-fine">${t('Tax','税额','税額')}</div><b>${money(r.tax)}</b></div>
      </div>`).join('')}</div>
    </div>
  </div>
  <div class="tx-query" aria-live="polite">
    <div class="tx-label">${t('Next query','下次查询','次の照会')}　${published?'V2':'V1'}　${published?t('Net','不含税','税抜'):t('Gross','含税','税込')}</div>
    <div class="tx-value tx-brand">${money(subtotal+(published?0:tax))}</div>
    <div class="tx-lead">${published?'$600 + $400':'($600 + $100) + ($400 + $100)'}</div>
    <div class="tx-main tx-change">${status[n]}</div>
  </div>
  <div class="tx-guide">${steps.map((step,i)=>`<div class="${i===n?'tx-brand':''}"><div class="tx-fine">${step}</div><div class="tx-lead" style="margin-top:4px">${i===3?'V2　$1,000':'V1　$1,200'}</div></div>`).join('')}</div>
</div>`),
      foot:t('The Runtime Catalog guide describes this version change. The local simulation leaves the original invoice untouched.','依据 Runtime Catalog 指南。此处仅在本地模拟更改报表口径，原始发票始终不变。','出典は Runtime Catalog ガイドです。ローカルでのシミュレーションで集計基準を変えても、元の請求書は変わりません。'),
      note:t('The source invoice uses synthetic amounts. Compare the line view with the summary, then select Save V2, Publish fails and Validate and publish. Each step repeats the same query. The Runtime Catalog guide describes the version switch.','依据 Runtime Catalog 的版本发布说明。先对照汇总和明细，再依次选择保存、发布失败和校验发布。每一步都重新模拟同一查询。','Runtime Catalog の版管理に関する説明に基づきます。集計と明細を比べ、保存、公開失敗、検証と公開の順に進めます。各段階で同じ内容を照会します。')
    };
  }
  if(id==='access') {
    const n=S.txAccess??0;
    const steps=[
      [t('Find the model','发现模型','モデルの確認'),t('Business MCP','业务 MCP','業務 MCP'),t('The agent finds the link between invoices and shipments. It has no account data yet.','智能体找到发票与发货记录的关联。此时还没有读到账户数据。','エージェントは請求書と出荷の関係を把握します。まだ口座情報は取得していません。')],
      [t('Read the balance','读取余额','残高の照会'),'Query API / Python OSDK',t('An authorized query returns a zero balance under the published definition.','应用按已发布的定义查询获准读取的记录，结果显示欠款为零。','公開済みの定義を使い、許可された範囲で照会すると未払いはゼロです。')],
      [t('Check authority','核对操作权限','操作権限の確認'),t('Warehouse service','仓储服务','倉庫サービス'),n===0?t('The operator has read access only. The service sends no request to lift the hold.','操作员只有读取权限。服务没有发送解除冻结的请求。','担当者は参照権限しか持たないため、サービスは保留解除を依頼しません。'):t('The operator has release authority and all conditions pass. The service requests release.','操作员有放行权限且所有条件均满足，服务请求解除冻结。','担当者に権限があり条件も満たしたため、サービスが保留解除を依頼します。')],
      [t('Verify the outcome','核实执行结果','実行結果の照合'),t('Warehouse record','仓储记录','倉庫の記録'),[t('The original hold stays in force. An authorized operator can review it.','原冻结继续有效。由具备放行权限的人员复核。','保留は継続します。解除権限を持つ担当者が確認できます。'),t('The service received an acknowledgment. It still needs the updated shipment record.','服务只收到请求受理通知，还需回读更新后的发货记录。','サービスは受付通知を受け取りました。更新後の出荷記録の確認が必要です。'),t('The release receipt matches the shipment ID and the new status in the warehouse system.','放行回执与仓储系统回读的发货编号、新状态一致。','解除記録の出荷 ID と更新後の状態が、倉庫システムの照会結果と一致します。')][n]]
    ];
    const result=[t('The shipment stays on hold','货物仍处于冻结状态','出荷は保留のまま'),t('The release still needs verification','放行结果仍待核实','保留解除の結果を確認中'),t('The warehouse confirms release','仓储系统已确认放行','倉庫の記録で保留解除を確認')][n];
    return {
      title:t('Who can release a shipment after payment?','货款结清后，谁有权放行？','入金後、誰が出荷保留を解除できるか？'),
      sub:t('In this simulation the invoice is paid in full. Change the operator’s permissions or the available evidence to see what the warehouse can confirm.','模拟发票已付清。改变操作员权限或可用凭证，查看仓库能够确认的最终状态。','架空の請求書は全額入金済みです。担当者の権限と確認できる記録を切り替え、倉庫側の状態を調べます。'),
      body:body(`<style>
.tx-access{height:590px;display:grid;grid-template-rows:68px 60px 1fr 116px;align-items:center}
.tx-track{display:grid;grid-template-columns:repeat(4,1fr);height:100%}
.tx-station{position:relative;padding:8px 28px 0 0;display:flex;flex-direction:column;align-items:flex-start;gap:7px}
.tx-station:nth-child(n+3){padding-left:24px}
.tx-station:nth-child(3){border-left:2px dashed var(--line-2)}
.tx-station:last-child{padding-right:0}
.tx-station .tx-main{font-size:24px;margin-top:6px}
.tx-station .tx-disc{width:74px;height:74px;display:grid;place-items:center;border-radius:50%;background:var(--brand-50);color:var(--brand-ink);border:1px solid var(--brand-ink);margin-bottom:8px}
.tx-station .tx-dim{background:var(--fill);border-color:var(--line-2);color:var(--ink-3)}
.tx-station .tx-wire{position:absolute;top:34px;left:86px;right:16px;height:22px;border-color:var(--brand-ink)}
.tx-station .tx-wire::before{content:'';position:absolute;left:0;right:6px;top:10px;border-top:2px solid var(--brand-ink)}
.tx-station .tx-wire::after{content:'';position:absolute;right:7px;top:4.5px;border-right:2px solid var(--brand-ink);border-top:2px solid var(--brand-ink);width:11px;height:11px;transform:rotate(45deg)}
.tx-station .tx-wire.tx-interrupt::before,.tx-station .tx-wire.tx-interrupt::after{border-color:var(--ink-3)}
.tx-station .tx-wire.tx-interrupt::before{border-top-style:dashed}
.tx-access .tx-divide{display:grid;grid-template-columns:1fr 1fr;font-size:22px;font-weight:600;color:var(--ink-2)}
.tx-access .tx-divide>span{padding:6px 0;border-bottom:1px solid var(--line-2)}
.tx-access .tx-divide>span+span{margin-left:24px}
.tx-access .tx-rules{background:var(--fill);padding:18px 24px;display:grid;grid-template-columns:310px 1fr;align-items:center;border-radius:14px;gap:24px}
</style>
<div class="tx-access">
  <div class="tx-row"><div class="tx-h tx-brand" aria-live="polite">${result}</div>${pick('txAccess',[t('Read only','只读','参照のみ'),t('Request accepted','请求获受理','依頼受付'),t('Receipt verified','回执已核实','記録を照合')],n)}</div>
  <div class="tx-divide"><span>${t('Published data and permitted queries','已发布模型与获准的查询','公開済みモデルと照会権限')}</span><span>${t('Separate permission to change a record','修改记录需要独立授权','更新には別途権限が必要')}</span></div>
  <div class="tx-track">${steps.map(([title,techName,desc],i)=>`<div class="tx-station">
  <div class="tx-disc ${i>n+1?'tx-dim':''}">${icon(i,43)}</div>
  ${i<3?`<div aria-hidden="true" class="tx-wire ${i>0&&i>n?'tx-interrupt':''}" style="${i===2?'left:110px;right:0':''}"></div>`:''}
  <div class="tx-lead">${title}</div><div class="tx-label tx-brand">${techName}</div><div class="tx-main ${i>1?'tx-change':''}">${desc}</div></div>`).join('')}</div>
  <div class="tx-rules"><div class="tx-lead">${t('AI OS in UAT','AI OS 用户验收中','AI OS は UAT 中')}</div>
  <div style="font-size:24px">${t('The design lets an object change or timer trigger a service. Object ESB is available only in the Stage test environment. AIP is not yet open.','按设计，对象变化或定时事件可触发服务。Object ESB 仅在 Stage 测试环境有入口。AIP 尚未开放。','設計上、対象の変更や時刻をきっかけにサービスを起動できます。Object ESB の入口は Stage テスト環境に限られます。AIP は未公開です。')}</div></div>
</div>`),
      foot:t('The release example uses simulated data and follows the Business MCP, Query API and service guides.','依据业务 MCP、Query API 和服务指南。放行过程使用模拟数据说明设计。','出典は業務 MCP、Query API、サービスの各ガイドです。保留解除の流れは架空のデータで示した設計例です。'),
      note:t('Object Database documentation covers only part of the AI OS. Discovering a model, querying data, changing a definition and updating a business record each require their own checks. This example assumes all other shipment conditions pass.','Object Database 文档只覆盖部分 AI OS。发现模型、查询数据、管理模型和修改业务记录分别校验。本例假设其他放行条件均满足。','Object Database の資料は AI OS の一部を扱います。モデルの発見、照会、定義の管理、業務記録の変更にはそれぞれ確認が必要です。他の出荷条件は満たしている想定です。')
    };
  }
  if(id==='rates') {
    const n=S.txRates??2;
    const example=[
      ['A',t('Storage','仓储费','保管料')],
      ['A',t('Storage fee','存储费','倉庫保管料')],
      ['B',t('Storage','仓储费','保管料')]
    ];
    const titles=[t('Three rows on separate quotes','三张报价单，各有一行','別々の見積書にある3行'),t('Two names for the same charge','同一个费用项目有两个名称','異なる名称を同じ料金コードに統一'),t('Two customers, two groups','两位客户，两个计价组','顧客別に分けると2グループ')];
    const caption=[
      t('Customer A has two quotes for storage. Counting each quote as a new charge would count it twice.','客户 A 的两份报价单都包含仓储费。按报价单逐行计数，就会把同一项费用算两次。','顧客 A の見積書2枚には、どちらにも保管料があります。行ごとに数えると同じ料金を二重に数えてしまいます。'),
      t('Both names map to the same code. The customer ID keeps A’s quotes separate from B’s.','两种名称归到同一收费代码。再用客户标识，把 A 和 B 的报价分开。','二つの名称を同じコードに揃えます。顧客 ID があれば、A と B の見積もりを区別できます。'),
      t('The two rows for A form one group. B has its own group. The test checked each customer’s allocated total.','A 的两行记录合成一组，B 单独成组。历史验证再按客户逐一核对分摊合计。','A の2行を1グループにまとめ、B は別にします。過去の検証では顧客ごとに配分額の合計を照合しました。')
    ];
    const header=t('Quoted name','报价名称','見積書の名称');
    const cell=t('Customer','客户','顧客');
    const count=(num,label)=>`<div><div class="tx-count">${num}</div><div class="tx-label">${label}</div></div>`;
    const connectors=[
      '<path d="M3 36H117M3 108H117M3 180H117"/>',
      '<path d="M3 36H35Q50 36 50 51V93Q50 108 65 108H117M3 108H117M3 180H35Q50 180 50 165V123Q50 108 65 108"/>',
      '<path d="M3 36H35Q50 36 50 51V57Q50 72 65 72H117M3 108H35Q50 108 50 93V87Q50 72 65 72M3 180H117"/>'
    ];
    return {
      title:t('Why 15,740 quote rows became 1,741 pricing groups','15,740 行报价为何归为 1,741 个计价组？','見積もり15,740行が1,741グループになる理由'),
      sub:t('A customer can have several quotes for the same service. ITEM grouped the rows by customer and standardized charge code before checking the totals.','同一客户的一项服务可能出现在多份报价里。ITEM 先按客户和标准化收费代码分组，再逐户核对分摊合计。','同じ顧客の同じサービスが複数の見積書に載ることがあります。ITEM は顧客と統一料金コードでまとめ、顧客ごとの配分額を照合しました。'),
      body:body(`<style>
.tx-rates {display:grid;grid-template-columns:650px 1fr;gap:74px;align-items:center;height:590px}
.tx-rates .tx-count{font-size:64px;letter-spacing:-.04em;font-weight:660;line-height:1.2;margin-bottom:6px}
.tx-rates .tx-history{height:520px;display:grid;grid-template-rows:61px 1fr 1fr 100px}
.tx-rates .tx-metrics{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line-2);align-items:center}
.tx-rates .tx-metrics>div+div .tx-count{color:var(--brand-ink)}
.tx-rates .tx-sample{height:520px;padding:24px 32px;display:grid;grid-template-rows:58px 76px 40px 216px 1fr;align-items:center}
.tx-rates .tx-tbl{display:grid;grid-template-columns:144px 1fr 132px 230px;align-items:center}
.tx-rates .tx-sample .tx-rowline{display:grid;grid-template-columns:144px 1fr;align-items:center;height:72px;border-top:1px solid var(--line-2)}
.tx-rates .tx-output{display:flex;align-items:center;justify-content:center;height:52px;background:var(--brand-50);font-size:25px;font-weight:620;border:1px solid var(--brand-ink);color:var(--brand-ink);border-radius:9px}
.tx-rates .tx-output.tx-raw{color:var(--ink-2);border-color:var(--line-2);background:var(--fill)}
</style>
<div class="tx-rates">
  <div class="tx-history">
  <div class="tx-lead">${t('Historical check on October 22, 2026','2026 年 10 月 22 日历史验证','2026年10月22日の検証結果')}</div>
  <div class="tx-metrics">${count('15,740',t('Quote rows','报价记录行','見積明細行'))}${count('1,741',t('Pricing groups','计价组','料金グループ'))}</div>
  <div class="tx-metrics">${count('219',t('Customer records','客户记录','顧客レコード'))}${count('0',t('Differences in that test','本次对照差异','この検証での差異'))}</div>
  <div class="tx-footer">${t('The recorded totals matched an independent reference calculation for this dataset.','该批数据的分摊合计与独立参考算法结果一致。','今回のデータでは、記録された配分額の合計が独立の参照計算と一致しました。')}</div>
  </div>
  <div class="tx-plate tx-sample"><div class="tx-row">
    <div class="tx-label">${t('Illustrative data','模拟数据','架空のデータ')}</div>
    ${pick('txRates',[t('Quotes','原始报价','見積書'),t('Match names','统一名称','名称の統一'),t('Group by customer','按客户分组','顧客別に集計')],n)}</div>
    <div class="tx-lead">${titles[n]}</div>
    <div class="tx-tbl tx-fine"><span>${cell}</span><span>${header}</span><span></span><span style="text-align:center">${[t('Quote','报价单','見積書'),t('Charge code','收费代码','料金コード'),t('Pricing group','计价组','料金グループ')][n]}</span></div>
    <div class="tx-tbl">
    <div style="grid-column:1/3">${example.map(([c,title])=>`<div class="tx-rowline"><b>${c}</b><div>${title}</div></div>`).join('')}</div>
    <div style="color:${n?'var(--brand-ink)':'var(--line-2)'}">${svg(120,216,connectors[n])}</div>
    <div class="tx-change" style="height:216px;position:relative" aria-live="polite">${[ [[36,'Q1'],[108,'Q2'],[180,'Q3']], [[108,'STO']], [[72,'A / STO'],[180,'B / STO']] ][n].map(([y,out])=>`<div class="tx-output ${n===0?'tx-raw':''}" style="position:absolute;top:${y-26}px;width:100%">${out}</div>`).join('')}</div>
    </div>
    <div style="font-size:23px;line-height:1.35;color:var(--ink-2)">${caption[n]}</div>
  </div>
</div>`),
      foot:t('Pricing review, Q36–37. The 219 records cannot establish paid customer count. This check covered neither an audit nor automatic repricing.','调价复盘第 36 至 37 问。219 条记录不能用作付费客户数。本次验证不涉及财务审计或自动改价。','料金改定の検証記録、問36と37。219件から有料顧客数は分かりません。財務監査や自動改定は検証の対象外です。'),
      note:t('See questions 36 and 37 in the financial system modeling retrospective. This historical pricing test was separate from the NetSuite integration. The three sample rows only explain the grouping key.','依据财务系统建模复盘第 36、37 问。这次调价验证与 NetSuite 接入是两个独立案例。示意图的三行模拟数据仅用来解释分组依据。','出典は財務システムのモデリング検証記録、問36と37です。NetSuite の接続とは別件です。図の架空の3行はグループ化の条件を説明するためのものです。')
    };
  }
}

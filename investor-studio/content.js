
const photoSet={yard:'assets/yard.webp',gate:'assets/gate.webp',floor:'assets/floor.webp',packing:'assets/packing.webp'};
const photo=(name,caption)=>`<figure class="photo"><img src="${photoSet[name]}" alt=""><figcaption>${caption}</figcaption></figure>`;
const split=(a,b,cols='1fr 1fr',gap=82)=>`<div class="split" style="grid-template-columns:${cols};gap:${gap}px">${a}${b}</div>`;
const facts=rows=>`<div>${rows.map(([h,p])=>`<div class="evidence"><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>`;
const line=x=>`<div class="eyeline">${x}</div>`;
const lead=(x,y)=>`<div><h3>${x}</h3><p>${y}</p></div>`;
const stack=(...xs)=>`<div class="stack">${xs.join('')}</div>`;
const callout=x=>`<div class="reading">${x}</div>`;
const jump=(id,x)=>`<button class="jump" data-jump="${id}">${x}</button>`;
const page=(title,sub,body,foot,note)=>({title,sub,body,foot,note});
function slideData(id){
 const sim=t('Simulation with sample data','综合模拟，示例数据','架空データによるシミュレーション');
 const field=t('ITEM field report, September 2026','ITEM 现场报告，2026 年 9 月','ITEM 現場レポート、2026年9月');
 if(['round','scale','activation','returns','reverse'].includes(id))return money(id);
 if(['layers','catalog','access','rates'].includes(id))return tech(id);
 if(['land','compare','quality','repeat'].includes(id))return commercial(id);
 if(['gate','dock'].includes(id))return gates(id);
 if(id==='recovery')return recovery();
 if(id==='connections')return historyExhibit();
 if(id==='payback')return economics();
 if(id==='rollout')return rollout();
 if(id==='yard'){
  const i=currentStep(id),both=S.departed===1;
  const result=i===0?t('Which asset is leaving?','哪一样东西要出场？','何が構外に出るのか？'):both?t('Verify both identifiers','核对车头和货柜两个编号','両方の識別番号を照合'):t('Keep the trailer in the yard record','货柜仍应登记在场内','台帳上のトレーラーは構内のまま');
  const verdict=i===0?t('The tractor and trailer arrive together. The gate records a movement against the tractor’s ID.','车头和货柜一起进场。门岗随后只读到了车头的离场记录。','入場時は連結していました。出口で読み取れたのはトラクターの番号だけです。'):both?t('The camera sees both assets. Record a trailer exit only once its ID matches the yard record.','摄像头拍到了两者。只有把货柜号与场内记录核对一致，才能登记货柜离场。','両方をカメラで検知しました。台帳とトレーラー番号が一致して初めて退出を記録できます。'):t('The gate saw the tractor go. Closing the trailer record would hide freight that the warehouse still has to unload.','门岗看见车头走了。如果同时把货柜登记为离场，仓库要卸的货就会从待办记录里消失。','ゲートを通過したのはトラクターだけです。両方を退場扱いにすると、荷下ろし待ちの貨物が台帳から消えます。');
  return page(t('The tractor left. Did the trailer leave too?','车头走了，货柜也走了吗？','トラクターが退出。トレーラーも出たのか？'),
   t('ITEM’s Enterprise AI Execution Platform checks what happened before it changes a record. One incorrect gate update can hide a load from the unloading crew.','ITEM 的企业 AI 执行平台先核对现场发生了什么，再决定更新哪条记录。一次错记就可能让一整柜货从卸货队列中消失。','ITEM の企業向け AI 実行基盤は現場の出来事に応じて、どの記録を更新できるかを判断します。誤った退場処理で、荷下ろし予定が丸ごと消える恐れがあります。'),
   split(`<div class="scene-art">${yardArt(i,lang,both)}</div>`,
    stack(line(both?sim:t('Reconstruction of a production case','生产案例重现','本番事例の再現')),
     pick('departed',[t('Tractor only','仅车头离场','トラクターのみ'),t('Both leave','两者都离场','両方が退出')],+both),lead(result,verdict),controls(id)),'945px 1fr',57),
   field+t(', case 05. A rule stopped an incorrect trailer exit. The second path illustrates a different outcome.','，案例 05。现场规则拦住了错误的货柜离场记录。两者都离场为对照模拟。','、事例05。誤った退出記録を防止。両方が退出する場合は比較用の仮想例です。'),
   t('A tractor can drop a trailer and take another job. ITEM keeps separate identities for the two assets so each event changes only the relevant record.','车头可以卸下货柜，去拉下一票货。ITEM 把它们分成两个有独立身份的对象，逐一核对，再让对应记录发生变化。','トラクターはトレーラーを切り離して次の仕事に向かえます。ITEM はそれぞれの識別子を照合し、該当する台帳だけを更新します。'))
 }
 if(id==='traction'){
  return page(t('ITEM already serves operators in five markets','融资之前，ITEM 已在五个市场服务客户','ITEM はすでに5市場で事業を展開'),
   t('Management says ITEM was selling logistics software before it sought outside funding. Its order and yard records now let the team check AI decisions.','在启动本轮融资之前，ITEM 已有多年的物流软件业务。原有系统留下的订单和现场记录，让团队能核对 AI 判断。','今回の資金調達に先立ち、ITEM は物流ソフトウェアを提供してきました。システムに残る作業記録で AI の判断を検証できます。'),
   split(photo('yard',t('A logistics yard from ITEM’s field materials','ITEM 现场资料中的物流场院','ITEM の現場資料にある物流ヤード')),
    stack(`<div class="numbers"><div><b>30</b>${t('logistics providers and sellers','物流商及卖家','物流事業者と販売会社')}</div><div><b>3</b>${t('live robotics projects','在运机器人项目','稼働中のロボット案件')}</div></div>`,
     facts([[t('2024  /  Four sales channels added','2024 年新增 4 个销售渠道','2024年に販売チャネルを4件追加'),t('Three supported both order imports and updates to shipment and inventory records.','其中三个可拉取订单，并把发货和库存变化写回原系统。','うち3件は受注取込に加え、出荷・在庫情報の書き戻しに対応しました。')],
     [t('2026  /  Five markets served','2026 年业务覆盖五个市场','2026年の事業地域'),t('The US, Canada, Europe, Japan and China. ITEM reports three deployments for one enterprise customer.','美国、加拿大、欧洲、日本和中国。公司披露，单一企业客户已有三个项目落地。','米国、カナダ、欧州、日本、中国。法人顧客1社で3件の導入実績があると同社は報告しています。')]])),'46% 1fr',76),
   t('Company figures, December 2026. The 30 organizations served may include affiliates. Independent paying customers require a separate count.','2026 年 12 月公司披露。30 家服务对象可能包含关联方，独立付费客户数需要另行统计。','2026年12月の会社開示。提供先30社には関係会社が含まれる可能性があります。独立した有料顧客数は別途集計が必要です。'),
   t('Management says it had not actively sought outside investment. The next commercial test is whether an independent customer renews and pays to expand.','管理层表示，此前没有主动对外募资。下一项关键商业验证，是独立客户是否续费，并愿意为更多站点付钱。','経営陣によると、これまで積極的な外部資金調達は行っていません。今後は独立した顧客が契約を更新し、拠点を追加するかが焦点です。'))
 }
 if(id==='audit'){
  const i=S.audit??1;
  return page(t('One of 90 shipments needed a closer look','90 笔发货记录中，财务只需复查一笔差异','出荷90件のうち再確認が必要だったのは1件'),
   t('In one billing review, ITEM traced all 90 shipments to source records and recalculated the charges. The finance team received the calculation for each line.','在一次费用复核中，ITEM 找到全部 90 笔发货的原始记录，逐笔重算费用，并为财务保留了每一笔的计算过程。','ある請求額の確認で、ITEM は90件すべての出荷を原記録までたどり、費用を再計算しました。経理には明細ごとの計算過程を渡しました。'),
   split(`<div class="dotplot">${line(t('Each square represents one shipment','每个方格代表一笔发货','1マスが出荷1件'))}<div class="squares">${Array.from({length:90},(_,k)=>`<i style="--d:${k*7}ms" class="${k===89&&i?'odd':''}"></i>`).join('')}</div><div class="plotkey"><span>${i?t('89 matched','89 笔吻合','89件一致'):t('90 traced','90 笔已溯源','90件を追跡')}</span><b>${i?t('1 flagged','1 笔待复核','1件を要確認に分類'):''}</b></div></div>`,
   stack(pick('audit',[t('Trace','查来源','出典を追跡'),t('Recalculate','重算费用','再計算')],i),
    `<div><div class="metric">${i?'$8.80':'90 / 90'}</div>${lead(i?t('Difference sent to finance','把差异交给财务判断','経理が確認する差額'):t('Every charge had a source','每笔收费都有出处','全件に原記録あり'),i?t('The agent isolated one discrepancy. A reviewer could inspect the calculation before deciding whether to adjust the bill.','Agent 单独列出这笔疑差。财务可以沿着计算表核对原因，再决定是否调账。','エージェントが差額を特定しました。担当者は計算表から原因を調べ、請求を修正するかどうか判断できます。'):t('A matched shipment record tells finance what to check. The next step tests whether the amount agrees.','找到对应发货记录，只能确定核对对象。还要重算费用，才能知道金额是否一致。','出荷記録の特定で確認対象が決まります。金額の一致は再計算で確かめます。'))}</div>`),'52% 1fr',110),
   field+t(', case 04. This is a single batch. The discrepancy was referred for review. No savings are assumed.','，案例 04。以上为单批记录，疑差已转人工，未计入任何节省额。','、事例04。単一の処理分です。差額は担当者に引き継ぎ、削減額には算入していません。'),
   t('The evidence is the calculation file. A customer can check every accepted line and investigate the exception.','客户拿到的是一份可以复核的计算表。既能抽查所有吻合的行，也能追查那一笔差异。','計算表が検証資料です。一致した明細も差額のある明細も、顧客自身が確認できます。'))
 }


 if(['vendors','research'].includes(id))return vendor(id);
 if(id==='logic'){
  const i=S.logic??1;
  const items=[
   [t('Neural model','神经模型','ニューラルモデル'),t('“Let the truck out.”','“放这辆车出去。”','「車両を出して」'),t('The model reads the request and proposes an exit.','模型读懂指令，提出登记离场。','依頼を読み取り、退場処理を提案。')],
   [t('Ontology','业务本体','オントロジー'),t('Which truck?','说的是哪辆车？','どの車両か？'),t('The business model ties a tractor to its trailer for a particular trip.','业务模型记录本趟运输的车头与货柜关系。','運行ごとにトラクターとトレーラーの関係を定義。')],
   [t('Rules','符号规则','ルール'),i===0?t('ID missing','身份不明','識別情報なし'):i===1?t('Cargo on hold','货物冻结','貨物を保留中'):t('Checks passed','核验通过','照合済み'),t('A matching ID, an authorized user and a clear load are required.','编号匹配、用户获授权且货物未冻结，才能放行。','番号の一致、担当者の権限、保留解除が必要。')],
   [t('System record','系统回读','システム照会'),i===2?t('Exit recorded','已登记离场','退出を記録'):t('Record unchanged','记录不变','更新を停止'),i===2?t('The yard system confirms the exit against the correct vehicle.','场院系统返回该车辆的离场记录。','ヤードシステムで対象車両の退出を確認。'):t('The operator sees why the request stopped. The yard record stays intact.','操作员看到原因，场院记录保持不变。','停止理由を表示し、台帳は変更しません。')]
  ];
  return page(t('How ITEM checks a proposed action','AI 提出建议后，ITEM 怎么判断能否执行？','AI の提案を実行してよいか、どう判断するか？'),
   t('ITEM combines a language model with rules that check each proposed action against live business records. This approach is called Neuro-Symbolic AI.','大模型能读懂指令。神经符号 AI 把指令对应到具体业务对象，用明确的规则判断能否执行，再回到业务系统核对结果。','言語モデルが指示を読み、業務上の定義と明示的な規則で実行可否を判断します。最後に業務システムの記録を照合します。'),
   `<div class="stack" style="height:100%;gap:40px"><div class="spread">${line(sim)}${pick('logic',[t('Unknown ID','编号不明','番号不明'),t('Cargo held','仍有冻结','保留中'),t('Cleared with receipt','放行并回读','許可と照合')],i)}</div>
   <div class="logic-flow">${items.map(([label,name,desc],j)=>`<div class="logic-node"><div>${diagram(j,j===2&&i<2)}</div><small>0${j+1} &nbsp; ${label}</small><h4>${name}</h4><p>${desc}</p></div>`).join('')}</div>
   ${callout(t('“Headless” means the same checks can run inside a customer’s existing application. Staff can keep using the screen they know.','Headless 意味着客户可以在原有软件中调用同一套判断逻辑。员工仍然使用熟悉的界面。','ヘッドレス方式では、顧客の既存アプリから同じ判定処理を呼び出せます。担当者は慣れた画面を使い続けられます。'))}</div>`,
   t('Today’s models can read the request. ITEM supplies the business rules. The new AI OS is in user acceptance testing.','今天的模型可以读懂请求，ITEM 补上企业的业务规则。新版 AI OS 正在用户验收测试（UAT）中。','言語モデルが依頼を読み、ITEM が業務規則を適用。新しい AI OS はユーザー受け入れテスト中です。'),
   t('Why now? Language models can interpret unstructured requests, and ITEM already connects to operational records. The hard part is encoding each customer’s rules and verifying the result.','为什么是现在？模型能理解自然语言，ITEM 已能接入现场数据。仍需逐家客户厘清规则、落实权限并核验执行结果。','言語モデルが自由形式の依頼を読めるようになり、ITEM には業務データへの接続があります。顧客別の規則と権限、実行結果の照合が課題です。'))
 }
 if(id==='arn'){
  const k=currentStep(id);
  const nodes=[[t('Loading blocked','装车受阻','積込を完了できない'),t('A required reference number (ARN) is missing.','系统要求填写运输编号（ARN）。','輸送番号（ARN）が必要です。')],[t('Customer rule','客户规则','顧客ルール'),t('The customer requires the ARN before closing the load.','客户要求在关单之前补齐 ARN。','完了には ARN の登録が必要です。')],[t('Import screen','编号导入页','取込画面'),t('The import screen associates that number with an order.','导入页通过订单来关联编号。','取込画面で番号と注文を結びます。')],[t('Order interface','订单接口','受注 API'),t('Update the linked order first, then retry the load.','先更新关联订单，再回到装车任务重试。','関連する注文を更新してから再試行します。')]];
  return page(t('A loading error led back to the order','装车关不了，为什么要去改订单？','積込処理が止まった原因は注文データにあった'),
   t('A warehouse operator could not close a load. ITEM followed a customer rule to the screen where the missing number belongs.','仓库操作员想完成装车，系统却提示缺少编号。ITEM 顺着客户规则找到了真正应该补录编号的地方。','倉庫担当者が積込処理を完了できませんでした。ITEM は顧客ルールから不足した番号の登録先を特定しました。'),
   split(`<div class="trace">${nodes.map(([name,detail],j)=>`<button class="trace-line ${j<=k?'hit':''}" data-key="step_arn" data-i="${j}" aria-pressed="${k===j}"><b>0${j+1}</b><span><strong>${name}</strong><small>${detail}</small></span></button>`).join('')}${controls(id)}</div>`,
    stack(line(t('Two production conversations, different orders','两次生产对话，涉及不同订单','別々の注文に関する本番での2件の対話')),
    `<div class="metric">76<span style="font-size:51px"> ${t('sec','秒','秒')}</span></div><p>${t('Time to recommend a fix in the second case. The operator still had to verify the change.','第二次对话给出处理路径的用时。是否修改成功，仍需操作员核对。','2件目で修正方法を提示するまでの時間です。修正結果は担当者が確認します。')}</p>`,
    `<table class="plain"><tbody><tr><th>${t('First','第一次','1件目')}</th><td>${t('4 turns, 23 API searches and 69 code runs','4 轮对话，检索 23 次接口，执行 69 次代码','対話4往復、API 検索23回、コード実行69回')}</td></tr><tr class="em"><th>${t('Second','第二次','2件目')}</th><td>${t('1 turn and 3 ontology queries','1 轮对话，3 次本体查询','対話1往復、オントロジー照会3回')}</td></tr></tbody></table>`),'46% 1fr',125),
   t('ITEM Accelerator R5, warehouse support cases. The records show a proposed fix. They do not establish an average speedup or an automatic closure.','ITEM Accelerator R5 仓储支持案例。两次对话只能证明找到了处理路径，无法据此推算平均提速或认定已经自动关单。','ITEM Accelerator R5 の倉庫サポート事例。対応手順の提示までの記録であり、平均短縮率や自動完了は確認できません。'),
   t('The useful knowledge is where this customer stores a number and which operation must happen first. That relationship can guide the next inquiry.','关键知识是这家客户把编号存在哪里、哪个操作必须先完成。这种关系能在下次定位问题时复用。','顧客ごとの番号の保存先と作業の順序を定義しておくと、次回の調査でも同じ関係を利用できます。'))
 }
 if(id==='cash'||id==='release')return shipping(id,sim);
 if(['team','overview','risks','end'].includes(id))return editorial(id);
 throw Error('Unknown page '+id)
}
function diagram(i,stop){
 const n=[[24,28],[24,65],[24,102],[86,15],[86,52],[86,90],[147,30],[147,87],[208,62]];
 const dots=n.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="var(--paper)" stroke="var(--brand-ink)" stroke-width="2.5"/>`).join('');
 let g=[
  `<g stroke="var(--brand-200)">${n.flatMap(([x,y],j)=>n.filter(([u])=>u>x&&u-x<63).map(([u,v])=>`<path d="M${x} ${y} L${u} ${v}"/>`)).join('')}</g><path class="dash" d="M24 102L86 52L147 30L208 62"/>${dots}`,
  `<path d="M52 65H120M120 65V22H176M120 65V108H176"/><g fill="var(--brand-50)"><rect x="15" y="40" width="68" height="52" rx="7"/><rect x="169" y="7" width="55" height="34" rx="5"/><rect x="169" y="88" width="55" height="34" rx="5"/></g><path d="M30 57h36M30 70h21m130-48h29m-29 83h29"/>`,
  `<rect x="30" y="10" width="118" height="111" rx="6" fill="var(--fill)" stroke="var(--line-2)"/><path d="M50 34l5 5 10-12m-15 35 5 5 10-12m-15 35 5 5 10-12M76 34h49m-49 28h49m-49 28h49"/><circle cx="169" cy="67" r="39" fill="var(--paper)"/><path stroke-width="6" d="${stop?'M150 67h38':'M151 66l13 13 22-26'}"/>`,
  `<path d="M50 33v64c0 26 123 26 123 0V33" fill="var(--brand-50)"/><ellipse cx="111.5" cy="33" rx="61.5" ry="20" fill="var(--paper)"/><path d="M50 64c0 26 123 26 123 0M195 20q36 43-2 83m-3-24 2 25 24-4"/>`
 ];
 return `<svg viewBox="0 0 240 132" width="230" height="132" fill="none" stroke="var(--brand-ink)" stroke-linecap="round" stroke-width="2.5" aria-hidden="true">${g[i]}</svg>`
}


function shipping(id,sim){
 const paid=S.paid??0,verified=S.verified??1;
 const identity=pick('verified',[t('Unverified','身份未核实','未確認'),t('Order matched','身份与订单匹配','本人・注文一致'),t('Wrong order','订单不符','注文違い')],verified);
 const moneyPick=pick('paid',['$10,000','$11,000'],paid);
 const unauth=t('Stop and confirm identity and order ownership.','停止查询，转人工核实身份和订单归属。','照会を止め、本人と注文の対応を担当者が確認します。');
 if(id==='cash'){
 const left=stack(line(sim),lead(t('“I paid. Where is my order?”','“款已经打了，货怎么还没发？”','「もう支払いました。出荷はまだですか？」'),t('A phone number points to a record. The agent must verify the caller and the order before it can check the balance.','电话号码只提供查询线索。核实来电人身份与订单归属后，才能查询余额。','電話番号は手掛かりです。本人と注文を照合してから残高を確認します。')),identity,verified===1?stack(line(t('One receipt','一笔收款','入金1件')),moneyPick):callout(unauth));
 const right=verified!==1?`<div class="stack">${diagram(2,true)}<h3>${unauth}</h3></div>`:stack(`<table class="plain"><thead><tr>${[t('Invoice','发票','請求書'),t('Due','应付','請求額'),t('Applied','核销','充当額'),t('Balance','未付','残額')].map((x,i)=>`<th class="${i?'num':''}">${x}</th>`).join('')}</tr></thead><tbody>
 <tr><th>A</th><td class="num">$6,000</td><td class="num">$6,000</td><td class="num">$0</td></tr><tr><th>B</th><td class="num">$5,000</td><td class="num">${paid?'$5,000':'$4,000'}</td><td class="num">${paid?'$0':'$1,000'}</td></tr></tbody></table>`,
 `<div><div class="metric">${paid?'$0':'$1,000'}</div><p>${paid?t('Balance cleared. The release still needs approval.','余额已清，放行仍需授权。','残額はゼロ。出荷には承認が必要です。'):t('Still due. Keep the order on hold.','尚未结清，订单保持冻结。','未収金があるため保留を継続します。')}</p></div>`,
 jump('release',t('Check whether it can ship','继续核对能否发货','出荷可否を確認')));
 return page(t('One payment can settle parts of two invoices','一笔收款分摊到两张发票，钱收齐了吗？','入金1件を請求書2枚に充当するといくら残るか？'),
 t('Adding every copy of the receipt would double the cash. ITEM follows how much of the payment went to each invoice.','同一笔收款出现在两行明细里，按行相加会把钱算两次。沿着核销关系才能知道每张发票实际收到多少。','入金記録を明細ごとに足すと二重計上になります。各請求書に充当した金額から残高を求めます。'),split(left,right,'45% 1fr',125),
 sim+t('. Both pages share this payment. Changing it invalidates any earlier confirmation.','。本页和下一页共用同一笔付款，改动后原有回执失效。','。次ページと同じ入金を使用し、金額を変えると前回の確認は無効になります。'),
 t('The $10,000 receipt pays $6,000 on A and $4,000 on B. A row count cannot tell us whether an order is paid.','收款 10,000 美元，A 核销 6,000，B 核销 4,000。判断是否结清必须核对分摊关系。','1万ドルの入金を A に6千ドル、B に4千ドル充当します。明細の件数だけでは完済かどうかは分かりません。'))
 }
 const n=currentStep(id),permit=S.permit??1,hold=S.hold??0,ready=S.ready??1,time=S.time??1;
 const receipt=releaseReceipt(S.ack??0),ack=receipt.valid;
 const receiptError=receipt.reason==='expired'?t('Receipt expired. Obtain a fresh warehouse confirmation.','回执已过期，需要重新取得仓库确认。','確認記録の期限切れ。倉庫で再確認が必要です。'):receipt.reason==='order'?t('Receipt belongs to another order. This request is not confirmed.','回执属于另一订单，本次请求尚未确认。','別の注文の確認記録です。今回の依頼は未確認です。'):t('Request accepted. Check the warehouse record before confirming release.','请求已受理。尚未拿到仓库回执，不能确认放行。','依頼を受理。倉庫の記録と照合するまで出荷許可を確定できません。');
 const denied=verified!==1?0:!paid?1:(!permit||hold)?2:!ready?3:!time?4:5;
 const cap=Math.min(denied,n);
 const desc=[unauth,t('$1,000 remains unpaid. Keep the order on hold.','$1,000 尚未结清，保留订单冻结。','残額は1,000ドル。出荷保留を継続します。'),!permit?t('A supervisor must approve release.','缺少权限，交主管审批。','責任者の承認が必要です。'):t('Another hold is active. Ask the order owner.','仍有其他冻结，请订单负责人复核。','別の保留があります。注文担当者に確認します。'),t('Wait for the warehouse to confirm picking.','货未备齐，等待仓库确认拣货完成。','倉庫からのピッキング完了報告を待ちます。'),t('The cut-off passed. Book another pickup.','已过截单时间，重新预约提货。','締切を過ぎました。集荷を再予約します。'),ack?t('The warehouse confirmed this release. Delivery is still ahead.','仓库已回读确认本次放行，尚未确认送达。','今回の出荷許可を倉庫で確認。配達は未確認です。'):receiptError];
 const checks=[t('Service desk','客服','窓口'),t('Finance','财务','経理'),t('Order','订单','受注'),t('Warehouse','仓库','倉庫'),t('Transport','运输','輸送')];
 const widgets=[identity,moneyPick,pick('permit',[t('No authority','无权限','権限なし'),t('Authorized','有权限','権限あり')],permit)+pick('hold',[t('No other hold','无其他冻结','他の保留なし'),t('Other hold','另有冻结','他の保留あり')],hold),pick('ready',[t('Not ready','未备齐','準備中'),t('Ready','已备齐','準備済み')],ready),pick('time',[t('Too late','已过截止','締切後'),t('In time','未到截止','締切前')],time)];
 return page(t('“We paid. Can our order go out today?”','“已经付款，今天能发货吗？”','「入金済みです。今日出荷できますか？」'),
 t('Customer service needs five systems to answer one question. Change the amount or any release condition to see where the order stops.','客服要回答这一句话，需要核对五个系统。改变收款金额或放行条件，看订单会在哪一步停下。','回答には五つのシステムの確認が必要です。入金額や許可条件を変えると、注文が止まる場所が変わります。'),
 split(`<div class="checks">${checks.map((x,j)=>`<div class="check-line ${j===cap?'live':''} ${j>cap?'waiting':''}"><b>0${j+1}</b><strong>${x}</strong><div>${widgets[j]}</div></div>`).join('')}</div>`,
 stack(line(sim),`<div><div class="metric" style="font-size:68px">${denied===0?'—':n===0?'01 / 05':!paid?'$1,000':t('Paid in full','已付清','入金済み')}</div><h3>${n<denied&&n<4?checks[n]:denied<5?[t('Confirm the caller','先核实身份','本人を確認'),t('Keep the hold','保留冻结','保留を継続'),t('Approval required','需要审批','承認が必要'),t('Picking incomplete','货物未备齐','準備中'),t('Reschedule pickup','重新预约提货','集荷を再予約')][denied]:ack?t('Release verified','已核验放行','許可を確認'):t('Awaiting confirmation','待核验','確認待ち')}</h3><p>${n<denied&&n<4?[t('Identity and order match.','身份与订单匹配。','本人と注文が一致。'),t('Both invoices are settled.','已结清两张发票。','請求書2枚とも入金済み。'),t('The operator may request release.','操作员可申请放行。','担当者は許可を依頼できます。'),t('Picking is complete.','拣货完成。','ピッキング完了。')][n]:desc[denied]}</p></div>`,
 denied===5&&n===4?`<div class="receipt-check">${pick('ack',[t('Request only','仅请求成功','依頼受理'),t('Receipt matched','回执相符','記録と一致'),t('Expired receipt','过期回执','期限切れ'),t('Wrong-order receipt','错订单回执','別注文の記録')],S.ack??0)}<small>${t('Illustrative receipt','示例回执','確認記録の例')} · ${receipt.record.orderId} / ${receipt.record.requestId}<br>${t('Valid until','有效至','有効期限')} ${receipt.record.expiresAt} · ${t('Checked at','核验于','照合時刻')} ${receipt.checkedAt}</small></div>`:`<small>${denied===1?t('Invoice A received $6,000. Invoice B received $4,000 of $5,000.','A 收到 $6,000。B 应收 $5,000，实收 $4,000。','A は6,000ドル、B は5,000ドルのうち4,000ドルを受領。'):t('Each new decision requires its own confirmation.','每次决策都要重新核对回执。','判断のたびに照合が必要です。')}</small>`,controls(id)),'920px 1fr',80),
 sim+t('. The five systems are shown together to illustrate the decision. No live transaction occurs.','。五系统串联为流程演示，不连接生产系统，不发起真实交易。','。五つのシステムを組み合わせた例です。実際の取引は行いません。'),
 t('A payment can clear a financial hold. It cannot give someone permission to ship, restore a missed pickup or supply a warehouse receipt.','收款可以解除财务方面的限制。它不能赋予放行权限，不能挽回错过的班次，也不能代替仓库确认。','入金で支払い条件を満たしても、実行権限、集荷時間、倉庫での確認が別途必要です。'))
}


function editorial(id){
 if(id==='team')return page(t('Who is responsible for the next rollout?','两位创始人如何分工，验证业务能否复制？','次の拠点展開で問われる創業者2人の役割'),
  t('A second installation has to work for the customer and cost less to deliver. That takes both commercial discipline and reusable software.','客户要愿意为第二个站点付钱，团队也要能用更少工时把它交付出来。这两件事由经营和技术负责人共同验证。','次の拠点でも顧客に有用であり、導入費用を抑える必要があります。経営と開発の両面から検証します。'),
  split(photo('floor',t('Warehouse operations from ITEM’s field materials','ITEM 现场资料中的仓内作业','ITEM の現場資料にある倉庫作業')),
  facts([['James Lin',t('Founder and CEO. Leads capital allocation and enterprise delivery. The commercial test is a renewal and a paid expansion by an independent customer.','创始人兼 CEO，负责资本分配和企业交付。商业验证要看独立客户能否续约，并为新增站点付费。','創業者兼 CEO。資本配分と法人導入を統括。独立顧客の更新と有料での拠点追加を追います。')],
  ['Tom Yu',t('Co-founder and CTO. Led logistics software development and now leads ITEM’s business modeling and AI agents. A second team should be able to deploy the same workflow.','联合创始人兼 CTO，曾带领团队开发物流软件，现负责业务本体与 AI Agent。技术验证要看另一支团队能否复用同一流程。','共同創業者兼 CTO。物流ソフト開発を経て、業務モデルと AI エージェントを担当。別チームによる同一業務の再現が課題です。')]]),'46% 1fr'),
  t('The expansion plan depends on enterprise sales capacity and trained deployment teams. New positions are part of the plan.','扩张进度取决于企业销售能力和实施团队的培养速度。拟增岗位仍在规划中。','法人営業と導入チームの育成が拡大の条件です。増員は計画段階です。'),
  t('Compare the original team with a new team using the same acceptance criteria. Ask which exceptions required founder intervention.','让原团队和新团队使用相同的验收标准，记录哪些例外仍需创始人亲自处理。','先行チームと新チームを同じ基準で比較し、創業者の介入が必要だった例外を確認します。'))
 if(id==='end')return page(t('The next proof is a second paid deployment','下一项关键证据是客户付费扩站','次の検証は顧客が有料で追加する2拠点目'),
  t('A repeat order matters most when a new team can deliver the same result with fewer hours and the customer renews.','一家客户愿意续约并扩大使用范围，同时另一支团队能用更少工时达到相同结果，才有理由扩大投入。','契約を更新した顧客に対し、別のチームが同じ成果を少ない工数で提供できるかを見極めます。'),
  split(`<div class="final-figure">${artwork.replaceAll('id="','id="last-').replaceAll('url(#','url(#last-').replaceAll('href="#','href="#last-')}</div>`,
  stack(line(t('Next diligence session','下一次尽调会','次回の検証')),lead(t('Follow one customer across two sites','沿着一家客户，核查两个站点','同じ顧客の2拠点を追う'),t('Compare the signed scope with the first payment. Then check the hours, exceptions and accepted results at the second site.','先把合同范围与首笔回款对上。再去第二个站点核对双方工时、异常记录和验收结果。','契約範囲と初回入金を照合し、次の拠点で双方の工数、例外、検収結果を確認します。')),
  jump('scale',t('Review delivery capacity','回看交付产能','導入能力を再確認')),jump('returns',t('Revisit the exit assumptions','回看退出条件','出口条件を再確認'))),'49% 1fr',105),
  t('ITEM  /  Enterprise AI for digital and physical operations','ITEM  /  连接数字业务与物理运营的企业 AI','ITEM  /  デジタル業務と現場をつなぐ企業 AI'),
  t('The proposed round is a bet on repeatable deployment and independent renewals. The work at the second site is the most direct way to test both.','本轮投资依赖可复制的交付和独立续约。把第二个站点的实际实施过程查清楚，可以同时检验这两点。','今回の投資の前提は導入の再現性と独立顧客の更新です。2拠点目の実績が両方を確認する材料になります。'))
 const summary=id==='overview';
 const rows=summary?[
 ['yard',t('The problem','问题','課題'),t('An exit scan can remove a trailer that is still waiting to unload.','一次出场扫描，可能让还在等候卸货的货柜从系统中消失。','退出のスキャンで荷下ろし待ちのトレーラーが台帳から消える恐れがあります。')],
 ['traction',t('Operating base','经营基础','事業基盤'),t('ITEM reports serving 30 logistics companies and sellers in five markets.','公司披露在五个市场合计服务 30 家物流商及卖家。','会社開示では5市場で物流事業者・販売会社計30社に提供しています。')],
 ['layers',t('Technology','技术','技術'),t('Business rules constrain model suggestions. The latest AI OS is in user acceptance testing.','用企业规则约束模型建议。新版 AI OS 仍在用户验收测试中。','業務規則でモデルの提案を制約します。新しい AI OS は受け入れテスト中です。')],
 ['land',t('First purchase','第一单','初回契約'),t('Sell a workflow or pilot a read-only connection to systems the buyer already uses.','从一个工作流程切入，或直接连接买家的现有系统，开展只读试点。','単一業務を販売するか、既存システムで読み取り専用の試験を始めます。')],
 ['round',t('Proposed round','拟议融资','調達案'),t('ITEM proposes raising $30M in June 2027 at a $600M pre-money valuation.','拟在 2027 年 6 月融资 3,000 万美元，投前估值 6 亿美元。','2027年6月、投資前評価額6億ドルで3,000万ドルを調達する案です。')]
 ]:[
 ['quality',t('Customer mix','客户结构','顧客構成'),t('Reconcile independent contracts with invoices and collections. Separate affiliates and repeat projects.','对照独立客户的合同、发票和回款，单列关联方，按账户合并重复项目。','第三者との契約、請求、入金を照合。関係会社を分け、複数案件を顧客別に集約します。')],
 ['release',t('Execution risk','执行风险','実行リスク'),t('Remove authorization or a receipt. A completed shipment must never appear.','撤销授权或移除回执，界面不能继续显示已完成。','権限や照合記録がなければ処理済みと表示されないか確認します。')],
 ['repeat',t('Delivery cost','交付成本','導入原価'),t('Compare matched deployments. Count integration time and customer labor as well as support.','选择可比站点，同时记录接入工时、客户投入和后续支持。','条件をそろえた拠点で接続工数、顧客負担、保守対応を比較します。')],
 ['activation',t('Growth target','增长目标','成長目標'),t('Compare monthly go-live records with billed software and lost accounts.','按月核对正式启用的站点、软件账单和流失客户。','毎月の稼働開始記録、ソフトウェア請求、解約を照合します。')],
 ['reverse',t('Return hurdle','回报门槛','投資回収'),t('Test a lower exit multiple and longer holding period against actual delivery capacity.','降低退出倍数、延长持有期，再与实际可交付规模比较。','低い評価倍率と長い保有期間を仮定し、必要規模を導入能力と比較します。')]
 ];
 return page(summary?t('Can ITEM repeat its work at the next site?','ITEM 的现场能力能否复制到下一站？','ITEM は次の拠点でも同じ成果を出せるか？'):t('Five checks before underwriting the round','决定是否投资之前，重点核查这五项','投資判断の前に確認する5項目'),
 summary?t('ITEM sells software for logistics operations. The investment case rests on selling the same decision process to more independent customers.','ITEM 从物流运营软件起步。本轮投资的关键在于，能否把同一套业务判断能力卖给更多独立客户。','ITEM の出発点は物流業務ソフトです。共通の業務判断をより多くの独立顧客に販売できるかが投資の焦点です。'):t('An investment decision needs customer records and measured delivery costs alongside product demonstrations.','要作出投资决定，还需要把产品演示与客户记录和实际交付成本对上。','投資判断には製品デモに加え、顧客記録と導入費用の実測が必要です。'),
 `<div class="contents">${rows.map(([key,n,d],j)=>`<button data-jump="${key}"><b>0${j+1}</b><strong>${n}</strong><span>${d}</span><i>${String(order.indexOf(key)+1).padStart(2,'0')} ↗</i></button>`).join('')}</div>`,
 t('Select a row to open the evidence. Press O for all pages or N for notes and sources.','点击任一行进入该主题。按 O 查看全部页面，按 N 查看讲解和依据。','各行を選択すると該当ページに移動します。O で一覧、N で解説と出典を表示します。'),
 t('A useful test is whether another team can reproduce an accepted workflow and show what it cost.','最有价值的核查，是另一支团队能否复用已验收的流程，并说清成本。','別のチームでも検収済みの業務を再現でき、費用を説明できるかが重要です。'))
}
function evidenceOf(id){
 const ext=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
 const field=ext('https://tommyyula.github.io/iTomCenter/item-report/#outcomes',t('ITEM field report','ITEM 现场报告','ITEM 現場レポート'));
 let a=[];
 if(['traction','cover','team','end','gate','overview','quality'].includes(id))a.push(t('ITEM investor presentation, December 2026. Company disclosures on adoption and leadership.','ITEM 2026 年 12 月投资材料中的客户覆盖和管理团队披露。','ITEM の2026年12月投資家向け資料にある導入実績と経営陣の開示。'));
 if(id==='connections')a.push(ext('https://help.item.com/release-notes/december-2025','ITEM DI, 2025-12-18'),ext('https://help.item.com/release-notes/jan-2026','ITEM DI, 2026-01-29'));
 if(id==='traction')a.push(ext('https://help.item.com/release-notes/june-2024',t('June 2024 product release','2024 年 6 月产品发布记录','2024年6月リリース情報')));
 if(['yard','audit','dock'].includes(id))a.push(field+'  /  '+({yard:'05',audit:'04',dock:'02'})[id]);
 if(id==='arn')a.push(ext('https://tommyyula.github.io/ITEM-Accelerator-R5/Item_ISS_Meeting_R5.html#r5_c09_wms','ITEM Accelerator R5  /  WMS'));
 if(['logic','research'].includes(id))a.push(ext('https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents','Frank Coyle, AI Engineer 2026'),ext('https://aclanthology.org/2023.emnlp-main.313/','LINC, EMNLP 2023'));
 if(['vendors','layers','catalog','access','rates'].includes(id))a.push(id==='vendors'?t('Genesys and NetSuite integration reports, pp. 1–4. Test environment, December 2026.','Genesys 和 NetSuite 集成报告各第 1 至 4 页，2026 年 12 月测试环境。','Genesys と NetSuite の連携報告書、各1～4ページ。2026年12月のテスト環境。'):t('ITEM Object Database documentation and model examples, reviewed December 2026.','ITEM Object Database 文档与建模案例，2026 年 12 月查阅。','ITEM Object Database 資料・モデル例、2026年12月参照。'));
 if(['activation','round','returns','reverse'].includes(id))a.push(t('ITEM investment memorandum, December 2026. Proposed terms and illustrative scenarios.','ITEM 2026 年 12 月投资备忘录。融资条款为拟议方案，回报为情景推算。','ITEM 投資メモ、2026年12月。調達条件は案、収益は試算です。'));
 if(id==='rollout')a.push(t('ITEM field trial plan, October 30, 2026. The timeline is an illustration.', '2026 年 10 月 30 日现场试验计划。图中时刻为模拟。','2026年10月30日付の実証計画。表示時刻は仮のものです。'));
 if(!a.length)a.push(notesById[id].foot);
 return a.join('<br>')
}


function economics(){
 const i=S.queue??1, exceptions=[.1,.2,.5][i], rate=32, year=250;
 const auto=80*(1-exceptions),hours=auto*year*4.5/60,worth=hours*rate;
 const price=[12000,60000,100000][S.mnPrice??0],setup=20000;
 const usd=v=>'$'+v.toLocaleString('en-US');
 const col=(x,v,c)=>`<div class="unit-line"><div class="spread"><span>${x}</span><strong>${usd(v)}</strong></div><div><b style="width:${100*v/Math.max(worth,price+setup)}%;background:var(--${c})"></b></div></div>`;
 return page(t('When does a gate check pay for itself?','客户为什么愿意为门岗核验付费？','ゲート照合の導入費用は回収できるか？'),
 t('Suppose a gate handles 80 releases a day. If each routine check saves 4.5 minutes, the share that needs human review determines how many hours the site gets back.','假设每天有 80 次放行，常规核验每次节省 4.5 分钟。需要人工复核的比例越高，能省下的工时就越少。','1日80件の出場手続きで、通常の照合が1件4.5分短縮できると仮定。担当者による再確認の割合で、余力が変わります。'),
 split(stack(line(t('Customer economics, illustrative','客户成本收益模拟','顧客側の試算')),`<div class="spread"><b>${t('Manual review','转人工比例','人による再確認')}</b>${pick('queue',['10%','20%','50%'],i)}</div>`,
 `<div class="turnstiles">${Array.from({length:80},(_,n)=>`<i class="${n>=auto?'dim':''}"></i>`).join('')}</div><div class="spread caption"><b class="accent">${auto} ${t('routine checks','次常规核验','件の通常照合')}</b><span>${80-auto} ${t('manual reviews','次转人工','件の再確認')}</span></div>`,
 `<div class="spread"><span>${t('Annual site fee','站点软件年费','年間利用料')}</span>${pick('mnPrice',['$12k','$60k','$100k'],S.mnPrice??0)}</div>`),
 stack(`<div><div class="metric">${hours.toLocaleString('en-US')}<span style="font-size:38px;letter-spacing:-.02em"> ${t('hours','小时','時間')}</span></div><p>${t('of staff time available for other work each year','每年可用于其他工作的员工工时','年間で他の業務に充てられる時間')}</p></div>`,
 col(t('Value of staff time','可调配工时价值','余力工数の価値'),worth,'brand'),col(t('First year including setup','首年费用含实施费','初期費用を含む初年度費用'),price+setup,'ink-3'),
 callout(worth>=price+setup?t('Staff time could cover the first year if the site can put those hours to productive use.','如果这些工时能真正用于其他工作，其价值可覆盖首年费用。','余力を有効に使えれば、その価値は初年度費用を賄えます。'):t('Time alone falls '+usd(price+setup-worth)+' short. The buyer needs other measurable benefits.','仅按工时计算仍差 '+usd(price+setup-worth)+'，客户还需要看到其他可量化收益。','時間価値だけでは '+usd(price+setup-worth)+' 不足。他の効果を測る必要があります。'))),'45% 1fr',112),
 t('Illustration at 250 days a year, $32 per hour and $20,000 setup. Time released does not guarantee a reduction in payroll.','模拟假设为每年 250 天，人工每小时 32 美元，实施费 2 万美元。释放出来的工时未必能直接节省工资。','年間250日、時給32ドル、初期費用2万ドルの試算です。余力がそのまま人件費削減になるとは限りません。'),
 t('The annual fee also sets the price on the site capacity page. A paid trial should measure minutes saved and the extra work created by exceptions.','所选年费也用于站点产能测算。试点要实测每单节省时间，并扣除处理例外增加的工作量。','年額設定は導入可能な拠点の試算と連動します。実証では短縮時間と例外処理の追加工数を測ります。'))
}
function rollout(){
 const i=S.trial??1;
 const schedule=[[0,12],[12,0],[9,21]][i],time=n=>'09:'+String(n).padStart(2,'0');
 const heading=t('Which truck should take the only free bay?','两辆车抢同一个月台，先接哪一辆？','空きバースが一つならどちらを先に入れるか？');
 const bar=(name,n)=>`<div class="slot-row"><b>${name}</b><div><div style="left:${100*n/36}%;width:33.333%">${time(n)} – ${time(n+12)}</div></div></div>`;
 return page(heading,t('A late arrival changes the best sequence for a dock crew. The proposed scheduling tool gives a supervisor a revised plan to approve.','原定先到的卡车晚点了，卸货班组需要重排作业。拟议排程工具会给出候选方案，由现场主管决定是否采用。','最初のトラックが遅れると、荷下ろしの順番が変わります。計画中の配車ツールが変更案を出し、現場責任者が承認します。'),
 split(stack(line(t('Simulation, one bay and 12 minutes per truck','排程模拟，单月台，每辆车服务 12 分钟','試算、バース1か所、1台12分')),
 pick('trial',[t('Original','原计划','当初'),t('Resequence','交换顺序','順番変更'),t('Wait for A','等 A 到达','A を待つ')],i),
 `<div class="times"><div>09:00</div><div>09:12</div><div>09:24</div><div>09:36</div></div>${bar('A',schedule[0])}${bar('B',schedule[1])}`,
 callout(i===0?t('Both trucks are expected at 09:00. A has the first slot.','预计两车 09:00 均可到场，原计划 A 先卸。','2台とも9時に到着予定。A を先に処理します。'):t('A now arrives at 09:09. B is ready at 09:00.','A 改为 09:09 到达，B 在 09:00 就绪。','A は9時9分着に変更。B は9時に準備完了。'))),
 stack(line(t('End of second unload','第二辆车卸货结束','2台目の作業終了')),`<div class="metric">${time(Math.max(...schedule)+12)}</div>`,lead(i===1?t('Use the idle slot','利用空档，B 车先卸','空き時間を活用'):i===2?t('Nine minutes of idle time','月台空等 9 分钟','9分間の待機'):t('Original plan','原始计划','当初の計画'),t('The supervisor must check that B’s cargo is eligible for this bay and that a crew is available.','调序之前，现场主管仍需确认 B 的货物适用该月台，而且有相应班组可作业。','順序を変える前に、B の貨物がこのバースに適合し、作業員を確保できるかを責任者が確認します。'))),'56% 1fr',95),
 t('Proposed field trial, January 2027. This example assumes one bottleneck and no changeover time.','计划于 2027 年 1 月进行现场试验。本例只有一个瓶颈，忽略换场时间。','2027年1月に現場実証を計画。試算は制約を一つとし、入れ替え時間を除いています。'),
 t('The October 2026 trial plan uses a manual file transfer and human approval. Actual arrival, start and finish times would test the recommendation.','2026 年 10 月试验方案采用人工文件交接和主管审批。需要对照实际到场、开工和完工时间，才能判断建议是否奏效。','2026年10月の実証案ではファイルを手動で渡し、責任者が承認します。実際の到着、開始、終了時刻で効果を検証します。'))
}


function historyExhibit(){
 const current=S.connector??0;
 const panels=[
  [t('December 2025','2025 年 12 月','2025年12月'),t('Sales order','销售订单','受注'),'Shopify','NetSuite',t('Warehouse','仓库系统','倉庫システム'),
   t('Sales order created','创建销售订单','受注登録'),t('Outbound order','生成出库单','出荷指示'),t('Shipping details','承运和发货信息','配送情報'),t('Shipment status','发货状态','出荷状況'),
   t('A customer places an order in Shopify. ITEM passes it through NetSuite to the warehouse. Shipment details travel back so the storefront can show progress.','顾客在 Shopify 下单。ITEM 先把订单送入 NetSuite，再生成仓库出库单。仓库把发货信息传回去，店铺就能显示进度。','Shopify の注文を NetSuite に登録して倉庫へ出荷を指示します。倉庫からの配送情報を戻すことで、店舗側で進捗が分かります。')],
  [t('January 2026','2026 年 1 月','2026年1月'),t('Invoicing','开票','請求処理'),t('Warehouse','仓库系统','倉庫システム'),'QuickBooks',t('Order system','订单系统','受注システム'),
   t('Picked shipment','手工出库已拣货','手動出荷の集品完了'),t('Other invoices','其他发票','その他の請求書'),t('Sales order','生成销售订单','受注を登録'),t('Shipment confirmed','出库确认','出荷を確認'),
   t('When picking finishes on a manual outbound order, ITEM creates a warehouse invoice. Delivery confirmation updates it. Other invoices follow a separate route to the order system.','手工出库单完成拣货后，ITEM 在 QuickBooks 生成仓库发票。收到出库确认后再更新状态。其他发票通过独立流程进入订单系统。','手動出荷の集品が終わると QuickBooks に倉庫用の請求書を作成し、出荷確認後に状態を更新します。ほかの請求書は別経路で受注システムに送ります。')]
 ];
 const [date,action,first,mid,last,a,b,c,d,why]=panels[current];
 const nodes=(name,x,y,kind,wide=285)=>`<g transform="translate(${x},${y})">
 <rect x="${-wide/2}" y="-47" width="${wide}" height="94" rx="13" fill="var(--${kind?'brand-50':'paper'})" stroke="var(--${kind?'brand':'line-2'})" stroke-width="2"/>
 <text y="10" text-anchor="middle" font-size="29" font-weight="600" fill="var(--${kind?'brand-ink':'ink'})">${name}</text></g>`;
 const flow=(y1,y2,x,label,lx)=>`<path d="M${x} ${y1}V${y2}" stroke="var(--brand-200)" stroke-width="3"/><path class="dash" d="M${x} ${y1}V${y2}" stroke="var(--brand)" stroke-width="3"/><path d="M${x-8} ${y2+(y1<y2?-11:11)} L${x} ${y2} L${x+8} ${y2+(y1<y2?-11:11)}" fill="none" stroke="var(--brand-ink)" stroke-width="3"/><text x="${lx}" y="${(y1+y2)/2+8}" text-anchor="${lx<x?'end':'start'}" font-size="22" fill="var(--ink-2)">${label}</text>`;
 const graph=current===0?`${nodes(first,462,53,false)}${nodes(mid,462,276,true)}${nodes(last,462,497,false)}
 ${flow(101,224,400,a,376)}${flow(325,445,400,b,376)}${flow(449,326,522,c,545)}${flow(227,104,522,d,545)}`:
 `${nodes(first,462,53,false)}${nodes(mid,462,276,true)}${nodes(last,462,497,false)}
 ${flow(101,224,400,a,376)}${flow(101,224,522,d,545)}${flow(325,445,462,b,436)}
 <text x="656" y="507" font-size="21" fill="var(--ink-3)">${c}</text>`;
 return page(t('ITEM already connects orders to fulfillment','从订单到发货，ITEM 已经接入客户原有系统','受注から出荷まで既存システムに接続'),
 t('These integrations give ITEM a starting point for AI. An agent can look for a missing step by comparing records that the software already moves between systems.','已有接口让 ITEM 有条件进一步做 AI。要查一笔订单卡在哪里，Agent 可以从系统之间已经传递的业务记录入手。','既存の連携が AI 導入の出発点になります。システム間でやり取りする記録を照合すれば、どこで注文が止まったかを調べられます。'),
 split(`<svg width="100%" viewBox="0 0 930 550" aria-label="${action}" role="img">${graph}</svg>`,
  stack(line(t('Published integration','已发布的系统接入','公開済みの連携')+'　'+date),
  pick('connector',[t('Orders','订单同步','注文連携'),t('Invoices','发票同步','請求連携')],current),lead(action,why),
  callout(t('The next question is whether an agent can explain an exception using only the access a customer grants.','下一步要验证，Agent 能否仅凭客户允许读取的记录，把异常原因讲清楚。','次の課題は、顧客が許可した記録だけでエージェントが例外の理由を説明できるかです。'))),'54% 1fr',85),
 t('ITEM DI release notes, December 2025 and January 2026. These integrations predate the new AI OS tests.','依据 2025 年 12 月和 2026 年 1 月的 ITEM DI 发布记录。已发布的是接口能力，新版 AI OS 另行测试。','ITEM DI の2025年12月・2026年1月リリース情報。連携機能の提供と新 AI OS の検証は別のものです。'),
 t('A record that moves between systems can be checked against its source. A separate permission is required to let an agent change that record.','跨系统记录可以和原始凭据核对。让 Agent 修改业务记录，还要单独取得授权。','システム間の記録は元データと照合できます。エージェントによる更新には別途権限が必要です。'))
}

function releaseReceipt(mode){
 const request={orderId:'ORDER-EXAMPLE-A',requestId:'REQ-EXAMPLE-01'};
 const checkedAt='2026-12-01T10:00:00Z';
 const record={...request,expiresAt:'2026-12-01T10:05:00Z'};
 if(mode===2)record.expiresAt='2026-12-01T09:59:00Z';
 if(mode===3)record.orderId='ORDER-EXAMPLE-B';
 const reason=mode===0?'missing':record.orderId!==request.orderId?'order':Date.parse(record.expiresAt)<=Date.parse(checkedAt)?'expired':null;
 return {valid:reason===null,reason,record,request,checkedAt};
}

function commercial(id){
  const block=(title,sub,body,foot,note)=>({title,sub,body,foot,note});
  const tab=(key,labels,j)=>pick(key,labels,S[key]??j);
  const evidence=(title,txt)=>`<div class="evidence"><h4>${title}</h4><p>${txt}</p></div>`;
  const table=(heads,rows,first=325,second=620)=>`<table class="plain" style="table-layout:fixed"><colgroup><col style="width:${first}px"><col style="width:${second}px"><col></colgroup><thead><tr>${heads.map(v=>'<th scope="col">'+v+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')}</tbody></table>`;
  if(id==='land'){
    const route=S.coRoute??0;
    const paths=[
      [
        t('The warehouse pays for a packing trial','仓库负责人为打包试点付费','倉庫責任者が梱包の実証を購入'),
        t('At one packing station, ITEM would check whether each parcel has the correct shipping label before it leaves the bench.','仓库先在一个打包台试用。包裹离开工位前，ITEM 核对面单与包裹是否匹配。','まず1台の梱包台で試す。荷物が作業台を離れる前に、ITEM が送り状と荷物の一致を確認する。'),
        t('A supervisor checks the exceptions','主管复核例外','責任者が例外を確認'),
        t('Replay labeled orders and compare missed mismatches, false alarms and time per parcel. Record every manual override.','回放已知结果的订单，比较漏报、误报和每件耗时，保留人工干预记录。','正解が分かる注文で見逃し、誤報、1件の所要時間を比較。人が判断を変更した記録も残す。'),
        t('When to offer an annual license','达到约定标准后洽谈年约','検収後に年契約を協議'),
        t('If the site meets agreed limits and each check has a receipt, offer an annual license and repeat the test at a second site.','达到约定门槛且每次检查都留有凭证，再签站点年约，并在第二站重复验收。','合意した基準を満たし、検査記録がそろえば拠点単位の年契約を提案。第2拠点でも同じ検収を行う。')
      ],[
        t('Customer service funds a read-only pilot','客服部门为只读试点付费','顧客対応部門が照会専用の実証を購入'),
        t('The buyer keeps its ERP. IT grants access to selected orders and receipts so an agent can explain why a shipment is on hold.','客户保留 ERP。IT 仅开放指定订单和收款记录，让客服查明发货冻结原因。','既存の ERP を維持。IT 部門が対象注文と入金記録の参照を許可し、出荷保留の理由を調べる。'),
        t('Finance verifies the answer','财务复核答案','経理が回答を確認'),
        t('Compare the agent’s explanation with reviewed cases. Measure staff time, errors and the cost of preparing the data.','用已复核的案例比对解释，记录员工耗时、误判和数据准备成本。','確認済みの事例と回答を照合し、作業時間、誤り、データ整備費を計測する。'),
        t('A second team can subscribe','先扩展查询权限','照会範囲を拡大'),
        t('If accuracy and review costs meet the buyer’s targets, offer an annual subscription to a second team. Writes need separate approval.','准确度和复核成本达到约定目标后，转为年约并推广至另一部门。写入权限另行审批。','精度と確認費用が目標を満たせば年契約に移行し、別部門にも展開する。書き込みには別途承認が必要。')
      ]
    ][route];
    return block(t('Customers can start with one paid workflow','客户可以从一项付费试点开始','一つの有償業務から導入できる'),
      t('ITEM proposes two ways in. Customers can put software on the warehouse floor or keep their current systems and pay to investigate exceptions.','ITEM 拟提供两种付费路径。客户可以从仓库工位开始，也可以保留现有系统，先为排查一类异常付费。','倉庫の作業台にソフトを導入するか、既存システムを維持して例外の調査を依頼するか。二つの有償プランを想定。'),
      `<style>.co-land .photo img{clip-path:inset(37px 0 0 0 round 11px);margin-top:-22px}</style><div class="split co-land">${photo('packing',t('Packing station from ITEM’s field footage. The pilot terms are illustrative.','ITEM 现场影像中的打包工位。试点条款为示例。','ITEM の現場映像に映る梱包台。実証条件は例示。'))}<div>
      ${tab('coRoute',[t('Warehouse software','现场软件','倉庫ソフト'),t('Keep the existing ERP','保留原有 ERP','既存の ERP を利用')],0)}
      <div style="margin-top:25px">${[0,2,4].map(i=>evidence(paths[i],paths[i+1])).join('')}</div></div></div>`,
      t('Proposed sales model. A one-time pilot fee is separate from recurring software revenue.','拟议销售方式。一次性试点费与软件经常性收入分别核算。','販売計画。実証の一時金と継続的なソフト利用料は分けて計上する。'),
      t('The operating buyer owns the budget. Agree on a baseline and a named reviewer before the pilot. Compare data preparation time and integration effort before claiming that an existing ERP lowers adoption cost.','试点预算由业务部门承担。先确定比较基准和复核人，对比数据准备和集成工时后，才能判断保留现有 ERP 是否降低首次采用成本。','業務部門が予算を持つ。事前に比較基準と責任者を決める。既存 ERP の維持で導入費が下がるかは、データ整備と連携工数を比較して判断する。'));
  }
  if(id==='compare'){
    const conditions=[
      t('A $1,000 balance remains. Keep the hold and show which invoice is short.','还差 1,000 美元。保留冻结，指出哪张发票未付清。','1,000ドルが未入金。保留を続け、不足のある請求書を示す。'),
      t('The buyer paid in full. Only an authorized employee may lift the hold.','已付清，仍须由有权限的员工解除冻结。','全額入金済み。解除できるのは権限を持つ担当者だけ。'),
      t('The system accepted a release request. Read back the order before confirming release.','系统收到解冻请求。回读订单状态后，才能确认解冻。','解除要求を受け付けた。注文を再照会してから解除を確定する。')
    ];
    const rows=[
      [t('Existing software','现有软件','既存システム'),t('Can the operator trace one payment across invoices and find the active hold?','操作员能否追踪一笔收款核销的多张发票，找到仍有效的冻结？','担当者は複数の請求書に充当された入金と有効な保留を追跡できるか。'),t('Staff time switching systems and checking the order.','员工跨系统查证和核对订单的时间。','システムの切り替えと注文確認に要する時間。')],
      [t('General AI agent','通用 AI Agent','汎用 AI エージェント'),t('Which tool checks authority, and what evidence supports the answer?','谁来校验权限，答案能否追溯到原始记录？','どのツールが権限を確認し、回答の根拠を示すか。'),t('Tool setup, model usage and human review of exceptions.','工具配置、模型调用和人工复核成本。','ツール設定、モデル利用、例外の確認費用。')],
      [t('Integration partner','集成服务商','導入パートナー'),t('Change the release rule at a second site. Which interfaces need work?','第二站变更放行规则时，需要修改哪些接口？','第2拠点で解除規則が変わると、どの連携を変更するか。'),t('Custom integration, change requests and ongoing support.','定制开发、变更和后续支持费用。','個別開発、仕様変更、継続保守の費用。')],
      ['ITEM',t('Can a second team reuse the order model and prove the result in the source system?','另一支团队能否复用订单模型，并在原系统中核验结果？','別チームが注文モデルを再利用し、元システムで結果を確認できるか。'),t('Subscription, local rule changes and cost per verified case.','订阅费、规则适配及每次合格处理成本。','利用料、規則の調整、確認済み1件あたりの費用。')]
    ];
    return block(t('Can each option explain a shipment on hold?','同一笔冻结订单，四种方案如何处理？','同じ出荷保留に四つの選択肢はどう対応するか？'),
      t('Give every team the same payment records and release policy. Change one fact and compare its decision, evidence and delivery cost.','给每支团队相同的收款记录和放行规则。一次只改一个条件，比对处理结果、核验凭证和交付成本。','各チームに同じ入金記録と解除規則を渡す。条件を一つ変えて判断、証拠、導入費を比較する。'),
      `<div class="stack" style="height:100%;gap:10px"><div style="display:flex;align-items:center;gap:32px">
      ${tab('coCase',[t('Short payment','少付','入金不足'),t('No authority','无权限','権限なし'),t('No receipt','无回执','結果未確認')],0)}
      <div style="flex:1" class="reading">${conditions[S.coCase??0]}</div></div>
      ${table([t('Alternative','备选方案','選択肢'),t('What the buyer should test','买方验收问题','検収で確かめる点'),t('Costs to measure','成本口径','比較する費用')],rows,316,747)}</div>`,
      t('Illustrative test design. A controlled trial would establish which option costs less per verified result.','示例测试方案。需要在相同条件下试验，才能判断哪种方案每次合格处理的成本更低。','試験の設計例。検証済みの処理1件あたり費用を同じ条件で比べる。'),
      t('This is a proposed purchasing test. Use identical orders, approved data and the same reviewers. Record any unsafe release separately from total cost.','这是建议的采购测试。使用同一批订单、获授权的数据和相同复核人。错误放行单独记录，不能只比成本。','購買時の試験案。同じ注文、承認済みのデータ、同一の確認担当者を用いる。誤った解除は費用とは別に記録する。'));
  }
  if(id==='repeat'){
    const hours=[60,120,160][S.mnHours??0];
    const cost=hours*100+3000,delta=cost-15000;
    const sum=delta===0?t('No cost change','成本持平','原価は同じ'):(delta>0?'+':'−')+'$'+Math.abs(delta).toLocaleString('en-US');
    const bars=[120,hours].map((h,i)=>`<div style="margin-top:34px">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><b>${i?t('Team B','团队 B','チーム B'):t('Team A','团队 A','チーム A')}　${h} h</b><b>$${(h*100+3000).toLocaleString('en-US')}</b></div>
      <div style="display:flex;height:58px;background:var(--fill-2)">
        <span style="width:${h/2}%;background:var(--brand);color:white;display:grid;place-items:center">$${(h*100).toLocaleString('en-US')}</span>
        <span style="width:15%;background:#565461;color:white;display:grid;place-items:center">$3,000</span></div>
    </div>`).join('');
    return block(t('Does the second site cost less to launch?','第二站能节省多少实施成本？','第2拠点で導入原価は下がるか？'),
      t('Illustration. A new team takes the same workflow to a second site. ITEM earns the $20,000 fee at each site after it passes the same test.','模拟情景。另一支团队把同一流程部署到第二站，两站都需通过相同验收，才能收取每站 2 万美元实施费。','導入の試算。別チームが同じ業務を第2拠点に展開する。両拠点とも同じ検収を経て2万ドルの導入料を受け取る。'),
      `<div class="split"><div>
      <div style="display:flex;align-items:center;justify-content:space-between"><b>${t('Team B installation time','团队 B 的实施工时','チーム B の工数')}</b>${tab('mnHours',['60 h','120 h','160 h'],0)}</div>
      ${bars}<div style="display:flex;gap:36px;margin:24px 0" class="caption"><b class="accent">${t('Labor at $100 per hour','人工每小时 100 美元','人件費は毎時100ドル')}</b>
      <span>${t('Partners, testing and support','伙伴、测试和支持费用','提携費、検証費、保守費')}</span></div>
      <div class="reading">${t('ITEM pays the costs above. The customer covers 40 hours at site A and 24 at site B.','上图为 ITEM 承担的成本。客户另行承担 A 站 40 小时、B 站 24 小时的人力投入。','図は ITEM の負担分。顧客は別途 A 拠点40時間、B 拠点24時間を負担する。')}</div>
      </div><div><div class="eyeline">${t('Change in cost per accepted site','每个验收站点的成本变化','検収した拠点あたりの原価差')}</div>
      <div class="metric" style="margin:15px 0 32px;font-size:83px;letter-spacing:-.032em">${sum}</div>
      ${evidence(t('Reuse the order model','复用订单模型','注文モデルの再利用'),t('Team B adapts the local connector and release policy. Log any help from Team A against the second site.','团队 B 适配当地接口和放行规则。团队 A 为二站提供的帮助也计入二站成本。','B は現地の連携と解除規則を調整する。A の応援工数も第2拠点に計上する。'))}
      ${evidence(t('Verify the same outcome','用同一结果验收','同じ結果で検収'),t('Both sites must block an unauthorized release and produce a verifiable receipt after approval.','两站均须阻止未授权放行，并在批准执行后提供可以核实的回执。','両拠点とも無権限の解除を止め、承認後の実行結果を確認できる記録を残す。'))}
      </div></div>`,
      t('Illustration in US dollars. A signed acceptance and labor records from both teams would establish the actual cost difference.','美元模拟。实际成本差异须用两支团队的工时记录和验收凭证核实。','米ドルによる試算。実際の原価差は両チームの工数表と検収書から求める。'),
      t('Each site pays the same $20,000 setup fee after acceptance. The software subscription is a separate contract line. Compare work of the same scope with permission checks, local mapping and support included.','两站验收后各收取 2 万美元实施费，软件订阅另列。比较同一范围的权限核查、接口适配和支持工时。','各拠点の検収後に導入料2万ドルを受領し、ソフト契約とは分ける。同一範囲の権限確認、連携調整、保守工数を比べる。'));
  }
  if(id==='quality'){
    const rows=[
      [t('Contract estimate','合同费率测算','契約単価による試算'),t('Apply rates over the service period.','按实际服务期间套用费率。','提供期間に契約単価を適用する。'),t('Check start date, currency and billing entity.','核对起始日期、币种和开票主体。','開始日、通貨、請求主体を確認する。')],
      [t('Recognized revenue','账面确认收入','計上売上'),t('Match each invoice to the ledger period.','逐张核对发票与总账确认期间。','請求書と元帳の計上期間を照合する。'),t('Separate setup, hardware and recurring fees.','分列实施费、硬件费和经常性收费。','導入料、機器代、継続料を分ける。')],
      [t('Live software ARR','在运软件 ARR','稼働ソフト ARR'),t('Annualize live recurring commitments.','已上线的持续付费合同按年折算。','稼働中の継続契約を年換算する。'),t('Verify acceptance, renewal and collection.','查看上线验收、续约和回款记录。','検収、更新、入金記録を調べる。')],
      [t('Pending business','待上线与商机','未稼働分と商談'),t('Separate signed backlog from opportunities.','已签待上线和商机分开统计。','契約済み未稼働分と商談を分ける。'),t('Neither enters live ARR before activation.','上线前两项均不计入在运 ARR。','どちらも稼働前は ARR に含めない。')]
    ];
    return block(t('Three projects can still mean one customer','三个项目可能来自同一家客户','3件の導入でも顧客は1社の場合がある'),
      t('A customer can buy several projects. To gauge demand outside the group, track renewals and payments from independent buyers.','客户可以多次采购。判断关联方以外的需求，要单独追踪独立客户的续约和回款。','ある企業には3件の導入実績がある。投資家が確認するのは、独立顧客が契約を更新して支払う継続収入の規模だ。'),
      `<div class="stack" style="height:100%;gap:16px">
      <div style="display:grid;grid-template-columns:430px 1fr;align-items:center;gap:38px">
       <div style="font-size:50px;font-weight:650;letter-spacing:-.03em" class="accent">${t('3 projects, 1 buyer','3 个项目，1 家客户','3件の導入、顧客1社')}</div>
       <div class="reading">${t('Related-party business creates concentration risk. Group sites by parent company, then compare renewal and collection rates for independent buyers.','关联方业务带来集中度风险。按母公司归并各站点，再单独比较独立客户的续约率与回款率。','関連当事者への依存は集中リスクを伴う。親会社ごとに拠点をまとめ、独立顧客の更新率と回収率を別に比較する。')}</div>
      </div>
      ${table([t('Measure','口径','指標'),t('How to calculate it','计算方法','算定方法'),t('Evidence for diligence','尽调凭证','確認資料')],rows,340,656)}
      </div>`,
      t('ITEM management, December 2026. Deployment counts alone cannot establish independent revenue or retention.','ITEM 管理层，2026 年 12 月。仅凭项目数量无法推算独立客户收入或留存率。','ITEM 経営陣、2026年12月。導入件数だけでは独立顧客の売上や継続率を推定できない。'),
      t('The December 2026 management memo reports three projects within one enterprise account. Reconcile the customer register, contract terms, accepted service dates and cash receipts at the same legal entity. Calculate concentration using the same period and revenue basis for numerator and denominator.','2026 年 12 月管理层备忘录记录同一客户的三个部署项目。按同一主体核查客户名册、合同、上线验收日期和回款凭证。集中度分子和分母须采用相同期间和收入口径。','2026年12月の経営資料では同一顧客に3件の導入。法人をそろえて顧客台帳、契約、検収日、入金を照合し、同期間・同基準の売上から集中度を算出する。'));
  }
}

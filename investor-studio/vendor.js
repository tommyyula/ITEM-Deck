function vendor(id){
  const body=html=>`<style>
.vn-shell{width:1680px;height:590px;display:grid;align-content:center;font-size:26px;line-height:1.34;color:var(--ink);font-variant-numeric:tabular-nums}
.vn-shell .vn-split{display:grid;grid-template-columns:1fr 1fr;gap:52px}
.vn-shell .vn-pair{display:flex;align-items:center;justify-content:space-between;gap:20px}
.vn-shell .vn-head{font-size:39px;line-height:1.2;letter-spacing:-.025em;font-weight:650}
.vn-shell .vn-label{font-size:22px;color:var(--ink-2);font-weight:550}
.vn-shell .vn-brief{font-size:25px;line-height:1.4;color:var(--ink-2)}
.vn-shell .vn-brand{color:var(--brand-ink)}
.vn-shell .vn-kpi{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line-2);margin-top:18px;padding-top:18px}
.vn-shell .vn-kpi strong{display:block;font-size:58px;line-height:1.2;font-weight:650;letter-spacing:-.035em;color:var(--brand-ink);margin-bottom:7px}
.vn-shell .vn-panel{padding:25px 30px;border-radius:16px;background:var(--panel);border:1px solid var(--line-2);display:flex;flex-direction:column;justify-content:space-between;height:224px;margin-top:24px}
.vn-shell .vn-bottom{margin-top:24px;padding-top:20px;border-top:1px solid var(--line-2);font-size:24px;color:var(--ink-2)}
.vn-shell .vn-map{display:grid;grid-template-columns:206px 110px 1fr;align-items:center;gap:0}
.vn-shell .vn-tags{display:grid;grid-template-rows:repeat(3,40px);align-items:center}
.vn-shell .vn-tags div{font-size:23px;color:var(--ink-2)}
.vn-shell .vn-node{color:var(--brand-ink);font-weight:610;font-size:26px;line-height:1.2;letter-spacing:-.018em}
.vn-shell .vn-role{font-size:26px;font-weight:620;letter-spacing:-.012em}
.vn-shell a{color:var(--brand-ink);text-decoration:underline;text-underline-offset:5px;font-size:22px;font-weight:550}
.vn-shell .vn-r{display:grid;grid-template-columns:695px 1fr;gap:70px;align-items:center}
.vn-shell .vn-rline{padding:20px 10px 20px 0;display:grid;grid-template-columns:126px 1fr;align-items:baseline;border-top:1px solid var(--line-2)}
.vn-shell .vn-topic{font-size:26px;font-weight:610;margin-bottom:5px}
.vn-shell .vn-source{font-size:23px;font-weight:530;color:var(--ink-2);margin-bottom:22px}
.vn-shell .vn-sim{background:var(--fill);border-radius:18px;padding:30px 34px;min-height:380px;display:grid;align-content:center;gap:24px}
.vn-shell .vn-flow{display:grid;grid-template-columns:1fr 205px 1fr;align-items:center}
.vn-shell .vn-flow>div{font-size:30px;text-align:center;font-weight:630;background:var(--paper);border:1px solid var(--line-2);padding:18px 5px;border-radius:12px}
.vn-shell .vn-flow>div+div{background:none;border:none;padding:0;font-size:21px;color:var(--ink-2)}
.vn-shell .vn-flow>div:last-child{color:var(--brand-ink);background:var(--brand-50);border:1px solid var(--brand-ink);padding:18px 5px;font-size:30px}
.vn-shell .vn-live{animation:vn-reveal .28s ease-out both}
@keyframes vn-reveal{from{opacity:.4}to{opacity:1}}
@media print,(prefers-reduced-motion:reduce){.vn-shell .vn-live{animation:none}}
</style><div class="vn-shell">${html}</div>`;
  if(id==='vendors'){
    const v=S.vnView??0;
    const k=(num,label)=>`<div><strong>${num}</strong><span class="vn-label">${label}</span></div>`;
    const map=(entity,fields)=>`<div class="vn-map vn-live"><div class="vn-node">${entity}</div>
    <svg width="110" height="120" viewBox="0 0 110 120" fill="none" stroke="var(--brand-ink)" stroke-width="2" aria-hidden="true">
    <path d="M7 60H91M32 60Q46 60 46 46V34Q46 20 60 20H91M32 60Q46 60 46 74V86Q46 100 60 100H91"/>
    <circle cx="7" cy="60" r="5" fill="var(--paper)"/><circle cx="91" cy="20" r="4"/><circle cx="91" cy="60" r="4"/><circle cx="91" cy="100" r="4"/></svg>
    <div class="vn-tags">${fields.map(f=>`<div>${f}</div>`).join('')}</div></div>`;
    const pane=(heading,comment)=>`<div class="vn-role vn-brand">${heading}</div><div class="vn-brief vn-live">${comment}</div>`;
    return {
      title:t('A customer can keep its ERP and start with one query','客户可以保留现有 ERP，从一次查询开始','既存の ERP を使いながら一つの照会から始める'),
      sub:t('A paid pilot would compare one answer with the customer’s records. Measuring setup time and staff hours would show whether adoption costs fall.','付费试点先用客户的原始记录核实一个答案。记录从授权到结果的天数和双方工时，验证能否降低首次采用成本。','有償の試行では、最初の回答を顧客の原記録と照合します。設定日数と双方の作業時間を測り、初期費用を抑えられるか検証します。'),
      body:body(`<div class="vn-pair" style="margin-bottom:21px">
      <div class="vn-role">${t('Two separate integration tests','两项独立的接入测试','別々に実施した二つの接続テスト')}</div>
      ${pick('vnView',[t('Data model','数据模型','データモデル'),t('Test results','测试结果','検証結果'),t('Pilot terms','试点条件','試行条件')],v)}</div>
      <div class="vn-split" aria-live="polite">
        <div><div class="vn-pair"><div class="vn-head">Genesys</div><div class="vn-label">${t('Contact center','客服系统','コンタクトセンター')}</div></div>
          <div class="vn-kpi">${k('4',t('Object types, 3 relationships','对象类型，3 条关联','種類の対象と3件の関連'))}${k('5',t('Calls in one query result','一次查询返回的通话','1回の照会で取得した通話'))}</div>
          <div class="vn-panel">${[
            `<div class="vn-label">${t('Test environment model','测试环境模型','テスト環境のモデル')}</div>${map(t('Conversation','通话','通話'),[t('Call segments','通话分段','通話区間'),t('Call metrics','通话指标','通話指標'),t('Audio quality samples','音质采样','音質サンプル')])}`,
            pane(t('A natural language request returned five calls','用自然语言查到了五条通话','自然言語で通話5件を取得'),t('The team still needs to check data freshness and agree on metric definitions. The result alone cannot explain why a caller complained.','同步时效和指标定义仍需业务复核。单凭这五条记录无法判断客户投诉的原因。','同期時刻と指標の定義は引き続き確認が必要です。5件の記録だけでは苦情の原因を特定できません。')),
            pane(t('Can the supervisor verify a call?','客服主管能复核这通电话吗？','責任者が通話を照合できるか？'),t('The supervisor checks a call and its segments against Genesys. Agree on how to measure wait time before extending analysis to more queues.','主管回到 Genesys 逐项核对通话与分段。双方先确认等待时长口径，再把分析扩展到其他队列。','責任者が通話と区間を Genesys で照合します。待ち時間の定義を合意してから他のキューに広げます。'))
          ][v]}</div>
        </div>
        <div><div class="vn-pair"><div class="vn-head">NetSuite</div><div class="vn-label">${t('Financial records','财务系统','財務記録')}</div></div>
          <div class="vn-kpi">${k('89',t('Objects in the team inventory','团队记录的对象','チームが記録した対象'))}${k('11',t('Successful read-only queries','跑通的只读查询','成功した参照専用の照会'))}</div>
          <div class="vn-panel">${[
            `<div class="vn-label">${t('Illustrative payment lookup','收款查询示意','入金照会の例')}</div>${map(t('Payment','收款','入金'),[t('Payment reference','收款凭据','入金記録'),t('Applied amount','核销金额','消込額'),t('Linked invoice','对应发票','対象の請求書')])}`,
            pane(t('The team tested reads in a staging environment','团队在测试环境验证只读查询','テスト環境での参照を検証'),t('Sensitive financial data remains outside Agent Factory. The tests did not establish that an agent can change a payment or a ledger entry.','敏感财务数据尚未开放给 Agent Factory。只读测试没有验证智能体修改付款或账务记录的能力。','機密の財務データは Agent Factory に開放していません。入金や仕訳の変更は検証の対象外です。')),
            pane(t('Can finance trace a payment?','财务能追溯一笔收款吗？','経理担当者が入金を追跡できるか？'),t('Finance checks an allocation against its invoice. Wider access requires masking sensitive fields and separate approval for each write.','财务人员逐项核对核销金额和发票。扩大访问前先脱敏，写入权限按操作逐项审批。','経理担当者が消込額と請求書を照合します。対象を広げる前に機密項目をマスクし、更新は操作別に承認します。'))
          ][v]}</div>
        </div>
      </div>
      <div class="vn-bottom">${t('SAP and Salesforce CRM are candidates for integration. ITEM already offers Salesforce Shipping as a separate product.','SAP 与 Salesforce CRM 仍是候选接入系统。ITEM 已有的 Salesforce Shipping 是独立产品。','SAP と Salesforce CRM は接続候補です。ITEM が提供する Salesforce Shipping は別製品です。')}</div>`),
      foot:t('Sources include the Genesys and NetSuite test reports and team records. These results cover separate read tests.','依据 Genesys 与 NetSuite 测试报告及团队记录。两项结果分别来自独立的只读测试。','出典は Genesys と NetSuite の試験報告とチーム記録です。各結果は独立した参照テストによるものです。'),
      note:t('The Genesys guide and query capture show four object types and five calls. The NetSuite guide reports eleven successful queries. The team separately counted 89 objects. Neither test measured customer savings.','Genesys 指南和查询截图支持四类对象与五条通话。NetSuite 报告支持十一条查询，团队另行记录八十九个对象。两项测试均未测算客户实际节省额。','Genesys のガイドと画面記録で対象4種類と通話5件を確認できます。NetSuite の報告では11件の照会が成功し、チームは別途89件の対象を記録しました。費用削減効果は未測定です。')
    };
  }
  if(id==='research'){
    const n=S.vnResearch??1;
    const link=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
    const chapters=[
      ['02:46',166,t('A proposal needs a rule check','建议要经过规则检查','提案をルールで照合'),t('A model can suggest shipping an order. A customer policy determines whether that action is allowed.','模型可以建议发货，客户政策决定能否放行。','モデルは出荷を提案できます。許可するかどうかは顧客の規則で決まります。')],
      ['21:18',1278,t('A relationship reveals the object types','从关系推断对象类型','関係から対象の種類を推論'),t('Anna orders a mug. The definition of “orders” identifies Anna as a customer and the mug as a product.','安娜订购一个杯子。根据“订购”的定义，可以推断安娜是客户，杯子是商品。','アンナがマグカップを注文します。「注文する」の定義から、アンナは顧客でマグカップは商品だと推論できます。')],
      ['24:19',1459,t('Correct syntax can hide a business error','格式正确也可能违反业务规则','正しい形式でも業務上の誤りは起こる'),t('A valid order ID can still belong to the wrong customer. A separate check must verify the relationship.','订单编号格式正确，订单仍可能属于另一位客户。系统需要另行核对归属。','注文番号の形式が正しくても他の顧客の注文かもしれません。顧客との関係を別途確認します。')]
    ];
    const cases=[
      [t('Ship today','今天发货','本日出荷'),t('Balance due','仍有欠款','未払い'),t('Hold','保持冻结','保留'),t('If the contract requires full payment, the warehouse must wait.','合同约定付清才能发货，仓库需要等待。','全額入金が契約条件なら、倉庫は出荷を待ちます。')],
      [t('Anna','安娜','アンナ'),t('orders','订购','注文する'),t('Mug','杯子','マグカップ'),t('The relationship supplies a customer and a product. Shipping still requires a separate permission check.','这条关系可以推断客户和商品的类型。发货还要单独核对权限。','この関係から顧客と商品を特定できます。出荷には別に権限の確認が必要です。')],
      [t('Order ID','订单编号','注文番号'),t('Owner check','核对归属','所有者の照合'),t('Mismatch','归属不符','不一致'),t('For example, an order may pass a format check while its owner differs from the caller.','例如，订单编号通过格式检查，但下单人与来电者不一致。','例として、番号の形式に問題がなくても注文者と発信者が異なる場合があります。')]
    ];
    const x=cases[n];
    return {
      title:t('How symbolic rules check a model’s proposal','符号规则怎样核对模型提出的建议','モデルの提案を記号規則で確認する仕組み'),
      sub:t('Neuro-Symbolic AI combines a model’s interpretation with explicit rules. The practical question is which errors each check can catch.','神经符号 AI 将模型的理解和明确的规则结合起来。实际价值取决于每项检查能发现什么错误。','ニューロシンボリック AI はモデルによる解釈と明示的な規則を組み合わせます。各検査が検出できる誤りを見極めます。'),
      body:body(`<div class="vn-r">
        <div><div class="vn-source">Frank Coyle　/　AI Engineer 2026</div>
        ${chapters.map(([time,sec,h,p])=>`<div class="vn-rline" style="${time===chapters[n][0]?'border-color:var(--brand-ink)':''}">${link('https://www.youtube.com/watch?v=438fSpJ-FjE&amp;t='+sec+'s',time)}<div><div class="vn-topic">${h}</div><div class="vn-brief" style="font-size:23px">${p}</div></div></div>`).join('')}</div>
        <div><div class="vn-pair" style="margin-bottom:20px"><div class="vn-role">${t('Examples','推理示意','推論例')}</div>${pick('vnResearch',chapters.map(c=>c[0]),n)}</div>
        <div class="vn-sim"><div class="vn-live" aria-live="polite">
        <div class="vn-flow"><div>${x[0]}</div><div>${x[1]}<div style="margin-top:7px;border-top:2px solid var(--brand-ink)"></div></div><div>${x[2]}</div></div>
        <div class="vn-brief" style="margin-top:18px">${x[3]}</div></div>
        <div style="border-top:1px solid var(--line-2);padding-top:18px">${link('https://aclanthology.org/2023.emnlp-main.313/','LINC　/　Olausson et al., EMNLP 2023')}
        <div class="vn-brief" style="margin-top:8px;font-size:23px">${t('LINC uses a language model to translate text into first-order logic. A separate prover checks the deduction. A translation error can still change the answer.','LINC 用语言模型把文字转写为一阶逻辑，再由独立证明器检验推论。转写错误仍可能导致结论出错。','LINC は文章を言語モデルで一階述語論理に変換し、別の証明器が推論を確認します。変換に誤りがあれば結論も変わり得ます。')}</div>
        </div></div></div>
      </div>`),
      foot:t('These sources explain the method. ITEM’s results require separate tests. Video and paper links need an internet connection.','外部资料说明方法原理，ITEM 实际效果需独立验证。打开视频和论文需要联网。','外部資料は手法の説明です。ITEM の効果には別途検証が必要です。動画と論文の閲覧には接続が必要です。'),
      note:t('Frank Coyle, Ontologies as Guardrails for Agents, and the LINC study on FOLIO and ProofWriter. The shipping and order checks illustrate applications of the principles.','来源为 Frank Coyle 关于本体与智能体的演讲，以及 LINC 在 FOLIO 与 ProofWriter 上的研究。放行与订单核对均为原理应用示意。','Frank Coyle の講演と FOLIO、ProofWriter を用いた LINC 研究を参照。出荷と注文の確認は原理を応用した例です。')
    };
  }
}

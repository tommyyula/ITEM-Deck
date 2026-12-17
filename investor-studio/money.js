function money(id) {
  const fmt=(x,d=1)=>x.toLocaleString('en-US',{maximumFractionDigits:d});
  const usd=x=>'$'+fmt(x,0);
  const m=(n,d=3)=>'$'+fmt(n,d)+'M';
  const eq=n=>n<1000?m(n):'$'+fmt(n/1000,3)+'B';
  const index=(key,init,last)=>Number.isInteger(S[key])&&S[key]>=0&&S[key]<=last?S[key]:init;
  const ctl=(label,key,labels,init)=>'<div class="mn-ctl"><span>'+label+'</span>'+pick(key,labels,index(key,init,labels.length-1))+'</div>';
  const pair=(label,amount)=>'<div class="mn-pair"><span>'+label+'</span><strong>'+amount+'</strong></div>';
  const sheet=`<style>
.mn-book{width:100%;height:590px;display:flex;flex-direction:column;justify-content:center;color:var(--ink);font-size:26px;line-height:1.32;letter-spacing:-.012em;font-variant-numeric:tabular-nums}
.mn-book strong,.mn-book b{font-weight:650;color:var(--ink)}
.mn-book .mn-purple{color:var(--brand-ink)}
.mn-book .mn-cap{font-size:24px;line-height:1.2;letter-spacing:-.01em;font-weight:620;color:var(--ink-2)}
.mn-book .mn-ctl,.mn-book .mn-pair,.mn-book .mn-between{display:flex;align-items:center;justify-content:space-between;gap:16px}
.mn-book .mn-ctl{font-size:23px;color:var(--ink-2);font-weight:560}
.mn-book .mn-pair{color:var(--ink-2);font-size:25px;padding:16px 0;border-bottom:1px solid var(--line-2)}
.mn-book .mn-pair strong{white-space:nowrap;font-size:28px;letter-spacing:-.018em}
.mn-book .mn-hero{font-size:88px;font-weight:650;letter-spacing:-.047em;line-height:1.08;color:var(--brand-ink);white-space:nowrap}
.mn-book .mn-split{display:grid;align-items:center;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:66px}
.mn-book .mn-field{background:var(--fill);border:1px solid var(--line-2);border-radius:24px;padding:32px 36px}
.mn-book .mn-focus{padding:17px 22px;border-left:4px solid var(--brand);background:var(--brand-50);color:var(--ink);font-size:24px;line-height:1.36}
.mn-book .mn-copy{font-size:24px;line-height:1.38;color:var(--ink-2)}
.mn-book .mn-controls{display:flex;justify-content:space-between;align-items:center;padding-bottom:16px;margin-bottom:18px;border-bottom:1px solid var(--line-2)}
.mn-book .mn-controls+.mn-split{height:500px}
.mn-book .mn-controls+.mn-split .mn-field{padding:25px 32px}
.mn-book .mn-comp{display:grid;grid-template-columns:1fr 146px 146px;align-items:center;gap:18px;border-bottom:1px solid var(--line-2);min-height:58px;font-size:24px;color:var(--ink-2)}
.mn-book .mn-comp>*:not(:first-child){text-align:right;white-space:nowrap}
.mn-book .mn-water{position:relative;display:grid;grid-template-columns:repeat(3,1fr);align-items:end;height:329px;border-bottom:2px solid var(--line-2);margin-top:27px}
.mn-book .mn-water-bar{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;position:relative;height:100%}
.mn-book .mn-water-bar b{font-size:33px;letter-spacing:-.02em;padding:0 12px;background:var(--fill);margin-bottom:6px}
.mn-book .mn-water-bar i{background:var(--brand);width:58%;border-radius:5px 5px 0 0}
.mn-book .mn-water-tags{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-size:23px;font-weight:560;margin-top:14px}
.mn-book .mn-table{display:grid;grid-template-columns:154px 302px 1fr;gap:26px;align-items:center;border-bottom:1px solid var(--line-2);padding:21px 0}
.mn-book .mn-table>strong:first-child{font-size:33px;letter-spacing:-.024em;color:var(--brand-ink)}
.mn-book .mn-table>strong{font-size:26px;line-height:1.23}
.mn-book .mn-ret{display:grid;grid-template-columns:100px 1fr 144px;gap:15px;align-items:center;padding:12px 18px;border-bottom:1px solid var(--line-2);min-height:83px;font-size:28px}
.mn-book .mn-ret:nth-last-child(1){border-bottom:none}
.mn-book .mn-ret b:last-child{text-align:right}
.mn-book .mn-ret.mn-selected{background:var(--brand-50);box-shadow:inset 4px 0 var(--brand)}
.mn-book .mn-ret.mn-selected b{color:var(--brand-ink)}
.mn-book .mn-ret i{display:block;height:22px;border-radius:0 4px 4px 0;background:var(--ink-3)}
.mn-book .mn-ret.mn-selected i{background:var(--brand)}
.mn-book .mn-slope{height:62px;display:flex;gap:4px;margin-bottom:18px;border-radius:7px;overflow:hidden}
.mn-book .mn-slope b{display:flex;align-items:center;justify-content:center;color:white;font-size:28px;letter-spacing:-.01em}
.mn-book .mn-wafer{display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin:22px 0}
.mn-book .mn-wafer span{display:flex;gap:3px}
.mn-book .mn-wafer i{flex:1;height:64px;border-radius:3px;background:var(--line-2)}
.mn-book .mn-wafer i.mn-live{background:var(--brand)}
.mn-book .mn-tenor{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:18px 0}
.mn-book .mn-tenor b{display:block;font-weight:620;font-size:43px;letter-spacing:-.035em}
.mn-book .mn-tenor span{font-size:22px;color:var(--ink-2)}
.mn-book .mn-lead{margin-bottom:6px}
.mn-book .mn-gap{margin-top:22px}
.mn-book .mn-field .mn-ctl+.mn-ctl{margin-top:14px}
</style>`;
  const page=(title,sub,content,foot,note)=>({title,sub,body:sheet+'<div class="mn-book">'+content+'</div>',foot,note});
  const base=600,investment=30,post=base+investment,stake=investment/post;
  const horizon=[5,8][index('mnYears',0,1)];
  const dil=index('mnDil',0,1);
  const dilFactor=dil?(1200/1300)*(2100/2250):1;
  const share=stake*dilFactor;
  const mults=[.5,3,5,10],mult=mults[index('mnGoal',2,3)];
  const exit=n=>n*investment/share;
  const seats=[0,4,8,40][index('mnSlots',2,3)];
  const hours=[60,120,160][index('mnHours',0,2)];
  const price=[12000,60000,100000][index('mnPrice',0,2)];
  const capacity=Math.min(seats,Math.floor(480/hours));
  const pricePick=()=>ctl(t('Annual fee per site','每站软件年费','拠点の年額利用料'),'mnPrice',['$12k','$60k','$100k'],0);
  const dilPick=()=>ctl(t('Later rounds','后续融资','追加調達'),'mnDil',[t('None','无','なし'),t('Two rounds','两轮','2回')],0);
  const goalPick=()=>ctl(t('Gross multiple','毛回报倍数','投資倍率'),'mnGoal',mults.map(v=>v+'×'),2);
  const tenor=(x,l,y,r)=>`<div class="mn-tenor"><div><b>${x}</b><span>${l}</span></div><div><b>${y}</b><span>${r}</span></div></div>`;

  if(id==='scale'){
    const count=Math.min(36,capacity);
    const cost=hours*100+3000;
    const rows=[
      [t('Same acceptance test','相同验收标准','共通の検収基準'),t('Site A','首站 A','拠点 A'),t('Site B','二站 B','拠点 B')],
      [t('ITEM labor','ITEM 工时','ITEM の作業時間'),'120 h',hours+' h'],
      [t('Buyer’s own labor','客户承担的工时','顧客が負担する工数'),'40 h','24 h'],
      [t('ITEM cost per accepted site','ITEM 每站验收成本','検収1拠点あたりの原価'),'$15,000',usd(cost)],
      [t('Gross margin on a $20k setup fee','实施费 $20,000 的毛利率','導入料2万ドルの粗利率'),capacity?'25%':'—',capacity?fmt((1-cost/20000)*100)+'%':'—']
    ];
    const body=`<div class="mn-controls">
      ${ctl(t('Annual site slots','年度可上线名额','年間の導入枠'),'mnSlots',['0','4','8','40'],2)}
      ${ctl(t('Team B hours per site','B 团队每站工时','B チームの工数'),'mnHours',['60 h','120 h','160 h'],0)}
      ${pricePick()}</div>
      <div class="mn-split" style="grid-template-columns: 752px 1fr">
      <div class="mn-field">
       <div class="mn-cap">${t('12 potential buyers with three sites each','12 家潜在客户，每家 3 个站点','見込み客12社が各3拠点を導入する場合')}</div>
       <div class="mn-wafer" aria-hidden="true">${Array.from({length:12},(_,i)=>'<span>'+[0,1,2].map(j=>'<i class="'+(i*3+j<count?'mn-live':'')+'"></i>').join('')+'</span>').join('')}</div>
       <div class="mn-between mn-copy"><b class="mn-purple">${t(count+' of 36 sites live', '36 站中可上线 '+count+' 站', '36拠点のうち'+count+'拠点が稼働')}</b><span>${t('All sites','全部站点','全拠点')} ${usd(36*price)}</span></div>
       <div style="margin:22px 0 6px" class="mn-hero">${usd(count*price)}</div>
       <div class="mn-copy">${t('Annual software fees from sites that can go live this year, excluding setup fees.','按年内可上线站点计算的软件年费，不含一次性实施费。','年内に稼働可能な拠点の年間ソフト利用料。初期導入料を除く。')}</div>
      </div>
      <div>
      ${rows.map((r,i)=>'<div class="mn-comp">'+r.map((v,j)=>j||!i?'<b class="'+(j===2?'mn-purple':'')+'">'+v+'</b>':'<span>'+v+'</span>').join('')+'</div>').join('')}
      <div class="mn-focus mn-gap">${t('Team B reuses the order model and adapts local rules. At '+hours+' hours per site, 480 hours cover '+Math.floor(480/hours)+' sites before the slot limit.','B 团队复用订单模型，适配当地规则。每站 '+hours+' 小时，480 小时最多覆盖 '+Math.floor(480/hours)+' 站，还受上线名额限制。','B チームは注文モデルを再利用し、現地の規則に合わせる。1拠点'+hours+'時間なら480時間で最大'+Math.floor(480/hours)+'拠点。導入枠が上限となる。')}</div>
      </div></div>`;
    return page(t('How many sites can a second team bring live?','第二支团队一年能让多少站点上线？','別チームが年間に導入できる拠点数は？'),
      t('This example models one team. Projecting company revenue requires a rollout plan and signed terms for each customer.','这里只模拟一支团队的交付产能。推算全公司收入还需要逐户核对合同金额、实施排期和验收标准。','1チームの導入能力を試算します。全社売上の予測には顧客ごとの契約額と導入日程、検収条件が必要です。'),body,
      t('Illustration in US dollars. ITEM pays $100 per hour plus $3,000 per site for partners, testing and support.','美元模拟。ITEM 承担每小时 100 美元人工成本，以及每站 3,000 美元的伙伴、测试和支持费用。','米ドルによる試算。ITEM が時間あたり100ドルの人件費と、提携先・テスト・サポート費用を各拠点3,000ドル負担。'),
      t('Illustrative deployment model. Both teams must pass the same workflow test. Ask for timesheets and signed acceptance before assuming the second team is faster. The buyer bears its own labor. Deployment fees and equipment are excluded from recurring software fees. The twelve buyers are a hypothetical cohort.','模拟部署模型。两支团队须通过同一项工作流测试。用工时表和签收单确认二站节省程度，客户自行承担投入的工时。软件年费不含实施费和设备费用。十二家客户是假设样本。','導入モデルの試算。両チームに同じ検収基準を適用し、工数記録と検収書で差を確かめる。顧客の人件費は顧客が負担する。ソフト年額に設備費や導入費を含めない。12社は仮定。'));
  }
  if(id==='activation'){
    const adds=[0,10.2,12,15,17],add=adds[index('mnPace',1,4)],total=15+add;
    const current=total===30?t('Target met','达到目标','目標達成'):total<30?t(m(30-total)+' short of target','距目标还差 '+m(30-total),'目標まで '+m(30-total)):t(m(total-30)+' above target','超过目标 '+m(total-30),'目標を '+m(total-30)+' 超過');
    const body=`<div class="mn-split" style="grid-template-columns: 893px 1fr">
      <div class="mn-field">
      <div class="mn-between"><span class="mn-cap">${t('Live software ARR in 2027','2027 年在运软件 ARR','2027年の稼働ソフト ARR')}</span>
      <span class="mn-copy">${t('December goal','12 月目标','12月目標')} <b>$30M</b></span></div>
      <div class="mn-water">
        <div style="position:absolute;bottom:255px;width:100%;border-top:2px dashed var(--brand-ink)"></div>
        <div style="position:absolute;bottom:127.5px;width:33.34%;left:16.66%;border-top:2px dashed var(--ink-3)"></div>
        <div style="position:absolute;bottom:${total*8.5}px;width:33.34%;left:50%;border-top:2px dashed var(--brand-ink)"></div>
        ${[15,add,total].map((v,i)=>`<div class="mn-water-bar" style="padding-bottom:${i===1?127.5:0}px"><b class="${i?'mn-purple':''}">${i===1?'+':''}${m(v)}</b><i style="height:${v*8.5}px;background:${i===0?'var(--ink-3)':i===1?'var(--brand)':'var(--brand-ink)'}"></i></div>`).join('')}
      </div><div class="mn-water-tags"><span>${t('June target','6 月目标','6月目標')}</span><span>${t('Newly live','新增上线','新たに稼働')}</span><span>${t('December case','12 月情景','12月試算')}</span></div>
      </div>
      <div>
        <div class="mn-cap">${t('Signed but not live in June, assumed','假设 6 月已签约、尚未上线','6月時点で契約済み・未稼働と仮定')}</div>
        ${pair(t('Implementation underway','正在实施','導入作業中'),'$7M')}
        ${pair(t('Awaiting deployment','等待实施','導入待ち'),'$10M')}
        <div class="mn-copy mn-gap" style="margin-bottom:10px">${t('Share of $17M that goes live by December','1,700 万美元中，年底前上线的比例','1,700万ドルのうち年内に稼働する割合')}</div>
        ${pick('mnPace',adds.map(v=>fmt(v/17*100)+'%'),index('mnPace',1,4))}
        <div class="mn-focus mn-gap"><b class="mn-purple" style="font-size:32px">${current}</b><div>${t(m(17-add)+' remains outside live ARR.','仍有 '+m(17-add)+' 未计入在运 ARR。','未稼働の '+m(17-add)+' は ARR に含めない。')}</div></div>
        <div class="mn-copy mn-gap">${t('Live ARR counts annualized recurring fees once software enters use. Equipment and implementation fees stay separate.','软件投入使用后，经常性费用才按年折算计入 ARR。设备和实施费单列。','稼働開始後の継続利用料を年換算して ARR に計上する。設備費と導入費は除く。')}</div>
      </div>
    </div>`;
    return page(t('The $30M ARR target depends on go-live dates','年底实现 3,000 万美元 ARR，取决于新增上线 1,500 万','ARR 3,000万ドルの目標には1,500万ドルの新規稼働が必要'),
      t('Management’s 2027 plan requires 88.2% of the $17M assumed backlog to start paying by December if June’s $15M target is met.','按管理层 2027 年计划，若 6 月达到 1,500 万美元目标，假设已签未上线的 1,700 万美元还需要有 88.2% 在年底前上线。','経営陣の2027年計画では、6月に1,500万ドルを達成した場合、未稼働分1,700万ドルの88.2%を年内に稼働させる必要がある。'),body,
      t('Management scenario in US dollars. Assumes no churn, overlapping contracts or additional sales. Percentages are rounded.','管理层情景，单位为美元。假设无流失、无重复合同、无其他新增销售。百分比经四舍五入。','経営陣の想定。米ドル建て。解約、契約の重複、追加受注はないと仮定。割合は四捨五入。'),
      t('Source is the December 2026 ITEM investor memorandum, 2027 software ARR targets. The $7M and $10M are assumed at closing. A $12M activation yields $27M live and $5M still pending. Contract revenue earned over a period and unweighted opportunities do not count toward this calculation.','依据 ITEM 2026 年 12 月投资备忘录的在运软件 ARR 目标。700 万和 1,000 万为交割时假设。上线 1,200 万时年末在运 2,700 万、待上线 500 万。期间合同收入和未加权商机不计入。','出典は ITEM の2026年12月投資メモ。700万と1,000万は調達時点の仮定。1,200万が稼働すると年末の稼働分は2,700万、未稼働分は500万ドル。期間売上と未加重の商談は含まない。'));
  }
  if(id==='round'){
    const period=index('mnBasis',0,1);
    const table=[
      [45,t('Product and R&D','产品与研发','製品・研究開発'),t('Engineering tracks which rules the next team can reuse and verifies each write in the source system.','工程团队追踪二站可复用的规则，并回读原系统核验每次写入。','開発部門は次のチームが再利用できる規則を記録し、書き込み結果を元システムで確認する。')],
      [35,t('Enterprise sales','企业销售','法人営業'),t('Sales tracks independent customers from the first paid site to renewal and expansion.','销售团队跟踪独立客户从首站付费到续约、扩站的全过程。','営業部門は独立顧客の初回入金から契約更新や拠点追加までを追う。')],
      [20,t('Robotics and network infrastructure','机器人及网络基础设施','ロボット・通信基盤'),t('Field teams reconcile paid devices with site acceptance and support cost per location.','交付团队逐站核对付费设备、验收凭证和支持成本。','導入部門は拠点ごとに有償機器と検収書を照合し、保守費用を追う。')]
    ];
    const body=`<div class="mn-split" style="grid-template-columns:530px 1fr">
      <div class="mn-field">
      <div class="mn-cap">${t('New investors’ combined stake','本轮新股东合计持股','新規投資家の合計持分')}</div>
      <div class="mn-hero" style="font-size:106px;margin:12px 0">${fmt(stake*100,2)}%</div>
      ${pair(t('Pre-money equity value','投前股权估值','調達前の株式価値'),m(base))}
      ${pair(t('New investment','新增投资','新規投資額'),'+'+m(investment))}
      ${pair(t('Post-money equity value','投后股权估值','調達後の株式価値'),m(post))}
      <div class="mn-copy mn-gap">${t('The new investors own $30M of the $630M post-money value before any changes to the option pool or convertibles.','新股东投入 3,000 万美元，按投后 6.3 亿美元计算持股，尚未计入期权池或可转债调整。','新規投資3,000万ドルを調達後の6.3億ドルで割った持分。ストックオプション枠や転換証券の調整前。')}</div>
      </div>
      <div>
      <div class="mn-slope">${table.map(([n],i)=>`<b style="flex:${n};background:${['#63329d','#8663b6','#625e6c'][i]}">${n}%</b>`).join('')}</div>
      ${table.map(([n,l,txt])=>`<div class="mn-table"><strong>${m(investment*n/100)}</strong><strong>${l}</strong><span class="mn-copy">${txt}</span></div>`).join('')}
      <div class="mn-between mn-gap">
       ${ctl(t('2027 target ARR','2027 目标 ARR','2027年の目標 ARR'),'mnBasis',[t('June','6 月','6月')+' $15M',t('Dec','12 月','12月')+' $30M'],0)}
       <div class="mn-copy"><b class="mn-purple" style="font-size:35px">${period?20:40}×</b> ${t('pre-money / target ARR','投前估值 ÷ 目标 ARR','調達前評価額 ÷ 目標 ARR')}</div>
      </div></div>
    </div>`;
    return page(t('The proposed $30M round funds expansion','拟融资 3,000 万美元，用于扩大产品交付和销售','3,000万ドルの調達案で導入と営業を拡大'),
      t('ITEM proposes a June 2027 round at $600M pre-money. The key test is whether an independent customer renews and adds a second site.','ITEM 拟于 2027 年 6 月按投前 6 亿美元融资。关键检验是独立客户能否续约并增购第二个站点。','ITEM は2027年6月に調達前評価額6億ドルでの資金調達を計画。独立顧客の更新と第2拠点への拡大が焦点となる。'),body,
      t('Proposed terms in US dollars. Both ARR figures are targets. Cash needs depend on collections and operating expenses.','拟议条款，单位为美元。两项 ARR 均为目标。实际资金需求取决于回款和经营支出。','米ドル建ての提案。ARR はいずれも目標値。資金需要は入金と営業支出によって変わる。'),
      t('Source is the ITEM investor memorandum, December 2026, proposed June 2027 round. The two ratios use pre-money equity value and target live ARR. Compare renewals and collections against signed deployment dates.','来源为 ITEM 2026 年 12 月投资备忘录的拟议融资方案。倍数按投前股权价值和目标在运 ARR 计算。请将签约上线日与续约和回款核对。','出典は ITEM 2026年12月投資メモの資金調達案。倍率は調達前の株式価値を稼働 ARR 目標で割って算出する。契約した稼働日と入金、更新を照合する。'));
  }
  if(id==='returns'){
    const amount=exit(mult),annual=100*(Math.pow(mult,1/horizon)-1);
    const body=`<div class="mn-controls">${goalPick()}${dilPick()}${ctl(t('Holding period','持有期','保有期間'),'mnYears',[t('5 years','5 年','5年'),t('8 years','8 年','8年')],0)}</div>
      <div class="mn-split" style="grid-template-columns: 862px 1fr">
      <div>
       <div class="mn-between mn-cap" style="padding:0 18px 15px"><span>${t('Gross multiple','毛回报倍数','投資倍率')}</span><span>${t('Equity value at exit','退出时股权价值','売却時の株式価値')}</span></div>
       ${mults.map(n=>`<div class="mn-ret ${n===mult?'mn-selected':''}"><b>${n}×</b><i style="width:${exit(n)/7312.5*100}%"></i><b>${eq(exit(n))}</b></div>`).join('')}
       <div class="mn-copy" style="margin:14px 18px 0">${t('At 0.5×, investors get $15M back. They could also lose the full $30M.','0.5 倍意味着投入 3,000 万美元仅收回 1,500 万美元。投资者也可能损失全部本金。','0.5倍なら3,000万ドルの投資で回収額は1,500万ドル。元本を全額失う可能性もある。')}</div>
      </div>
      <div class="mn-field">
       <div class="mn-cap">${t('Equity required for a '+mult+'× return',mult+' 倍毛回报所需股权价值',mult+'倍の回収に必要な株式価値')}</div>
       <div class="mn-hero" style="margin-top:9px">${eq(amount)}</div>
       ${tenor(m(mult*investment),t('Investor proceeds','本轮投资人所得','投資家の回収額'),fmt(annual,1)+'%',t('Gross annual return','年化毛回报','年率換算の総利回り'))}
       <div class="mn-focus"><b>${fmt(share*100,2)}% ${t('ownership at exit','退出持股','売却時持分')}</b><div>${dil?t('Two later rounds raise $100M at $1.2B pre-money, then $150M at $2.1B. Current investors sit out both.','后续按投前 12 亿融资 1 亿，再按投前 21 亿融资 1.5 亿美元，本轮股东均不跟投。','追加調達は調達前12億ドルで1億ドル、次に21億ドルで1.5億ドル。今回の投資家は追加出資しない。'):t('With no new shares issued, the stake holds steady. A longer wait changes only the annual return.','假设持股比例不变。持有时间变化会改变年化回报，退出所得保持不变。','持分は当初のままと仮定。保有期間が変わると、同じ回収額でも年率換算の利回りは変わる。')}</div></div>
      </div></div>`;
    return page(t('What exit value would return '+mult+'× invested capital?',mult+' 倍回报需要多大的退出股权价值？',mult+'倍の回収に必要な売却時の株式価値は？'),
      t('Investors put in $30M for an initial 4.76% stake. Later rounds can dilute their stake and raise the exit value needed for the same proceeds.','本轮股东投入 3,000 万美元，初始持股约 4.76%。后续融资可能稀释持股，要拿到相同款项就需要更高的退出估值。','3,000万ドルを出資する投資家の当初持分は約4.76%。追加調達で持分が薄まると、同じ回収額に必要な株式価値は高まる。'),body,
      t('Illustration in US dollars. Pro rata distributions before preferences, options, convertibles, fees or tax. Returns are uncertain.','美元情景测算，按持股比例分配。未计优先权、期权、可转债、费用和税款。回报存在不确定性。','米ドルでの試算。持分比例で分配し、優先権、オプション、転換証券、手数料、税金を除く。リターンは未確定。'),
      t('ITEM proposed terms, December 2026. Proceeds equal invested capital times the target multiple. Divide proceeds by the exact ownership share. With both later rounds the stake is 30/630 × 1200/1300 × 2100/2250. Annualized return assumes one initial payment and one exit. A later valuation alone creates no proceeds.','依据 ITEM 2026 年 12 月拟议条款。目标所得为本金乘回报倍数，再除以未舍入的持股比例得到股权价值。两轮稀释后持股为 30/630 × 1200/1300 × 2100/2250。年化按一次出资、一次退出计算。后续估值本身不产生退出所得。','ITEM の2026年12月の提案条件。回収額を丸め前の持分で割って必要な株式価値を求める。追加調達後の持分は 30/630 × 1200/1300 × 2100/2250。年率換算は一括投資と一括売却を想定。追加調達の評価額だけでは回収できない。'));
  }
  if(id==='reverse'){
    const net=[-73,0,73][index('mnNet',1,2)];
    const mode=index('mnVal',0,2);
    const e=exit(mult),ev=e+net,profit=ev/20,rev=mode===2?profit/.2:ev/[5,10][mode];
    const accts=Math.ceil(+(rev*1000000/(price*3)).toFixed(7)),sites=accts*3;
    const body=`<div class="mn-controls">${goalPick()}${dilPick()}${pricePick()}</div>
      <div class="mn-split" style="grid-template-columns:830px 1fr">
       <div>
        ${ctl(t('Net debt','净债务','純有利子負債'),'mnNet',[t('$73M cash','净现金 $73M','純現金 $73M'),'0',t('$73M debt','净债务 $73M','純負債 $73M')],1)}
        ${pair(t('Exit equity at '+fmt(share*100,2)+'% ownership','按 '+fmt(share*100,2)+'% 持股反推股权价值','持分 '+fmt(share*100,2)+'% に必要な株式価値'),m(e))}
        ${pair(t('Enterprise value, including net debt','股权价值加净债务，得企业价值','株式価値に純負債を加えた企業価値'),m(ev))}
        <div class="mn-gap">${ctl(t('EV multiple','企业价值倍数','企業価値倍率'),'mnVal',[t('5× sales','收入 5×','売上 5×'),t('10× sales','收入 10×','売上 10×'),t('20× EBIT','营业利润 20×','営業利益 20×')],0)}</div>
        ${pair(mode===2?t('Operating profit at 20×','按 20 倍反推营业利润','20倍で必要な営業利益'):t('Annual revenue needed','所需年收入','必要な年商'),m(mode===2?profit:rev))}
        <div class="mn-focus mn-gap">${mode===2?t('A 20% operating margin would require '+m(rev)+' in annual revenue.','若营业利润率为 20%，需要 '+m(rev)+' 年收入。','営業利益率を20%と仮定すると、必要な年商は '+m(rev)+'。'):t('At a '+[5,10][mode]+'× revenue multiple, divide enterprise value by '+[5,10][mode]+'. Each account pays '+usd(price*3)+' per year.','按收入的 '+[5,10][mode]+' 倍估值，用企业价值除以 '+[5,10][mode]+'。每家客户年费 '+usd(price*3)+'。','売上倍率が'+[5,10][mode]+'倍なら、企業価値を'+[5,10][mode]+'で割る。顧客1社の年額は '+usd(price*3)+'。')}</div>
       </div>
       <div class="mn-field">
        <div class="mn-cap">${t('Paying accounts needed at exit','退出时需要的付费客户数','売却時に必要な有償顧客数')}</div>
        <div class="mn-hero" style="margin:10px 0">${fmt(accts,0)}</div>
        <div class="mn-copy">${t('Each customer pays '+usd(price)+' per site for three sites. The model assumes full-year subscriptions only.','每户 3 站，每站年费 '+usd(price)+'。假设所有收入均来自全年软件订阅。','1社3拠点、1拠点の年額は '+usd(price)+'。通年のソフト利用料だけで売上を構成すると仮定。')}</div>
        ${tenor(fmt(sites),t('Sites required at exit','退出时所需站点','売却時の必要拠点数'),fmt(capacity),t('Sites per team per year','每支团队年产能','1チームの年間導入数'))}
        <div class="mn-copy" style="padding-top:15px;border-top:1px solid var(--line-2)">${t('One team starting from zero would be '+fmt(sites-capacity)+' sites short after a year. Larger contracts reduce the number of sites needed.','若从零起步，一支团队一年还差 '+fmt(sites-capacity)+' 站。达到这一规模需要更多交付团队或提高每户合同额。','ゼロから1チームで始めると、1年では '+fmt(sites-capacity)+' 拠点不足する。達成にはチームの増員か顧客単価の上昇が必要になる。')}</div>
       </div></div>`;
    return page(t('How many paying customers would support that exit?','要支撑这一退出估值，需要多少付费客户？','この売却額を支える有償顧客は何社必要か？'),
      t('Illustrative valuation. Starting from the equity value for a '+mult+'× return, add net debt once, then apply an assumed sales or profit multiple.','估值模拟。从 '+mult+' 倍回报所需的股权价值出发，加一次净债务得到企业价值，再按假设的收入或利润倍数反推经营规模。','評価額の試算。'+mult+'倍の回収に必要な株式価値に純負債を一度だけ加え、仮定した売上倍率または利益倍率から事業規模を逆算する。'),body,
      t('Illustrative US dollar inputs. Customer counts round up. Capacity uses the second team’s deployment hours and annual slots.','输入均为美元模拟值。客户数向上取整，产能沿用第二支团队的交付工时和年度上线名额。','米ドルによる試算。顧客数は切り上げ。導入能力は第2チームの工数と年間導入枠を使用。'),
      t('Illustrative reverse valuation using the proposed financing and the site deployment example. Multiples are assumptions. A 20× operating profit multiple at a 20% margin equals 4× sales. Capacity measures one team’s annual flow. It is a scale comparison, not a forecast of installed sites.','依据拟议融资条款和单站模拟反推。估值倍数为假设。营业利润率 20% 时，20 倍营业利润相当于 4 倍收入。年产能是一支团队每年的新增站点数，仅供比较规模。','調達案と拠点モデルを用いた逆算。倍率は仮定。営業利益率20%で営業利益20倍は売上4倍に相当する。年間能力は1チームが1年に追加できる拠点数として規模の比較に用いる。'));
  }
}

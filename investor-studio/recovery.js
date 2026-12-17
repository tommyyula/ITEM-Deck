function recovery() {
  const equipment = S.rcDevice ?? 0
  const ledger = S.rcLedger ?? 0
  const moved = equipment === 1
  const verified = moved && ledger === 1
  const poses = [
    [t('Find the original command','先查原指令','元の指令を照会'),
     t('Keep the order on hold. An operator checks the original command ID and the tote location with the equipment team before anyone tries again.','现场人员先与设备团队核对原指令编号与料箱位置。结果未明时禁止重复发令，下游作业继续暂停。','担当者が設備チームと元の指令番号と容器の位置を確認します。結果が判明するまで再送せず、後続作業を保留します。')],
    [t('Reconcile the two records','交由现场人员核对','担当者が記録を照合'),
     t('An operator checks the warehouse record against the equipment log. Until both show the same tote position, picking stays on hold.','设备已返回结果，仓库系统仍缺少位置回执。现场人员核对料箱和货位，确认一致前暂停拣货。','設備から応答があっても、倉庫側の位置記録がありません。担当者が両方の記録を照合するまで、ピッキングは保留です。')],
    [t('Request approval to resume','申请恢复作业','作業再開を申請'),
     t('The shuttle and warehouse agree on the handoff location. A supervisor can review the move and authorize picking. The order still awaits fulfillment.','穿梭车和仓库系统确认了同一交接位置。主管复核后可授权恢复拣货，订单仍需实际履约。','シャトルと倉庫の記録で引き渡し位置が一致しました。責任者が確認し、ピッキングの再開を承認できます。出荷はまだ完了していません。')],
    [t('Review a replacement move','复核新的搬运方案','新たな搬送案を確認'),
     t('The tote is still at the original slot. Before a new command, check clearance, permission and duplicate protection. A new move needs its own receipts.','料箱仍在原货位。拟定新指令前要确认通道安全、操作权限和防重复措施。新动作仍需设备回执和仓库记录。','容器は元の棚に残っています。再指示の前に通路の安全、権限と重複防止を確認します。搬送後は設備応答と倉庫記録を改めて照合します。')]
  ]
  const [action, explanation] = poses[equipment === 0 ? 0 : !ledger ? 1 : moved ? 2 : 3]
  const p = (x,y,z=0) => [Math.round(184+x-y),Math.round(209+.236*x+.48*y-z)]
  const color = v => v==='none'? v : 'var(--'+v+')'
  const polygon = (coordinates,fill,stroke='line-2',width=1.3,extra='') =>
    '<path d="M'+coordinates.map(v=>p(...v).join(',')).join('L')+(fill==='none'?'':'Z')+'" fill="'+color(fill)+'" stroke="'+color(stroke)+'" stroke-width="'+width+'" '+extra+'/>'
  const rule = (from,to,stroke,width,attrs) => polygon([from,to],'none',stroke,width,attrs)
  const box = (x,y,z,a,b,h,front='fill',end='fill-2',top='paper',stroke='line-2',w=1.2) =>
    polygon([[x,y+b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x,y+b,z+h]],front,stroke,w)+
    polygon([[x+a,y,z],[x+a,y+b,z],[x+a,y+b,z+h],[x+a,y,z+h]],end,stroke,w)+
    polygon([[x,y,z+h],[x+a,y,z+h],[x+a,y+b,z+h],[x,y+b,z+h]],top,stroke,w)
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
  const tote = (x,y,z,accent=false) => {
    const edge = accent ? 'brand-ink':'line-2'
    return box(x,y,z,53,39,26,accent?'brand-100':'fill',accent?'brand-100':'fill-2','paper',edge)+
      box(x-2,y-2,z+25,57,43,4,accent?'brand-ink':'line-2',edge,accent?'brand-50':'panel',edge)+
      polygon([[x+4,y+4,z+29],[x+49,y+4,z+29],[x+49,y+35,z+29],[x+4,y+35,z+29]],accent?'brand-100':'fill-2',edge,.85)+
      rule([x+19,y+39,z+17],[x+34,y+39,z+17],accent?'brand-ink':'ink-3',3)
  }
  const base = box(-22,-65,-9,545,207,9,'fill-2','fill','panel')+
    repeat(8,i=>rule([i*70,17],[i*70,141],'line',1))+
    box(522,29,-9,248,113,9,'fill-2','fill','panel')
  const rack = repeat(3,k=>{
    const h=k*48
    return box(-7,-59,h,443,71,4,'line-2','line-2','paper','ink-3',.85)+
      repeat(6,i=>(i===2&&k===0)||(i===5&&k===2)||(i===1&&k===1)?'':tote(5+i*72,-38,h+4))+
      repeat(7,i=>box(-4+i*72,6,h+4,5,6,44,'paper','fill-2','paper','ink-3',.85))+
      (k===2?box(-7,-59,h+48,443,71,4,'line-2','line-2','panel','ink-3',.9):'')
  })
  const rails = [40,109].map(y=>box(-15,y,1,517,6,6,'fill-2','line-2','paper','ink-3',.85)).join('')+
    repeat(17,i=>rule([i*30,51],[i*30,104],'line',1.4))+
    box(515,37,0,237,80,22,'fill-2','fill','paper','ink-3',1)+
    repeat(16,i=>rule([523+i*14,41,22],[523+i*14,113,22],'line-2',6))+
    rule([519,114,9],[747,114,9],'ink-3',1)+
    rule([156,78,9],[464,78,9],'brand-ink',2.7,'stroke-dasharray="9 8"')+
    repeat(3,i=>polygon([[255+i*24,66,12],[275+i*24,78,12],[255+i*24,90,12]],'none','brand-ink',3))
  const route = (x,y,xt,yt,label,hot=false) =>
    '<g fill="'+color(hot?'brand-ink':'ink-2')+'"><path d="M'+x+' '+y+'V'+(yt+(yt>y?-28:14))+'H'+xt+'" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="'+x+'" cy="'+y+'" r="4" stroke="var(--paper)" stroke-width="1.6"/><text x="'+xt+'" y="'+yt+'" text-anchor="middle" font-size="24" font-weight="600">'+label+'</text></g>'
  const shuttle = box(122,35,7,85,84,15,'brand-100','brand-50','paper','brand-ink',1.6)+
    [134,193].map(x=>'<circle cx="'+p(x,119,10)[0]+'" cy="'+p(x,119,10)[1]+'" r="6" fill="var(--brand-ink)"/>').join('')+
    tote(138,57,22,true)+
    (equipment===0?'<circle cx="244" cy="205" r="18" fill="var(--brand-ink)"/><text x="244" y="214" font-size="26" font-weight="700" fill="var(--paper)" text-anchor="middle">?</text>':'')
  const where = equipment===0?t('Position unknown','位置待查','位置不明'):moved?t('At handoff','到达交接位','引き渡し地点'):t('At source','仍在原位','出発地点')
  const simulation = t('Simulation','模拟方案','シミュレーション')
  const diagram = '<svg role="img" aria-label="'+simulation+', '+where+'" width="100%" height="100%" viewBox="-12 0 964 478" stroke-linecap="round" stroke-linejoin="round">'+
    base+rack+rails+'<g transform="translate('+(moved?'298 70.33':'0 0')+')">'+shuttle+'</g>'+
    route(479,123,607,51,t('Storage slots','存储货位','保管棚'))+
    route(754,372,807,213,t('Pick lane','拣货通道','ピッキング通路'))+
    route(moved?540:242,moved?362:292,moved?485:249,moved?446:384,where,true)+'</svg>'
  const chain = [t('Replenishment','补货','補充'),t('Picking','拣货','ピッキング'),t('Order release','订单放行','出荷許可')]
  const consequence = verified ? t('Supervisor review required','待主管复核','責任者の確認待ち') : t('Work on hold','下游暂停','後続作業を保留')
  const connector = '<svg aria-hidden="true" width="66" height="24" viewBox="0 0 66 24" fill="none" stroke="var(--brand-ink)" stroke-width="2"><path d="M0 12H63M54 3L63 12L54 21"/></svg>'
  return {
    title:t('A warehouse tote sat idle for about 46 hours','一个料箱在仓库里滞留了约 46 小时','倉庫で一つの搬送容器が約46時間滞留'),
    sub:t('In this simulation, an operator must check whether the shuttle moved the tote before issuing another command.','历史记录确认了滞留时间。下方模拟中，现场人员必须先查清穿梭车是否搬过这个料箱，才能考虑再次发令。','過去の記録で確認できるのは滞留時間です。以下のシミュレーションでは、再指示の前に担当者がシャトルの搬送結果を調べます。'),
    body:`<style>
    .rc-layout{display:grid;grid-template-columns:966px 1fr;column-gap:58px;height:590px;color:var(--ink);line-height:1.32}
    .rc-map{display:grid;grid-template-rows:435px 55px 80px;align-items:center}
    .rc-map>svg{display:block}
    .rc-chain{display:flex;justify-content:space-between;align-items:center;font-size:25px;font-weight:600}
    .rc-chain>svg{flex-shrink:0}
    .rc-impact{border-top:1px solid var(--line-2);padding-top:16px;display:flex;gap:18px;font-size:23px;align-items:baseline}
    .rc-impact b{font-weight:650;color:var(--brand-ink);white-space:nowrap}
    .rc-decide{padding:7px 0 0 48px;border-left:1px solid var(--line-2);display:flex;flex-direction:column;align-items:flex-start}
    .rc-sim{color:var(--brand-ink);font-size:23px;font-weight:650}
    .rc-label{margin:25px 0 10px;font-size:24px;color:var(--ink-2);font-weight:550}
    .rc-result{border-top:1px solid var(--line-2);margin-top:31px;padding-top:22px;width:100%}
    .rc-result strong{font-size:32px;font-weight:650;letter-spacing:-.025em}
    .rc-result p{margin:12px 0 0;font-size:25px;line-height:1.4;color:var(--ink-2)}
    </style>
    <div class="rc-layout"><div class="rc-map">${diagram}
    <div class="rc-chain">${chain.map(label=>'<span>'+label+'</span>').join(connector)}</div>
    <div class="rc-impact"><b>${consequence}</b><span>${t('The order needs stock from this tote.','订单中的商品依赖这个料箱补货。','この注文には、この容器の在庫が必要です。')}</span></div></div>
    <div class="rc-decide"><div class="rc-sim">${simulation}</div>
    <div class="rc-label">${t('Shuttle command result','穿梭车原指令结果','シャトルの指令結果')}</div>
    ${pick('rcDevice',[t('Unknown','未知','不明'),t('Executed','已执行','実行済み'),t('Not executed','未执行','未実行')],equipment)}
    <div class="rc-label">${t('Warehouse position record','仓库系统货位回读','倉庫システムの位置記録')}</div>
    ${pick('rcLedger',[t('Missing','缺失','なし'),equipment===0 ? t('Available','已有记录','記録あり') : t('Consistent','记录一致','一致')],ledger)}
    <div class="rc-result" aria-live="polite"><strong>${action}</strong><p>${explanation}</p></div></div></div>`,
    foot:t('A warehouse incident report documents the delay. Automatic recovery and time savings remain unverified.','匿名仓储问题记录只支持历史滞留时长。自动恢复能力和节省时间均未获证实。','匿名の倉庫障害記録で確認できるのは滞留時間です。自動復旧と時間短縮の効果は未確認です。'),
    note:t('The anonymized WMS incident record reports a single stalled tote. This separate simulation shows how one missing acknowledgment could delay an order. No equipment receives a command.','来源为 WMS 场景清单所附匿名事件记录，仅涉及一次料箱滞留。下游订单影响与处理路径均为模拟，没有向设备发送指令。','出典は倉庫管理システムの匿名障害記録で、容器一つの滞留を扱います。後続の注文への影響と対応はシミュレーションです。設備に指令は送信しません。')
  }
}

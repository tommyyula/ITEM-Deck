function gates(id) {
  if (id === 'gate') {
    const book = S.gateBooking ?? 0
    const released = S.gateClear ?? 0
    const label = t('Simulation','规则模拟','ルールのシミュレーション')
    const [result,detail] = !released ?
      [t('Keep the gate closed','闸门保持关闭','ゲートは閉じたまま'),
       t('The cargo owner still has a hold on this load. The gate team must wait for clearance, even if the truck arrived on time.','货主仍在冻结这批货。即使司机按时到达，门岗也必须等货主解除冻结。','荷主がこの貨物を保留しています。車両が時間どおりに到着しても、ゲート担当者は解除を待ちます。')] :
    book ?
      [t('Confirm a new pickup time','重新确认提货时间','集荷時刻を再確認'),
       t('The cargo is clear, but this truck has no valid appointment. Dispatch must confirm a new slot before the gate team can proceed.','货物已解冻，但这辆车没有有效预约。调度员要先确认新时段，门岗才能继续处理。','貨物の保留は解除されましたが、車両の予約が無効です。配車担当者が新しい時間枠を確保するまで、ゲートは開けられません。')] :
      [t('Request release approval','申请放行授权','搬出許可を申請'),
       t('Both checks pass. The gate team still needs authorization to open the barrier and a crossing record to confirm departure.','两项条件都满足。门岗仍需获得授权才能开闸，只有实际过闸记录可以确认离场。','両方の条件がそろいました。ゲートを開くには担当者の承認が必要です。退出は通過記録で確認します。')]
    return {
      title:t('A valid booking can still leave a truck waiting','预约有效，货车为什么还要等？','予約が有効でもトラックが待つ理由'),
      sub:t('A booking gives the driver a time slot. The cargo owner decides whether the load can leave.','预约决定司机何时来提货。货主决定这批货能否离场。','予約で決まるのは集荷の時間帯です。貨物の搬出可否は荷主が決めます。'),
      body:`<div class="split">${photo('gate',t('Yard at night. The pickup decision is a separate simulation.','夜间场院。提货规则为独立模拟。','夜間のヤード。集荷ルールは独立したシミュレーションです。'))}
        <div class="stack" style="gap:29px;align-items:flex-start"><div class="eyeline">${label}</div>
        <div><h4 style="margin-bottom:13px">${t('Pickup appointment','提货预约','集荷予約')}</h4>${pick('gateBooking',[t('Valid','有效','有効'),t('Expired','已过期','期限切れ')],book)}</div>
        <div><h4 style="margin-bottom:13px">${t('Cargo status','货物状态','貨物の状態')}</h4>${pick('gateClear',[t('On hold','冻结中','保留中'),t('Cleared','已解冻','解除済み')],released)}</div>
        <div style="border-top:2px solid var(--brand);width:100%;min-height:191px" aria-live="polite"><h3>${result}</h3><p>${detail}</p></div></div></div>`,
      foot:t('This pickup example illustrates a rule. It is separate from the reported incident in which a tractor left its trailer behind.','本页示例用于说明提货规则，与车头单独离场的现场事件相互独立。','集荷の条件を説明する例です。トラクターだけが退出した実際の事例とは別のケースです。'),
      note:t('The V6 pickup example separates an appointment, a cargo hold and evidence of departure. Clearing a hold alone never proves the truck has left.','V6 提货示例区分了预约、货物冻结与过闸凭据。解除冻结本身无法证明车辆离场。','V6の集荷例では、予約、貨物の保留、退出の記録を別々に扱います。保留解除だけでは退出を確認できません。')
    }
  }
  const n=S.dockView??2
  const caps=[t('Entry failed','进场失败','入場エラー'),t('Correct links','修正关联','関連付けを修正'),t('Read back','回读结果','再照会')]
  const rows=[
    [t('Entry failed','进场失败','入場エラー'),t('The gate could not match the arriving vehicle to a receiving task at the dock.','车辆进场时，系统未能正确关联到相应月台的收货任务。','入場時に車両と該当ドックの入荷作業を正しく関連付けられませんでした。')],
    [t('Update the assignment','写入正确的关联','割り当てを更新'),t('The team linked the vehicle to the correct dock and receiving task in the warehouse system.','团队在仓库系统中重新关联了车辆、月台和收货任务。','担当者が倉庫システムで車両、ドック、入荷作業を正しく関連付けました。')],
    [t('Check the result in the system','重新查询作业状态','システムで結果を確認'),t('A fresh query showed the vehicle in position and the receiving task underway.','重新查询后，系统显示车辆已经到位，收货任务已经开始。','再照会した結果、車両が所定位置に着き、入荷作業が始まっていました。')]
  ]
  const bay=(x,i)=>{
    const accent=i===1&&n>0, edge=accent?'var(--brand-ink)':'var(--line-2)'
    return `<g transform="translate(${x} 54)" stroke="${edge}" stroke-width="2" fill="var(--paper)">
      <path d="M0 0H193V145H0Z" fill="${accent?'var(--brand-50)':'var(--fill)'}"/>
      <path d="M9 145V10H184V145" fill="none"/>
      ${Array.from({length:7},(_,j)=>'<path d="M10 '+(23+j*16)+'h173" opacity=".67"/>').join('')}
      <path d="M0 144H193V154H0Z" fill="var(--fill-2)"/>
      <path d="M0 154L-54 323M193 154L139 323" stroke-dasharray="12 10"/>
      <path d="M35 168L15 236M158 168L138 236" stroke-width="4"/>
      <path d="M82 -16h29" stroke-width="7" stroke-linecap="round"/>
    </g>`
  }
  const svg=`<svg viewBox="0 0 799 457" width="100%" role="img" aria-label="${rows[n][0]}" stroke-linejoin="round">
    <path d="M63 10H784V210H63Z" stroke="var(--line-2)" fill="var(--panel)" stroke-width="1.5"/>
    <path d="M63 210H784L728 390H7Z" stroke="var(--line-2)" fill="var(--fill)" stroke-width="1.5"/>
    ${bay(87,0)+bay(327,1)+bay(567,2)}
    <path d="M385 197V302" stroke="var(--brand-ink)" fill="none" stroke-width="3" stroke-dasharray="9 8"/>
    <g transform="translate(${n===2?'370 166':'342 249'})" stroke="var(--brand-ink)" stroke-width="2.3">
      <path d="M1 21L13 1H119L107 21Z" fill="var(--brand-50)"/>
      <path d="M107 21L119 1V105L107 125Z" fill="var(--brand-100)"/>
      <path d="M0 21H107V125H0Z" fill="var(--paper)"/>
      <path d="M7 27H100V118H7Z" fill="var(--fill)"/>
      <path d="M15 86L53 70L91 86M15 69L53 53L91 69" fill="none" stroke-width="4"/>
      <path d="M10 125H98L106 144V179H1V144Z" fill="var(--brand-100)"/>
      <path d="M9 148H98V164H9Z" fill="var(--ink-3)" stroke="none"/>
      <path d="M4 172H20M86 172H102M36 172H71" stroke-width="4"/>
    </g>
    <g fill="var(--brand-ink)" font-size="24" font-weight="600"><path d="M464 ${n===2?248:330}H527V302H553" fill="none" stroke="var(--brand-ink)" stroke-width="2"/><circle cx="464" cy="${n===2?248:330}" r="5"/><text x="565" y="310">${[t('Unassigned','关联异常','割り当て不明'),t('Assigned','已关联','割り当て済み'),t('In position','已到位','所定位置に到着')][n]}</text></g></svg>`
  return {
    title:t('A fresh query confirmed receiving had started','系统回读确认收货已开始','再照会で入荷作業の開始を確認'),
    sub:t('After a failed gate entry, the team corrected the dock assignment and checked what the warehouse system recorded.','车辆进场失败后，团队修正了月台关联，随后重新查询仓库系统，确认现场具备作业条件。','入場エラーの後、担当者がドックの割り当てを修正し、倉庫システムの記録を再確認しました。'),
    body:`<div class="split"><div style="text-align:center">${svg}${pick('dockView',caps,n)}</div>
      <div><div class="eyeline" style="margin-bottom:16px">${t('Field report 02','现场报告 02','現場報告 02')}</div>
      ${rows.map(([a,b],i)=>`<div class="evidence" style="padding:18px 0;border-top:${i===n?'2px solid var(--brand)':'1px solid var(--line-2)'}"><h4 class="${i===n?'accent':''}">${i+1}. ${a}</h4><p>${b}</p></div>`).join('')}
      <button class="jump" style="margin-top:12px;font-size:23px" data-jump="recovery">${t('Explore a separate tote recovery simulation','查看另一起料箱滞留的恢复模拟','別事例の搬送復旧シミュレーションを見る')}</button></div></div>`,
    foot:t('Illustration of one reported incident. The records establish that work started. Unloading completion remains unverified.','示意图重现一次已报告的事件。记录仅能确认收货任务开始，无法证明卸货完成。','報告された1件を模式図で再現。記録で確認できるのは作業開始までで、荷卸し完了は未確認です。'),
    note:t('Production report 02 documents one correction and the resulting system state. The diagram illustrates the sequence. It does not establish autonomous repair by the new AI OS.','生产报告 02 记录了一次关联修正和随后查询到的状态。图示仅还原过程，不能据此认定新版 AI OS 已能自主修复。','本番報告02には関連付けの修正と再照会結果が記載されています。図は手順の例であり、新しいAI OSによる自律復旧は未確認です。')
  }
}

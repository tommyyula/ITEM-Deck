/* Reusable evidence walkthrough. Content and playback state are separate from
   transaction inputs: advancing a lesson never confirms a warehouse action. */
(() => {
 const states=new Map(), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let clock=null, active=null;
 const state=id=>{if(!states.has(id))states.set(id,{index:0,open:false});return states.get(id)};
 const translated=triple=>t(...triple);
 const stop=()=>{clearInterval(clock);clock=null;active=null;document.querySelectorAll('.walk-play').forEach(b=>b.textContent=t('Play sequence','播放步骤','手順を再生'))};
 function illustration(id,index){
  const steps=WALKTHROUGHS[id].steps,n=steps.length,w=1520/n;
  return `<svg class="walk-map" viewBox="0 0 1560 182" role="img" aria-label="${t('Evidence chain, current step','证据链，当前步骤','根拠の流れ、現在の手順')} ${index+1}"><defs><marker id="walk-arrow-${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10" fill="var(--brand)"/></marker></defs>${steps.map((s,j)=>{
   const x=20+j*w,hit=j===index;
   return `${j<n-1?`<path d="M${x+w-30} 82H${x+w-2}" stroke="var(--brand)" stroke-width="2" marker-end="url(#walk-arrow-${id})"/>`:''}<g class="${hit?'walk-current':''}" transform="translate(${x},10)"><rect width="${w-40}" height="134" rx="8" fill="var(--${hit?'brand-50':'fill'})" stroke="var(--${hit?'brand':'line-2'})" stroke-width="${hit?2:1}"/><path d="M24 22h30v34H24zM30 30h18m-18 8h18m-18 8h11" fill="none" stroke="var(--brand-ink)" stroke-width="1.5"/><text x="${w-62}" y="45" text-anchor="end" fill="var(--ink-3)" font-size="21">0${j+1}</text><text x="24" y="95" fill="var(--${hit?'brand-ink':'ink-2'})" font-size="25" font-weight="600">${translated(s[0])}</text>${hit?`<path d="M24 134H${w-64}" stroke="var(--brand)" stroke-width="5"/>`:''}</g>`
  }).join('')}</svg>`;
 }
 function mount(id){
  if(!WALKTHROUGHS[id])return;
  const s=getPage(id),v=state(id);
  s.classList.toggle('walking',v.open);
  const trigger=document.createElement('button');trigger.className='walk-open';trigger.dataset.walk='toggle';
  trigger.textContent=t('Step through the evidence','逐步查看证据','根拠を順に確認');trigger.setAttribute('aria-expanded',String(v.open));trigger.setAttribute('aria-controls','walk-'+id);
  (s.querySelector('.hdr')||s).append(trigger);
  const panel=document.createElement('div');panel.className='walk-panel';panel.id='walk-'+id;panel.hidden=!v.open;s.insertBefore(panel,s.querySelector('.outcome'));render(id);
 }
 function render(id){
  const s=getPage(id),v=state(id),data=WALKTHROUGHS[id],step=data.steps[v.index],panel=s.querySelector('.walk-panel');
  if(!panel)return;
  const focus=document.activeElement?.dataset.walk;
  const choice=document.activeElement?.dataset.walkIndex;
  panel.innerHTML=`${id==='cover'?'<h2 class="walk-cover-heading">'+notesById[id].title+'</h2>':''}<div class="walk-kicker">${translated(data.kind)}<span>${v.index+1} / ${data.steps.length}</span></div><div class="walk-map-window">${illustration(id,v.index)}</div><div class="walk-evidence" role="status" aria-live="polite"><div><small>${t('Record to inspect','检查的记录','確認する記録')}</small><h3>${translated(step[1])}</h3></div><div><small>${t('What changes the decision','怎样改变判断','判断への影響')}</small><p>${translated(step[2])}</p></div></div><div class="walk-actions"><div class="walk-steps">${data.steps.map((s,i)=>`<button data-walk="choose" data-walk-index="${i}" aria-label="${t('Step','步骤','手順')} ${i+1}: ${translated(s[0])}" aria-pressed="${i===v.index}">${i+1}</button>`).join('')}</div><button data-walk="back" ${v.index===0?'disabled':''}>${t('Back','上一步','前へ')}</button><button class="walk-play" data-walk="play">${active===id?t('Pause','暂停','一時停止'):t('Play sequence','播放步骤','手順を再生')}</button><button data-walk="next" ${v.index===data.steps.length-1?'disabled':''}>${t('Next step','下一步','次へ')}</button><button data-walk="replay">${t('Replay','从头重播','最初から')}</button><button data-walk="toggle">${t('Inspect original exhibit','核对原图与条件','元の図と条件を確認')}</button></div><div class="walk-hint">${reduce.matches?t('Reduced motion: choose a step or use ↑ ↓.','减动模式，请选步骤或用上下方向键。','動きを抑制中。手順を選ぶか上下キーで操作。'):t('↑ ↓ steps · playback pauses when you leave the page.','上下方向键切换步骤，离开本页即暂停。','上下キーで移動。ページを離れると一時停止。')}</div>`;
  if(panel.contains(document.activeElement)||focus&&focus!=='toggle'){
   const target=panel.querySelector(`[data-walk="${focus}"]${choice!==undefined?'[data-walk-index="'+choice+'"]':''}:not([disabled])`);
   (target||panel.querySelector('[data-walk=play]')).focus({preventScroll:true});
  }
 }
 function setIndex(id,index){const v=state(id);v.index=Math.max(0,Math.min(WALKTHROUGHS[id].steps.length-1,index));render(id)}
 function play(id,fromStart=false){
  if(active===id&&!fromStart){stop();render(id);return}
  stop();const v=state(id);if(fromStart||v.index===WALKTHROUGHS[id].steps.length-1)v.index=0;
  if(reduce.matches){render(id);return}
  active=id;render(id);
  clock=setInterval(()=>{const end=WALKTHROUGHS[id].steps.length-1;if(v.index<end)v.index++;if(v.index===end)stop();render(id)},3000);
 }
 const originalPresent=present;
 present=function(id){originalPresent(id);mount(id)};
 const originalTurn=window.onTurn;
 window.onTurn=(n,previous)=>{stop();originalTurn(n,previous);if(WALKTHROUGHS[order[n]])render(order[n])};
 document.addEventListener('click',event=>{
  const b=event.target.closest('[data-walk]');if(!b)return;
  const id=b.closest('.slide').dataset.id,v=state(id),act=b.dataset.walk;
  if(act==='toggle'){
   stop();halt();v.open=!v.open;const s=getPage(id);s.classList.toggle('walking',v.open);
   s.querySelector('.walk-panel').hidden=!v.open;s.querySelector('.walk-open').setAttribute('aria-expanded',String(v.open));render(id);
   (v.open?s.querySelector('.walk-play'):s.querySelector('.walk-open')).focus({preventScroll:true});return;
  }
  if(act==='play'||act==='replay'){play(id,act==='replay');return}
  stop();setIndex(id,act==='choose'?Number(b.dataset.walkIndex):v.index+(act==='next'?1:-1));
 });
 addEventListener('keydown',event=>{
  const id=DECK.state().id;
  if(!WALKTHROUGHS[id]||!state(id).open||event.defaultPrevented||event.metaKey||event.ctrlKey||event.altKey||document.querySelector('dialog[open]'))return;
  if(['ArrowUp','ArrowDown'].includes(event.key)){event.preventDefault();stop();setIndex(id,state(id).index+(event.key==='ArrowDown'?1:-1))}
 });
 document.addEventListener('click',event=>{if(event.target.closest('[data-lang]'))stop()},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 reduce.addEventListener('change',()=>{stop();for(const id of order)if(WALKTHROUGHS[id])render(id)});
 addEventListener('beforeprint',()=>{stop();document.documentElement.classList.add('walk-printing')});
 addEventListener('afterprint',()=>document.documentElement.classList.remove('walk-printing'));
 window.WALK={version:1,state:id=>({...state(id),playing:active===id}),stop};
 order.forEach(mount);
})();

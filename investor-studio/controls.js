
function refresh(id){
 const s=getPage(id),a=document.activeElement;
 let pos=s.scrollTop;
 const selector=a?.dataset.act?'[data-act="'+a.dataset.act+'"]':a?.dataset.key?'[data-key="'+a.dataset.key+'"][data-i="'+a.dataset.i+'"]':null;
 const x=s.querySelector('.frame')?.scrollLeft||0;
 present(id);adjust();s.scrollTop=pos;
 const frame=s.querySelector('.frame');if(frame)frame.scrollLeft=x;
 if(selector)(s.querySelector(selector+':not([disabled])')||s.querySelector('[data-act=play]')||s).focus({preventScroll:true});
 displayPage(order.indexOf(id));
}
function advance(id,d){
 halt();const k='step_'+id, next=currentStep(id)+d;
 if(next<0||next>=playSteps[id])return false;
 S[k]=next;refresh(id);return true;
}
for(let id in playSteps)DECK.hooks[id]={hasSteps:true,step:d=>advance(id,d)};
function playback(id){
 if(playing){
  halt();getPage(id).querySelectorAll('*').forEach(e=>{if(e.getAnimations().length)e.getAnimations().forEach(a=>a.pause())});
  getPage(id).querySelector('[data-act=play]').textContent=t('Play','播放','再生');return
 }
 playing=id;
 const k='step_'+id;
 if(currentStep(id)===playSteps[id]-1)S[k]=0;
 refresh(id);
 timer=setInterval(()=>{
  S[k]=currentStep(id)+1;
  if(S[k]===playSteps[id]-1)halt();
  refresh(id);
 },3000)
}
function explain(){
 const dlg=get('notes'),{id}=DECK.state(),data=notesById[id];
 if(dlg.open){dlg.close();return}
 dlg.querySelector('h2').textContent=data.title;
 dlg.querySelector('div').innerHTML=`<p>${data.note||data.sub}</p><div class="sources">${evidenceOf(id)}</div>`;
 dlg.showModal()
}
function localize(l){
 halt();lang=l;try{localStorage.setItem(STORE_LANG,l)}catch{}
 const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);
 const {cur,id}=DECK.state(),pos=getPage(id).scrollTop;
 redraw();displayPage(cur);getPage(id).scrollTop=pos
}
get('notesBtn').onclick=explain;
get('fsBtn').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 const {id}=DECK.state(),{lang:l,key,i,jump,act}=b.dataset;
 if(l)return localize(l);
 if(jump){DECK.goId(jump);getPage(jump)?.focus({preventScroll:true});return}
 if(key){halt();S[key]=Number(i);
 if(['paid','permit','time','hold','ack','ready','verified'].includes(key)){
  if(key!=='ack')S.ack=0;
  S.step_release=4;
 }
 if(key==='departed')S.step_yard=2;
 if(key.startsWith('mn'))for(const other of ['payback','repeat','scale','returns','reverse','round','activation']){if(order.includes(other)&&other!==id)present(other)}
 if(['verified','paid','permit','hold','time','ack','ready'].includes(key))for(const other of ['release','cash'])if(order.includes(other)&&other!==id)present(other);
 refresh(id);setMeta();return}
 if(act==='zoom'){getPage(id).classList.toggle('is-wide');refresh(id)}
 if(act==='forward'||act==='back')advance(id,act==='back'?-1:1);
 if(act==='play')playback(id)
});
addEventListener('resize',adjust);
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea'))return;
 if(e.key.toLowerCase()==='n')explain();
 const {id}=DECK.state();
 if(!getPage(id).classList.contains('walking')&&playSteps[id]&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();advance(id,e.key==='ArrowDown'?1:-1)}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)playback(playing)});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches&&playing)playback(playing)});
setMeta();adjust()


let savedFrame;
addEventListener('beforeprint',()=>{
 halt();savedFrame={};
 for(const id in playSteps){
  savedFrame[id]=S['step_'+id];S['step_'+id]=playSteps[id]-1;present(id)
 }
});
addEventListener('afterprint',()=>{
 if(!savedFrame)return;
 for(const id in playSteps){S['step_'+id]=savedFrame[id];present(id)}
 savedFrame=null;adjust()
});

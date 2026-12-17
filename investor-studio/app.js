
const root=document.documentElement, full=root.dataset.mode==='full';
const STORE_LANG='item.studio.2026.'+root.dataset.mode, qs=new URLSearchParams(location.search);
function saved(key){try{return localStorage.getItem(key)}catch{return null}}
let lang=qs.get('lang')||saved(STORE_LANG)||'en';
if(!['en','zh','ja'].includes(lang))lang='en';
if((qs.get('theme')||saved(STORE_LANG+'.theme'))==='dark')root.dataset.theme='dark';
let untranslated=new Set();
function t(en,zh,ja){
 if(![en,zh,ja].every(x=>typeof x==='string'&&x.trim()))untranslated.add(String(en));
 return ({en,zh,ja})[lang]??en
}
window.I18N={missing:()=>[...untranslated]};
const S={}, stageEl=document.getElementById('stage'), notesById={}, artLogo='<img class="wordmark" src="assets/item.svg" alt="ITEM">';
const chapters=[
 ['brief','Investment case','投资逻辑','投資の要点','cover','overview','yard','traction','audit'],
 ['tech','Neuro-Symbolic AI','神经符号 AI','ニューロシンボリック AI','gate','logic','arn','research'],
 ['engine','AI OS','AI OS 架构','AI OS の仕組み','layers','catalog','access','rates'],
 ['proof','Customer systems','客户现有系统','顧客の既存システム','connections','vendors','cash','release','dock','recovery','rollout'],
 ['gtm','Go-to-market','市场进入策略','販売戦略','land','payback','compare','repeat','scale','quality','activation'],
 ['capital','Investment terms','投资与回报','投資条件','team','round','returns','reverse','risks','end']
];
const briefIds='cover yard traction audit logic arn connections vendors release land payback compare scale activation team round returns end'.split(' ');
const order=full?chapters.flatMap(c=>c.slice(4)):briefIds;
const lookup=id=>chapters.find(c=>c.slice(4).includes(id));
const get=id=>document.getElementById(id);
const getPage=id=>stageEl.querySelector('[data-id="'+id+'"]');
const edition=()=>full?t('Investor due diligence','初步尽调','投資デューデリジェンス'):t('Investor presentation','投资人演示','投資家向けプレゼンテーション');
const pick=(key,labels,index)=>`<div class="pick">${labels.map((x,i)=>`<button data-key="${key}" data-i="${i}" aria-pressed="${i===index}">${x}</button>`).join('')}</div>`;
function titlePage(){
 let label=t('Enterprise AI for digital and physical operations','连接数字业务与物理运营的企业 AI','デジタル業務と現場をつなぐ企業 AI');
 return `<div class="cv-copy"><div class="topline"><b>${t('Cover','封面','表紙')}</b><i></i>${edition()}</div>
 <h1>${lang==='zh'?label.replace('与物理','与<br>物理'):lang==='ja'?label.replace('現場を','現場を<br>'):label}</h1><div class="tagline">Headless Neuro-Symbolic AI</div>
 <p class="lead">${t('How ITEM connects enterprise knowledge, AI reasoning and execution in the field.','ITEM 如何把企业知识、AI 推理和现场执行连接在一起。','ITEM は企業の知識、AI による推論、現場での実行をつなぎます。')}</p>
 <div class="meta">${artLogo}<i></i>${t('December 2026','2026 年 12 月','2026年12月')}</div></div><div class="hero" aria-hidden="true">${artwork}</div>`
}
const playSteps={yard:3,arn:4,release:5};
let timer=null,playing='';
const currentStep=(id)=>S['step_'+id]??(playSteps[id]-1);
function controls(id){
 let n=currentStep(id),isOn=playing===id;
 return `<div class="controls"><button class="tool primary" data-act="play">${isOn?t('Pause','暂停','一時停止'):n===playSteps[id]-1?t('Replay','重播','再生'):t('Play','播放','再生')}</button><button class="tool" data-act="back" ${n===0?'disabled':''}>${t('Back','上一步','前へ')}</button><button class="tool" data-act="forward" ${n===playSteps[id]-1?'disabled':''}>${t('Next step','下一步','次へ')}</button><span>${n+1} / ${playSteps[id]}</span></div>`
}
function present(id){
 const s=getPage(id),n=order.indexOf(id),group=lookup(id);
 if(id==='cover'){s.innerHTML=titlePage();notesById[id]={title:s.querySelector('h1').textContent,note:t('What has to be true before software can let a truck leave? The answer determines what a customer would pay ITEM to do.','允许车辆离场之前，软件必须确认什么？这些判断决定了客户愿意付费的部分。','トラックの退出を許可する前に、システムは何を確認すべきでしょうか。顧客が対価を払う仕事がそこにあります。')};return}
 const data=slideData(id);notesById[id]=data;
 let {title,body,sub,foot,note}=data;
 s.innerHTML=`<header class="hdr"><div class="topline"><b>${t(...group.slice(1,4))}</b><i></i>${String(n+1).padStart(2,'0')}</div>${artLogo}<h2>${title}</h2><p>${sub}</p></header><div class="frame"><div class="exhibit">${body}</div></div><div class="mobile-copy">${note||''}<button data-act="zoom">${s.classList.contains('is-wide')?t('Fit to screen','适合屏幕','画面に合わせる'):t('Enlarge exhibit','放大图表','図を拡大')}</button></div><div class="outcome">${foot}</div>`
}
function setMeta(){
 root.lang=lang;
 get('edition').textContent=edition();
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===lang));
 for(const [k,label] of Object.entries({prevBtn:t('Previous page','上一页','前ページ'),nextBtn:t('Next page','下一页','次ページ'),ovBtn:t('All pages (O)','全部页面 (O)','ページ一覧 (O)'),notesBtn:t('Notes & sources (N)','讲解与来源 (N)','解説と出典 (N)'),fsBtn:t('Full screen (F)','全屏 (F)','全画面 (F)')})){
   get(k).title=label;get(k).setAttribute('aria-label',label)
 }
 get('notes').querySelector('button').setAttribute('aria-label',t('Close','关闭','閉じる'));
 if(get('pagePickerTitle')){
   get('pagePickerTitle').textContent=edition();
   get('pagePickerCount').nextElementSibling.textContent=t('pages','页','ページ');
   get('pagePickerClose').textContent=t('Close','关闭','閉じる');
   document.querySelectorAll('.page-picker-name').forEach((e,i)=>e.textContent=notesById[order[i]].title);
 }
}
function redraw(){
 root.lang=lang;order.forEach(present);setMeta();adjust()
}
function adjust(){
 if(!matchMedia('(max-width:800px) and (orientation:portrait)').matches)return;
 document.querySelectorAll('.exhibit').forEach(e=>e.style.setProperty('--mobile-scale',(innerWidth-40)/(e.querySelector(':scope>.split')?960:1680)));
}
function displayPage(n){
 get('pg').textContent=(n+1)+' / '+order.length;get('prevBtn').disabled=!n;get('nextBtn').disabled=n===order.length-1;
 document.title='ITEM · '+notesById[order[n]].title
}
function halt(){clearInterval(timer);timer=null;playing=''}
window.onTurn=(n,previous)=>{
 const focused=previous>=0&&getPage(order[previous]).contains(document.activeElement);
 if(playing){halt();if(previous>=0)present(order[previous])}
 const s=getPage(order[n]);s.scrollTop=0;
 if(s.querySelector('.frame'))s.querySelector('.frame').scrollLeft=0;
 if(focused)s.focus({preventScroll:true});
 displayPage(n);adjust();
};
for(const id of order){
 const s=document.createElement('section');s.dataset.id=id;s.tabIndex=-1;s.className='slide'+(id==='cover'?' s-cover':'');
 stageEl.insertBefore(s,stageEl.querySelector('.chrome'))
}
redraw()

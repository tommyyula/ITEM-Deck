(function(){
  'use strict';
  const $=id=>document.getElementById(id), model=ItemReverse;
  let language='en', index=0, timer=null, changed=false;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  for(const [key,value] of Object.entries(model.defaults)){
    const label=document.createElement('label'), text=document.createElement('span');
    text.dataset.label=key; label.append(text);
    const select=['multiple','diluted','years'].includes(key), input=document.createElement(select?'select':'input');
    input.id=key;
    if(select){
      const values=key==='multiple'?[0.5,3,5,10]:key==='years'?[5,8]:['false','true'];
      for(const v of values){const option=new Option(String(v),String(v));input.add(option);}
    }else{input.type='number';input.min='0';input.max=key==='margin'?'100':key==='bAccepted'?'1':'1000000';input.step=['sites','accounts','slots','bAccepted'].includes(key)?'1':'any';input.required=true;}
    input.value=String(value); label.append(input); $('inputs').append(label);
    input.addEventListener(select?'change':'input',()=>{stop();index=0;changed=true;render();});
  }
  function values(){return Object.fromEntries(Object.keys(model.defaults).map(k=>[k,k==='diluted'?$(k).value==='true':$(k).value===''?NaN:Number($(k).value)]));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;}
  function render(){
    const c=ReverseCopy[language], p=values(), r=model.compute(p);
    document.documentElement.lang=language; document.title=`ITEM · 14 · ${c.title}`;
    document.body.dataset.edition=$('edition').value;
    document.querySelectorAll('[data-copy]').forEach(el=>el.textContent=c[el.dataset.copy]);
    document.querySelectorAll('[data-label]').forEach(el=>el.textContent=c.labels[el.dataset.label]);
    $('diluted').options[0].textContent=c.base;$('diluted').options[1].textContent=c.diluted;
    const number=n=>n===null||n===undefined?c.pending:new Intl.NumberFormat(language,{maximumFractionDigits:2}).format(n);
    const put=(id,value)=>$(id).textContent=number(value);
    $('notice').textContent=r?(changed?c.ready:c.badge):c.invalid;
    $('active-scenario').textContent=`${c.scenario}: ${p.multiple}× · ${p.diluted?c.diluted:c.base} · ${p.years} ${c.yearsUnit}`;
    put('equity',r?.exit.equityUSD);put('ev',r?.enterpriseUSD);put('account',r&&r.annualAccountUSD>0?r.annualAccountUSD:null);
    $('annualized').textContent=r?`${(r.exit.grossAnnualized*100).toFixed(1)}%`:c.pending;
    put('capacity',r?.delivery.capacitySitesPerYear);put('deliverable',r?.delivery.deliverableSitesPerYear);
    for(const key of ['revenue','profit'])for(const [suffix,prop] of Object.entries({revenue:'revenueUSD',sites:'sites',accounts:'accounts',gap:'gap'}))put(`${key}-${suffix}`,r?.[key]?.[prop]);
    put('profit-ebit',r?.requiredProfitUSD);
    $('steps').replaceChildren(...c.steps.map((text,i)=>{const li=document.createElement('li');li.textContent=text;if(i===index)li.setAttribute('aria-current','step');return li;}));
    $('step').textContent=`${c.step} ${index+1} / 4`;
    $('motion').textContent=media.matches?c.reduced:'';
    $('play').disabled=media.matches||timer!==null||index===3;$('pause').disabled=timer===null;
    $('previous').disabled=index===0;$('next').disabled=index===3;
  }
  function move(n){stop();index=Math.max(0,Math.min(3,index+n));render();}
  $('language').addEventListener('change',()=>{language=$('language').value;render();});
  $('edition').addEventListener('change',render);
  $('inputs').addEventListener('submit',e=>e.preventDefault());
  $('play').onclick=()=>{if(media.matches)return;stop();timer=setInterval(()=>{index=Math.min(3,index+1);if(index===3)stop();render();},2500);render();};
  $('pause').onclick=()=>{stop();render();};
  $('replay').onclick=()=>{stop();index=0;render();};
  $('previous').onclick=()=>move(-1);$('next').onclick=()=>move(1);
  $('reset').onclick=()=>{stop();index=0;changed=true;for(const [k,v] of Object.entries(model.defaults))$(k).value=String(v);render();};
  $('print').onclick=()=>{stop();render();window.print();};
  addEventListener('beforeprint',()=>{stop();render();});
  media.addEventListener('change',()=>{stop();render();});
  document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target.tagName))return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});
  render();
})();

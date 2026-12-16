(function () {
  'use strict';
  const {copy,snapshot}=window.Traction;
  const state={lang:'en',example:false,permit:true,scope:'all',revision:0,step:0};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let timer=null;
  const scene=document.getElementById('scene');
  const stop=()=>{clearInterval(timer);timer=null;};
  function render(message=false) {
    const focus=document.activeElement?.id;
    const t=copy[state.lang], data=snapshot(state);
    document.documentElement.lang=state.lang;
    document.title='ITEM · '+t.title;
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===state.lang));
    const table=`<div class="scroll"><table><caption>${t.historical} · ${state.example?t.synthetic:t.state}</caption><thead><tr>${[t.year,t.recurring,t.initial,t.total].map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${data.periods.map(r=>`<tr><th scope="row">${r.year}<br>${t.period}</th>${[r.recurring,r.initial,r.total].map(n=>`<td>${n===null?t.withheld:n}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const metrics=state.example?`<div class="metrics">${['accounts','projects','sites'].map(k=>`<span><b data-metric="${k}">${data[k]}</b>${t[k]}</span>`).join('')}</div>`:`<p>${t.noCounts}</p>`;
    const embedded=JSON.stringify(data).replace(/</g,'\\u003c');
    scene.innerHTML=`<h1>${t.title}</h1><p>${t.intro}</p><p class="notice" role="note">${t.notice}</p>
      <section class="controls" aria-label="${t.scope}">
        <label><input id="example" type="checkbox" ${state.example?'checked':''}> ${t.example}</label>
        <label for="scope">${t.scope}</label><select id="scope">${['all','related','independent','deploying','pilot','partner'].map(k=>`<option value="${k}" ${state.scope===k?'selected':''}>${t[k]}</option>`).join('')}</select>
        <label><input id="permit" type="checkbox" ${state.permit?'checked':''}> ${t.permit}</label>
      </section>
      <p id="announcement" role="status" aria-live="polite">${t.revision} ${state.revision}${message?' · '+t.rebuilt:''}${!state.permit?' · '+t.revoked:''}</p>
      <section class="transport" aria-label="${t.guide}"><button id="play" ${reduced.matches?'disabled':''}>${timer?t.pause:t.play}</button><button id="replay">${t.replay}</button><button id="next">${t.next}</button><button id="print">${t.print}</button><span>${state.step+1} / 3</span>${reduced.matches?`<span>${t.reduced}</span>`:''}</section>
      <p class="active-step" role="status">${t.steps[state.step]}</p>
      <div class="panels"><article id="brief"><span class="badge">${state.example?t.synthetic:t.state}</span><h2>${t.brief}</h2>${table}<p>${t.basis}</p><h3>${t.scope} · ${t[state.scope]}</h3>${metrics}<p>${t.identity}</p><p>${t.finance}</p><p class="source">${t.source}</p><script type="application/json" class="edition-data">${embedded}</script></article>
      <article id="diligence"><span class="badge">${state.example?t.synthetic:t.state}</span><h2>${t.diligence}</h2><h3>${t.scope} · ${t[state.scope]}</h3>${metrics}<p>${t.limited}</p><div class="scroll"><table><caption>${t.name}</caption><thead><tr><th scope="col">${t.name}</th><th scope="col">${t.relationship}</th><th scope="col">${t.status}</th><th scope="col">${t.projects}</th></tr></thead><tbody>${data.records.length?data.records.map(r=>`<tr><th scope="row">${r.id}</th><td>${t[r.relationship]}</td><td>${t[r.stage]}</td><td>${r.projects}</td></tr>`).join(''):`<tr><td colspan="4">${t.none}</td></tr>`}</tbody></table></div><h3>${t.uncertainty}</h3><ul>${t.checks.map(x=>`<li>${x}</li>`).join('')}</ul><p class="source">${t.source}</p><script type="application/json" class="edition-data">${embedded}</script></article></div>
      <details><summary>${t.output}</summary><pre id="output"></pre></details><footer><p>${t.maturity}</p></footer>`;
    document.getElementById('output').textContent=JSON.stringify(data,null,2);
    if(focus)document.getElementById(focus)?.focus({preventScroll:true});
  }
  function change(key,value){stop();state[key]=value;state.revision++;state.step=0;render(true);}
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>change('lang',b.dataset.lang)));
  scene.addEventListener('change',e=>{if(['example','permit','scope'].includes(e.target.id))change(e.target.id,e.target.type==='checkbox'?e.target.checked:e.target.value);});
  scene.addEventListener('click',e=>{
    const id=e.target.id;
    if(id==='print'){stop();render();window.print();}
    if(id==='next'){stop();state.step=(state.step+1)%3;render();}
    if(id==='replay'){stop();state.step=0;render();}
    if(id==='play'&&!reduced.matches){if(timer)stop();else timer=setInterval(()=>{if(state.step===2)stop();else state.step++;render();},3000);render();}
  });
  reduced.addEventListener('change',()=>{stop();render();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();render();}});
  window.addEventListener('beforeprint',()=>{stop();render();});
  render();
})();

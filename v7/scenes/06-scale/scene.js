(function () {
  'use strict';
  const {defaults,copy,compute} = window.ScaleScene;
  const host = document.getElementById('scale-scene');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lang = 'en', params = {...defaults}, step = 0, timer = null;
  const t = () => copy[lang];
  const number = value => new Intl.NumberFormat(lang,{maximumFractionDigits:0}).format(value);
  const money = value => value === null ? t().pending : new Intl.NumberFormat(lang,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
  const percent = value => value === null ? t().pending : new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:1}).format(value);
  const field = key => `<label class="field" for="${key}">${t().labels[key]}<input id="${key}" name="${key}" type="number" min="${['aHours','bHours','rate','buyerRate'].includes(key)?'0.01':'0'}" max="${key.endsWith('Accepted')?'1':'1000000'}" step="${['aAccepted','bAccepted','accounts','sites','slots'].includes(key)?'1':'any'}" value="${params[key]}" required></label>`;
  function stop() {
    if(timer !== null) clearInterval(timer);
    timer = null;
  }
  function render() {
    stop();
    document.documentElement.lang = lang;
    document.title = `ITEM · ${t().title}`;
    host.innerHTML = `<header><b class="eyebrow">ITEM / 06</b><nav aria-label="Language"><button data-lang="en" lang="en" aria-pressed="${lang==='en'}">English</button><button data-lang="zh" lang="zh" aria-pressed="${lang==='zh'}">中文</button><button data-lang="ja" lang="ja" aria-pressed="${lang==='ja'}">日本語</button></nav></header>
      <h1>${t().title}</h1><p>${t().intro}</p><span class="badge">${t().simulation}</span><p class="muted">${t().source}</p><p>${t().terminology}</p>
      <section aria-labelledby="evidence"><h2 id="evidence">${t().evidence}</h2><p>${t().observed}</p><p>${t().pilot}</p><p>${t().reusable}</p><p>${t().adapt}</p><p>${t().gate}</p></section>
      <section aria-labelledby="comparison"><h2 id="comparison">${t().comparison}</h2><div class="controls"><button id="play" class="primary">${t().play}</button><button id="replay">${t().replay}</button><button id="next">${t().next}</button></div><p id="motion-note" class="muted"></p><p class="step-label" id="step-label"></p><div id="progress" role="status" aria-live="polite"></div><div class="scroll"><table><caption>${t().simulation}</caption><thead><tr>${['team','supplier','buyer','qualified','unitCost','margin'].map(k=>`<th scope="col">${t()[k]}</th>`).join('')}</tr></thead><tbody id="teams"></tbody></table></div><p class="muted">${t().costNote}</p><p class="muted">${t().gross}</p></section>
      <section aria-labelledby="inputs"><h2 id="inputs">${t().inputs}</h2><form id="assumptions" class="grid">${Object.keys(defaults).map(field).join('')}</form><p id="status" role="status" aria-live="polite"></p><button class="actions" id="reset">${t().reset}</button></section>
      <section aria-labelledby="market"><h2 id="market">${t().market}</h2><div class="grid" id="metrics"></div><p>${t().formula}</p><p>${t().priceNote}</p></section>
      <section aria-labelledby="contract"><h2 id="contract">${t().contract}</h2><dl id="exit"></dl><p>${t().assumptions}</p></section>
      <footer><button id="print" class="actions">${t().print}</button><p>${t().footer}</p></footer>`;
    host.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
      lang = button.dataset.lang;
      render();
      host.querySelector(`[data-lang="${lang}"]`).focus();
    }));
    document.getElementById('assumptions').addEventListener('submit',e=>e.preventDefault());
    document.getElementById('assumptions').addEventListener('input', () => {
      stop(); step = 0;
      for (const key of Object.keys(defaults)) params[key] = document.getElementById(key).valueAsNumber;
      updateResults(); updateStep();
    });
    document.getElementById('reset').addEventListener('click',()=>{params={...defaults};step=0;render();document.getElementById('reset').focus();});
    document.getElementById('print').addEventListener('click',()=>{stop();updateStep();window.print();});
    document.getElementById('next').addEventListener('click',()=>{stop();step=Math.min(step+1,3);updateStep();});
    document.getElementById('replay').addEventListener('click',()=>{stop();step=0;updateStep();});
    document.getElementById('play').addEventListener('click',()=>{
      if(timer!==null) {stop();updateStep();return;}
      if(motion.matches) return;
      if(step===3) step=0;
      timer=setInterval(()=>{step++;if(step===3)stop();updateStep();},2500);
      updateStep();
    });
    updateResults(); updateStep();
  }
  function updateStep() {
    document.getElementById('progress').textContent=t().steps[step];
    document.getElementById('step-label').textContent=`${t().step} ${step+1} / 4`;
    document.getElementById('motion-note').textContent=motion.matches?t().reduced:'';
    const play=document.getElementById('play');
    play.textContent=timer===null?t().play:t().pause;
    play.disabled=motion.matches;
    document.getElementById('next').disabled=step===3;
  }
  function updateResults() {
    const result=compute(params);
    const status=document.getElementById('status');
    status.textContent=result?t().ready:t().invalid;
    status.className=result?'':'error';
    document.getElementById('teams').innerHTML=result?result.teams.map((team,index)=>`<tr><th scope="row">${index?t().b:t().a}</th><td>${number(team.hours)} ${t().hoursUnit}<br>${money(team.cost)}</td><td>${number(team.buyerHours)} ${t().hoursUnit}<br>${money(team.buyerCost)}</td><td>${number(team.accepted)}</td><td>${money(team.unitCost)}</td><td>${percent(team.margin)}</td></tr>`).join(''):`<tr><td colspan="6">${t().pending}</td></tr>`;
    const metrics=result?[['demand',number(result.demand)],['capacity',number(result.capacity)],['deliverable',number(result.deliverable)],['arr',money(result.arr)],['oneTime',money(result.implementationBillings)]]:[];
    document.getElementById('metrics').innerHTML=metrics.map(([key,value])=>`<div class="metric"><span>${t()[key]}</span><strong data-metric="${key}">${value}</strong><small>${t().simulation}</small></div>`).join('');
    document.getElementById('exit').innerHTML=result?`<dt>${t().annual}</dt><dd>${money(result.exit.annualRecurringPrice)} / ${t().simulation}</dd><dt>${t().units}</dt><dd>${number(result.exit.payingUnitsPerAccount)} · ${t().labels.sites}</dd><dt>${t().throughput}</dt><dd>${number(result.capacity)} · ${t().capacity}; ${number(result.deliverable)} · ${t().deliverable}</dd>`:`<dd>${t().pending}</dd>`;
  }
  motion.addEventListener('change',()=>{stop();updateStep();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();updateStep();}});
  window.addEventListener('beforeprint',()=>{stop();updateStep();});
  render();
})();

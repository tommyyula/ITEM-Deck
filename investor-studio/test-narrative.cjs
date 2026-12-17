// Run against the built, standalone files. No network, no step buttons during a normal walkthrough.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
const first='cover problem release architecture yard gate arn recovery audit land'.split(' ');
const beats={problem:3,release:8,architecture:6,yard:5,gate:5,arn:5,recovery:5,land:3,model:3};
const eight=['Third-party Integration','Object Database','Business Ontology','Neuro-Symbolic Reasoning','Multi-Agent Collaboration','Headless Execution','Human-in-the-loop','Result Verification'];
const langs=['zh','en','ja'];
async function run(browser,dir){
 const file=pathToFileURL(path.resolve(__dirname,'..',dir,'index.html')).href;
 const page=await browser.newPage({offline:true,viewport:{width:1440,height:810},reducedMotion:'no-preference'});
 const errors=[];let total=0;
 page.on('pageerror',error=>errors.push(error.message));
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
 await page.clock.install({time:new Date(2026,11,16,10)});
 await page.clock.pauseAt(new Date(2026,11,16,10,1));
 for(let l of langs)for(const theme of ['light','dark']){
  await page.goto(file+'?lang='+l+'&theme='+theme+'#1');
  const ids=await page.locator('.slide').evaluateAll(els=>els.map(e=>e.dataset.id));
  assert.deepEqual(ids.slice(0,10),first);
  assert.equal(ids.filter(x=>x==='release').length,1);assert(!ids.includes('cash'));
  assert(ids.indexOf('traction')>ids.indexOf('scale'));
  assert(!ids.includes('overview'));
  const keys=await page.evaluate(()=>Object.keys(playSteps));assert.deepEqual(keys,Object.keys(beats));
  for(const [id,count] of Object.entries(beats)){
   await page.evaluate(id=>DECK.goId(id),id);
   const values=[],left=[],right=[],active=new Set();
   for(let i=0;i<count;i++){
    const obj=await page.evaluate(()=>{
     const s=document.querySelector('.slide.on');
     const all=q=>Array.from(s.querySelectorAll(q),el=>el.innerText);
     const visible=q=>s.querySelector(q)?.innerText;
     return {id:s.dataset.id,index:Number(s.dataset.beat),run:!!playing,tag:visible('.top-mark b'),
       left:all('.sf-words')[0],right:all('.sf-words')[1],names:all('.cc-line strong'),
       during:all('.cc-line.cc-current strong'),text:s.querySelector('.exhibit').innerText+' '+visible('.outcome'),
       story:!!document.querySelector('dialog[open]'),duration:durationOf(s.dataset.id),
       toggles:s.querySelectorAll('[data-key]').length,
       heading:visible('h2')};
    });
    assert.equal(obj.id,id);assert.equal(obj.index,i);assert.equal(obj.run,i<count-1);assert.equal(obj.story,false);
    assert(!/undefined|NaN|\[object Object\]/.test(obj.text));
    if(['release','yard','gate','arn','recovery'].includes(id))assert.match(obj.tag,/案例|事例|Case/);
    if(id==='release'){
     assert.deepEqual(obj.names.slice().sort(),eight.slice().sort());
     obj.during.forEach(k=>active.add(k));
     for(const name of ['Genesys','NetSuite','OMS','WMS','TMS'])assert(obj.text.includes(name),name);
     if(i===1)assert.match(obj.text,/1,000/);
     if(i===7){assert.match(obj.text,/10:32/);assert.match(obj.text,/10:24/)}
    }
    if(id==='architecture')assert.match(obj.text,/Neuro-Symbolic/);
    if(id==='arn'){left.push(obj.left);right.push(obj.right)}
    if(id==='gate'&&i===2)assert.match(obj.text,/103,000/);
    if(id==='recovery')assert.match(obj.heading,/46/);
    if(id==='land'){assert.equal(obj.toggles,0);assert.match(obj.text,/ERP/)}
    values.push(obj.text);total++;
    await page.clock.fastForward(obj.duration+25)
   }
   if(id==='release')assert.equal(active.size,8);
   assert.equal(new Set(values).size,count,id+' narrative should change');
   if(id==='arn'){assert.equal(new Set(left).size,count);assert.equal(new Set(right).size,count)}
   assert.equal(await page.locator('.on.slide').getAttribute('data-id'),id);
  }
  assert.equal(await page.evaluate(()=>window.I18N.missing().length),0);
  for(const w of [320,390,768]){
   await page.setViewportSize({width:w,height:w*2});
   const overflow=await page.evaluate(steps=>{
    const errs=[];
    for(const [id,len] of Object.entries(steps)){
     DECK.goId(id);
     for(let i=0;i<len;i++){
      if(i)DECK.step(1);
      const s=document.querySelector('.slide.on'),f=s.querySelector('.frame'),e=s.querySelector('.exhibit');
      for(const a of e.getAnimations({subtree:true})){if(Number.isFinite(a.effect.getComputedTiming().endTime))a.finish()}
      if(f.scrollWidth>f.clientWidth+4||e.scrollHeight>e.clientHeight+8||s.scrollWidth>s.clientWidth+3)
       errs.push([id,i,f.scrollWidth,f.clientWidth,e.scrollHeight,e.clientHeight]);
     }
    }
    return errs
   },beats);
   assert.deepEqual(overflow,[],[dir,l,theme,w,JSON.stringify(overflow.slice(0,3))].join(' '));
  }
  await page.setViewportSize({width:1440,height:810});
 }
 assert.deepEqual(errors,[]);console.log(dir,total,'automatic states and',total*3,'portrait checks. All cases and both ARN paths changed in sync.');
 await page.close()
}
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
 await Promise.all(['item-ai-investor-brief-v7','item-ai-investor-v7'].map(d=>run(b,d)))
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

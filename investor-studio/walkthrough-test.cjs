/* Test the delivered brief file with real browser input, offline. */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const out=path.resolve(process.argv[2]||'../evidence/walkthrough');fs.mkdirSync(out,{recursive:true});
const candidate=pathToFileURL(path.resolve(__dirname,'../item-ai-investor-brief-v7/index.html')).href;
const baseline=process.env.BASELINE_HTML&&pathToFileURL(path.resolve(process.env.BASELINE_HTML)).href;
const results=[];
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
 for(const lang of ['en','zh','ja'])for(const theme of ['light','dark']){
  const c=await b.newContext({viewport:{width:1440,height:810},offline:true,reducedMotion:'reduce'}),p=await c.newPage();
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await p.goto(candidate+`?lang=${lang}&theme=${theme}#1`);
  const ids=await p.locator('.slide').evaluateAll(es=>es.map(e=>e.dataset.id));assert.equal(ids.length,18);
  for(const [i,id] of ids.entries()){
   await p.evaluate(id=>DECK.goId(id),id);
   assert.equal(await p.locator('.on .walk-open').count(),1);
   await p.screenshot({path:path.join(out,`${lang}-${theme}-${i+1}-exhibit.png`)});
   await p.locator('.on .walk-open').focus();await p.keyboard.press('Enter');
   assert.equal(await p.locator('.on .walk-open').getAttribute('aria-expanded'),'true');
   const count=await p.locator('.on .walk-steps button').count();
   let previous='';
   for(let j=0;j<count;j++){
    const text=await p.locator('.on .walk-evidence').innerText();assert.notEqual(text,previous);assert.ok(text.length>30);previous=text;
    assert.equal(await p.evaluate(id=>WALK.state(id).index,id),j);
    assert.equal(await p.locator('.on .walk-steps [aria-pressed=true]').innerText(),String(j+1));
    const bounds=await p.locator('.on .walk-panel').evaluate(e=>{const r=e.getBoundingClientRect();return {right:r.right,bottom:r.bottom,scroll:e.scrollHeight,client:e.clientHeight}});
    assert.ok(bounds.right<=1440&&bounds.bottom<748);assert.ok(bounds.scroll<=bounds.client+2,`${lang} ${theme} ${id} panel clipped`);
    await p.screenshot({path:path.join(out,`${lang}-${theme}-${i+1}-step-${j+1}.png`)});
    if(j<count-1)await p.keyboard.press('ArrowDown');
   }
   // Switching language preserves the evidence step, then restores language.
   await p.locator('[data-lang="'+(lang==='en'?'ja':'en')+'"]').click();
   assert.equal(await p.evaluate(id=>WALK.state(id).index,id),count-1);
   await p.locator('[data-lang="'+lang+'"]').click();
   // Reduced motion never starts an automatic timer.
   await p.locator('.on [data-walk=replay]').click();assert.equal(await p.evaluate(id=>WALK.state(id).playing,id),false);
   for(const width of [320,390,768]){
    await p.setViewportSize({width,height:Math.round(width*1.95)});
    assert.ok(await p.locator('.on').evaluate(e=>e.scrollWidth<=e.clientWidth+2),`${lang} ${id} ${width} overflow`);
    if(width===390&&theme==='dark')await p.screenshot({path:path.join(out,`${lang}-mobile-${i+1}.png`)});
   }
   await p.setViewportSize({width:1440,height:810});
   await p.locator('.on .walk-panel [data-walk=toggle]').click();
   assert.equal(await p.locator('.on .walk-open').getAttribute('aria-expanded'),'false');
   results.push({lang,theme,id,steps:count,widths:[320,390,768],passed:true});
  }
  await p.evaluate(()=>DECK.goId('release'));
  const change=async(k,n)=>p.locator(`.on [data-key="${k}"][data-i="${n}"]`).click();
  await change('paid',1);await change('ack',1);
  assert.equal(await p.evaluate(()=>releaseReceipt(S.ack).valid),true);
  for(const mode of [2,3]){
   await change('ack',mode);
   const r=await p.evaluate(()=>releaseReceipt(S.ack));assert.equal(r.valid,false);assert.equal(r.reason,mode===2?'expired':'order');
   // Caller and requested order remain verified while the receipt fails.
   assert.equal(await p.locator('.on [data-key=verified][aria-pressed=true]').getAttribute('data-i'),'1');
   assert.equal(await p.locator('.on [data-key=ack][aria-pressed=true]').getAttribute('data-i'),String(mode));
   await p.screenshot({path:path.join(out,`${lang}-${theme}-receipt-${mode}.png`)});
  }
  await change('ack',1);await change('hold',1);await change('hold',0);
  assert.equal(await p.locator('.on [data-key=ack][aria-pressed=true]').getAttribute('data-i'),'0');
  assert.deepEqual(await p.evaluate(()=>I18N.missing()),[]);
  await p.pdf({path:path.join(out,`brief-${lang}-${theme}.pdf`),printBackground:true,preferCSSPageSize:true});
  assert.deepEqual(errors,[]);
  await c.close();console.log(lang,theme,'18 walkthroughs, independent receipts, keyboard, widths and print passed');
 }
 // Timed playback, pause, replay, focus, navigation and tab visibility use non-reduced motion.
 const c=await b.newContext({offline:true}),p=await c.newPage();await p.goto(candidate+'#returns');
 await p.locator('.on .walk-open').click();await p.locator('.on [data-walk=play]').click();
 await p.waitForTimeout(3150);assert.equal(await p.evaluate(()=>WALK.state('returns').index),1);
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.walk),'play');
 await p.keyboard.press('Enter');await p.waitForTimeout(3100);assert.equal(await p.evaluate(()=>WALK.state('returns').index),1);
 await p.locator('.on [data-walk=replay]').click();assert.equal(await p.evaluate(()=>WALK.state('returns').index),0);
 await p.keyboard.press('ArrowRight');assert.equal(await p.evaluate(()=>WALK.state('returns').playing),false);
 await p.keyboard.press('ArrowLeft');await p.locator('.on [data-walk=replay]').click();
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForFunction(()=>!WALK.state('returns').playing);
 await c.close();
 if(baseline){
  const p=await b.newPage({reducedMotion:'reduce',viewport:{width:1440,height:810}});await p.context().setOffline(true);
  await p.goto(baseline);const ids=await p.locator('.slide').evaluateAll(es=>es.map(e=>e.dataset.id));
  for(const [i,id]of ids.entries()){await p.evaluate(id=>DECK.goId(id),id);await p.screenshot({path:path.join(out,`before-en-light-${i+1}.png`)})}
  await p.close();
 }
 fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({pages:18,combinations:6,pageCombinations:results.length,steps:results.reduce((n,r)=>n+r.steps,0),results},null,2));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

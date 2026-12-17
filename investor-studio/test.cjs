
/* Run with Node, Playwright and Chrome. Pass an optional output folder for render evidence. */
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const out=process.argv[2];
if(out)fs.mkdirSync(out,{recursive:true});
const editions={brief:'item-ai-investor-brief-v7',full:'item-ai-investor-v7'};
const snapshots={};
async function test(browser,name,dir){
  const context=await browser.newContext({viewport:{width:1440,height:810},offline:true});
  const page=await context.newPage(),errors=[];
  page.setDefaultTimeout(6000);
  const file=pathToFileURL(path.resolve(__dirname,'..',dir,'index.html')).href;
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/i.test(r.url()))errors.push(r.url())});
  await page.goto(file);
  const text=()=>page.locator('section.on').innerText();
  const title=()=>page.locator('section.on h2').innerText();
  const change=async(k,n)=>page.locator(`section.on [data-key="${k}"][data-i="${n}"]`).click();
  const go=async id=>{await page.evaluate(id=>DECK.goId(id),id);assert.equal(await page.evaluate(()=>DECK.state().id),id)};
  const localize=l=>page.locator(`[data-lang="${l}"]`).click();
  const size=name==='brief'?18:33;
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  assert.equal(await page.locator('.slide').count(),size);
  assert.match(await text(),/Headless Neuro-Symbolic AI/);
  const pages=await page.locator('.slide').evaluateAll(nodes=>nodes.map(n=>n.dataset.id));
  for(const [i,id] of pages.entries()){
    if(i)await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('.slide.on').getAttribute('data-id'),id);
    if(i)assert.ok((await title()).length>0);
    assert.ok(!/undefined|NaN|\bDRAFT\b/.test(await text()));
  }
  await page.keyboard.press('Home');
  await page.keyboard.press('o');
  assert.ok(await page.locator('#pagePicker').isVisible());
  await page.locator('[data-page="'+pages.indexOf('release')+'"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.id),'release');
  await page.keyboard.press('Tab');
  if(name==='brief'){
    assert.equal(await page.evaluate(()=>document.activeElement.className),'walk-open');
    await page.keyboard.press('Enter');
    assert.ok(await page.locator('.on .walk-panel').isVisible());
    await page.locator('.on .walk-panel [data-walk=toggle]').click();
    await page.keyboard.press('Tab');
  }
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.key),'verified');
  await page.keyboard.press('n');assert.ok(await page.locator('#notes').isVisible());
  await page.keyboard.press('Escape');
  await go('yard');
  await page.locator('.on [data-act=play]').click();
  await page.waitForTimeout(3200);
  assert.equal(await page.evaluate(()=>currentStep('yard')),1);
  await page.locator('.on [data-act=play]').click();
  await page.waitForTimeout(3150);
  assert.equal(await page.evaluate(()=>currentStep('yard')),1);
  await page.locator('.on [data-act=forward]').click();
  assert.equal(await page.evaluate(()=>currentStep('yard')),2);
  await change('departed',1);assert.match(await text(),/Verify both/);
  await change('departed',0);
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const l of ['en','zh','ja']){
    await page.goto(file+'?lang='+l+'#release');
    assert.equal(await page.evaluate(()=>DECK.state().id),'release');
    assert.match(await text(),/1,000/);
    await change('paid',1);await change('ack',1);
    assert.equal(await page.locator('.on [data-key=ack][aria-pressed=true]').getAttribute('data-i'),'1');
    for(let [k,bad,good] of [['permit',0,1],['hold',1,0],['time',0,1],['ready',0,1],['verified',0,1],['verified',2,1],['paid',0,1]]){
      await change(k,bad);
      assert.equal(await page.locator('.on [data-key=ack]').count(),0);
      await change(k,good);
      assert.equal(await page.locator('.on [data-key=ack][aria-pressed=true]').getAttribute('data-i'),'0');
      await change('ack',1)
    }
    if(name==='full'){
      await go('cash');await change('paid',0);await go('release');assert.match(await text(),/1,000/);
      await go('catalog');await change('txCatalog',2);assert.match(await page.locator('.on .tx-value').first().innerText(),/1,200/);
      await change('txCatalog',3);assert.match(await page.locator('.on .tx-value').first().innerText(),/1,000/);
      await go('rates');assert.match(await text(),/1,741/);await go('gate');await change('gateClear',1);
    }
    await go('activation');assert.match(await text(),/25\.2M/);
    await change('mnPace',3);assert.match(await text(),/88\.2%/);
    await go('returns');assert.match(await text(),/3\.15B/);await change('mnDil',1);assert.match(await text(),/3\.656B/);
    await change('mnYears',1);assert.match(await text(),/22\.3%/);
    await localize(l==='en'?'ja':'en');assert.match(await text(),/3\.656B/);await localize(l);
    if(name==='full'){
      await go('reverse');assert.equal(await page.locator('.on [data-key=mnDil][aria-pressed=true]').getAttribute('data-i'),'1');
      await change('mnDil',0);await change('mnNet',2);assert.match(await text(),/3,223/);
      await go('returns');assert.match(await text(),/3\.15B/);
    }
    await page.goto(file+'?lang='+l+'#1');await page.waitForTimeout(100);
    await page.evaluate(()=>{for(const key of Object.keys(S))delete S[key];redraw()});
    // Compare the shared original exhibits. Brief-only walkthroughs and the newly
    // added receipt counterexamples are handed off to the full edition separately.
    snapshots[name+l]=await page.evaluate(()=>Object.fromEntries(order.map(k=>{
      const copy=getPage(k).cloneNode(true);
      copy.querySelectorAll('.hdr .topline,style,.walk-open,.walk-panel,.receipt-check small,[data-key=ack][data-i="2"],[data-key=ack][data-i="3"]').forEach(e=>e.remove());
      return [k,copy.textContent.replace(/\s+/g,' ').trim()];
    })));
    if(out)await page.pdf({path:path.join(out,name+'-'+l+'.pdf'),printBackground:true,preferCSSPageSize:true});
    for(let w of [320,390,768]){
      await page.setViewportSize({width:w,height:Math.round(w*1.95)});await page.waitForTimeout(120);
      let problems=await page.evaluate(()=>{let errs=[];for(let i=0;i<order.length;i++){
        DECK.go(i);let s=document.querySelector('.slide.on'),f=s.querySelector('.frame');
        if(s.scrollWidth>s.clientWidth+3||f&&f.scrollWidth>f.clientWidth+5)errs.push([order[i],s.scrollWidth,f?.scrollWidth,f?.clientWidth])
      }return errs});
      assert.deepEqual(problems, [], [name,l,w,'width'].join(' '))
    }
    await page.setViewportSize({width:1440,height:810});
  }
  assert.deepEqual(errors,[]);
  console.log(name,size,'pages, keyboard, timer, localization, calculations, gating and offline checks passed.');
  await context.close()
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  await Promise.all(Object.entries(editions).map(([key,dir])=>test(browser,key,dir)));
  for(let l of ['en','zh','ja'])for(let [k,v] of Object.entries(snapshots['brief'+l])){
    if(k!=='cover'){assert.ok(v.length>100,'Empty shared exhibit '+k);assert.equal(snapshots['full'+l][k],v,'Different content on '+k+' / '+l);}
  }
  console.log('Shared original exhibit text matches across editions; brief-only additions tested separately.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

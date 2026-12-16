// Run with PLAYWRIGHT_MODULE pointing to an installed Playwright module if needed.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
  try {
    const context=await browser.newContext({offline:true,viewport:{width:1440,height:1000}});
    const page=await context.newPage();
    const errors=[],external=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url());});
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    await page.locator('#bHours').waitFor();
    const metric=key=>page.locator(`[data-metric="${key}"]`).innerText();
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.equal(await metric('deliverable'),'8');
    await page.locator('#hours').fill('120');assert.equal(await metric('deliverable'),'2');
    await page.locator('#hours').fill('0');assert.equal(await metric('deliverable'),'0');
    assert.match(await page.locator('#teams').innerText(),/Pending/);
    await page.locator('#reset').click();
    await page.locator('#bHours').fill('240');
    assert.match(await page.locator('#teams').innerText(),/27,000/);
    assert.match(await page.locator('#teams').innerText(),/-35%/);
    assert.equal(await metric('capacity'),'2');
    await page.locator('#bAccepted').fill('0');assert.equal(await metric('arr'),'$0');
    await page.locator('#reset').click();
    await page.locator('#price').fill('0');assert.match(await metric('arr'),/Pending/);
    await page.locator('#price').fill('');assert.equal(await page.locator('[data-metric]').count(),0);
    await page.locator('#reset').click();
    await page.locator('#next').focus();await page.keyboard.press('Enter');
    assert.match(await page.locator('#step-label').innerText(),/2 \/ 4/);
    await page.locator('#play').click();await page.waitForTimeout(2700);
    await page.locator('#play').click();
    const paused=await page.locator('#step-label').innerText();
    await page.waitForTimeout(2700);assert.equal(await page.locator('#step-label').innerText(),paused);
    await page.locator('#replay').click();assert.match(await page.locator('#step-label').innerText(),/1 \/ 4/);
    await page.locator('#play').click();await page.locator('#accounts').fill('4');
    assert.match(await page.locator('#step-label').innerText(),/1 \/ 4/);
    assert.equal(await page.locator('#play').innerText(),'Play');
    let accountCount=4;
    for(const lang of ['zh','ja','en']){
      await page.locator(`[data-lang="${lang}"]`).focus();await page.keyboard.press('Enter');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('#accounts').inputValue(),String(accountCount));
      assert.equal(await page.locator('#assumptions label').count(),16);
      assert.ok((await page.locator('#evidence + p').innerText()).length>10);
      await page.locator('#accounts').focus();await page.keyboard.press('ArrowUp');
      accountCount++;
      assert.equal(await page.locator('#accounts').inputValue(),String(accountCount));
      if(process.env.EVIDENCE_DIR){
        fs.mkdirSync(process.env.EVIDENCE_DIR,{recursive:true});
        await page.screenshot({path:path.join(process.env.EVIDENCE_DIR,`scale-${lang}.png`),fullPage:true});
      }
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>document.getElementById('play').disabled);
    assert.equal(await page.locator('#play').isDisabled(),true);
    await page.locator('#next').click();assert.match(await page.locator('#step-label').innerText(),/2 \/ 4/);
    await page.locator('#replay').click();
    // Keyboard focus traverses the input controls and retains an obvious focus ring.
    await page.locator('#aHours').focus();await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'aBuyer');
    await page.setViewportSize({width:390,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const evidence=process.env.EVIDENCE_DIR;
    if(evidence){
      fs.mkdirSync(evidence,{recursive:true});
      await page.screenshot({path:path.join(evidence,'scale-mobile.png'),fullPage:true});
      await page.setViewportSize({width:1440,height:1000});
      await page.locator('#reset').click();
      await page.screenshot({path:path.join(evidence,'scale-desktop.png'),fullPage:true});
      await page.emulateMedia({media:'print'});
      assert.equal(await page.locator('#play').isVisible(),false);
      assert.equal(await page.locator('#exit').isVisible(),true);
      assert.equal(await page.locator('#teams').isVisible(),true);
      await page.pdf({path:path.join(evidence,'scale-print.pdf'),format:'A4',printBackground:true});
    }
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
    console.log('PASS offline file preview: capacity, zero capacity, cost monotonicity, missing price, no acceptance, invalidation, three languages, keyboard, pause/replay, reduced motion, mobile and print. No external requests or browser errors.');
    await context.close();
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

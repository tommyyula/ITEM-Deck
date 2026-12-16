const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.BROWSER_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true});
  try {
    const context = await browser.newContext({offline:true,viewport:{width:1440,height:1100}});
    const page = await context.newPage(), errors=[], network=[];
    page.on('pageerror', e=>errors.push(e.message));
    page.on('request', r=>{if(/^https?:/.test(r.url()))network.push(r.url());});
    await page.goto('file://'+path.join(__dirname,'index.html'));
    await page.evaluate(()=>{window.releaseEvents=[];document.querySelector('#release').addEventListener('release:result', e=>releaseEvents.push(e.detail));});
    const select = (key,value)=>page.selectOption('#release-'+key,String(value));
    const status = async expected=>assert.equal(await page.locator('[data-status]').getAttribute('data-status'),expected);
    const next = ()=>page.click('#release-next');
    const complete = async()=>{for(let i=0;i<4;i++)await next();};
    const replay=()=>page.click('#release-replay');
    const result=()=>page.evaluate(()=>releaseScene.getResult());
    const payment=async paid=>{
      await page.selectOption('#receipt-identity','true');
      await page.selectOption('#receipt-paid',String(paid));
      for(let i=0;i<4;i++)await page.click('#receipt-next');
    };
    await status('payment');
    await payment(false); await status('outstanding');
    await payment(true); await status('approval');
    await select('approval',1); await status('freeze');
    await select('freeze',1); await select('ready',0);await status('ready'); // blocked warehouse reason shares name with initial state
    assert.equal(await page.locator('#release-next').isDisabled(),true);
    await select('ready',1); await select('link',0);await status('link');
    await select('link',1); await select('window',0);await status('approval');
    await select('approval',1);await status('window');
    await select('window',1);await status('approval'); // rescheduling requires fresh approval
    await select('approval',1);await complete();await status('pending');assert.equal(await result(),null);
    assert.equal(await page.locator('#request-count').textContent(),'1');
    for(const bad of [2,3]){await select('receipt',bad);await complete();await status('pending');assert.equal(await result(),null);}
    await select('receipt',1);
    for(let i=0;i<3;i++)await next();await status('pending');assert.equal(await result(),null);
    await next();await status('verified');assert.equal((await result()).orderId,'SO-DEMO-05');
    // Back invalidates completion; the pending request can be verified again without re-executing.
    const old=await result();await page.click('#release-back');await status('pending');assert.equal(await result(),null);await next();await status('verified');
    await replay();assert.equal(await result(),null);await complete();await status('verified');
    assert.equal(await page.locator('#request-count').textContent(),'1');
    assert.equal(await page.evaluate(old=>releaseScene.acceptReceipt({requestId:old.requestId,revision:old.revision,orderId:old.orderId,status:'executed'}),old),false);
    await status('pending');
    await replay(); await complete();
    for (const field of ['requestId','status']) {
      assert.equal(await page.evaluate(field=>{const current=releaseScene.getResult();return releaseScene.acceptReceipt({...current,status:'executed',[field]:'invalid'});},field),false);
      await status('pending');await replay();await complete();
    }
    for(const lang of ['en','zh','ja']){
      await page.click('#release-lang-'+lang);
      assert.equal(await page.locator('#release').getAttribute('lang'),lang==='zh'?'zh-CN':lang);
      assert.equal(await page.locator('#payment').getAttribute('lang'),lang==='zh'?'zh-CN':lang);
      await page.click('#release-mode-detail');assert.equal(await page.locator('.audit').isVisible(),true);
      await page.click('#release-mode-brief');assert.equal(await page.locator('.audit').isVisible(),false);
      for(let i=0;i<2;i++){await replay();await complete();await status('verified');}
      await page.setViewportSize({width:320,height:900});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
      await page.setViewportSize({width:1440,height:1100});
    }
    // Actual keyboard operation through focus, select keys, and Enter.
    await page.locator('#release-approval').focus();await page.keyboard.press('Home');await page.keyboard.press('Enter');
    await status('approval');assert.equal(await result(),null);
    await page.keyboard.press('End');await page.keyboard.press('Enter');
    await page.locator('#release-next').focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('#release-next').evaluate(e=>e===document.activeElement),true);
    await replay();await page.click('#release-play');await page.waitForTimeout(4200);
    assert.equal(await page.locator('[aria-current="step"]').first().textContent(), '五システムの関係確認');
    await page.click('#release-play');const paused=await page.locator('#release .result').textContent();await page.waitForTimeout(4200);assert.equal(await page.locator('#release .result').textContent(),paused);
    await page.emulateMedia({reducedMotion:'reduce'});await replay();assert.equal(await page.locator('#release-play').isDisabled(),true);await complete();await status('verified');
    // Payment back/replay invalidates downstream success immediately.
    await page.click('#receipt-back');await status('payment');assert.equal(await result(),null);
    await page.click('#receipt-next');await select('receipt',1);await complete();await status('verified');
    // Selected prerequisites and evidence remain visible in print, including audit in brief mode.
    await page.emulateMedia({media:'print'});assert.equal(await page.locator('.audit').isVisible(),true);assert.equal(await page.locator('#release-payment').isVisible(),true);
    if(process.env.ARTIFACT_DIR){fs.mkdirSync(process.env.ARTIFACT_DIR,{recursive:true});await page.pdf({path:path.join(process.env.ARTIFACT_DIR,'release-ja.pdf'),format:'A4',printBackground:true});}
    await page.emulateMedia({media:'screen'});await page.click('#release-lang-en');
    if(process.env.ARTIFACT_DIR)await page.screenshot({path:path.join(process.env.ARTIFACT_DIR,'release-en.png'),fullPage:true});
    // Contract boundary rejects forged evidence and receipt fields, and destroy invalidates.
    await page.evaluate(()=>{
      window.probeRoot=document.createElement('div');window.probe=ITEMRelease.mount(probeRoot);
      probe.setPayment({...paymentScene.getResult(),customerId:'other'});
    });
    assert.equal(await page.evaluate(()=>probe.getResult()),null);
    assert.equal(await page.evaluate(()=>probeRoot.querySelector('[data-status]').dataset.status),'payment');
    await page.evaluate(()=>{probe.destroy();probe.setPayment(paymentScene.getResult());});assert.equal(await page.evaluate(()=>probe.getResult()),null);
    await page.evaluate(()=>releaseScene.destroy());assert.equal(await result(),null);
    await page.reload();await status('payment');
    assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
    console.log('PASS: offline five-system paths; unpaid, unauthorized, frozen, warehouse, missed departure, missing/stale/wrong/valid receipts; invalidation; replay idempotency; en/zh/ja; keyboard; pause; reduced motion; 320px; print; lifecycle.');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

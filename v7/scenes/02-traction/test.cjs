const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
  try {
    const context=await browser.newContext({offline:true,viewport:{width:1440,height:1100}});
    const page=await context.newPage();
    const errors=[],requests=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url())) requests.push(r.url());});
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    const data=()=>page.locator('#brief .edition-data').textContent().then(JSON.parse);
    const equalEditions=async()=>assert.equal(await page.locator('#brief .edition-data').textContent(),await page.locator('#diligence .edition-data').textContent());
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.equal((await data()).periods[2].total,null);
    assert.equal((await data()).accounts,null);
    for(const [lang,title] of [['zh','先看经营基础'],['ja','予測の前に'],['en','Business foundation']]) {
      await page.locator(`[data-lang="${lang}"]`).click();
      assert((await page.locator('h1').textContent()).includes(title));
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert(!(await page.locator('main').textContent()).includes('undefined'));
    }
    // Enable and revoke with native keyboard controls, preserving focus after render.
    await page.locator('#example').focus(); await page.keyboard.press('Space');
    assert.equal(await page.locator('#example').evaluate(e=>e===document.activeElement),true);
    let s=await data();
    assert.deepEqual(s.periods.map(x=>x.total),[21,32,43]);
    assert.deepEqual([s.accounts,s.projects,s.sites],[5,6,5]);
    for(const p of s.periods)assert.equal(p.total,p.recurring+p.initial);
    await page.locator('#scope').selectOption('related');
    s=await data(); assert.deepEqual([s.accounts,s.projects,s.sites],[1,3,2]);
    assert.equal(s.periods[2].total,27);
    await page.locator('#scope').selectOption('independent');
    s=await data(); assert.equal(s.accounts,1);assert.equal(s.records[0].id,'B');assert.equal(s.periods[2].total,16);
    for(const stage of ['deploying','pilot','partner']) {
      await page.locator('#scope').selectOption(stage); s=await data();
      assert.equal(s.accounts,1);assert.equal(s.records[0].stage,stage);assert.equal(s.periods[2].total,0);
    }
    await page.locator('#scope').selectOption('all');
    const rev=(await data()).revision;
    await page.locator('#permit').focus();await page.keyboard.press('Space');
    s=await data();assert(s.revision>rev);assert.deepEqual(s.periods.map(p=>p.total),[8,12,16]);
    assert.deepEqual([s.accounts,s.projects,s.sites],[4,3,3]);assert(!s.records.some(r=>r.id==='A'));
    await equalEditions();assert.equal(JSON.parse(await page.locator('#output').textContent()).records.some(r=>r.id==='A'),false);
    for(const lang of ['zh','ja','en']){await page.locator(`[data-lang="${lang}"]`).click(); await equalEditions();assert(!(await data()).records.some(r=>r.id==='A'));}
    await page.locator('#scope').selectOption('related');assert.equal((await data()).accounts,0);assert.equal((await data()).periods[2].total,0);
    await page.locator('#scope').selectOption('all');
    await page.locator('#play').click();assert.equal(await page.locator('#play').textContent(),'Pause');
    const firstStep=await page.locator('.active-step').textContent();
    await page.waitForFunction(first=>document.querySelector('.active-step').textContent!==first,firstStep,{timeout:8000});
    await page.locator('#play').click();const paused=await page.locator('.active-step').textContent();
    await page.waitForTimeout(3100);assert.equal(await page.locator('.active-step').textContent(),paused);
    await page.locator('#next').click();assert.notEqual(await page.locator('.active-step').textContent(),paused);
    await page.locator('#replay').click();assert.equal(await page.locator('.active-step').textContent(),firstStep);
    await page.locator('#play').click();await page.locator('#scope').selectOption('pilot');assert.equal(await page.locator('#play').textContent(),'Play');
    await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.getElementById('play').disabled);assert.equal(await page.locator('#play').isDisabled(),true);
    await page.locator('#next').click();assert.notEqual(await page.locator('.active-step').textContent(),firstStep);
    await page.locator('#replay').click();
    await page.emulateMedia({media:'print'});
    assert.equal(await page.locator('.controls').isVisible(),false);assert.equal(await page.locator('#brief').isVisible(),true);assert.equal(await page.locator('#diligence').isVisible(),true);
    await equalEditions();
    if(process.env.ARTIFACT_DIR){fs.mkdirSync(process.env.ARTIFACT_DIR,{recursive:true});await page.pdf({path:path.join(process.env.ARTIFACT_DIR,'traction-print.pdf'),format:'A4',printBackground:true});}
    await page.emulateMedia({media:'screen'});
    await page.setViewportSize({width:390,height:844});
    for(const lang of ['en','zh','ja']) {
      await page.locator(`[data-lang="${lang}"]`).click();
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await page.locator('[data-lang="en"]').click();await page.locator('#scope').selectOption('all');
    await page.setViewportSize({width:1440,height:1100});
    if(process.env.ARTIFACT_DIR)await page.screenshot({path:path.join(process.env.ARTIFACT_DIR,'traction.png'),fullPage:true});
    await page.locator('#example').uncheck();s=await data();assert.equal(s.periods[2].total,null);assert.equal(s.records.length,0);await equalEditions();
    assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
    for(const name of fs.readdirSync(__dirname).filter(n=>/\.(html|js|css|md)$/.test(n))) {
      const text=fs.readFileSync(path.join(__dirname,name),'utf8');
      assert(!/\$\s*\d|\b\d+\.\d{2}\s*(?:M|million|百万)|\/Users\/|https?:\/\//i.test(text),`Unexpected non-public content in ${name}`);
    }
    console.log('PASS: offline Chrome; three languages; keyboard; period arithmetic; account scopes and deduplication; withdrawal in both editions and JSON; pause/replay/step; reduced motion; mobile; print; public-content scan.');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

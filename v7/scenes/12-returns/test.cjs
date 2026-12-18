const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const model = require('./returns.js');
const round = require('./upstream-round.js');
async function run() {
  assert.deepEqual([3,5,10].map(multiple=>model.calculate({multiple}).equityHundredMillion),['18.90','31.50','63.00']);
  assert.deepEqual([3,5,10].map(multiple=>model.calculate({multiple,diluted:true}).equityHundredMillion),['21.94','36.56','73.13']);
  assert.equal(model.calculate({multiple:10,diluted:true}).equityUSD,7312500000);
  assert.equal(model.calculate().ownership.value,30/630);
  assert.equal(model.calculate({multiple:0.5}).proceedsUSD,15000000);
  assert.equal(model.calculate({multiple:0.5,round:round.calculateRound(10,3)}).proceedsUSD,1.5);
  assert.equal(model.calculate({years:8}).equityUSD,3150000000);
  assert.equal((model.calculate().grossAnnualized*100).toFixed(1),'38.0');
  assert.equal((model.calculate({years:8}).grossAnnualized*100).toFixed(1),'22.3');
  assert.equal(model.calculate({round:round.calculateRound(300000000,30000000)}).equityUSD,1650000000);
  assert.throws(()=>model.calculate({multiple:2}),RangeError);
  const browser = await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const context = await browser.newContext({offline:true,viewport:{width:1440,height:1100}});
    const page = await context.newPage(), errors=[], network=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url());});
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.equal(await page.locator('#equity').innerText(),'USD 3.15bn');
    assert.equal(await page.locator('#stake').innerText(),'4.76%');
    for(const language of ['en','zh','ja']) {
      await page.locator('#language').selectOption(language);
      for(const edition of ['brief','full']) {
        await page.locator('#edition').selectOption(edition);
        for(const multiple of model.multiples) for(const diluted of [false,true]) for(const years of [5,8]) {
          await page.locator('#multiple').selectOption(String(multiple));
          await page.locator('#capital').selectOption(diluted?'diluted':'base');
          await page.locator('#years').selectOption(String(years));
          const r=model.calculate({multiple,diluted,years});
          assert.equal(await page.locator('#equity').innerText(),language==='zh'?`${r.equityHundredMillion} 亿美元`:`USD ${r.equityBillion}bn`);
          assert.equal(await page.locator('#stake').innerText(),`${(r.ownership.value*100).toFixed(2)}%`);
          assert.equal(await page.locator('#annualized').innerText(),`${(r.grossAnnualized*100).toFixed(1)}%`);
          assert.ok((await page.locator('#active-scenario').innerText()).includes(`${multiple}×`));
        }
        await page.locator('#reset').click();
        assert.equal(await page.locator('#multiple').inputValue(),'5');
        assert.equal(await page.locator('#capital').inputValue(),'base');
        assert.equal(await page.locator('#years').inputValue(),'5');
        assert.equal(await page.locator('#annualized').innerText(),'38.0%');
        assert.equal(await page.locator('#equity').innerText(),language==='zh'?'31.50 亿美元':'USD 3.15bn');
        assert.equal(await page.locator('.detail').first().isVisible(),edition==='full');
      }
      const expected = {en:'What must an exit be worth?',zh:'退出多大，才能达到目标回报？',ja:'目標リターンに必要な売却価値は？'};
      assert.equal(await page.locator('h1').innerText(),expected[language]);
      await page.locator('#edition').selectOption('brief');
      await page.emulateMedia({media:'print'});
      assert.equal(await page.locator('.detail').first().isVisible(),true);
      assert.equal(await page.locator('.controls').first().isVisible(),false);
      assert.equal(await page.locator('#active-scenario').isVisible(),true);
      assert.equal(await page.locator('.warning').isVisible(),true);
      assert.equal(await page.locator('#comparison tr').count(),4);
      if(process.env.RETURNS_ARTIFACTS) {
        fs.mkdirSync(process.env.RETURNS_ARTIFACTS,{recursive:true});
        await page.pdf({path:path.join(process.env.RETURNS_ARTIFACTS,`returns-${language}.pdf`),format:'A4',printBackground:true});
      }
      await page.emulateMedia({media:'screen'});
      await page.setViewportSize({width:375,height:812});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await page.locator('#edition').selectOption('full');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await page.setViewportSize({width:1440,height:1100});
    }
    await page.locator('#language').selectOption('en');
    await page.locator('#next').focus();await page.keyboard.press('Enter');
    assert.match(await page.locator('#step-status').innerText(),/2 \/ 4/);
    await page.keyboard.press('ArrowRight');assert.match(await page.locator('#step-status').innerText(),/3 \/ 4/);
    await page.keyboard.press('ArrowLeft');assert.match(await page.locator('#step-status').innerText(),/2 \/ 4/);
    await page.locator('#replay').focus();await page.keyboard.press('Space');
    assert.match(await page.locator('#step-status').innerText(),/1 \/ 4/);
    await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'previous');
    await page.locator('#play').click();await page.waitForTimeout(2650);
    assert.match(await page.locator('#step-status').innerText(),/2 \/ 4/);
    await page.locator('#pause').click();await page.waitForTimeout(2650);
    assert.match(await page.locator('#step-status').innerText(),/2 \/ 4/);
    await page.locator('#replay').click();assert.match(await page.locator('#step-status').innerText(),/1 \/ 4/);
    await page.locator('#play').click();await page.locator('#capital').selectOption('diluted');await page.waitForTimeout(2650);
    assert.match(await page.locator('#step-status').innerText(),/1 \/ 4/);
    assert.match(await page.locator('#revision').innerText(),/previous results are invalid/);
    await page.locator('#play').click();await page.waitForTimeout(7700);
    assert.match(await page.locator('#step-status').innerText(),/4 \/ 4/);
    assert.equal(await page.locator('#play').getAttribute('aria-pressed'),'false');
    await page.locator('#reset').click();await page.locator('#play').click();
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>document.getElementById('play').disabled);
    assert.equal(await page.locator('#play').isDisabled(),true);
    assert.match(await page.locator('#motion-note').innerText(),/automatic playback disabled/);
    await page.waitForTimeout(2650);assert.match(await page.locator('#step-status').innerText(),/1 \/ 4/);
    await page.locator('#next').click();assert.match(await page.locator('#step-status').innerText(),/2 \/ 4/);
    if(process.env.RETURNS_ARTIFACTS) await page.screenshot({path:path.join(process.env.RETURNS_ARTIFACTS,'returns-desktop.png'),fullPage:true});
    assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
    console.log('PASS: exact model and decimal rounding; 96 rendered scenarios across EN/ZH/JA and both editions; reset; offline file; keyboard; timed play/pause/replay/stop; invalidation; reduced motion; print; mobile overflow.');
  } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});

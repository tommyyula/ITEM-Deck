const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const model=require('./reverse.js');
const scale=require('./upstream-scale.js');
const returns=require('./returns.js');
const copy=require('./content.js');
const d=model.defaults;
const base=model.compute();
assert.equal(base.enterpriseUSD,3150000000);
assert.equal(base.annualAccountUSD,36000);
assert.deepEqual(base.revenue,{revenueUSD:630000000,profitUSD:null,sites:52500,accounts:17500,gap:52492});
assert.deepEqual(base.profit,{revenueUSD:787500000,profitUSD:157500000,sites:65625,accounts:21875,gap:65617});
assert.deepEqual(base.delivery,scale.compute(scale.defaults).exit);
assert.equal(model.compute({...d,debt:100}).enterpriseUSD,3250000000);
assert.equal(model.compute({...d,cash:100}).enterpriseUSD,3050000000);
assert.equal(model.compute({...d,debt:100,cash:40}).enterpriseUSD,3210000000);
assert.deepEqual(model.compute({...d,years:8}).revenue,base.revenue);
assert.deepEqual(model.compute({...d,years:8}).profit,base.profit);
assert.equal(model.compute({...d,diluted:true}).exit.equityUSD,3656250000);
assert.equal(model.compute({...d,diluted:true}).revenue.sites,60938);
assert.equal(model.compute({...d,diluted:true}).revenue.accounts,20313);
assert.equal(model.compute({...d,price:0}).revenue.sites,null);
assert.equal(model.compute({...d,sites:0}).revenue.accounts,null);
assert.equal(model.compute({...d,margin:0}).profit,null);
assert.equal(model.compute({...d,margin:0}).requiredProfitUSD,157500000);
assert.equal(model.compute({...d,revenueMultiple:0}).revenue,null);
assert.equal(model.compute({...d,profitMultiple:0}).profit,null);
assert.equal(model.compute({...d,cash:3150}).revenue,null);
assert.equal(model.compute({...d,hours:0}).revenue.gap,52500);
assert.equal(model.compute({...d,bAccepted:0}).delivery.deliverableSitesPerYear,0);
assert.equal(model.compute({...d,accounts:1}).delivery.deliverableSitesPerYear,3);
assert.equal(model.compute({...d,bHours:240}).delivery.capacitySitesPerYear,2);
assert.equal(model.compute({...d,price:1e-300}).revenue.sites,null);
assert.equal(model.compute({...d,profitMultiple:1e-320}).requiredProfitUSD,null);
for(const p of [{price:NaN},{debt:-1},{sites:1.5},{bHours:0},{margin:101},{bAccepted:2},{multiple:2},{diluted:'true'}])assert.equal(model.compute({...d,...p}),null);
console.log('Model assertions passed');
async function run(){
  const {chromium}=require('playwright');
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  const artifacts=process.env.REVERSE_ARTIFACTS;
  if(artifacts)fs.mkdirSync(artifacts,{recursive:true});
  try{
    const context=await browser.newContext({offline:true,viewport:{width:1440,height:1100}});
    const page=await context.newPage(), errors=[],network=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url());});
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    const num=(n,lang)=>new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(n);
    async function check(lang,p){
      const r=model.compute(p);
      assert.equal(await page.locator('#ev').innerText(),num(r.enterpriseUSD,lang));
      assert.equal(await page.locator('#equity').innerText(),num(returns.calculate(p).equityUSD,lang));
      for(const key of ['revenue','profit'])for(const prop of ['sites','accounts','gap'])assert.equal(await page.locator(`#${key}-${prop}`).innerText(),r[key]?.[prop]==null?copy[lang].pending:num(r[key][prop],lang));
    }
    for(const lang of ['en','zh','ja']){
      await page.locator('#language').selectOption(lang);
      assert.equal(await page.locator('h1').innerText(),copy[lang].title);
      for(const edition of ['full','brief']){
        await page.locator('#edition').selectOption(edition);
        for(const multiple of [0.5,3,5,10])for(const diluted of [false,true])for(const years of [5,8]){
          await page.locator('#multiple').selectOption(String(multiple));
          await page.locator('#diluted').selectOption(String(diluted));
          await page.locator('#years').selectOption(String(years));
          await check(lang,{...d,multiple,diluted,years});
        }
        await page.locator('#reset').click();
        await check(lang,d);
      }
      await page.locator('#price').fill('0');
      assert.equal(await page.locator('#revenue-sites').innerText(),copy[lang].pending);
      await page.locator('#price').fill('12000');
      await page.locator('#debt').fill('100');await check(lang,{...d,debt:100});
      await page.locator('#cash').fill('40');await check(lang,{...d,debt:100,cash:40});
      await page.locator('#reset').click();
      await page.emulateMedia({media:'print'});
      assert.ok(await page.locator('[data-copy="rights"]').isVisible());
      assert.ok(await page.locator('[data-copy="capacityNote"]').isVisible());
      assert.equal(await page.locator('.playback').isVisible(),false);
      if(artifacts)await page.pdf({path:path.join(artifacts,`${lang}.pdf`),format:'A4',printBackground:true,margin:{top:'12mm',bottom:'12mm',left:'12mm',right:'12mm'}});
      await page.emulateMedia({media:'screen'});
    }
    await page.locator('#language').selectOption('en');
    await page.locator('#edition').selectOption('full');
    await page.locator('#bHours').fill('240');assert.equal(await page.locator('#capacity').innerText(),'2');assert.equal(await page.locator('#revenue-gap').innerText(),'52,498');
    await page.locator('#reset').click();
    await page.locator('#hours').fill('120');assert.equal(await page.locator('#deliverable').innerText(),'2');
    await page.locator('#hours').fill('0');assert.equal(await page.locator('#deliverable').innerText(),'0');
    await page.locator('#reset').click();
    await page.locator('#sites').fill('0');assert.equal(await page.locator('#revenue-accounts').innerText(),copy.en.pending);
    await page.locator('#reset').click();
    await page.locator('#diluted').selectOption('true');assert.equal(await page.locator('#revenue-sites').innerText(),'60,938');assert.equal(await page.locator('#revenue-accounts').innerText(),'20,313');
    await page.locator('#years').selectOption('8');assert.equal(await page.locator('#revenue-sites').innerText(),'60,938');
    await page.locator('#reset').click();
    await page.locator('#revenueMultiple').fill('0');assert.equal(await page.locator('#revenue-revenue').innerText(),copy.en.pending);
    await page.locator('#reset').click();
    await page.locator('#margin').fill('0');assert.equal(await page.locator('#profit-revenue').innerText(),copy.en.pending);assert.equal(await page.locator('#profit-ebit').innerText(),'157,500,000');
    await page.locator('#reset').click();
    await page.locator('#bAccepted').fill('0');assert.equal(await page.locator('#deliverable').innerText(),'0');assert.equal(await page.locator('#revenue-gap').innerText(),'52,500');
    await page.locator('#reset').click();
    await page.locator('#cash').fill('4000');assert.equal(await page.locator('#profit-sites').innerText(),copy.en.pending);
    await page.locator('#cash').fill('');assert.equal(await page.locator('#ev').innerText(),copy.en.pending);assert.equal(await page.locator('#revenue-gap').innerText(),copy.en.pending);
    await page.locator('#reset').click();
    await page.locator('#next').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#step').innerText(),'Step 2 / 4');
    await page.locator('#replay').focus();await page.keyboard.press('Space');assert.equal(await page.locator('#step').innerText(),'Step 1 / 4');
    await page.locator('#price').focus();await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'sites');
    await page.locator('h1').click();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#step').innerText(),'Step 2 / 4');
    await page.locator('#replay').click();await page.locator('#play').click();await page.waitForFunction(()=>document.querySelector('#step').textContent==='Step 2 / 4');
    await page.locator('#pause').click();await page.waitForTimeout(2700);assert.equal(await page.locator('#step').innerText(),'Step 2 / 4');
    await page.locator('#play').click();await page.locator('#debt').fill('10');await page.waitForTimeout(2700);assert.equal(await page.locator('#step').innerText(),'Step 1 / 4');assert.ok((await page.locator('#notice').innerText()).includes('invalidated'));
    await page.locator('#play').click();await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('#play').disabled&&document.querySelector('#motion').textContent.length>0);
    await page.waitForTimeout(2700);assert.equal(await page.locator('#step').innerText(),'Step 1 / 4');
    await page.locator('#next').click();assert.equal(await page.locator('#step').innerText(),'Step 2 / 4');
    await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForFunction(()=>!document.querySelector('#play').disabled);
    await page.locator('#replay').click();await page.locator('#play').click();await page.waitForFunction(()=>document.querySelector('#step').textContent==='Step 4 / 4',{},{timeout:10000});assert.ok(await page.locator('#pause').isDisabled());
    await page.locator('#reset').click();
    if(artifacts)await page.screenshot({path:path.join(artifacts,'desktop.png'),fullPage:true});
    await page.setViewportSize({width:375,height:900});
    for(const lang of ['en','zh','ja']){await page.locator('#language').selectOption(lang);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
    if(artifacts)await page.screenshot({path:path.join(artifacts,'mobile-ja.png'),fullPage:true});
    assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
    console.log('Offline Chrome: 96 language/edition/return scenarios, debt/cash/zero/invalid states, keyboard, playback, reduced motion, print and mobile passed; no HTTP requests or browser errors.');
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});

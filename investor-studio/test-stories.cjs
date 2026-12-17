// Run with Node 22, Playwright and Chrome. --source checks the editable HTML.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');

const source=process.argv.includes('--source');
const editions={
  brief:['index.html','item-ai-investor-brief-v7',20],
  full:['full.html','item-ai-investor-v7',33]
};
const langs=['en','zh','ja'];
const viewport={width:1440,height:810};
async function open(browser,name,reducedMotion){
  const [entry,dir]=editions[name];
  const file=pathToFileURL(source?path.resolve(__dirname,entry):path.resolve(__dirname,'..',dir,'index.html'));
  const page=await browser.newPage({offline:true,viewport,reducedMotion});
  const errors=[];
  page.setDefaultTimeout(5500);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/i.test(r.url()))errors.push(r.url())});
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,300))});
  await page.goto(file.href);
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  return {page,errors};
}

// Exercise the visible controls in the browser. Await each native dialog close event
// before opening the next viewer so focus restoration has actually completed.
async function walk({name,language,moving,size}){
  const ids=Array.from(document.querySelectorAll('section.slide'),el=>el.dataset.id);
  const story=document.getElementById('story');
  const find=sel=>story.querySelector(sel);
  const data={},bad=/undefined|\bNaN\b|\[object Object\]|\bDRAFT\b|&(?:amp|lt|gt|quot|#39);|<\/?(?:b|i|span|br|strong)\b|\uFFFD/i;
  let id='',step=0;
  const check=(condition,msg)=>{
    if(!condition)throw new Error([name,language,id,'step '+(step+1),msg].join(' / '));
  };
  const onScreen=el=>{
    const r=el.getBoundingClientRect();
    return r.width>0&&r.height>0&&r.top>=-1&&r.left>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1;
  };
  check(new Set(ids).size===size&&ids.length===size,'unexpected or duplicate slide IDs');
  check(document.documentElement.lang===language,'wrong language');
  // These pages explain the case directly on the slide rather than in a modal.
  const inline=['problem','release','architecture','yard','gate','arn','recovery','land','model'];
  check(inline.every(k=>ids.includes(k)&&playSteps[k]>1)&&Object.keys(playSteps).length===inline.length,'inline scene list changed');
  check(ids[0]==='cover','expected the original cover first');
  for(id of ids){
    if(id==='cover'||inline.includes(id)){
      check(!document.querySelector('section[data-id="'+id+'"] [data-film]'),'unexpected modal launch on inline scene');
      continue;
    }
    DECK.goId(id);
    step=0;
    const slide=document.querySelector('section.slide.on');
    const launch=Array.from(slide.querySelectorAll('[data-film]')).filter(el=>el.offsetWidth);
    check(launch.length===1&&launch[0].dataset.film===id&&onScreen(launch[0]),'missing or clipped launch control');
    const start=launch[0];
    start.click();
    check(story.open&&find('.film-copy'),'viewer did not open');
    const buttons=[...story.querySelectorAll('.film-step')];
    check(buttons.length>=3,'expected at least three states');
    const play=find('[data-op=play]');
    check(play.textContent.trim()===(moving?{en:'Pause',zh:'暂停',ja:'一時停止'}:{en:'Play',zh:'播放',ja:'再生'})[language],'wrong autoplay state');
    const descriptions=[],images=new Set();
    for(const button of buttons){
      button.click();
      const svg=find('.film-art svg'),title=find('.film-copy h3').textContent,desc=find('.film-copy p').textContent;
      check(find('.film-step[aria-current=step]')===button,'timeline selection did not follow click');
      check(find('[data-op=prev]').disabled===(step===0)&&find('[data-op=next]').disabled===(step===buttons.length-1),'wrong endpoint controls');
      check(title&&title===button.querySelector('span').textContent&&desc.trim(),'missing or mismatched explanation');
      check(find('#filmTitle').textContent.trim()&&find('.film-top b').textContent.trim(),'missing topic or evidence label');
      check(!bad.test(story.innerText),'unresolved text, template or HTML entity');
      check(svg&&svg.getAttribute('aria-label')===title&&svg.childElementCount,'invalid diagram or escaped label');
      check(onScreen(svg)&&onScreen(find('.film-copy p'))&&onScreen(button)&&onScreen(play),'content outside the viewport');
      const effects=svg.getAnimations({subtree:true}).filter(a=>a.effect.getComputedTiming().duration>0);
      check(moving?effects.length>0:effects.length===0,moving?'diagram has no animation':'animation in reduced motion mode');
      images.add(svg.innerHTML);
      descriptions.push(desc);
      step++;
    }
    check(images.size===buttons.length&&new Set(descriptions).size===buttons.length,'repeated diagram or narrative');
    find('[data-op=ref]').click();
    const sources=find('.film-ref .sources');
    check(sources&&sources.offsetWidth&&sources.textContent.trim()&&!bad.test(find('.film-ref').innerText),'missing source context');
    find('[data-op=ref]').click();
    await new Promise(resolve=>{
      story.addEventListener('close',resolve,{once:true});
      find('[data-op=close]').click();
    });
    check(!story.open&&document.activeElement===start&&document.querySelector('.slide.on')===slide,'lost originating slide or focus');
    data[id]=descriptions;
  }
  check(Object.keys(data).length===size-inline.length-1,'incomplete supplementary story coverage');
  return data;
}

async function survey(browser,name){
  const {page,errors}=await open(browser,name,'reduce');
  try{
    const snapshots={};
    for(const language of langs){
      await page.locator('[data-lang="'+language+'"]').click();
      snapshots[language]=await page.evaluate(walk,{name,language,moving:false,size:editions[name][2]});
    }
    for(const id in snapshots.en){
      const counts=langs.map(l=>snapshots[l][id].length);
      assert.equal(new Set(counts).size,1,name+' '+id+' length differs by language');
      for(let i=0;i<counts[0];i++){
        assert.equal(new Set(langs.map(l=>snapshots[l][id][i])).size,3,name+' '+id+' untranslated explanation '+i);
      }
    }
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.locator('[data-lang=en]').click();
    const motion=await page.evaluate(walk,{name,language:'en',moving:true,size:editions[name][2]});
    assert.deepEqual(motion,snapshots.en);
    assert.deepEqual(errors,[]);
    console.log(name,Object.keys(motion).length,'stories,',Object.values(motion).flat().length,'animated states. All timeline steps and sources passed in EN, ZH and JA.');
    await page.emulateMedia({reducedMotion:'reduce'});
    for(const [li,l] of langs.entries()){
      await page.goto(pathToFileURL(source?path.resolve(__dirname,editions[name][0]):path.resolve(__dirname,'..',editions[name][1],'index.html')).href+'?lang='+l+'#release');
      const toggle=page.locator('.on [data-act=test]');
      assert.ok(await page.locator('.on .cc-scene').isVisible());
      await toggle.click();
      const choose=(key,n)=>page.locator('.on [data-key="'+key+'"][data-i="'+n+'"]').click();
      assert.match(await page.locator('.on .stack').innerText(),/1,000/);
      await choose('paid',1);
      const verdict=()=>page.locator('.on h3').innerText();
      const success=['Release verified','已核验放行','許可を確認'][li];
      for(const [n,msg] of [[2,['expired','已过期','期限切れ'][li]],[3,['another order','另一订单','別の注文'][li]]]){
        await choose('ack',1);
        assert.equal(await verdict(),success);
        await choose('ack',n);
        assert.notEqual(await verdict(),success);
        assert.ok((await page.locator('.on .stack p').innerText()).includes(msg));
        const fit=await page.evaluate(()=>document.querySelector('.on .receipt-check').getBoundingClientRect().bottom<document.querySelector('.on .outcome').getBoundingClientRect().top);
        assert.ok(fit,'Receipt controls touch the source note');
      }
      for(const [key,bad,good] of [['ready',0,1],['permit',0,1],['hold',1,0],['verified',0,1],['verified',2,1],['time',0,1],['paid',0,1]]){
        await choose('ack',1);
        assert.equal(await verdict(),success);
        await choose(key,bad);
        assert.equal(await page.locator('.on [data-key=ack]').count(),0,key+' invalid input still accepted receipts');
        await choose(key,good);
        assert.equal(await page.locator('.on [data-key=ack][aria-pressed=true]').getAttribute('data-i'),'0',key+' restored an obsolete receipt');
      }
      await toggle.click();
      assert.ok(await page.locator('.on .cc-scene').isVisible());
      assert.equal(await page.locator('.on [data-key=paid]').count(),0);
      const visit=id=>page.evaluate(k=>DECK.goId(k),id);
      const read=()=>page.locator('section.on').innerText();
      await visit('activation');
      assert.match(await read(),/25\.2M/);
      await choose('mnPace',3);
      assert.match(await read(),/88\.2%/);
      await visit('returns');
      assert.match(await read(),/3\.15B/);
      await choose('mnDil',1);
      assert.match(await read(),/3\.656B/);
      await choose('mnYears',1);
      assert.match(await read(),/22\.3%/);
      await page.locator('[data-lang="'+langs[(li+1)%3]+'"]').click();
      assert.match(await read(),/3\.656B/);
      await page.locator('[data-lang="'+l+'"]').click();
      if(name==='full'){
        await visit('reverse');
        assert.equal(await page.locator('.on [data-key=mnDil][aria-pressed=true]').getAttribute('data-i'),'1');
        await choose('mnDil',0);
        await choose('mnNet',2);
        assert.match(await read(),/3,223/);
        await visit('returns');
        assert.match(await read(),/3\.15B/);
      }
    }
    assert.deepEqual(errors,[]);
    console.log(name,'release sandbox rejected expired and mismatched receipts, reset stale confirmations and verified finance calculations in EN, ZH and JA.');
    return snapshots;
  }finally{await page.close()}
}

async function controls(browser,name){
  const {page,errors}=await open(browser,name,'no-preference');
  try{
    const op=key=>page.locator('#story [data-op="'+key+'"]');
    const current=()=>page.locator('#story [aria-current=step]').getAttribute('data-i');
    const key=k=>page.keyboard.press(k);
    await page.evaluate(()=>DECK.goId('audit'));
    await key('e');
    assert.equal(await current(),'0');
    assert.equal((await op('play').textContent()).trim(),'Pause');
    await page.waitForFunction(()=>document.querySelector('#story [aria-current=step] i').getAnimations()[0]?.currentTime>90);
    await key('Space');
    assert.equal((await op('play').textContent()).trim(),'Play');
    const elapsed=()=>page.locator('#story [aria-current=step] i').evaluate(el=>el.getAnimations()[0].currentTime);
    // Chrome processes pause on the next animation frame, which may be deferred under load.
    const paused=await page.locator('#story [aria-current=step] i').evaluate(async el=>{
      const a=el.getAnimations()[0];
      await a.ready;
      return {state:a.playState,time:a.currentTime};
    });
    assert.equal(paused.state,'paused');
    assert.ok(Number.isFinite(paused.time)&&paused.time>0);
    await page.waitForTimeout(500);
    assert.equal(await elapsed(),paused.time,'paused timeline advanced');
    await op('play').click();
    await page.waitForSelector('#story [aria-current=step][data-i="1"]',{timeout:21000});
    await op('play').click();
    assert.equal(await current(),'1');
    await key('ArrowLeft');
    assert.equal(await current(),'0');
    await key('ArrowRight');
    assert.equal(await current(),'1');
    await key('End');
    const last=String(await page.locator('#story .film-step').count()-1);
    assert.equal(await current(),last);
    await op('restart').click();
    assert.equal(await current(),'0');
    assert.equal((await op('play').textContent()).trim(),'Pause');
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>document.querySelector('#story [data-op=play]').textContent.trim()==='Play');
    await key('n');
    assert.ok(await page.locator('#story .film-ref').isVisible());
    await key('n');
    await key('Escape');
    await page.waitForFunction(()=>!document.querySelector('#story').open&&document.activeElement.dataset.film==='audit');
    assert.equal(await page.locator('section.on').getAttribute('data-id'),'audit');
    await page.setViewportSize({width:390,height:844});
    await page.locator('.on [data-film=audit]:visible').click();
    await op('next').click();
    assert.equal(await current(),'1');
    await op('prev').click();
    assert.equal(await current(),'0');
    await page.locator('#story .film-art svg').click();
    assert.ok(await page.locator('#story .film-art').evaluate(e=>e.scrollWidth>e.clientWidth),'portrait zoom did not expand');
    await op('close').click();
    assert.equal(await page.locator('section.on').getAttribute('data-id'),'audit');
    assert.deepEqual(errors,[]);
    console.log(name,'real-time advance, pause, restart, keyboard, motion preference and portrait zoom passed.');
  }finally{await page.close()}
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const [brief,full]=await Promise.all([survey(browser,'brief'),survey(browser,'full'),controls(browser,'brief'),controls(browser,'full')]);
    for(const lang of langs)for(const id in brief[lang]){
      if(id!=='end')assert.deepEqual(brief[lang][id],full[lang][id],'Shared story mismatch '+id+' '+lang);
    }
    console.log('Shared story explanations agree. No network requests or browser errors.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

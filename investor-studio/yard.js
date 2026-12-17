/** Axonometric reconstruction. Coordinates describe the example, not a surveyed site. */
function yardArt(step, lang, departed) {
  const word = (en, zh, ja) => ({zh, ja}[lang] || en)
  const exit = step > 0
  const moving = step === 1
  const together = exit && departed
  const gate = word('Exit camera','出口摄像头','出口カメラ')
  const cab = word('Tractor','车头','トラクター')
  const body = word('Trailer','货柜','トレーラー')
  const desc = !exit ? word('Tractor and trailer together in the yard','车头与货柜在场内相连','構内でトラクターとトレーラーが連結中')
    : departed ? word('Both vehicles leave together','车头和货柜一同出场','連結したまま両方が退場')
    : word('Only the tractor leaves. The trailer stays in the yard.','车头单独离场，货柜留在场内。','トラクターだけが退場し、トレーラーは構内に残る。')
  const pt = (x,y,z=0) => [+(162+x-y).toFixed(2), +(214+x*.34+y*.50-z).toFixed(2)]
  const c = name => name==='none' ? name : 'var(--'+name+')'
  const face = (vertices, tone, stroke='line-2', w=1.2, extra='') =>
    '<path d="M'+vertices.map(v=>pt(...v).join(',')).join('L')+(tone==='none'?'':'Z')+'" fill="'+c(tone)+'" stroke="'+c(stroke)+'" stroke-width="'+w+'" '+extra+'/>'
  const line = (a,b,tone='line-2',w=1.2,opt='') => face([a,b],'none',tone,w,opt)
  const rect = (x,y,z,a,b,tone,stroke='none',w=1) =>
    face([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],tone,stroke,w)
  const box = (x,y,z,a,b,h,side='fill',front='fill-2',top='paper',stroke='line-2',w=1.2) =>
    face([[x,y+b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x,y+b,z+h]],side,stroke,w)+
    face([[x+a,y,z],[x+a,y+b,z],[x+a,y+b,z+h],[x+a,y,z+h]],front,stroke,w)+
    rect(x,y,z+h,a,b,top,stroke,w)
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
  const wheel = (x,y) => {
    const p = pt(x,y,13.5)
    return '<g transform="translate('+p+') matrix(1 .34 0 1 0 0)" stroke="none">'+
      '<circle cx="6" cy="-4.8" r="13" fill="var(--ink-3)"/><path d="M-9 -9L-3 -14A13 13 0 0 1 15 4L9 9Z" fill="var(--ink-3)"/>'+
      '<circle r="13" fill="var(--ink-2)"/><circle r="7.6" fill="var(--fill-2)"/><circle r="3.3" fill="var(--ink-3)"/>'+
      repeat(6,i=>'<circle cy="-5.6" r=".85" transform="rotate('+60*i+')" fill="var(--ink-3)"/>')+'</g>'
  }
  const yard = box(-31,-111,-11,686,222,11,'fill-2','fill','panel')+
    rect(-31,-68,.2,686,136,'fill')+
    repeat(13,i=>line([1+i*52,-110],[1+i*52,-71],'line'))+
    repeat(13,i=>line([1+i*52,110],[1+i*52,71],'line'))+
    [-68,68].map(y=>line([-30,y],[655,y],'line-2',1.4)).join('')+
    [-46,46].map(y=>line([-30,y],[655,y],'line-2',2.5,'stroke-dasharray="32 20"')).join('')+
    repeat(7,i=>rect(290+i*10,-65,0,4,130,'paper'))+
    box(-26,-104,0,675,10,4)+box(-26,94,0,675,10,4)+
    repeat(14,i=>line([0+i*48,94,4],[0+i*48,104,4],'line-2',1))+
    [40,390].map(x=>[8,21,34].map(off=>face([[x+off,-18],[x+off+13,0],[x+off,18]],'none','brand-ink',3)).join('')).join('')+
    line([238,0],[626,0],'brand-ink',1.6,'stroke-dasharray="7 10" opacity=".45"')
  const post = (u,v) =>
    box(u-4,v-4,0,8,8,24,'fill-2','fill','paper','ink-3',.8)+
    box(u-4,v-4,14,8,8,6,'brand','brand-ink','brand-ink','none')
  const mast = box(306,-91,0,36,20,8)+box(318,-85,8,12,12,164,'fill','fill-2','paper','ink-3',1)+
    box(315,-89,167,18,135,12,'fill','fill-2','paper','ink-3',1)+
    box(318,-11,162,12,12,5)+box(315,-19,144,21,27,18,'brand-50','brand-100','brand-50','brand-ink',1.5)+
    '<ellipse cx="503" cy="175" rx="5" ry="4" transform="rotate(-24 503 175)" fill="var(--brand-ink)"/>'+
    face([[325,-5,144],[324,-50],[324,50]],'brand-ink','none',0,'opacity=".07"')+
    line([324,-66],[324,66],'brand-ink',2.3)+post(282,-76)+post(368,-76)
  const trailerShade = rect(-2,-36,0,202,75,'line')
  const trailer = wheel(20,-19)+wheel(49,-19)+
    box(3,-30,17,129,60,14,'fill-2','line','paper','ink-3',.9)+
    wheel(20,32)+wheel(49,32)+
    [-23,23].map(y=>box(128,y-3,exit&&!together?1:13,6,6,exit&&!together?31:19,'ink-3','ink-2','ink-3','none')+
      box(124,y-6,exit&&!together?0:12,14,12,3,'ink-3','ink-2','ink-3','none')).join('')+
    box(0,-33,32,193,66,81,'paper','fill','panel','ink-3',1.3)+
    repeat(21,i=>line([7+i*9,33,38],[7+i*9,33,107],'line-2',1.5)+
      line([9+i*9,33,38],[9+i*9,33,107],'line',1))+
    repeat(9,i=>line([193,-28+i*7,38],[193,-28+i*7,107],'line-2',1.3))+
    repeat(12,i=>line([7+i*16,-29,113],[7+i*16,29,113],'line',1))+
    line([2,33,35],[191,33,35],'brand-ink',4)+line([2,33,109],[191,33,109],'line-2',1.2)+
    repeat(3,i=>face([[68+i*13,33,58],[79+i*13,33,72],[68+i*13,33,86]],'none','brand-ink',4))
  const tractorShade = rect(150,-32,0,128,69,'line')
  const chassis = wheel(165,-17)+wheel(248,-17)+
    box(148,-26,18,125,52,12,'ink-3','line-2','fill-2','ink-3',.7)+
    box(160,-14,30,20,28,2,'ink-3','ink-2','ink-3','none')+
    box(184,16,11,31,13,16,'fill','fill-2','paper','ink-3',.8)+wheel(165,30)
  const tractor =
    box(205,-30,27,67,60,32,'brand-100','fill','brand-50','brand-ink',1.4)+
    box(205,-28,59,46,56,22,'brand-50','brand-100','paper','brand-ink',1.3)+
    face([[251,-28,81],[266,-28,59],[266,28,59],[251,28,81]],'brand-100','brand-ink',1.2)+
    face([[251,28,81],[266,28,59],[251,28,59]],'brand-100','brand-ink',1.1)+
    face([[253,-24,78],[264,-24,62],[264,24,62],[253,24,78]],'ink-3','none')+
    face([[224,28,78],[248,28,78],[248,28,62],[224,28,62]],'ink-3','none')+
    face([[239,28,78],[246,28,78],[238,28,62],[231,28,62]],'line-2','none')+
    line([220,30,59],[220,30,30],'brand-ink',1)+line([225,30,53],[231,30,53],'brand-ink',2)+
    box(205,-28,81,47,56,4,'brand-100','brand-50','paper','brand-ink',1.1)+
    repeat(4,i=>line([272,-17,33+i*4],[272,17,33+i*4],'ink-3',1.4))+
    box(268,-31,19,8,62,7,'line-2','fill-2','paper','ink-3',1)+
    [-25,20].map(y=>line([272,y,37],[272,y+6,37],'brand-ink',4)).join('')+
    wheel(248,31)
  const motion = enabled => enabled ? moving ? 'class="yard-run" transform="translate(346 117.64)"' : 'transform="translate(346 117.64)"' : ''
  const identified = enabled => motion(enabled).replace('yard-run','yard-run yard-label')
  const pin = (x,y,tx,ty,t,hi=false) => {
    const top = ty<y
    return '<g><path d="M'+x+' '+y+' V'+(ty+(top?15:-26))+' H'+tx+'" stroke="'+c(hi?'brand-ink':'ink-3')+'" fill="none" stroke-width="1.4"/>'+
      '<circle cx="'+x+'" cy="'+y+'" r="4.4" fill="var(--paper)" stroke="'+c(hi?'brand-ink':'ink-3')+'" stroke-width="2.5"/>'+
      '<text x="'+tx+'" y="'+ty+'" text-anchor="middle" font-size="24" font-weight="600" fill="'+c(hi?'brand-ink':'ink-2')+'">'+t+'</text></g>'
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 945 550" role="img" aria-label="'+desc+'" stroke-linecap="round" stroke-linejoin="round" width="100%" height="100%" style="display:block">'+
    '<style>@keyframes yardDrive{from{transform:translate(0,0)} to{transform:translate(346px,117.64px)}}@keyframes yardIdentify{0%,78%{opacity:0}100%{opacity:1}}.yard-run{animation:yardDrive 1.45s cubic-bezier(.38,.02,.29,1) both}.yard-run.yard-label{animation:yardDrive 1.45s cubic-bezier(.38,.02,.29,1) both,yardIdentify 1.45s linear both}@media(prefers-reduced-motion:reduce),print{.yard-run,.yard-run.yard-label{animation:none!important}}</style>'+
    yard+mast+'<g '+motion(together)+'>'+trailerShade+'</g><g '+motion(exit)+'>'+tractorShade+chassis+'</g>'+
    '<g '+motion(together)+'>'+trailer+'</g><g '+motion(exit)+'>'+tractor+'</g>'+
    post(261,78)+post(368,78)+pin(491,148,645,65,gate)+
    '<g '+identified(exit)+'>'+pin(359,272,348,413,cab,true)+'</g>'+
    '<g '+identified(together)+'>'+(together?pin(292,140,376,42,body,true):pin(243,128,224,44,body,true))+'</g></svg>'
}

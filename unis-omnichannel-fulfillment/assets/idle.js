/* A slide that is not showing should cost nothing.

   Hidden slides are only visibility:hidden, so their looping motion keeps running and wakes the page
   on every frame. CSS animations are held by the `.slide:not(.on)` rule in index.html. The tokens that
   travel along the flow paths are SMIL, which CSS cannot hold, so their clocks are paused here and
   released when the slide shows again. */
(() => {
'use strict';

const SMIL = 'animate,animateMotion,animateTransform,set';

const hold = slide => {
  const showing = slide.classList.contains('on');
  for (const svg of slide.querySelectorAll('svg')) {
    if (svg.ownerSVGElement || !svg.querySelector(SMIL)) continue;
    if (showing) svg.unpauseAnimations(); else svg.pauseAnimations();
  }
};

const watch = new MutationObserver(changes => { for (const c of changes) hold(c.target); });
for (const slide of document.querySelectorAll('.slide')) {
  hold(slide);
  watch.observe(slide, { attributes: true, attributeFilter: ['class'] });
}
})();

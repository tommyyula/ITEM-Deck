(function () {
  'use strict';
  window.mountArnScene = function (root, options = {}) {
    const data = window.ITEM_ARN_CONTENT;
    let lang = ['en', 'zh', 'ja'].includes(options.lang) ? options.lang : 'en';
    let step = 0;
    let timer = null;
    let result = 'initial';
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    root.classList.add('arn-scene');
    root.innerHTML = `<header><p class="eyebrow" data-text="label"></p><h1 data-text="title"></h1><p class="intro" data-text="intro"></p>
      <div class="toolbar"><label><span data-text="language"></span> <select id="arn-language"><option value="en">English</option><option value="zh">中文</option><option value="ja">日本語</option></select></label>
      <label><span data-text="view"></span> <select id="arn-view"><option value="brief" data-text="brief"></option><option value="detail" data-text="detail"></option></select></label><button id="arn-print" data-text="print"></button></div></header>
      <p class="badge" data-text="status"></p><p class="source-note" data-text="provenance"></p>
      <section aria-labelledby="arn-path-title"><h2 id="arn-path-title" data-text="mapTitle"></h2><p data-text="meaning"></p><ol class="map" id="arn-map"></ol>
      <nav class="controls" aria-label="Replay"><button id="arn-replay" data-text="replay"></button><button id="arn-back" data-text="back"></button><button id="arn-play"></button><button id="arn-next" data-text="next"></button></nav>
      <p id="arn-motion" data-text="reduced" hidden></p><p id="arn-progress" role="status"></p><div id="arn-steps" class="step-picker"></div>
      <div class="comparison" id="arn-comparison"></div><div class="print-only" id="arn-all-steps"></div></section>
      <section aria-labelledby="arn-why"><h2 id="arn-why" data-text="whyTitle"></h2><div id="arn-pillars" class="pillars"></div><p class="callout" data-text="now"></p></section>
      <section aria-labelledby="arn-lab"><h2 id="arn-lab" data-text="lab"></h2><p data-text="labNote"></p><div class="conditions"><label><input id="arn-required" type="checkbox" checked> <span data-text="required"></span></label><label><input id="arn-linked" type="checkbox" checked> <span data-text="linked"></span></label></div><button id="arn-evaluate" data-text="evaluate"></button><p id="arn-result" class="callout" role="status"></p></section>
      <section id="arn-evidence" aria-labelledby="arn-evidence-title" hidden><h2 id="arn-evidence-title" data-text="evidenceTitle"></h2><div class="comparison"><article><h3 data-text="item"></h3><p data-text="caseSummary"></p><a id="arn-case" data-text="caseLink"></a><p data-text="limit"></p></article><article><h3 data-text="research"></h3><p data-text="researchSummary"></p><ul id="arn-research"></ul><p data-text="lincSummary"></p><a id="arn-linc">LINC · EMNLP 2023</a></article></div></section>
      <footer><p data-text="footer"></p><p class="print-only" data-text="printNote"></p></footer>`;
    const $ = selector => root.querySelector(selector);
    const t = () => data[lang];
    function stop() {
      clearInterval(timer);
      timer = null;
      $('#arn-play').textContent = t().play;
      $('#arn-play').setAttribute('aria-pressed', 'false');
    }
    function drawStep() {
      const text = t();
      $('#arn-progress').textContent = `${text.progress} ${step + 1} / ${text.steps.length} · ${text.steps[step]}`;
      root.querySelectorAll('[data-step]').forEach(button => {
        button.setAttribute('aria-pressed', String(Number(button.dataset.step) === step));
      });
      root.querySelectorAll('#arn-map li').forEach((node, index) => {
        const active = step >= index + 1;
        node.classList.toggle('active', active);
        if (step > 0 && index === Math.min(step - 1, 3)) node.setAttribute('aria-current', 'step');
        else node.removeAttribute('aria-current');
      });
      root.querySelectorAll('[data-path]').forEach(node => { node.textContent = text[node.dataset.path][step]; });
      // Keep controls mounted so keyboard focus survives stepping and replay.
      $('#arn-result').textContent = text[result];
    }
    function render() {
      const text = t();
      root.lang = lang;
      $('.controls').setAttribute('aria-label', text.replay);
      root.querySelectorAll('[data-text]').forEach(node => { node.textContent = text[node.dataset.text]; });
      $('#arn-map').innerHTML = text.map.map(name => `<li>${name}</li>`).join('');
      $('#arn-steps').innerHTML = text.steps.map((name, i) => `<button data-step="${i}">${i + 1}. ${name}</button>`).join('');
      $('#arn-comparison').innerHTML = ['old', 'newer'].map((key, index) => {
        const labels = index ? text.newMetrics : text.oldMetrics;
        return `<article><h3>${text[key]}</h3><dl class="metrics">${data.metrics[key].map((n, i) => `<div><dt>${labels[i]}</dt><dd>${n}</dd></div>`).join('')}</dl><p class="path" data-path="${index ? 'newPath' : 'oldPath'}"></p></article>`;
      }).join('');
      $('#arn-all-steps').innerHTML = text.steps.map((name, i) => `<article><h3>${i + 1}. ${name}</h3><p><strong>${text.old}:</strong> ${text.oldPath[i]}</p><p><strong>${text.newer}:</strong> ${text.newPath[i]}</p></article>`).join('');
      $('#arn-pillars').innerHTML = text.pillars.map(([title, body]) => `<article><h3>${title}</h3><p>${body}</p></article>`).join('');
      $('#arn-case').href = data.sources.case;
      $('#arn-linc').href = data.sources.linc;
      $('#arn-research').innerHTML = [166, 1278, 1459].map((seconds, i) => `<li><a href="${data.sources.video}&t=${seconds}s">${text.anchors[i]}</a></li>`).join('') + `<li><a href="${data.sources.talk}">Frank Coyle · AI Engineer</a></li>`;
      $('#arn-play').textContent = timer ? text.pause : text.play;
      drawStep();
    }
    function move(next) {
      step = Math.max(0, Math.min(t().steps.length - 1, next));
      if (step === t().steps.length - 1) stop();
      drawStep();
    }
    function click(event) {
      const button = event.target.closest('button');
      if (!button || !root.contains(button)) return;
      if (button.dataset.step !== undefined) { stop(); move(Number(button.dataset.step)); }
      if (button.id === 'arn-next') { stop(); move(step + 1); }
      if (button.id === 'arn-back') { stop(); move(step - 1); }
      if (button.id === 'arn-replay') { stop(); move(0); }
      if (button.id === 'arn-print') window.print();
      if (button.id === 'arn-play') {
        if (timer) stop();
        else if (!motion.matches) {
          if (step === t().steps.length - 1) move(0);
          button.textContent = t().pause;
          button.setAttribute('aria-pressed', 'true');
          timer = setInterval(() => move(step + 1), 2500);
        }
      }
      if (button.id === 'arn-evaluate') {
        result = !$('#arn-linked').checked ? 'missing' : $('#arn-required').checked ? 'needed' : 'notNeeded';
        drawStep();
      }
    }
    function change(event) {
      if (event.target.id === 'arn-language') { stop(); lang = event.target.value; render(); }
      if (event.target.id === 'arn-view') $('#arn-evidence').hidden = event.target.value !== 'detail';
      if (['arn-required', 'arn-linked'].includes(event.target.id)) {
        stop(); result = 'invalid'; drawStep();
      }
    }
    function updateMotion() {
      if (motion.matches) stop();
      $('#arn-play').disabled = motion.matches;
      $('#arn-motion').hidden = !motion.matches;
    }
    root.addEventListener('click', click);
    root.addEventListener('change', change);
    motion.addEventListener('change', updateMotion);
    $('#arn-language').value = lang;
    if (options.view === 'detail') { $('#arn-view').value = 'detail'; $('#arn-evidence').hidden = false; }
    render(); updateMotion();
    return {destroy() {
      stop(); motion.removeEventListener('change', updateMotion);
      root.removeEventListener('click', click); root.removeEventListener('change', change);
      root.replaceChildren(); root.classList.remove('arn-scene');
    }};
  };
  const preview = document.getElementById('arn-scene');
  if (preview) window.mountArnScene(preview);
})();

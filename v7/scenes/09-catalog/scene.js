(function () {
  window.mountCatalogScene = function (root, options = {}) {
    const C = window.ITEM_CATALOG_CONTENT;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lang = ['en', 'zh', 'ja'].includes(options.lang) ? options.lang : 'en';
    let view = options.view === 'brief' ? 'brief' : 'detail';
    let active, basis, saved, validated, result, message, step, timer;
    const t = value => value[lang];
    root.classList.add('catalog-scene');
    root.innerHTML = `<header><p class="eyebrow" data-text="eyebrow"></p><h1 data-text="title"></h1><p class="intro" data-text="intro"></p><p class="evidence" data-text="scope"></p></header>
      <div class="toolbar"><label><span data-text="language"></span> <select id="catalog-language"><option value="en">English</option><option value="zh">中文</option><option value="ja">日本語</option></select></label><label><span data-text="view"></span> <select id="catalog-view"><option value="brief" data-text="brief"></option><option value="detail" data-text="detail"></option></select></label></div>
      <section aria-labelledby="catalog-model"><h2 id="catalog-model" data-text="model"></h2>
      <div class="controls"><button id="catalog-replay" data-text="replay"></button><button id="catalog-next" data-text="next"></button><button id="catalog-play"></button></div><p id="catalog-motion" data-text="motion" hidden></p><ol id="catalog-steps"></ol>
      <div class="model-grid"><div class="published"><span data-text="active"></span><strong id="catalog-active"></strong></div><div><label for="catalog-basis" data-text="draft"></label><select id="catalog-basis"><option value="gross" data-text="gross"></option><option value="net" data-text="net"></option></select></div></div>
      <div class="controls"><button id="catalog-save" data-text="save"></button><button id="catalog-validate" data-text="validate"></button><button id="catalog-fail" data-text="fail"></button><button id="catalog-publish" data-text="publish"></button></div>
      <h3 data-text="receipts"></h3><p id="catalog-receipt" role="status"></p></section>
      <section aria-labelledby="catalog-result-title"><h2 id="catalog-result-title" data-text="result"></h2><button id="catalog-query" data-text="query"></button><div id="catalog-result" role="status"></div><label class="expand"><input id="catalog-expand" type="checkbox"><span data-text="expanded"></span></label>
      <div id="catalog-lines" hidden><table><caption>INV-DEMO-09 → L-01 / L-02</caption><thead><tr><th data-text="identity"></th><th data-text="amount"></th><th data-text="tax"></th></tr></thead><tbody>${C.invoice.lines.map(line => `<tr><th scope="row">${line.id}</th><td>${line.net}</td><td>${line.tax}</td></tr>`).join('')}</tbody></table></div>
      <p data-text="dedup"></p><p class="evidence" data-text="lineage"></p></section>
      <div id="catalog-detail"><section><h2 data-text="layers"></h2><p class="evidence" data-text="mappingNote"></p><div class="mappings">${C.mappings.map((_, i) => `<article><h3 data-map-title="${i}"></h3><p data-map-body="${i}"></p><span class="tag" data-text="hypothesis"></span></article>`).join('')}</div></section>
      <section><h2 data-text="boundary"></h2>${C.boundaries.map((_, i) => `<p data-boundary="${i}"></p>`).join('')}</section>
      <section><h2 data-text="history"></h2><p class="counts" data-text="counts"></p><p class="evidence" data-text="historyNote"></p></section></div>
      <aside class="print-reference"><h2 data-text="print"></h2><p data-text="printSteps"></p></aside>`;
    const $ = id => root.querySelector('#catalog-' + id);
    function stop() { clearInterval(timer); timer = null; }
    function query() {
      const total = C.invoice.lines.reduce((sum, line) => sum + line.net + (active.basis === 'gross' ? line.tax : 0), 0);
      result = {version: active.version, basis: active.basis, total};
    }
    function reset() {
      stop(); active = {version: 'V1', basis: 'gross'}; basis = 'net'; saved = false;
      validated = false; message = 'initial'; step = 0; query();
    }
    function render() {
      const focused = document.activeElement;
      root.lang = lang;
      root.querySelectorAll('[data-text]').forEach(node => { node.textContent = t(C[node.dataset.text]); });
      root.querySelectorAll('[data-boundary]').forEach(node => { node.textContent = t(C.boundaries[node.dataset.boundary]); });
      root.querySelectorAll('[data-map-title]').forEach(node => { node.textContent = t(C.mappings[node.dataset.mapTitle][0]); });
      root.querySelectorAll('[data-map-body]').forEach(node => { node.textContent = '→ ' + t(C.mappings[node.dataset.mapBody][1]); });
      $('language').value = lang; $('view').value = view; $('basis').value = basis;
      $('detail').hidden = view === 'brief';
      $('active').textContent = `${active.version} · ${t(C[active.basis])}`;
      $('receipt').textContent = t(C.messages[message]);
      $('validate').disabled = !saved || validated || active.version === 'V2';
      $('fail').disabled = !validated || active.version === 'V2';
      $('publish').disabled = !validated || active.version === 'V2';
      $('basis').disabled = active.version === 'V2'; $('save').disabled = active.version === 'V2';
      $('result').replaceChildren();
      if (result) {
        const label = document.createElement('p');
        label.textContent = `${C.invoice.id} · ${result.version} · ${t(C[result.basis])}`;
        const total = document.createElement('strong'); total.className = 'total';
        total.textContent = `${t(C.total)}: USD ${result.total.toLocaleString('en-US')}`;
        $('result').append(label, total);
      } else { $('result').textContent = t(C.stale); }
      $('lines').hidden = !$('expand').checked;
      // Keep native controls mounted so keyboard focus survives every update.
      $('steps').replaceChildren(...C.steps.map((value, i) => {
        const li = document.createElement('li'); li.textContent = t(value);
        if (step === i) li.setAttribute('aria-current', 'step');
        return li;
      }));
      $('play').textContent = t(timer ? C.pause : C.play);
      $('play').disabled = motion.matches || step === 3;
      $('next').setAttribute('aria-disabled', String(step === 3));
      $('motion').hidden = !motion.matches;
      // Disabling a focused native control blurs it, regardless of update source.
      if (root.contains(focused) && focused.disabled) {
        const target = focused === $('play') ? (step === 3 ? 'replay' : 'next') :
          focused === $('validate') && !$('fail').disabled ? 'fail' : 'query';
        $(target).focus();
      }
    }
    function act(action) {
      if (action === 'save') { saved = true; validated = false; message = 'saved'; }
      if (action === 'validate' && saved) {
        validated = ['gross', 'net'].includes(basis) && Boolean(C.invoice.id) &&
          C.invoice.lines.length === 2 && new Set(C.invoice.lines.map(line => line.id)).size === 2 &&
          C.invoice.lines.every(line => line.id && line.invoiceId === C.invoice.id && Number.isFinite(line.net) && Number.isFinite(line.tax));
        message = validated ? 'validated' : 'invalid';
      }
      if (action === 'fail' && validated) { message = 'failed'; }
      if (action === 'publish' && validated) {
        active = {version: 'V2', basis}; result = null; message = 'published';
      }
      render();
    }
    function next() {
      if (step === 0) { basis = 'net'; act('save'); query(); }
      if (step === 1) { act('validate'); act('fail'); query(); }
      if (step === 2) { act('validate'); act('publish'); query(); }
      step = Math.min(step + 1, 3); if (step === 3) stop(); render();
    }
    function manual(action) {
      stop();
      if (action === 'save') step = 1;
      if (action === 'fail') step = 2;
      if (action === 'publish') step = 3;
      act(action);
    }
    $('language').onchange = event => { lang = event.target.value; render(); };
    $('view').onchange = event => { view = event.target.value; render(); };
    $('basis').onchange = event => {
      stop(); step = 0; basis = event.target.value; saved = false; validated = false;
      result = null; message = 'edited'; render();
    };
    ['save', 'validate', 'fail', 'publish'].forEach(action => {
      $(action).onclick = () => manual(action);
    });
    $('query').onclick = () => { stop(); query(); render(); };
    $('expand').onchange = render;
    $('replay').onclick = () => { reset(); render(); };
    $('next').onclick = () => { stop(); if (step < 3) next(); };
    $('play').onclick = () => {
      if (timer) stop();
      else if (!motion.matches && step < 3) timer = setInterval(next, 2200);
      render();
    };
    const onMotion = () => { if (motion.matches) stop(); render(); };
    motion.addEventListener('change', onMotion);
    reset(); render();
    return {destroy() { stop(); motion.removeEventListener('change', onMotion); root.replaceChildren(); root.classList.remove('catalog-scene'); }};
  };
  const root = document.getElementById('catalog-scene');
  if (root) window.mountCatalogScene(root);
})();

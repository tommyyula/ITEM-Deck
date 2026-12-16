(() => {
  const d = window.ITEMLandContent,
    root = document.getElementById("land-scene");
  if (!root) return;
  let lang = "en",
    buyer = 0,
    step = -1,
    timer = null;
  const motion = matchMedia("(prefers-reduced-motion: reduce)"),
    tr = (x) => x[lang],
    el = (id) => root.querySelector("#" + id);
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  function render() {
    stop();
    document.documentElement.lang = lang;
    document.title = "ITEM · " + tr(d.title);
    root.innerHTML = `<div class="eyebrow">ITEM / 04 / LAND</div><nav class="toolbar" aria-label="Language">${["en", "zh", "ja"].map((l, i) => `<button data-lang="${l}" aria-pressed="${l === lang}">${["English", "中文", "日本語"][i]}</button>`).join("")}<button id="print">${tr(d.labels.print)}</button></nav><span class="tag">${tr(d.status)}</span><h1>${tr(d.title)}</h1><p class="intro">${tr(d.intro)}</p><section class="card"><h2>${tr(d.task)}</h2><div class="controls">${d.paths.map((p, i) => `<button data-buyer="${i}" aria-pressed="${i === buyer}">${tr(p.name)}</button>`).join("")}</div></section><div class="grid">${d.paths.map((p, i) => `<article class="card ${i === buyer ? "active" : ""}"><h2>${tr(p.name)}</h2><h3>${tr(d.labels.buyer)}</h3><p>${tr(p.buyer)}</p><h3>${tr(d.labels.scope)}</h3><p>${tr(p.scope)}</p></article>`).join("")}</div><section><h2>${tr(d.labels.journey)}</h2><div class="interactive"><div class="controls"><label>${tr(d.labels.permission)} <select id="permission"><option value="deny">${tr(d.labels.deny)}</option><option value="request">${tr(d.labels.request)}</option></select></label><label>${tr(d.labels.evidence)} <select id="evidence"><option value="complete">${tr(d.labels.complete)}</option><option value="missing">${tr(d.labels.missing)}</option></select></label></div><div class="replay"><p id="motion" class="muted"></p><p id="result" role="status" aria-live="polite"></p><div class="controls"><button id="play" class="primary">${tr(d.labels.play)}</button><button id="pause">${tr(d.labels.pause)}</button><button id="replay">${tr(d.labels.replay)}</button><button id="next">${tr(d.labels.next)}</button></div></div></div><ol class="steps" id="steps">${d.paths[buyer].stages.map((s, i) => `<li><h3>0${i + 1}</h3><p>${tr(s)}</p></li>`).join("")}</ol><div class="print-only"><h3>${tr(d.paths[1 - buyer].name)}</h3><ol>${d.paths[1 - buyer].stages.map((s) => `<li>${tr(s)}</li>`).join("")}</ol><p>${tr(d.labels.readOnly)}</p><p>${tr(d.labels.escalate)}</p></div></section><section><h2>${tr(d.labels.comparison)}</h2><div class="table-wrap" tabindex="0" role="region" aria-label="${tr(d.labels.comparison)}"><table><caption>${tr(d.labels.compareNote)}</caption><thead><tr>${d.headers.map((x) => `<th scope="col">${tr(x)}</th>`).join("")}</tr></thead><tbody>${d.options.map((row) => `<tr>${row.map((x, i) => `<${i ? "td" : 'th scope="row"'}>${tr(x)}</${i ? "td" : "th"}>`).join("")}</tr>`).join("")}</tbody></table></div></section><footer class="foot"><p>${tr(d.labels.footer)}</p></footer>`;
    root.querySelectorAll("[data-lang]").forEach(
      (b) =>
        (b.onclick = () => {
          lang = b.dataset.lang;
          step = -1;
          render();
          root.querySelector(`[data-lang="${lang}"]`).focus();
        }),
    );
    root.querySelectorAll("[data-buyer]").forEach(
      (b) =>
        (b.onclick = () => {
          buyer = Number(b.dataset.buyer);
          step = -1;
          render();
          root.querySelector(`[data-buyer="${buyer}"]`).focus();
        }),
    );
    for (const id of ["permission", "evidence"])
      el(id).onchange = () => {
        stop();
        step = -1;
        update();
      };
    el("play").onclick = () => {
      if (motion.matches) return;
      if (step === 3) step = -1;
      advance();
      if (step < 3) timer = setInterval(advance, 4000);
      update();
    };
    el("pause").onclick = () => {
      stop();
      update();
    };
    el("replay").onclick = () => {
      stop();
      step = -1;
      advance();
    };
    el("next").onclick = () => {
      stop();
      advance();
    };
    el("print").onclick = () => window.print();
    update();
  }
  function advance() {
    step = Math.min(step + 1, 3);
    if (step === 3) stop();
    update();
  }
  function update() {
    el("result").textContent =
      step < 0
        ? tr(d.labels.ready)
        : `${step + 1} / 4 · ${tr(d.paths[buyer].stages[step])} ${tr(el("evidence").value === "missing" ? d.labels.escalate : d.labels.readOnly)}`;
    root.querySelectorAll("#steps li").forEach((li, i) => {
      li.classList.toggle("current", i === step);
      if (i === step) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });
    el("motion").textContent = motion.matches ? tr(d.labels.motion) : "";
    el("play").disabled = motion.matches || !!timer;
    el("pause").disabled = !timer;
    el("next").disabled = step === 3;
  }
  motion.addEventListener("change", () => {
    stop();
    update();
  });
  render();
})();

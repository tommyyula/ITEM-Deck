/* Single public-safe content source for standalone and embedded presentations. */
(function () {
  "use strict";
  const copy = {
    title: [
      "Recovery has an evidence boundary",
      "恢复有明确的证据边界",
      "復旧には証拠の境界がある",
    ],
    intro: [
      "Two independent incidents. One reported write → readback; one historical blockage with an unverified repair.",
      "两起独立事件。一次已报告的写入与回读；一次未证实自动修复的历史阻塞。",
      "独立した二つの事象。報告された書込みと読戻し、そして自動修復が未確認の過去の停滞。",
    ],
    dock: ["01 · Dock recovery", "01 · 月台恢复", "01 · ドック復旧"],
    reported: ["Reported field event", "已报告现场事件", "報告された現場事象"],
    dockSource: [
      "Source: Production report 02 · approved anonymized summary. Scope: one incident; original receipts are not included in this public preview.",
      "来源：生产报告 02，经批准的匿名摘要。范围：单起事件；公开预览不含原始回执。",
      "出典：生産報告02の承認済み匿名要約。範囲：単一事象。原本の応答記録は公開プレビューに含まれません。",
    ],
    dockSteps: [
      [
        "Entry failed. Vehicle, receiving task and dock association required correction.",
        "进场失败。车辆、收货任务和月台关联需要修正。",
        "入場に失敗。車両、入荷タスク、ドックの関連付けに修正が必要。",
      ],
      [
        "Write: re-associate the vehicle, receiving task and dock.",
        "写入：重新关联车辆、收货任务和月台。",
        "書込み：車両、入荷タスク、ドックを再関連付け。",
      ],
      [
        "Readback: vehicle in position and receiving task started.",
        "回读：确认车辆到位、收货任务已开始。",
        "読戻し：車両の到着と入荷タスクの開始を確認。",
      ],
    ],
    dockEnd: [
      "Boundary: restored to an operable state. This does not establish unloading completion, order completion or autonomous AI OS repair.",
      "结论边界：恢复可作业状态。不代表卸货完成、订单完成或 AI OS 自主修复。",
      "結論の境界：作業可能な状態への復帰。荷卸し完了、注文完了、AI OSによる自律修復は示しません。",
    ],
    pendingDock: [
      "Replay pending. Advance to the readback to reach the reported conclusion.",
      "回放待推进。到达回读步骤后才呈现已报告结论。",
      "再生待ち。読戻しの段階で報告された結論を表示します。",
    ],
    play: ["Play", "播放", "再生"],
    pause: ["Pause", "暂停", "一時停止"],
    next: ["Next step", "下一步", "次へ"],
    replay: ["Replay from start", "从头回放", "最初から"],
    motion: [
      "Reduced motion: use Next step; automatic playback is disabled.",
      "已启用减动：使用下一步，自动播放已禁用。",
      "動きを抑制中：次へで進みます。自動再生は無効です。",
    ],
    stopped: ["Paused", "已暂停", "一時停止中"],
    playing: ["Playing", "播放中", "再生中"],
    complete: [
      "Readback reached · stopped",
      "已到回读，停止",
      "読戻しに到達・停止",
    ],
    tote: [
      "02 · Historical tote blockage",
      "02 · 历史料箱阻塞",
      "02 · 過去の容器停滞",
    ],
    historical: [
      "Historical issue · approximately 46 hours",
      "历史问题 · 约 46 小时",
      "過去の問題・約46時間",
    ],
    toteSource: [
      "Source: historical WMS issue record, approved anonymized summary. Approximately 46 hours describes reported dwell time, not time saved. Automatic repair remains unverified.",
      "来源：历史 WMS 问题记录，经批准的匿名摘要。约 46 小时是报告中的滞留时间，并非节约时间。自动修复仍待验证。",
      "出典：過去のWMS課題記録の承認済み匿名要約。約46時間は報告された滞留時間であり、削減時間ではありません。自動修復は未確認です。",
    ],
    simulation: [
      "Simulation · proposed response only",
      "模拟 · 仅为后续处理方案",
      "シミュレーション・対応案のみ",
    ],
    simScope: [
      "All choices and outcomes below are illustrative. They do not query equipment, send commands or establish a deployed capability.",
      "下方条件和结果均为示例，不查询设备、不发送指令，也不证明能力已上线。",
      "以下の条件と結果は例示です。設備への照会や指令送信は行わず、稼働済みの機能を証明しません。",
    ],
    device: [
      "Original equipment command result",
      "原设备指令结果",
      "元の設備指令の結果",
    ],
    unknown: ["Unknown", "未知", "不明"],
    executed: [
      "Executed · equipment receipt available",
      "已执行 · 有设备回执",
      "実行済み・設備応答あり",
    ],
    notExecuted: [
      "Not executed · confirmed by equipment",
      "未执行 · 设备已确认",
      "未実行・設備確認済み",
    ],
    receipt: ["Business readback", "业务回读", "業務の読戻し"],
    missing: ["Missing", "缺失", "なし"],
    available: [
      "Available · state consistent",
      "具备 · 状态一致",
      "あり・状態一致",
    ],
    evaluate: ["Evaluate proposal", "查看处理方案", "対応案を表示"],
    invalid: [
      "No current proposal. Evaluate these conditions; any previous result has been cleared.",
      "当前无方案结果。请按当前条件查看；旧结果已清除。",
      "現在の対応案は未評価です。条件に応じて表示してください。以前の結果は消去済みです。",
    ],
    unknownResult: [
      "Check equipment status and the original command identity first. Do not reissue while the result is unknown. Missing equipment evidence → hand off to a human; downstream work stays blocked.",
      "先核查设备状态和原指令标识。结果未知时禁止重复发令。缺设备证据，转交人工；下游仍阻塞。",
      "まず設備状態と元の指令識別子を確認。結果不明の間は再発行しません。設備証拠がなければ担当者へ引き継ぎ、後続は保留。",
    ],
    missingResult: [
      "Equipment result is known, but business readback is missing. Hand off to a human for reconciliation. Do not infer recovery or release downstream work.",
      "设备结果已知，但缺少业务回读。转交人工核对，不能推定恢复，也不能放行下游。",
      "設備結果は判明していますが業務の読戻しがありません。担当者が照合するまで復旧と判断せず、後続を保留。",
    ],
    executedResult: [
      "Execution confirmed: do not repeat the command. Reconcile the equipment receipt with the consistent business readback. Proposal: request authorized downstream resumption after review; no live release is performed.",
      "已确认执行：不重复发令。将设备回执与一致的业务回读核对。方案：复核后申请授权恢复下游；此处不执行真实放行。",
      "実行を確認：指令は繰り返しません。設備応答と整合した業務状態を照合。確認後、権限者に後続再開を申請する案です。実際の解除は行いません。",
    ],
    notExecutedResult: [
      "Non-execution confirmed: check safety, authorization and duplicate protection before proposing a new command. A new execution and its readback would still be required. No recovery is established; downstream work remains blocked.",
      "已确认未执行：拟定新指令前仍需核对安全、授权和防重复机制。仍须获得新执行及回读证据。尚不能认定恢复，下游仍阻塞。",
      "未実行を確認：新指令の提案前に安全、権限、重複防止を確認。新たな実行と読戻しの証拠が必要です。復旧は未成立、後続は保留。",
    ],
    impactTitle: [
      "Illustrative downstream impact",
      "下游影响示例",
      "後続業務への影響例",
    ],
    impacts: [
      [
        "Orders · allocation and fulfillment can wait for unavailable stock.",
        "订单 · 库存不可用可使分配和履约等待。",
        "注文・在庫が利用できず、引当や出荷が待機する場合。",
      ],
      [
        "Replenishment · the pick face can remain short of stock.",
        "补货 · 拣选位可能持续缺货。",
        "補充・ピッキング棚の欠品が続く場合。",
      ],
      [
        "Picking · dependent picks can queue or need replanning.",
        "拣货 · 依赖该库存的任务可能排队或需重排。",
        "ピッキング・依存する作業が待機、または再計画となる場合。",
      ],
    ],
    maturity: [
      "Headless Neuro-Symbolic AI · New AI OS remains in UAT. These incidents do not establish automatic repair, production deployment or 46 hours saved.",
      "Headless Neuro-Symbolic AI · 新版 AI OS 仍处于 UAT。这两起事件不证明自动修复、生产上线或节约 46 小时。",
      "Headless Neuro-Symbolic AI・新AI OSはUAT段階です。これらの事象は自動修復、本番導入、46時間の削減を証明しません。",
    ],
    print: ["Print", "打印", "印刷"],
    language: ["Language", "语言", "言語"],
  };
  function mount(root, options = {}) {
    let lang = ["en", "zh", "ja"].includes(options.lang) ? options.lang : "en";
    let step = 0,
      timer = null,
      result = false,
      device = "unknown",
      receipt = "missing";
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const t = (value) => value[["en", "zh", "ja"].indexOf(lang)];
    const label = (key) => t(copy[key]);
    root.classList.add("recovery");
    function stop() {
      clearInterval(timer);
      timer = null;
    }
    function focusedControl() {
      const active = document.activeElement;
      if (!root.contains(active)) return null;
      for (const key of ["lang", "field", "action"]) {
        if (active.dataset[key]) return `[data-${key}="${active.dataset[key]}"]`;
      }
      return null;
    }
    function render(focus = focusedControl()) {
      root.lang = lang;
      root.innerHTML = `<header class="toolbar"><strong>ITEM / V7 / 13</strong><nav class="controls" aria-label="${label("language")}">${["en", "zh", "ja"].map((l, i) => `<button data-lang="${l}" lang="${l}" aria-pressed="${lang === l}">${["English", "中文", "日本語"][i]}</button>`).join("")}<button data-action="print">${label("print")}</button></nav></header>
        <p class="eyebrow">Headless Neuro-Symbolic AI</p><h1>${label("title")}</h1><p>${label("intro")}</p>
        <section aria-labelledby="dock-title"><span class="tag">${label("reported")}</span><h2 id="dock-title">${label("dock")}</h2><p class="source">${label("dockSource")}</p>
        <ol>${copy.dockSteps.map((s, i) => `<li ${i === step ? 'class="current" aria-current="step"' : ""}>${t(s)}</li>`).join("")}</ol>
        <div class="controls"><button data-action="play" ${motion.matches || step === 2 ? "disabled" : ""}>${label(timer ? "pause" : "play")}</button><button data-action="next" ${step === 2 ? "disabled" : ""}>${label("next")}</button><button data-action="replay">${label("replay")}</button></div>
        <p role="status" data-status>${motion.matches ? label("motion") + " " : ""}${label(step === 2 ? "complete" : timer ? "playing" : "stopped")} · ${step + 1}/3</p>
        <p class="result" data-dock-result>${label(step === 2 ? "dockEnd" : "pendingDock")}</p><p class="print-only">${label("dockEnd")}</p></section>
        <section aria-labelledby="tote-title"><span class="tag">${label("historical")}</span><h2 id="tote-title">${label("tote")}</h2><p class="source">${label("toteSource")}</p>
        <h3>${label("impactTitle")}</h3><div class="impact">${copy.impacts.map((v) => `<p>${t(v)}</p>`).join("")}</div>
        <h3><span class="tag">${label("simulation")}</span></h3><p>${label("simScope")}</p>
        <div class="grid"><label>${label("device")}<select data-field="device">${["unknown", "executed", "notExecuted"].map((v) => `<option value="${v}" ${v === device ? "selected" : ""}>${label(v)}</option>`).join("")}</select></label>
        <label>${label("receipt")}<select data-field="receipt">${["missing", "available"].map((v) => `<option value="${v}" ${v === receipt ? "selected" : ""}>${label(v)}</option>`).join("")}</select></label></div>
        <p>${label("device")}: ${label(device)} · ${label("receipt")}: ${label(receipt)}</p><p><button class="primary" data-action="evaluate">${label("evaluate")}</button></p><div role="status" class="result" data-proposal>${label(!result ? "invalid" : device === "unknown" ? "unknownResult" : receipt === "missing" ? "missingResult" : device === "executed" ? "executedResult" : "notExecutedResult")}</div>
        <div class="print-only"><h3>${label("simulation")}</h3>${["unknownResult", "missingResult", "executedResult", "notExecutedResult"].map((k) => `<p>${label(k)}</p>`).join("")}</div></section>
        <footer>${label("maturity")}</footer>`;
      if (focus) {
        const target = root.querySelector(focus);
        const available = target && !target.disabled;
        (available ? target : root.querySelector('[data-action="replay"]')).focus();
      }
    }
    function onClick(event) {
      const button = event.target.closest("button");
      if (!button || !root.contains(button)) return;
      if (button.dataset.lang) {
        lang = button.dataset.lang;
        render(`[data-lang="${lang}"]`);
        return;
      }
      const action = button.dataset.action;
      if (action === "print") {
        window.print();
        return;
      }
      if (action === "evaluate") result = true;
      if (action === "replay") {
        stop();
        step = 0;
      }
      if (action === "next") {
        stop();
        step = Math.min(2, step + 1);
      }
      if (action === "play") {
        if (timer) stop();
        else if (!motion.matches && step < 2)
          timer = setInterval(() => {
            step = Math.min(2, step + 1);
            if (step === 2) stop();
            render();
          }, 2500);
      }
      render(`[data-action="${action}"]`);
    }
    function onChange(event) {
      const field = event.target.dataset.field;
      if (!field) return;
      if (field === "device") device = event.target.value;
      if (field === "receipt") receipt = event.target.value;
      result = false;
      render(`[data-field="${field}"]`);
    }
    function onMotion() {
      if (motion.matches) stop();
      render();
    }
    function onVisibility() {
      if (document.hidden) {
        stop();
        render();
      }
    }
    root.addEventListener("click", onClick);
    root.addEventListener("change", onChange);
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    render();
    return {
      destroy() {
        stop();
        root.removeEventListener("click", onClick);
        root.removeEventListener("change", onChange);
        motion.removeEventListener("change", onMotion);
        document.removeEventListener("visibilitychange", onVisibility);
        root.innerHTML = "";
        root.classList.remove("recovery");
      },
    };
  }
  window.RecoveryScene = Object.freeze({ mount });
})();

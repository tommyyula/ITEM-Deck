(() => {
  const copy = {
    en: {
      eyebrow: "ACTIVATION PLAN · ILLUSTRATIVE SCENARIO",
      title: "Signed is a starting point. Live is the milestone.",
      intro:
        "Move the annual recurring software amount going live by December 2027. See what it takes to move from the June target to the year-end target.",
      brief: "Brief view",
      detail: "Diligence view",
      june: "June 2027 · live software ARR",
      implementing: "In implementation",
      signed: "Signed · awaiting deployment",
      targetLabel: "Target, not verified actuals",
      assumed: "Assumption · pending activation",
      try: "How much goes live on time?",
      amount: "New activation by December 2027 (USD millions)",
      help: "Enter 0–17. Amounts are annual recurring software fees, not total contract value.",
      reset: "Restore defaults",
      yearEnd: "December 2027 · modeled live software ARR",
      calculated: "Calculated scenario · not observed performance",
      conditions:
        "Assumptions: no churn, no overlap, no other additions. June $15M is a target; the $7M + $10M pending pool is assumed. Activation timing and contract eligibility remain unverified.",
      walk: "Follow the bridge",
      play: "Play",
      pause: "Pause",
      replay: "Replay",
      next: "Next step",
      definitionTitle: "What counts as live software ARR?",
      definition:
        "Annualized recurring software fees from active, live, paying contracts at the measurement date, using their billing terms. It is a point-in-time run rate, not revenue recognized during a year. Contract, invoice and collection reconciliation is pending.",
      separateTitle: "Keep these measures separate",
      period:
        "Contract-period revenue: revenue over a reporting period; activation dates affect that period. Do not add it to ARR.",
      opportunities:
        "Unweighted opportunities: unsigned potential business. Excluded from this assumed signed activation pool.",
      devices:
        "Operating devices: a usage or fleet count, not proof of active paid recurring software contracts.",
      gateTitle: "Milestones, not automatic recognition",
      gate: "Signed → implementation → live and paying → eligible annualized recurring fees. Check go-live evidence, billing terms and duplicate coverage for each contract. The model does not assign activation to either pending bucket.",
      source:
        "Source and scope: VC Pitch, revision 74062d9, vc-stage and ARR definition; V6 terminology baseline 9074598. Rounded public illustrative inputs, USD millions; no customer records. Both views use the same model.",
      boundary:
        "Headless Neuro-Symbolic AI positioning is retained. The new AI OS remains in UAT. This financial simulation makes no claim of production validation.",
      offline:
        "Offline preview · keyboard accessible · reduced motion supported. Print includes the definition and current scenario.",
      invalid:
        "Enter a finite amount from 0 to 17. Previous results are invalid until corrected.",
      pending: "Awaiting valid input",
      rate: "of the $17M pending pool activated",
      remaining: "Still pending",
      gap: "Gap to the $30M target",
      steps: [
        "Start: June 2027 live software ARR target is $15M. This is not a verified balance.",
        "Pending pool: $7M in implementation + $10M signed awaiting deployment = $17M, all assumptions.",
        "Target bridge: $30M − $15M = $15M required activation; $15M ÷ $17M ≈ 88.2%.",
        "Current scenario:",
      ],
      stepLabel: "Step",
      paused: "Paused",
      playing: "Playing",
      complete: "Complete",
    },
    zh: {
      eyebrow: "上线计划 · 模拟情景",
      title: "签约是起点，在运才是里程碑。",
      intro:
        "调整截至 2027 年 12 月新增上线的年度经常性软件金额，复算从 6 月目标到年末目标需要多少业务按期上线。",
      brief: "简版",
      detail: "尽调版",
      june: "2027 年 6 月 · 在运软件 ARR",
      implementing: "实施中",
      signed: "已签约 · 待部署",
      targetLabel: "目标，非已核实实绩",
      assumed: "假设 · 尚待上线",
      try: "多少金额能按期上线？",
      amount: "截至 2027 年 12 月新增上线金额（百万美元）",
      help: "输入 0–17。金额为年度经常性软件费用，不是合同总额。",
      reset: "恢复默认值",
      yearEnd: "2027 年 12 月 · 模型在运软件 ARR",
      calculated: "计算情景 · 非实际业绩",
      conditions:
        "假设：无流失、无重叠、无其他新增。6 月 1,500 万美元为目标，实施中 700 万和已签待部署 1,000 万均为假设。上线时间与合同适用资格待验证。",
      walk: "逐步查看计算桥梁",
      play: "播放",
      pause: "暂停",
      replay: "重播",
      next: "下一步",
      definitionTitle: "什么是在运软件 ARR？",
      definition:
        "在测量时点，已生效、已上线并付费的软件合同中，按计费条款年化的经常性软件费用。它是时点年化运行费率，不是某一年度确认的收入。合同、发票及回款仍待核对。",
      separateTitle: "以下指标分别计算",
      period:
        "合同期间收入：某报告期间的收入，上线日期影响该期间收入，不能直接加到 ARR。",
      opportunities:
        "未加权商机：未签约的潜在业务，不计入本情景假设的已签待上线池。",
      devices:
        "设备运行数量：使用量或机群规模，不能证明存在已生效且付费的经常性软件合同。",
      gateTitle: "按里程碑核实，不能自动确认",
      gate: "签约 → 实施 → 上线并付费 → 核定可年化经常性费用。逐笔核对上线证据、计费条款及重复覆盖。本模型不分配两个待上线分类的具体上线顺序。",
      source:
        "来源与范围：VC Pitch 固定版本 74062d9，vc-stage 与 ARR 定义；V6 术语基线 9074598。采用公开的舍入模拟金额，单位为百万美元，不含客户记录。两版共用同一模型。",
      boundary:
        "保留 Headless Neuro-Symbolic AI 定位；新版 AI OS 仍为 UAT。本财务模拟不代表生产验证。",
      offline: "支持离线预览、键盘操作及减动。打印包含定义与当前情景。",
      invalid: "请输入 0 至 17 的有限金额。修正前旧结果失效。",
      pending: "等待有效输入",
      rate: "占 1,700 万美元待上线池的转化比例",
      remaining: "仍待上线",
      gap: "距 3,000 万美元目标的缺口",
      steps: [
        "起点：2027 年 6 月在运软件 ARR 目标为 1,500 万美元，尚非已核实余额。",
        "待上线池：实施中 700 万 + 已签待部署 1,000 万 = 1,700 万美元，均为假设。",
        "目标桥梁：3,000 万 − 1,500 万 = 需上线 1,500 万；1,500 ÷ 1,700 ≈ 88.2%。",
        "当前情景：",
      ],
      stepLabel: "步骤",
      paused: "已暂停",
      playing: "播放中",
      complete: "已完成",
    },
    ja: {
      eyebrow: "稼働計画 · シミュレーション",
      title: "契約は出発点。稼働が節目。",
      intro:
        "2027年12月までに稼働する年間継続ソフトウェア料金を変更し、6月目標から年末目標への転換を確認します。",
      brief: "簡易版",
      detail: "精査版",
      june: "2027年6月 · 稼働ソフトウェアARR",
      implementing: "導入中",
      signed: "契約済み · 導入待ち",
      targetLabel: "目標値 · 実績未確認",
      assumed: "仮定 · 未稼働",
      try: "期限内にいくら稼働するか？",
      amount: "2027年12月までの新規稼働額（百万米ドル）",
      help: "0〜17を入力。年間継続ソフトウェア料金であり、契約総額ではありません。",
      reset: "初期値に戻す",
      yearEnd: "2027年12月 · モデル上の稼働ソフトウェアARR",
      calculated: "計算シナリオ · 実績ではありません",
      conditions:
        "仮定：解約、重複、その他の追加なし。6月の1,500万米ドルは目標。導入中700万と契約済み導入待ち1,000万は仮定。稼働時期と契約条件は未検証です。",
      walk: "計算を順に確認",
      play: "再生",
      pause: "一時停止",
      replay: "最初から再生",
      next: "次へ",
      definitionTitle: "稼働ソフトウェアARRとは？",
      definition:
        "測定時点で有効かつ稼働・有償のソフトウェア契約に基づく継続料金を、請求条件に従い年換算した値です。特定期間の売上ではなく、ある時点の年間ランレートです。契約・請求・入金の照合は未完了です。",
      separateTitle: "次の指標と区別します",
      period:
        "契約期間の売上：報告期間中の売上。稼働日によって変わり、ARRに加算できません。",
      opportunities:
        "確率加重前の商談：未契約の潜在案件。本モデルの契約済み未稼働プールには含めません。",
      devices:
        "稼働機器数：利用量やフリートの規模であり、有効な有償ソフトウェア契約の証明ではありません。",
      gateTitle: "自動計上せず、節目ごとに確認",
      gate: "契約 → 導入 → 稼働・有償 → 継続料金の年換算。契約ごとに稼働証跡、請求条件、重複を確認します。本モデルは2つの未稼働区分への割り当て順序を仮定しません。",
      source:
        "出典・範囲：VC Pitchの固定版74062d9、vc-stageおよびARR定義。V6用語の基準は9074598。公開済みの丸めたシミュレーション入力、単位は百万米ドル。顧客記録なし。両版で同じモデルを使用します。",
      boundary:
        "Headless Neuro-Symbolic AIの位置付けを維持。新AI OSは引き続きUAT段階です。この財務シミュレーションは本番検証を示しません。",
      offline:
        "オフライン・キーボード操作・動きを抑える設定に対応。印刷には定義と現在のシナリオを含みます。",
      invalid:
        "0〜17の有限の金額を入力してください。修正されるまで前の結果は無効です。",
      pending: "有効な入力を待機中",
      rate: "未稼働プール1,700万米ドルの稼働率",
      remaining: "未稼働残高",
      gap: "目標3,000万米ドルまでの不足額",
      steps: [
        "出発点：2027年6月の稼働ソフトウェアARR目標は1,500万米ドル。確認済み残高ではありません。",
        "未稼働プール：導入中700万＋契約済み導入待ち1,000万＝1,700万米ドル。すべて仮定です。",
        "目標への計算：3,000万−1,500万＝必要稼働額1,500万。1,500÷1,700 ≈ 88.2%。",
        "現在のシナリオ：",
      ],
      stepLabel: "ステップ",
      paused: "一時停止中",
      playing: "再生中",
      complete: "完了",
    },
  };
  const host = document.getElementById("activation-scene");
  const $ = (id) => host.querySelector(`#${id}`);
  const params = new URLSearchParams(location.search);
  let language = Object.hasOwn(copy, params.get("lang"))
      ? params.get("lang")
      : "en",
    step = 0,
    timer = null;
  const money = (n) => `$${Number(n.toFixed(12))}M`;
  const read = () =>
    $("amount").value.trim() === ""
      ? null
      : Activation.calculate($("amount").valueAsNumber);
  function renderStep() {
    const c = copy[language],
      value = read();
    $("step").textContent =
      `${c.stepLabel} ${step + 1}/4 · ${timer ? c.playing : step === 3 ? c.complete : c.paused} — ${c.steps[step]}${step === 3 ? (value ? ` ${money(15)} + ${money(value.activation)} = ${money(value.yearEnd)}; ${c.remaining}: ${money(value.remaining)}.` : c.pending) : ""}`;
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    renderStep();
  }
  function renderResult() {
    const c = copy[language],
      v = read();
    $("amount").setAttribute("aria-invalid", String(!v));
    $("error").textContent = v ? "" : c.invalid;
    $("year-end").textContent = v ? money(v.yearEnd) : "—";
    $("equation").textContent = v
      ? `${money(15)} + ${money(v.activation)} = ${money(v.yearEnd)}`
      : c.pending;
    $("result").textContent = v
      ? `${v.conversion.toFixed(1)}% · ${c.rate}`
      : "";
    $("remaining").textContent = v
      ? `${c.remaining}: ${money(v.remaining)}`
      : "";
    $("gap").textContent = v ? `${c.gap}: ${money(v.gap)}` : "";
    $("fill").style.width = v
      ? `${Math.min(100, (v.yearEnd / 30) * 100)}%`
      : "0%";
    if (v) $("slider").value = String(v.activation);
    $("play").disabled = !v;
    $("next").disabled = !v;
    $("replay").disabled = !v;
    renderStep();
  }
  function renderLanguage() {
    const c = copy[language];
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.title = `ITEM · ${c.walk}`;
    host.querySelectorAll("[data-t]").forEach((el) => {
      el.textContent = c[el.dataset.t];
    });
    host
      .querySelectorAll("[data-lang]")
      .forEach((el) =>
        el.setAttribute("aria-pressed", String(el.dataset.lang === language)),
      );
    $("slider").setAttribute("aria-label", c.amount);
    renderResult();
  }
  function play() {
    pause();
    if (!read()) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      step = Math.min(3, step + 1);
      renderStep();
      return;
    }
    if (step === 3) step = 0;
    timer = setInterval(() => {
      step = Math.min(3, step + 1);
      if (step === 3) pause();
      else renderStep();
    }, 2400);
    renderStep();
  }
  host.querySelectorAll("[data-lang]").forEach((el) =>
    el.addEventListener("click", () => {
      language = el.dataset.lang;
      renderLanguage();
    }),
  );
  $("amount").addEventListener("input", () => {
    pause();
    step = 0;
    renderResult();
  });
  $("slider").addEventListener("input", () => {
    pause();
    step = 0;
    $("amount").value = $("slider").value;
    renderResult();
  });
  $("reset").addEventListener("click", () => {
    pause();
    step = 0;
    $("amount").value = Activation.assumptions.defaultActivation;
    renderResult();
  });
  for (const mode of ["brief", "detail"])
    $(mode).addEventListener("click", () => {
      $("diligence").hidden = mode !== "detail";
      for (const id of ["brief", "detail"])
        $(id).setAttribute("aria-pressed", String(id === mode));
    });
  $("play").addEventListener("click", play);
  $("pause").addEventListener("click", pause);
  $("replay").addEventListener("click", () => {
    step = 0;
    play();
  });
  $("next").addEventListener("click", () => {
    pause();
    step = Math.min(3, step + 1);
    renderStep();
  });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  reduce.addEventListener("change", (event) => {
    if (event.matches) pause();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  if (params.get("view") === "detail") $("detail").click();
  renderLanguage();
})();

/* Public, hypothetical workflow design. No customer or financial records. */
window.ITEMLandContent = (() => {
  const t = (en, zh, ja) => ({ en, zh, ja });
  return {
    version: 1,
    title: t(
      "Who buys the first pilot?",
      "谁买第一单？",
      "最初の試行を買うのは誰か",
    ),
    intro: t(
      "One held shipment. Two buying paths. Payment buys a bounded evaluation; authority must be granted separately.",
      "同一票受限货物，两条采购路径。付费购买有边界的评估，执行权限须另行授权。",
      "同じ保留貨物、二つの購買経路。支払いは範囲を限定した評価の対価。実行権限には別の承認が必要。",
    ),
    status: t(
      "Illustrative proposal · not a customer result",
      "方案示意，非客户实测结果",
      "提案例、顧客の実測結果ではない",
    ),
    task: t(
      "Valid appointment + truck at gate + warehouse hold. Keep the hold; ask the authorized reviewer before release.",
      "预约有效、车辆到门，但仓库仍有 hold。保留限制，放行前交授权人员复核。",
      "予約は有効、車両は到着、倉庫には保留あり。保留を維持し、解除前に権限を持つ担当者が確認する。",
    ),
    paths: [
      {
        name: t("01 · On-site operations", "01 · 现场运营", "01 · 現場運用"),
        buyer: t(
          "Site operations sponsors the budget. The warehouse owner procures WMS, the yard owner YMS, and the fulfillment automation owner WES; procurement signs, IT and safety approve integration scope. These are proposed roles, to confirm per buyer.",
          "现场运营发起预算。仓库负责人采购 WMS，场院负责人采购 YMS，履约自动化负责人采购 WES；采购签约，IT 与安全负责人审核集成范围。角色为建议，须逐客户确认。",
          "現場運用が予算を起案。倉庫責任者はWMS、ヤード責任者はYMS、出荷自動化責任者はWESを調達。購買が契約し、ITと安全担当が接続範囲を承認。役割は顧客ごとに要確認。",
        ),
        scope: t(
          "Start with one gate exception at one site. Use approved appointment, hold and receipt exports. The warehouse supervisor owns the answer key and signs the review; the operator handles escalation.",
          "从单站点的一类门岗异常开始。使用获批的预约、hold 与回执导出；仓库主管负责基准答案并签署复核，操作员负责升级。",
          "一拠点のゲート例外から開始。承認済みの予約、保留、受領記録を利用。倉庫監督者が正解基準を管理し確認に署名、運用担当が引き継ぐ。",
        ),
        stages: [
          t(
            "First payment: a fixed-scope pilot statement of work with budget owner, fee, duration and sample agreed before work. Price pending negotiation.",
            "首次付费：开工前约定预算负责人、费用、周期和样本的固定范围试点合同。价格待协商。",
            "初回支払い：予算責任者、料金、期間、標本を着手前に合意した試行契約。金額は要協議。",
          ),
          t(
            "Acceptance: supervisor checks handling time, false release/hold decisions, human takeovers and linked receipts against a frozen manual baseline. Thresholds agreed before the pilot.",
            "验收：主管对照冻结的人工基线，核对处理时长、误放与误拦、人工接管及关联回执。阈值在试点前约定。",
            "検収：監督者が固定した手作業基準に対し、処理時間、誤解除と誤保留、人への引継ぎ、関連受領記録を確認。閾値は事前合意。",
          ),
          t(
            "Annual contract: only after signed acceptance, a funded recurring scope and agreed support, security and service terms. Write access requires a separate authorization.",
            "转年约：签署验收、有预算的经常性范围，以及支持、安全与服务条款均明确后签约。写入权另行授权。",
            "年契約：検収署名、継続予算、支援、安全、サービス条件の合意後に契約。書込み権限は別承認。",
          ),
          t(
            "Expand: repeat the baseline and acceptance at another site or department; confirm the new owner and budget. A successful site does not authorize all sites.",
            "扩张：新站点或部门重新建立基线和验收，确认新负责人及预算。单站点通过不代表所有站点获批。",
            "拡張：別拠点や部門で基準と検収を再実施。新しい責任者と予算を確認。一拠点の合格は全拠点の承認ではない。",
          ),
        ],
      },
      {
        name: t("02 · Existing systems", "02 · 已有系统", "02 · 既存システム"),
        buyer: t(
          "The business process owner funds an incremental exception-review pilot; IT owns data access and security, procurement signs. Existing WMS/YMS/WES remain the systems of record. Proposed buying roles require confirmation.",
          "业务流程负责人为增量异常复核试点出预算；IT 负责数据访问和安全，采购签约。已有 WMS、YMS、WES 继续作为记录系统。采购角色须确认。",
          "業務責任者が例外確認の追加試行を予算化、ITがデータアクセスと安全を管理し購買が契約。既存WMS、YMS、WESを記録元として継続。購買役割は要確認。",
        ),
        scope: t(
          "Business defines allowed fields, held-out cases and baseline answers. IT approves read-only export scope, retention and redaction. A named business reviewer adjudicates disagreements; no production credentials are needed for this demo.",
          "业务定义允许字段、留出案例和基准答案；IT 批准只读导出范围、保留期与脱敏。指定业务复核人裁决分歧；本演示无需生产凭证。",
          "業務が利用可能項目、未使用の評価例、正解基準を定義。ITが読取り専用の出力範囲、保持期間、匿名化を承認。指定業務担当が不一致を判定。このデモに本番認証情報は不要。",
        ),
        stages: [
          t(
            "First payment: a bounded read-only pilot contract, funded by the process owner. Agree integration effort, sample and fee first; no assumed price or savings.",
            "首次付费：流程负责人出资的有界只读试点合同。先约定集成投入、样本和费用，不预设价格或节省金额。",
            "初回支払い：業務責任者が資金を出す範囲限定の読取り専用試行契約。接続工数、標本、料金を事前合意。価格や削減額は未確定。",
          ),
          t(
            "Acceptance: the business reviewer compares the same frozen cases with the existing workflow; report time, false decisions, takeovers and receipt completeness, including failures.",
            "验收：业务复核人用同一批冻结案例对照现有流程，报告时长、误判、接管及回执完整性，包含失败案例。",
            "検収：業務担当が同じ固定例を既存業務と比較。時間、誤判定、引継ぎ、受領記録の完全性を失敗例も含めて報告。",
          ),
          t(
            "Annual contract: business acceptance plus IT security review, recurring budget and service terms. Read-only operation can remain the contracted scope; pilot success grants no write rights.",
            "转年约：业务验收、IT 安全审核、经常性预算与服务条款齐备。年约可保持只读，试点成功不授予写入权。",
            "年契約：業務検収、ITの安全審査、継続予算、サービス条件が必要。読取り専用のまま契約可能。試行合格で書込み権限は付与されない。",
          ),
          t(
            "Expand: add a department or another approved data source only with its owner, access review and new acceptance set. Reuse the evaluation method, not unreviewed permissions.",
            "扩张：新增部门或获批数据源须有对应负责人、访问审核和新验收集。复用评估方法，权限重新审核。",
            "拡張：部門や承認済みデータ源を増やす際も、担当者、アクセス審査、新しい検収例が必要。評価手法を再利用し権限は再審査。",
          ),
        ],
      },
    ],
    headers: [
      t("Option", "选择", "選択肢"),
      t(
        "Evidence for the same hold",
        "同一 hold 的证据要求",
        "同じ保留に必要な証拠",
      ),
      t("Intervention", "介入方式", "介入方法"),
      t("Cost to establish", "需核定的成本", "確認すべき費用"),
    ],
    options: [
      [
        t("Existing software", "现有软件", "既存ソフト"),
        t(
          "Configured hold rules, source records and audit log; confirm installation capabilities.",
          "配置规则、源记录和审计日志；需核实现有版本能力。",
          "設定済み保留規則、元記録、監査ログ。導入版の能力を要確認。",
        ),
        t(
          "Operator follows configured workflow; authorized owner clears the hold.",
          "操作员按配置流程处理，授权负责人解除 hold。",
          "設定済み手順で運用担当が処理し、権限者が保留を解除。",
        ),
        t(
          "License, configuration and operator review effort; quote required.",
          "许可、配置及人工复核投入，须报价。",
          "ライセンス、設定、人の確認工数。見積りが必要。",
        ),
      ],
      [
        t("General-purpose Agent", "通用 Agent", "汎用Agent"),
        t(
          "Approved retrieval, citations and policy tests must be added and evaluated.",
          "需补充并评估获批检索、引用和规则测试。",
          "承認済み検索、引用、規則テストの追加と評価が必要。",
        ),
        t(
          "Draft recommendation; human reviews. Any tool action needs scoped authorization.",
          "生成建议供人复核，工具执行需有界授权。",
          "提案を人が確認。ツール実行には範囲を定めた承認が必要。",
        ),
        t(
          "Model use, connectors, guardrails and review; no measured price comparison.",
          "模型、连接器、约束及复核成本，无实测价格对比。",
          "モデル、接続、制約、人の確認費。実測価格比較なし。",
        ),
      ],
      [
        t("Integrator", "集成商", "インテグレーター"),
        t(
          "Mapping, custom rules, acceptance scripts and support ownership.",
          "字段映射、定制规则、验收脚本与支持责任。",
          "項目対応、個別規則、検収手順、保守責任。",
        ),
        t(
          "Builds a workflow; customer controls deployment and release authority.",
          "交付定制流程，客户控制部署与放行权限。",
          "業務手順を構築。顧客が導入と解除権限を管理。",
        ),
        t(
          "Project delivery, change requests and maintenance; quote required.",
          "项目交付、变更与维护成本，须报价。",
          "構築、変更、保守費。見積りが必要。",
        ),
      ],
      [
        t("ITEM", "ITEM", "ITEM"),
        t(
          "Proposed evidence → policy → authorized action → receipt chain; test against the same frozen cases.",
          "拟议证据、规则、授权动作、回执链；使用同一冻结案例评估。",
          "証拠、規則、承認済み操作、受領記録の連鎖を提案。同じ固定例で評価。",
        ),
        t(
          "Read-only recommendation first; missing evidence escalates. Release requires separate authority.",
          "先提供只读建议，缺证据升级人工。放行须另行授权。",
          "最初は読取り専用の提案。不足証拠は人に引継ぎ。解除には別承認。",
        ),
        t(
          "Pilot, integration, recurring software and review effort; negotiated, not a proven cost advantage.",
          "试点、集成、经常性软件及复核投入；待协商，非已证实成本优势。",
          "試行、接続、継続ソフト、人の確認費。要協議、費用優位は未実証。",
        ),
      ],
    ],
    labels: {
      buyer: t("Budget & accountability", "预算与责任", "予算と責任"),
      scope: t("First acceptance scope", "首个验收范围", "最初の検収範囲"),
      journey: t(
        "From first payment to expansion",
        "从首次付费到扩张",
        "初回支払いから拡張へ",
      ),
      comparison: t(
        "Four ways to handle the same exception",
        "同一异常的四种处理选择",
        "同じ例外への四つの選択肢",
      ),
      compareNote: t(
        "Evaluation framework, not a vendor benchmark. No measured win rate, price or savings is available.",
        "评估框架，非厂商实测排名。无实测胜率、价格或节省金额。",
        "評価の枠組みでありベンダーの実測順位ではない。勝率、価格、削減額の実測値なし。",
      ),
      permission: t("Write permission", "写入权限", "書込み権限"),
      deny: t(
        "Denied · read-only pilot",
        "拒绝，保持只读试点",
        "拒否、読取り専用で試行",
      ),
      request: t(
        "Requested · approval pending",
        "申请中，待批准",
        "申請中、承認待ち",
      ),
      evidence: t("Hold evidence", "Hold 证据", "保留の証拠"),
      complete: t("Available for review", "可供复核", "確認用あり"),
      missing: t(
        "Missing · escalate to human",
        "缺失，转人工",
        "不足、人に引継ぎ",
      ),
      play: t("Play", "播放", "再生"),
      pause: t("Pause", "暂停", "一時停止"),
      replay: t("Replay", "重播", "最初から"),
      next: t("Next step", "下一步", "次へ"),
      print: t("Print", "打印", "印刷"),
      ready: t(
        "Conditions changed / no result. Replay to evaluate this configuration.",
        "条件已变更或尚无结果。重播以评估当前配置。",
        "条件変更済み、または結果なし。現在の条件で再生して評価。",
      ),
      readOnly: t(
        "Simulated: keep hold, produce a read-only review packet. No write operation or authorization is issued.",
        "模拟：保留 hold，生成只读复核包。不执行写入，也不授予权限。",
        "模擬：保留を維持し読取り専用確認資料を作成。書込みも権限付与も行わない。",
      ),
      escalate: t(
        "Simulated: evidence missing. Keep hold and request human review; receipt completeness cannot pass yet.",
        "模拟：证据缺失。保留 hold 并请求人工复核，回执完整性暂不能通过。",
        "模擬：証拠不足。保留を維持し人に確認を依頼。受領記録の完全性は未合格。",
      ),
      motion: t(
        "Reduced motion: use Next step; automatic playback is off.",
        "减动模式：请逐步查看，自动播放关闭。",
        "動きを減らす設定：次へで確認。自動再生は無効。",
      ),
      footer: t(
        "Scope & source: public hypothetical workflow, using V6 terminology (9074598) and the vc-pitch commercial framing (74062d9). One-time pilot fees are not live ARR. Headless Neuro-Symbolic AI is retained; the new AI OS remains UAT. No live UAT connection, customer data, measured pilot outcome or production action. All commercial gates are proposals pending buyer agreement.",
        "范围与来源：公开假设流程，沿用 V6 术语 9074598 与 vc-pitch 商业口径 74062d9。一次性试点费不计入在运 ARR。保留 Headless Neuro-Symbolic AI，新版 AI OS 仍为 UAT。不连接真实 UAT，无客户数据、实测试点结果或生产操作。商业门槛均为建议，待买方约定。",
        "範囲と出典：V6用語 9074598 と vc-pitch の商業方針 74062d9 に基づく公開仮説例。一時的な試行料金は稼働ARRに含めない。Headless Neuro-Symbolic AIを維持、新AI OSはUAT段階。本番UAT接続、顧客データ、試行実測結果、本番操作なし。商業条件は買い手との合意待ち。",
      ),
    },
  };
})();

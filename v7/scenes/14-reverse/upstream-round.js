(function (root) {
  'use strict';
  const baseline = Object.freeze({ preMoney: 600000000, primary: 30000000, target: '2027-06' });
  // Integer dollars and the unreduced rational are the reuse boundary for scene 12.
  function calculateRound(preMoney = baseline.preMoney, primary = baseline.primary) {
    if (![preMoney, primary].every(n => Number.isSafeInteger(n) && n > 0) || !Number.isSafeInteger(preMoney + primary)) {
      throw new RangeError('Use positive whole USD amounts with a safe integer total.');
    }
    const postMoney = preMoney + primary;
    return Object.freeze({ preMoney, primary, postMoney, ownership: Object.freeze({ numerator: primary, denominator: postMoney, value: primary / postMoney }) });
  }
  const copy = {
    en: {
      title: 'What this round must deliver', kicker: '10 / Proposed financing · June 2027',
      intro: 'Capital buys verifiable operating progress. Each allocation needs an accountable role and evidence before a milestone can be accepted.',
      language: 'Language', edition: 'Reading mode', full: 'Full', brief: 'Brief', terms: 'Proposed primary equity round', pre: 'Pre-money valuation', raise: 'Primary capital', post: 'Post-money valuation', stake: 'New investor ownership',
      basis: 'Source: public VC Pitch, revision 74062d9, financing exhibit. Proposed terms, not a completed raise. USD throughout. No option-pool increase, convertibles or secondary sales assumed; no future dilution modeled.',
      formula: 'Ownership = primary capital / post-money. Full precision is retained; only the displayed percentage is rounded.',
      uses: 'Three allocations. Three acceptance trails.', owner: 'Accountable role', proof: 'Required acceptance evidence', pending: 'Proposed milestone · evidence pending', scope: 'Scope: planned use of this round, not achieved results. Source: VC Pitch 74062d9; roles and evidence gates below are proposed acceptance criteria.',
      assumptions: 'Explore different terms', preInput: 'Pre-money (whole USD)', raiseInput: 'Primary capital (whole USD)', apply: 'Apply scenario', reset: 'Restore proposed terms', invalid: 'Enter positive whole USD amounts with a safe integer total.',
      draft: 'Edited inputs have not been applied. All results and allocations below show the last valid calculation.',
      unapplied: 'These inputs were not applied. All results and allocations below show the last valid calculation.',
      scenario: 'Illustrative scenario applied. Previous calculations are invalid; proposed terms and evidence do not validate this scenario.', baseline: 'Proposed baseline restored. Operating evidence remains pending.',
      play: 'Play walkthrough', pause: 'Pause', replay: 'Replay', previous: 'Previous step', next: 'Next step', print: 'Print', step: 'Selected allocation', reduced: 'Reduced motion: use the step buttons. Automatic playback is disabled.',
      team: 'Responsibilities before names', teamBody: 'These are responsibility roles, not confirmed appointments. No personal names or biographies are asserted. Acceptance owners must be confirmed before delivery.',
      limits: 'Evidence still to obtain', limitsBody: 'Release acceptance, independent paid activation and cash receipts, second-site acceptance, and measured deployment and support costs remain to be verified. No runway or prior financing claims are carried forward.',
      technology: 'Headless Neuro-Symbolic AI retained. New AI OS remains UAT; this preview uses no live systems.',
      total: 'Total allocation', keys: 'Keyboard: Tab to controls, Enter or Space to activate; Left and Right arrows step through allocations outside form fields.',
      cards: [
        ['Product and R&D', 'Product and engineering leads; independent release acceptance role', 'Release headless APIs, verify actions, and package a second-site rollout.', 'Versioned release and API contract; reproducible action-verification results; signed release acceptance and second-site deployment checklist.'],
        ['Enterprise sales', 'Enterprise sales lead; finance collection and customer acceptance roles', 'Activate signed sites and demonstrate repeatable expansion with independent operators.', 'Anonymized paid go-live acceptance; matched invoice and cash receipt; independent-operator expansion acceptance. A signature alone is not paid activation.'],
        ['Robotics and network infrastructure', 'Robotics and infrastructure leads; site acceptance and cost-control roles', 'Extend fleet integrations and measure support costs at each additional site.', 'Fleet integration acceptance; second-site commissioning record; deployment and ongoing support cost ledger with site scope and measurement period.']
      ]
    },
    zh: {
      title: '本轮资金必须换来什么', kicker: '10 / 拟议融资 · 2027 年 6 月', intro: '资金应换来可查验的经营进展。每笔预算都须明确责任角色，并在里程碑验收前拿到证据。',
      language: '语言', edition: '阅读模式', full: '完整版', brief: '简版', terms: '拟议新股融资', pre: '投前估值', raise: '新股融资', post: '投后估值', stake: '新投资人持股',
      basis: '来源：公开 VC Pitch，版本 74062d9，融资章节。条款为拟议，融资尚未完成。全部金额为美元。假设不扩大期权池，无可转证券或老股转让；未模拟未来稀释。', formula: '持股＝新股融资额／投后估值。保留全精度，仅显示百分比时四舍五入。',
      uses: '三笔资金，三条验收链。', owner: '责任角色', proof: '待取得的验收证据', pending: '拟议里程碑 · 证据待验证', scope: '范围：本轮资金的计划用途，不是已实现结果。来源：VC Pitch 74062d9；下列角色及证据门槛为拟议验收标准。',
      assumptions: '调整条款试算', preInput: '投前估值（整数美元）', raiseInput: '新股融资（整数美元）', apply: '应用模拟', reset: '恢复拟议条款', invalid: '请输入正整数美元，合计须在安全整数范围内。', draft: '本次编辑尚未应用。以下结果及预算均为上次有效计算。', unapplied: '本次输入未应用。以下结果及预算均为上次有效计算。', scenario: '已应用模拟。旧计算失效；拟议条款及证据不构成本模拟的验证。', baseline: '已恢复拟议基线。经营证据仍待验证。',
      play: '播放走查', pause: '暂停', replay: '重播', previous: '上一步', next: '下一步', print: '打印', step: '当前资金用途', reduced: '减动模式：请用逐步按钮，自动播放已禁用。',
      team: '先明确职责，再确认人选', teamBody: '此处为责任角色，不代表已确认任命。不展示姓名或履历。交付前仍须确认验收负责人。', limits: '仍需取得的证据', limitsBody: '发布验收、独立客户付费上线与回款、第二站验收、部署及支持成本均待验证。不沿用旧融资或现金期限。', technology: '保留 Headless Neuro-Symbolic AI。新版 AI OS 仍为 UAT；本预览不连接真实系统。', total: '预算合计', keys: '键盘：Tab 移动，Enter 或空格操作；表单外用左右箭头逐步查看。',
      cards: [
        ['产品研发', '产品及工程负责人；独立发布验收角色', '发布 Headless API，完善动作校验，产品化第二站部署。', '带版本的发布及 API 契约；可复现的动作校验记录；发布验收及第二站部署清单。'],
        ['企业销售', '企业销售负责人；财务回款及客户验收角色', '推动已签站点上线，验证独立运营客户的可复制扩张。', '匿名化付费上线验收；匹配的发票及回款；独立运营客户扩站验收。签约本身不等于付费上线。'],
        ['机器人与网络基础设施', '机器人及基础设施负责人；站点验收及成本管理角色', '扩展机群集成，衡量每个新增站点的支持成本。', '机群集成验收；第二站调试验收记录；注明站点范围和统计期间的部署及持续支持成本台账。']
      ]
    },
    ja: {
      title: '今回の資金で何を実証するか', kicker: '10 / 資金調達案 · 2027年6月', intro: '資金を検証可能な事業の進展につなげる。各配分には責任を負う役割と、達成を承認するための証拠が必要。',
      language: '言語', edition: '表示モード', full: '詳細版', brief: '要約版', terms: '新株発行による調達案', pre: '調達前評価額', raise: '新株調達額', post: '調達後評価額', stake: '新規投資家の持分',
      basis: '出典：公開 VC Pitch、版 74062d9、資金調達の項。提示条件であり調達完了ではない。金額は米ドル。オプションプール拡大、転換証券、既存株式売却は想定せず、将来の希薄化は計算外。', formula: '持分＝新株調達額／調達後評価額。精度を保持し、表示する百分率だけを丸める。',
      uses: '三つの配分と検収への道筋', owner: '責任を負う役割', proof: '取得すべき検収証拠', pending: '計画段階 · 証拠は未検証', scope: '範囲：今回の資金使途の計画であり、達成済みの成果ではない。出典：VC Pitch 74062d9。以下の役割と証拠条件は検収基準案。',
      assumptions: '条件を変えて試算', preInput: '調達前評価額（整数米ドル）', raiseInput: '新株調達額（整数米ドル）', apply: '試算を適用', reset: '提示条件に戻す', invalid: '正の整数米ドルを入力。合計は安全な整数の範囲内。', draft: '編集した入力は未適用。以下の結果と配分は前回の有効な計算。', unapplied: '今回の入力は未適用。以下の結果と配分は前回の有効な計算。', scenario: '試算を適用。以前の計算は無効。提示条件と証拠はこの試算を検証するものではない。', baseline: '提示条件に復帰。事業の証拠は引き続き未検証。',
      play: '順に再生', pause: '一時停止', replay: '最初から', previous: '前へ', next: '次へ', print: '印刷', step: '選択中の配分', reduced: '動きを減らす設定：ステップボタンを使用。自動再生は無効。',
      team: '人名より先に役割を明確に', teamBody: '記載は責任を負う役割であり、確定した任命ではない。氏名や経歴は記載しない。納品前に検収責任者の確認が必要。', limits: '引き続き必要な証拠', limitsBody: 'リリース検収、独立顧客の有償稼働と入金、追加拠点の検収、導入費と保守費は未検証。過去の調達条件や資金残存期間は転用しない。', technology: 'Headless Neuro-Symbolic AI を維持。新 AI OS は引き続き UAT。本プレビューは実システムに接続しない。', total: '配分合計', keys: 'キーボード：Tab で移動、Enter またはスペースで操作。フォーム外では左右矢印で順に確認。',
      cards: [
        ['製品・研究開発', '製品・開発責任者、独立したリリース検収の役割', 'ヘッドレス API、操作検証、追加拠点への導入手順を製品化。', '版を固定したリリースと API 契約、再現可能な操作検証、リリース検収と追加拠点導入チェックリスト。'],
        ['法人営業', '法人営業責任者、財務の入金確認と顧客検収の役割', '契約済み拠点を稼働させ、独立顧客への横展開を実証。', '匿名化した有償稼働検収、対応する請求書と入金、独立顧客の追加拠点検収。契約締結だけでは有償稼働を示さない。'],
        ['ロボット・ネットワーク基盤', 'ロボット・基盤責任者、拠点検収と原価管理の役割', 'フリート連携を拡張し、追加拠点ごとの保守費を測定。', 'フリート連携検収、追加拠点の立ち上げ検収記録、拠点範囲と測定期間を明記した導入費・継続保守費台帳。']
      ]
    }
  };
  const allocations = Object.freeze([45, 35, 20]);
  const api = Object.freeze({ baseline, calculateRound, allocations, copy, sourceRevision: '74062d9' });
  if (typeof module !== 'undefined') module.exports = api;
  else root.ItemRound = api;
})(typeof globalThis === 'undefined' ? this : globalThis);

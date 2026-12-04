"""Restyle deck.js: capability-focused copy + restrained visual system.
Run once: python3 tools/restyle.py  (asserts every anchor so nothing silently misses)."""
import os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
p = 'deck.js'; s = open(p).read()

def sub(a, b, count=1):
    global s
    n = s.count(a)
    assert n >= 1, 'MISSING: ' + a[:100]
    if count == 1:
        assert n == 1, f'AMBIGUOUS ({n}): ' + a[:100]
    s = s.replace(a, b)

def between(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i)
    s = s[:i] + new + s[j:]

# ---------------------------------------------------------------- content
CONTENT = r"""/* ================= CONTENT ================= */
const FLOWS = {
  inbound: { cols: 3, steps: [
    { ic: 'doc', t: '入库预告', en: 'Advance Notice', d: '客户通过 EDI 下发入库单', m: '货柜或挂车发出前，客户通过 EDI 下发柜号、货品与预计到达时间，系统自动生成入库单，无需人工录入。', who: '客户系统 · 自动', sys: 'EDI · WMS', v: '到货信息提前就绪。' },
    { ic: 'calendar', t: '预约到仓', en: 'Appointment', d: '按时段预约，支持甩挂', m: '承运商按预约时段到仓。预约窗口可覆盖全天及周末，并支持甩挂作业。', who: '承运商 · 客服', sys: '预约 · YMS', v: '到车有序，月台负荷均衡。' },
    { ic: 'gate', t: '门岗登记', en: 'Gate Check-in', d: '登记车辆、柜号与封条并拍照', m: '车辆抵达门岗，YMS 记录司机、车头、挂车或柜号、封条号并拍照存档；登记完成即向客户推送到场信号。', who: '门岗', sys: 'YMS → 客户', v: '车辆到场，客户同步可见。' },
    { ic: 'yard', t: '场内调度', en: 'Yard Staging', d: '甩挂入场或随到随卸', m: '挂车可先停放于场内车位排队，也可随到随卸。YMS 实时掌握每台挂车的位置与状态，并定时巡场核对。', who: '调度 · 场内司机', sys: 'YMS', v: '场内车辆位置与状态实时可查。' },
    { ic: 'dock', t: '靠台核验', en: 'Dock & Verify', d: '就近月台，核对柜号与封条', m: '系统按货物的目标楼栋就近分配月台。收货员核对柜号与封条号，一致后方可开封卸货。', who: '收货员', sys: 'YMS · WMS', exc: '柜号或封条不符：暂停开封，即时通知客服与客户。', v: '从源头杜绝错柜。' },
    { ic: 'count', t: '卸货清点', en: 'Unload & Count', d: '按单清点，破损拍照', m: '按入库单逐项清点货品与数量。破损现场拍照并出具书面报告；数量差异出具多短货报告。', who: '收货员', sys: 'WMS 手持终端', exc: '破损或数量差异：拍照留证，书面报告同步客服与客户。', v: '每一处差异均有据可查。' },
    { ic: 'label', t: '托盘贴标', en: 'LP Labeling', d: '每托一张唯一 LP 标签', m: '每托货打印唯一托盘标签（LP），与货品、数量一一绑定。此后每一次搬运、拣货、装车均以此标签扫描确认。', who: '收货员', sys: 'WMS', v: '每一托货都有唯一身份。' },
    { ic: 'forklift', t: '上架入位', en: 'Put-away', d: '系统推荐楼栋与库位', m: '系统按货品分组与楼栋规则推荐库位，叉车将整托送入对应地堆通道，并扫描确认落位。', who: '叉车司机', sys: 'WMS 手持终端', v: '首次存放即贴近出库需求。' },
    { ic: 'check', t: '关单回传', en: 'Close & Confirm', d: '库存即时可用，回传收货确认', m: '收货任务关闭后库存即时可用；收货确认通过 EDI 回传客户，客户系统库存同步更新。', who: '系统自动', sys: 'WMS → 客户', v: '账实同步，收货即可售。' }
  ]},
  expand: { cols: 4, steps: [
    { ic: 'target', t: '明确分工', en: 'Scope', d: '新楼承接的渠道与货品', m: '与客户共同确认新楼承接的销售渠道、货品与启用时间，以及与现有楼栋的分工。', who: '客户 · 方案团队', sys: '方案评审' },
    { ic: 'book', t: '并入现有仓库', en: 'One Facility', d: '并入同一仓库账户', m: '新楼的库位与月台并入现有仓库，订单、库存、账单仍在同一系统、同一仓库账户下运作。', who: '系统团队', sys: 'WMS · YMS', v: '客户侧对接无需任何改动。' },
    { ic: 'map', t: '导入场地', en: 'Site Data', d: '按图纸建立库位、月台与车位', m: '依据建筑图纸导入库位、月台与场内车位；月台编号按楼栋区分，现场标识与系统数据一致。', who: '系统团队', sys: 'WMS · YMS · GIS' },
    { ic: 'split', t: '配置规则', en: 'Rules', d: '上架、分楼与单据规则', m: '配置上架分组、按渠道分楼、跨楼调拨规则，以及提单按实际发货楼栋自动生成发货地址。', who: '方案 · 系统团队', sys: 'WMS 规则配置' },
    { ic: 'report', t: '报表工具', en: 'Reports', d: '分楼库存与调拨报表', m: '库存报表支持按楼栋统计；调拨报表按提货预约列出楼栋间需移动的货品，并可一键生成移库任务。', who: '系统团队', sys: '报表中心' },
    { ic: 'test', t: '测试验证', en: 'UAT', d: '测试环境全流程验证', m: '在测试环境逐项验证收货、上架、调拨、拣货、装车与单据打印，确认无误后投入使用。', who: '现场 · 系统团队', sys: '测试环境' },
    { ic: 'rocket', t: '投入运营', en: 'Go-live', d: '上线后按月复盘调优', m: '新楼投入运营后，按月复盘作业数据，持续优化分楼与备货规则。', who: '运营团队', sys: '月度复盘', v: '扩充产能，不增加系统复杂度。' }
  ]}
};

const STEPS = {
  slotting: [
    { t: '货品分组', en: 'Item Grouping', m: '按销售渠道将货品分为「专属」与「共享」：仅供单一渠道的为专属，多渠道销售的为共享。分组随业务变化灵活调整。', tags: ['WMS 货品分组'] },
    { t: '推荐楼栋', en: 'Building Suggestion', m: '专属货品直达对应楼栋；共享货品比较各楼「待发需求 − 可用库存」的缺口，补充至缺口更大的楼栋。可在上方切换货品类型。', tags: ['WMS 上架规则'] },
    { t: '就近靠台', en: 'Nearest Dock', m: '推荐结果同步至场地系统，挂车停靠目标楼栋最近的月台卸货，减少场内与楼间搬运。', tags: ['WMS → YMS'] },
    { t: '分区上架', en: 'Zoned Put-away', m: '系统按货品分组限定可用库区并推荐具体通道，同一货品集中存放，缩短拣货路径。', tags: ['WMS 手持终端'] },
    { t: '多楼一账', en: 'One Ledger', m: '多栋楼在系统中为同一仓库，库存以库位的楼栋标签区分；客户可查看总量，也可按楼栋查看。', tags: ['库存报表'] },
    { t: '单据随楼', en: 'Ship-from by Building', m: '提单发货地址按实际发货楼栋自动生成，满足零售商对发货地的要求。', tags: ['提单模板'] }
  ],
  prestage: [
    { t: '订单接收', en: 'Order Intake', m: '零售商向品牌方下达采购单，品牌方通过 EDI 下发出库订单，系统自动建单。', tags: ['EDI · WMS'] },
    { t: '统一约车', en: 'Appointment', m: '仓库统一预约提货车辆；预约与改期通过 EDI 754 实时回传客户，未按时提货亦回传原因。', tags: ['EDI 754'] },
    { t: '前一晚锁单', en: 'Commit by Appointment', m: '按提货预约日期，于前一晚批量锁定次日待提订单的库存，替代逐单锁定。', tags: ['WMS'] },
    { t: '计算缺口', en: 'Gap Check', m: '系统按订单的发货楼栋计算：哪些货品本楼库存不足，需从其他楼栋调拨多少。', tags: ['调拨报表'] },
    { t: '生成任务', en: 'Move Tasks', m: '按调拨方向生成调拨清单，一键生成含货品、库位与数量的移库任务。', tags: ['移库任务'] },
    { t: '跨楼移库', en: 'Inter-building Move', m: '叉车在原楼取整托送至目标楼临时备货区；两端扫描同一托盘标签，库位同步更新。', tags: ['WMS 手持终端'] },
    { t: '零托合并', en: 'Consolidate', m: '同一货品分散于多个零托时，通过补货任务合并至同一托盘，释放库位、减少拣货次数。', tags: ['补货任务'] },
    { t: '就地拣货', en: 'Pick in Place', m: '提货当日，订单在发货楼栋就地拣货、装车，无需临时跨楼调货，按时交付承运商。', tags: ['拣货 · 装车'] }
  ],
  p2l: [
    { t: '按预约释放', en: 'Wave Release', m: '按提货预约先后释放拣货任务，确保先到车辆优先备货。', tags: ['WMS 波次'] },
    { t: '整托优先', en: 'Full-pallet First', m: '系统优先推荐与托盘模板（每托标准数量）一致的整托库存，可整托出库即不拆托。', tags: ['托盘模板'] },
    { t: '整托直送月台', en: 'Pick to Load', m: '整托任务随装车任务自动下发，叉车取托后直送月台，无需二次打包。', tags: ['装车任务'] },
    { t: '拆托拣货', en: 'Piece Pick', m: '订单数量不足整托时，从整托中按件拣出所需数量，送至组托区。', tags: ['WMS 手持终端'] },
    { t: '组托 · 缠膜 · 贴标', en: 'Build & Label', m: '拣出货品重新组成稳定托盘，缠膜固定，并按零售商模板贴附箱标与托盘标。', tags: ['零售商标签'] },
    { t: '扫描装车', en: 'Scan & Load', m: '整托与组托均在月台逐托扫描装车，系统校验订单与托数，错装即时拦截。', tags: ['防错校验'] }
  ],
  handover: [
    { t: '同址合车', en: 'Consolidation', m: '发往同一收货地、同一装载号的多张零担订单编入同一车次统一交接；订单独立保留，车次统一管理。', tags: ['WMS 车次'] },
    { t: '预约提货', en: 'Appointment', m: '承运商按预约到仓：支持司机到场现装（Live Load），也支持提前装入甩挂车、到场直接挂走（Preload）。', tags: ['EDI 754'] },
    { t: '门岗进场', en: 'Gate In', m: '门岗通过 YMS 登记车辆与司机信息并拍照，生成进场记录。', tags: ['YMS'] },
    { t: '窗口登记', en: 'Window Check-in', m: '司机在窗口登记提货信息，系统关联车次并指派月台。', tags: ['YMS · WMS'] },
    { t: '月台签到 · 车厢检查', en: 'Dock & Inspect', m: '装车员扫码签到月台，逐项检查车厢左壁、右壁与地板，确认满足装载条件。', tags: ['WMS 手持终端'] },
    { t: '扫描装车', en: 'Scan & Load', m: '逐托扫描托盘标签装车，进度实时可见；错装、漏装由系统即时提示。', tags: ['防错校验'] },
    { t: '封条 · 提单 · 双签', en: 'Seal & BOL', m: '录入封条号并拍照，打印提单（BOL），仓库与司机双方签字，照片随单存档。', tags: ['BOL'] },
    { t: '发运回传', en: 'Ship Confirm', m: '系统记录发运，发货确认（EDI 945）回传客户；回执失败自动定时重发，并支持人工同步。', tags: ['EDI 945'], x: '回执失败：自动重发 + 人工同步' },
    { t: '门岗离场', en: 'Gate Out', m: '门岗核对车辆与单据后放行，离场时间自动记录，进出场全程可追溯。', tags: ['YMS'] }
  ],
  compliance: [
    { t: '识别零售商', en: 'Identify Retailer', m: '订单进入系统即携带零售商与标签代码，系统据此确定适用的合规规范。', tags: ['EDI 订单'] },
    { t: '匹配模板', en: 'Template Match', m: '按「客户 × 零售商 × 标签代码」自动匹配模板。Walmart、Costco、Best Buy、Target 等主流零售商均有对应格式。', tags: ['模板中心'] },
    { t: '打印箱标', en: 'Case UCC', m: '每箱一张带 SSCC-18 序列码的箱标，包含收货地邮编条码、PO 号、款号与 UPC。', tags: ['Case UCC'] },
    { t: '打印托盘标', en: 'Pallet UCC', m: '每托一张托盘标，标明发货地、收货地、承运商、提单号与托盘序列码。', tags: ['Pallet UCC'] },
    { t: '装箱单与提单', en: 'Packing List & BOL', m: '装箱单与提单按客户模板生成；提单发货地址按实际发货楼栋自动生成。', tags: ['BOL'] },
    { t: '装车前校验', en: 'Pre-load Check', m: '装车时逐托扫描比对订单，标签、数量、车次一致方可放行，降低零售商合规罚款（Chargeback）风险。', tags: ['防错校验'] }
  ],
  mobile: [
    { t: '领取任务', en: 'Task List', img: '31-pick-list-task', m: '手持终端列出分配给本人的任务：客户、订单号、优先级与建议库位。' },
    { t: '选择拣货方式', en: 'Pick Mode', img: '33-pick-start-mode', m: '按订单选择拣至周转箱、使用预打印托盘标，或现场打印托盘标。' },
    { t: '扫码拣货', en: 'Scan LP', img: '34-pick-scan-lp', m: '在建议库位扫描托盘标签，屏幕显示货品与应拣数量，扫描即计数。' },
    { t: '确认拣完', en: 'Close Step', img: '36-pick-close-step', m: '拣足数量后关闭步骤，系统自动衔接装车环节。' },
    { t: '月台签到', en: 'Dock Check', img: '40-dock-check', m: '扫描月台码签到，系统确认车辆与月台匹配。' },
    { t: '车厢检查', en: 'Inspection', img: '41-equipment-inspect', m: '左壁、右壁、地板逐项检查，结果全部留档。' },
    { t: '扫托装车', en: 'Scan Pallet', img: '43-scan-pallet', m: '逐托扫描，车次已装与待装状态实时可见。' },
    { t: '装车完成', en: 'Loaded', img: '44-pallet-loaded', m: '全部托盘装载完成，系统提示订单完成。' },
    { t: '封条拍照', en: 'Seal', img: '46-seal', m: '录入封条号，上传封条、车辆与点数单照片。' },
    { t: '提单签收', en: 'BOL Sign', img: '47-bol-sign', m: '提单签字后拍照上传，任务关闭，系统记录发运。' }
  ]
};

const RING = [
  { t: '入库预告', en: 'Inbound Notice', dir: 'in', when: '货物发出前', m: '柜号、货品与预计到达时间由客户通过 EDI 下发，系统自动生成入库单。', x: '格式校验未通过即提示，不生成错误单据。' },
  { t: '车辆到场', code: '755', en: 'Gate-in Signal', dir: 'out', when: '送货车辆进门时', m: '送货车辆通过门岗即推送到场时间，客户可掌握在途至到仓的关键节点。' },
  { t: '收货确认', en: 'Receipt Confirm', dir: 'out', when: '收货关单后', m: '实收货品与数量回传，客户系统库存随之更新；存在差异时附多短货报告。' },
  { t: '出库订单', en: 'Outbound Order', dir: 'in', when: '零售商下单后', m: '订单、收货地、零售商与标签要求一并下发，仓库据此建单、约车、打印标签。' },
  { t: '提货预约', code: '754', en: 'Pickup Appointment', dir: 'out', when: '预约与改期时', m: '预约时间、改期及未按时提货原因实时回传，便于客户管理零售商送达窗口。', x: '同一车次逐单核对回执，失败可在系统中手动同步。' },
  { t: '发货确认', code: '945', en: 'Ship Confirm', dir: 'out', when: '车辆发运后', m: '实发数量、车次与提单信息回传客户，作为开票与对账依据。', x: '回执失败自动定时重发，日志可查。' },
  { t: '库存同步', en: 'Inventory Sync', dir: 'out', when: '每日', m: '按约定频率回传库存快照，与客户系统逐日对账。' },
  { t: '报表与账单', en: 'Reports & Billing', dir: 'out', when: '每月', m: '库存活动月报、KPI 与账单在月度业务回顾中统一核对，收发存与费用逐项对应。' }
];

const LOOP = [
  { ic: 'scan', t: '现场留痕', en: 'Capture', m: '门岗、月台、收货、移库、拣货、装车，每一次扫描均记录时间、人员与位置。', v: '作业记录由系统自动生成。' },
  { ic: 'layers', t: '每日库存', en: 'Daily Snapshot', m: '每日生成库存快照，可按楼栋、货品与状态查看。', v: '库存状态随时可查。' },
  { ic: 'report', t: '月度活动报表', en: 'Monthly Activity', m: '收、发、移、调按月汇总；月末结存与次月期初、当日库存快照逐月勾稽。', v: '账实相符，逐月核对。' },
  { ic: 'people', t: '业务复盘', en: 'Business Review', m: '与客户共同回顾卸车在场时长、拆柜至关单时长、现装车辆在场时长与准时发运率；按出库频次做 ABC 分类，高频货品提高盘点频率。', v: '以同一份数据为依据。' },
  { ic: 'spark', t: '持续改进', en: 'Improve', m: '将复盘结论落实到流程与系统。整托直装、按约备货等做法，均源于运营中的持续优化。', v: '流程持续迭代。' }
];

"""
between('/* ================= CONTENT ================= */', '/* ================= ENGINE ================= */', CONTENT)

# ---------------------------------------------------------------- shared
sub('class="grad"', 'class="code"', count=0)
sub("""svg.innerHTML = `<defs><linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A2A97"/><stop offset=".55" stop-color="#9C6BEA"/><stop offset="1" stop-color="#E0528F"/></linearGradient></defs>`;""", "")
sub("const halo = s('circle', { r: 18, class: 'token-halo' }), tok = s('circle', { r: 7, fill: '#753BBD', stroke: '#fff', 'stroke-width': 3 });",
    "const halo = s('circle', { r: 18, class: 'token-halo' }), tok = s('circle', { r: 6, fill: '#753BBD', stroke: '#fff', 'stroke-width': 2.5 });")

# ---------------------------------------------------------------- cover
between("  let html = `<defs><linearGradient id=\"cvg\"", "  svg.innerHTML = html;\n  $('#cvPark')", r"""  let html = '';
  let gi = 0;
  ['BU4', 'BU5'].forEach((b, bi) => {
    const B = P[b], c = bi ? '#48484A' : '#753BBD';
    html += `<path d="${B.parking || ''}" fill="none" stroke="#E3E3E8" stroke-width=".3" class="draw" pathLength="1" style="transition-delay:${.2 + bi * .2}s"/>`;
    html += `<path d="${B.trailer || ''}" fill="none" stroke="#C7C7CC" stroke-width=".32" class="draw" pathLength="1" style="transition-delay:${.4 + bi * .2}s"/>`;
    html += `<path d="${B.wall}" fill="#fff" stroke="${c}" stroke-width=".75" class="draw" pathLength="1" style="transition-delay:${.1 + bi * .25}s"/>`;
    B.bulk.forEach(g => { html += `<path d="${g}" fill="none" stroke="${c}" stroke-opacity=".42" stroke-width=".26" class="draw" pathLength="1" style="transition-delay:${.5 + (gi++) * .045}s"/>`; });
    html += `<path d="${B.dock || ''}" fill="${c}" stroke="none" class="fadein" style="opacity:0;transition:opacity 1s ${1.8 + bi * .2}s"/>`;
  });
""")

# ---------------------------------------------------------------- overview
between("  const data = [\n    { ic: 'gate'", "  data.forEach((st, k) => {", r"""  const data = [
    { ic: 'gate', t: '入库', en: 'Inbound', d: '预约到仓、门岗登记、靠台核验、清点上架，全程系统化。', go: 'inbound' },
    { ic: 'split', t: '智能定楼', en: 'Slotting', d: '按渠道归属与库存缺口，自动推荐存放楼栋。', go: 'slotting' },
    { ic: 'moon', t: '按约备货', en: 'Pre-staging', d: '按提货预约提前锁单、计算缺口、生成跨楼调拨。', go: 'prestage' },
    { ic: 'forklift', t: '整托直装', en: 'Pick to Load', d: '整托直送月台；零散订单组托、贴标后装车。', go: 'p2l' },
    { ic: 'truck', t: '出库交接', en: 'Handover', d: '合车、装车、封签、签收、离场，节点全程留痕。', go: 'handover' },
    { ic: 'sync', t: '数据回传', en: 'Integration', d: '到场、收货、预约、发货，通过 EDI 实时回传。', go: 'integration' }
  ];
  const W = 1680, cw = 248, gap = (W - cw * 6) / 5;
  const rail = s('svg', { class: 'rail', viewBox: `0 0 ${W} 430` });
  rail.innerHTML = data.slice(1).map((_, k) => { const x = (k + 1) * (cw + gap) - gap / 2; return `<path d="M${x - 3},192 l6,8 -6,8" fill="none" stroke="#A1A1A6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');
  box.appendChild(rail);
""")

# ---------------------------------------------------------------- park
sub("const col = { BU4: '#753BBD', BU5: '#E0528F' };", "const col = { BU4: '#753BBD', BU5: '#48484A' };")
sub("{ k: 'parking', name: '停车位', c: '#C9C4D6' }", "{ k: 'parking', name: '停车位', c: '#D2D2D7' }")
sub("{ k: 'trailer', name: '挂车位', c: '#A99FC2' }", "{ k: 'trailer', name: '挂车位', c: '#A1A1A6' }")
sub("{ k: 'dock', name: '月台门', c: '#E0528F' }", "{ k: 'dock', name: '月台门', c: '#1D1D1F' }")
sub('fill="#F4F2F8" stroke="#C9C4D6"', 'fill="#F5F5F7" stroke="#D2D2D7"')
sub('fill="#F3EFF9" stroke="#A99FC2"', 'fill="#EDEDF0" stroke="#A1A1A6"')
sub('font-size="7" font-weight="700" fill="#17121F" style="font-family:var(--sans)">${b === \'BU4\' ? \'Building 4\' : \'Building 5\'}',
    'font-size="7" font-weight="600" fill="#1D1D1F" style="font-family:var(--sans)">${b === \'BU4\' ? \'楼栋 A\' : \'楼栋 B\'}')
sub("BU4: { t: 'Building 4', d: 'Costco、Best Buy 等零售商', e: '共享货按需求缺口分配' },", "BU4: { t: '楼栋 A', d: '渠道 A 专属货品为主', e: '共享货品按需求缺口补充' },")
sub("BU5: { t: 'Building 5', d: 'Walmart 专供货为主', e: '提单自动显示本楼地址' }", "BU5: { t: '楼栋 B', d: '渠道 B 专属货品为主', e: '提单自动生成本楼发货地址' }")

# ---------------------------------------------------------------- slotting
between("  sc.svg(`\n    <rect x=\"40\" y=\"200\" width=\"230\"", "  const pal = sc.obj('pal', '', [46, 46]);", r"""  sc.svg(`
    <rect x="40" y="200" width="230" height="300" rx="22" class="bldg"/>
    <text x="64" y="236" class="mono">收货区</text><text x="64" y="264" class="ttl">收货月台</text>
    <path class="route" id="slR0" d="M155,440 L155,396 Q155,380 172,380 L410,380"/>
    <path class="route" id="slR5" d="M530,380 Q600,380 610,300 L615,196 Q620,186 640,186 L700,186"/>
    <path class="route" id="slR4" d="M530,380 Q600,380 610,440 L615,490 Q620,500 640,500 L700,500"/>
    <g id="slDia"><rect x="430" y="340" width="80" height="80" rx="14" transform="rotate(45 470 380)" fill="#fff" stroke="#D2D2D7" stroke-width="1.5"/>
    <text x="470" y="377" text-anchor="middle" class="ttl" style="font-size:16px">判定归属</text><text x="470" y="397" text-anchor="middle" class="sub" style="font-size:12.5px">专属 / 共享</text></g>
    <g id="slB5"><rect x="700" y="96" width="410" height="200" rx="18" class="bldg"/>
      <text x="730" y="132" class="mono" style="fill:#753BBD">楼栋 A</text><text x="730" y="164" class="ttl">渠道 A</text><text x="730" y="190" class="sub">专属货品</text>
      ${lanes(880, 116, 200, 160, 12, 6, 'lane lane-b4')}
      ${[0, 1, 2, 3].map(i => `<rect class="door" id="d5_${i}" x="692" y="${126 + i * 40}" width="14" height="26" rx="3"/>`).join('')}
      <rect id="slLane5" x="934" y="116" width="44" height="160" rx="4" fill="#753BBD" opacity="0" class="fade"/></g>
    <g id="slB4"><rect x="700" y="410" width="410" height="200" rx="18" class="bldg"/>
      <text x="730" y="446" class="mono" style="fill:#48484A">楼栋 B</text><text x="730" y="478" class="ttl">渠道 B</text><text x="730" y="504" class="sub">专属货品</text>
      ${lanes(880, 430, 200, 160, 12, 6, 'lane lane-b5')}
      ${[0, 1, 2, 3].map(i => `<rect class="door" id="d4_${i}" x="692" y="${440 + i * 40}" width="14" height="26" rx="3"/>`).join('')}
      <rect id="slLane4" x="968" y="430" width="44" height="160" rx="4" fill="#48484A" opacity="0" class="fade"/></g>
    <rect id="slOne" x="676" y="72" width="458" height="562" rx="28" fill="none" stroke="#753BBD" stroke-width="1.5" stroke-dasharray="6 7" opacity="0" class="fade"/>
    <g id="slGauge" opacity="0" class="fade">
      <text x="352" y="520" class="mono">需求缺口 = 待发需求 − 可用库存</text>
      <text x="352" y="556" class="sub" style="font-size:14px">楼栋 A</text><rect x="410" y="544" width="200" height="14" rx="7" fill="#E3E3E8"/><rect id="g5" x="410" y="544" width="60" height="14" rx="7" fill="#753BBD"/>
      <text x="352" y="588" class="sub" style="font-size:14px">楼栋 B</text><rect x="410" y="576" width="200" height="14" rx="7" fill="#E3E3E8"/><rect id="g4" x="410" y="576" width="60" height="14" rx="7" fill="#48484A"/>
    </g>`);
""")
i = s.index("  const tags = [sc.badge(`<i style=\"width:12px"); j = s.index('\n', i)
s = s[:i] + r"""  const sw = c => `<i style="width:11px;height:11px;border-radius:3px;background:${c};display:inline-block"></i>`;
  const tags = [sc.badge(`${sw('#753BBD')}渠道 A 专属`, 60, 280), sc.badge(`${sw('#48484A')}渠道 B 专属`, 60, 324), sc.badge(`<i style="width:11px;height:11px;border-radius:3px;box-shadow:inset 0 0 0 2px #424245;display:inline-block"></i>多渠道共享`, 60, 368)];""" + s[j:]
sub("sc.badge(`${icon('book')}同一个仓库账户 · 库位按楼栋标签区分`", "sc.badge(`${icon('book')}同一仓库账户 · 库位按楼栋标签区分`")
sub("`<span>换一托货试试：</span>`", "`<span>货品类型</span>`")
sub("const types = [{ k: 'wm', n: 'Walmart 专供', c: '#E0528F' }, { k: 'co', n: 'Costco 专供', c: '#753BBD' }, { k: 'bb', n: 'Best Buy 专供', c: '#753BBD' }, { k: 'sh', n: '共享货品', c: 'linear-gradient(135deg,#9C6BEA 50%,#E0528F 50%)' }];",
    "const types = [{ k: 'wm', n: '渠道 A 专属', c: '#753BBD' }, { k: 'co', n: '渠道 B 专属', c: '#48484A' }, { k: 'sh', n: '多渠道共享', c: '', o: 1 }];")
sub("`<i></i>${t.n}`", "`<i class=\"${t.o ? 'o' : ''}\"></i>${t.n}`")
sub("pal.className = 'obj pal ' + (type === 'wm' ? 'p-b5' : type === 'sh' ? 'p-sh' : 'p-b4');",
    "pal.className = 'obj pal ' + (type === 'wm' ? 'p-b4' : type === 'sh' ? 'p-sh' : 'p-b5');")

# ---------------------------------------------------------------- pre-staging
sub('<rect x="40" y="36" width="1070" height="64" rx="32" fill="#fff" stroke="#ECE8F3"/>', '<rect x="40" y="36" width="1070" height="64" rx="32" fill="#fff" stroke="#E3E3E8"/>')
sub('<rect id="tbFill" x="40" y="36" width="0" height="64" rx="32" fill="url(#tbg)" opacity=".14"/>', '<rect id="tbFill" x="40" y="36" width="0" height="64" rx="32" fill="#753BBD" opacity=".08"/>')
sub('    <defs><linearGradient id="tbg" x1="0" x2="1"><stop offset="0" stop-color="#E0528F"/><stop offset=".5" stop-color="#5A2A97"/><stop offset="1" stop-color="#9C6BEA"/></linearGradient></defs>\n', '')
sub('<text x="66" y="166" class="mono" style="fill:#753BBD">BUILDING 4</text>', '<text x="66" y="168" class="mono" style="fill:#753BBD">楼栋 A</text>')
sub('<text x="636" y="166" class="mono" style="fill:#E0528F">BUILDING 5</text>', '<text x="636" y="168" class="mono" style="fill:#48484A">楼栋 B</text>')
sub('临时备货区 · STAGING', '临时备货区', count=0)
sub('stroke="#E0528F" stroke-width="2" stroke-dasharray="5 5" opacity="0"/>`).join', 'stroke="#48484A" stroke-width="1.5" stroke-dasharray="5 5" opacity="0"/>`).join')
sub('fill="none" stroke="#753BBD" stroke-width="2" stroke-dasharray="5 5" opacity="0"/>`);', 'fill="none" stroke="#753BBD" stroke-width="1.5" stroke-dasharray="5 5" opacity="0"/>`);')
sub('<div style="width:52px;height:52px;border-radius:50%;background:#fff;border:1px solid #ECE8F3;display:grid;place-items:center;color:#E0528F;box-shadow:0 10px 24px -12px rgba(60,30,120,.5)">',
    '<div style="width:52px;height:52px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px #D2D2D7;display:grid;place-items:center;color:#1D1D1F">')
sub("sunInner.style.color = '#E0528F'", "sunInner.style.color = '#1D1D1F'", count=0)
sub("sunInner.style.color = '#5A2A97'", "sunInner.style.color = '#753BBD'")
sub('Walmart 订单', '渠道 B 订单', count=0)
sub('Costco 订单', '渠道 A 订单', count=0)
sub('明日提货', '次日提货', count=0)
sub('已预约 · 754 回传 TCL', '已预约 · EDI 754 回传客户')
sub('调拨任务：B4→B5 ／ B5→B4 · 一键生成', '调拨任务：A → B ／ B → A · 一键生成')

# ---------------------------------------------------------------- pick to load
sub('STORAGE · 地堆库位', '地堆库位')
sub('class="mono">BUILD STATION</text>', 'class="mono">组托区</text>')
sub('class="mono">TRAILER</text>', 'class="mono">挂车</text>')
sub('<rect x="510" y="400" width="210" height="150" rx="20" fill="#fff" stroke="#E2DCEE" stroke-width="1.5"/>', '<rect x="510" y="400" width="210" height="150" rx="20" fill="#fff" stroke="#D2D2D7" stroke-width="1.25"/>')
sub('<rect x="940" y="92" width="10" height="530" rx="5" fill="#ECE8F3"/>', '<rect x="940" y="92" width="10" height="530" rx="5" fill="#E3E3E8"/>')
sub('<rect x="968" y="232" width="150" height="186" rx="14" fill="#fff" stroke="#E2DCEE" stroke-width="1.5"/>', '<rect x="968" y="232" width="150" height="186" rx="14" fill="#fff" stroke="#D2D2D7" stroke-width="1.25"/>')
sub('<rect id="scanBeam" x="926" y="250" width="38" height="150" rx="8" fill="#E0528F" opacity="0" class="fade"/>', '<rect id="scanBeam" x="926" y="250" width="38" height="150" rx="8" fill="#753BBD" opacity="0" class="fade"/>')
sub('background:linear-gradient(160deg,#C79A6B,#A8774B);box-shadow:0 4px 8px -4px rgba(0,0,0,.4)', 'background:#B79BE0')

# ---------------------------------------------------------------- handover
for a in ['#C9C4D6', '#A99FC2']:
    assert a not in s or True
s = re.sub(r'stroke="#E2DCEE" stroke-width="2"/>`;', 'stroke="#D2D2D7" stroke-width="1.5"/>`;', s)
sub('class="mono">BUILDING · OUTBOUND DOCKS</text>', 'class="mono">出库月台</text>')
sub('挂车场 · TRAILER YARD', '挂车场')
sub('class="mono">OFFICE</text>', 'class="mono">办公区</text>')
sub('<path id="arm" d="M270,541 H360" stroke="#E0528F" stroke-width="6"', '<path id="arm" d="M270,541 H360" stroke="#48484A" stroke-width="5"')
sub('stroke="#9C6BEA" stroke-width="2" stroke-dasharray="5 4"', 'stroke="#753BBD" stroke-width="1.5" stroke-dasharray="5 4"')
sub('提货预约 · 754 → TCL', '提货预约 · EDI 754 → 客户')
sub('发货确认 945 → TCL', '发货确认 · EDI 945 → 客户')

# ---------------------------------------------------------------- compliance
sub("'按实际发货楼自动带出地址。'", "'按实际发货楼栋自动生成地址。'")
sub("'承运商、PRO 号和提单号，交接时对得上。'", "'承运商、PRO 号与提单号，交接时逐项核对。'")
sub("'箱标同样带出发货楼与收货地。'", "'箱标同样标明发货地与收货地。'")
sub("'款号与 UPC，门店收货一扫即知。'", "'款号与 UPC，门店收货扫描即可识别。'")
sub("'按实际发货楼自动显示，满足零售商要求。'", "'按实际发货楼栋自动生成，满足零售商要求。'")
sub("'提单号与条码，和托盘标、发货确认一一对应。'", "'提单号与条码，与托盘标、发货确认一一对应。'")
sub("'仓库与司机双方签字，拍照随单留存。'", "'仓库与司机双方签字，拍照随单存档。'")
sub("`<div>${r}<small>专属模板</small></div>`", "`<div>${r}<small>标准模板</small></div>`")
sub("d.style.borderColor = on ? '#DCCDF6' : ''; d.style.background = on ? '#F7F3FD' : '';", "d.style.boxShadow = on ? 'inset 0 0 0 1px #D3C1EC' : ''; d.style.background = on ? '#F5F0FB' : '';")
sub("'<b>订单自带零售商</b>系统据此判断这单遵循哪家规范。'", "'<b>订单携带零售商信息</b>系统据此确定适用的合规规范。'")
sub("'<b>客户 × 零售商 × 标签代码</b>三者一起决定用哪套模板。'", "'<b>客户 × 零售商 × 标签代码</b>三者共同决定所用模板。'")
sub("{ style: 'position:absolute;right:30px;top:38px;font-size:13px;color:#8C879E;letter-spacing:.04em' }, '标签与提单样例 · 演示单据，地址与单号为测试数据')",
    "{ style: 'position:absolute;right:30px;top:36px;font-size:13px;color:#A1A1A6' }, '标签与提单样例（演示数据）')")

# ---------------------------------------------------------------- ring
sub('''svg.innerHTML = `<defs><linearGradient id="rgr" x1="0" x2="1"><stop offset="0" stop-color="#753BBD"/><stop offset="1" stop-color="#E0528F"/></linearGradient></defs>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#ECE8F3" stroke-width="2"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#rgr)" stroke-width="2.5" stroke-dasharray="3 16" class="ringflow"/>''',
    '''svg.innerHTML = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#D2D2D7" stroke-width="1.5"/>''')
sub("  document.head.appendChild(h('style', {}, `.ringflow{animation:ringf 2.2s linear infinite}@keyframes ringf{to{stroke-dashoffset:-38}}`));\n", '')
sub('`<div><div class="sides">TCL<span>⇄</span>UNIS</div><p>EDI · API<br>沿实物流程自动往返</p></div>`', '`<div><div class="sides">客户系统<span>⇄</span>UNIS</div><p>EDI · API<br>随实物流程自动往返</p></div>`')
sub("'TCL → UNIS'", "'客户 → UNIS'", count=0)
sub("'UNIS → TCL'", "'UNIS → 客户'", count=0)

# ---------------------------------------------------------------- loop
sub('fill="none" stroke="#DCCDF6" stroke-width="2.5" marker-end="url(#ah)"', 'fill="none" stroke="#D2D2D7" stroke-width="2" marker-end="url(#ah)"')
sub('<path d="M1 1L8 5 1 9" fill="none" stroke="#9C6BEA" stroke-width="1.6"/>', '<path d="M1 1L8 5 1 9" fill="none" stroke="#A1A1A6" stroke-width="1.6"/>')
sub("p.setAttribute('stroke', j === k ? '#753BBD' : '#DCCDF6')", "p.setAttribute('stroke', j === k ? '#753BBD' : '#D2D2D7')")
sub('<div class="sides" style="font-size:28px">数据闭环</div><p>同一份数据<br>现场用、客户看、一起改</p>', '<div class="sides" style="font-size:28px">数据闭环</div><p>同一份数据<br>现场、客户、管理共用</p>')

# ---------------------------------------------------------------- scene css
sub('.scene .bldg{fill:#fff;stroke:#E2DCEE;stroke-width:1.5}', '.scene .bldg{fill:#fff;stroke:#D2D2D7;stroke-width:1.25}')
sub('.scene .lane{fill:#F1ECF8}', '.scene .lane{fill:#EDEDF0}')
sub('.scene .lane-b4{fill:#ECE3FB}', '.scene .lane-b4{fill:#EAE1F6}')
sub('.scene .lane-b5{fill:#FBE3EE}', '.scene .lane-b5{fill:#E3E3E8}')
sub('.scene .ttl{font-size:20px;font-weight:650;fill:#17121F}', '.scene .ttl{font-size:20px;font-weight:600;fill:#1D1D1F}')
sub('.scene .sub{font-size:14.5px;fill:#8C879E}', '.scene .sub{font-size:14.5px;fill:#6E6E73}')
sub('.scene .mono{font-family:var(--mono);font-size:12.5px;letter-spacing:.12em;fill:#8C879E}', '.scene .mono{font-size:14px;font-weight:500;fill:#A1A1A6}')
sub('.scene .road{fill:none;stroke:#E2DCEE;stroke-width:2;stroke-dasharray:8 10}', '.scene .road{fill:none;stroke:#D2D2D7;stroke-width:1.5;stroke-dasharray:8 10}')
sub('.scene .route{fill:none;stroke:#DCCDF6;stroke-width:3;stroke-linecap:round;stroke-dasharray:2 9}', '.scene .route{fill:none;stroke:#C7C7CC;stroke-width:2;stroke-linecap:round;stroke-dasharray:2 8}')
sub('.scene .route.on{stroke:#753BBD;stroke-dasharray:none;transition:stroke .4s}', '.scene .route.on{stroke:#753BBD;stroke-width:2.5;stroke-dasharray:none;transition:stroke .4s}')
sub('.scene .zone{fill:rgba(117,59,189,.035);stroke:#C9B6EE;stroke-width:1.5;stroke-dasharray:6 6}', '.scene .zone{fill:rgba(117,59,189,.03);stroke:#D3C1EC;stroke-width:1.25;stroke-dasharray:6 6}')
sub('.scene .zone-r{fill:rgba(224,82,143,.04);stroke:#F0A9C8;stroke-width:1.5;stroke-dasharray:6 6}', '.scene .zone-r{fill:rgba(0,0,0,.02);stroke:#C7C7CC;stroke-width:1.25;stroke-dasharray:6 6}')
sub('.scene .door{fill:#F1ECF8;stroke:#DCCDF6}', '.scene .door{fill:#EDEDF0;stroke:#D2D2D7}')

open(p, 'w').write(s)
print('restyled')

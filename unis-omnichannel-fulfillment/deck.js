(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const h = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
const s = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

/* ================= ICONS ================= */
const I = {
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h4"/>',
  sync: '<path d="M4.5 11a7.5 7.5 0 0 1 13.4-4.2L20 9"/><path d="M20 4.5V9h-4.5"/><path d="M19.5 13a7.5 7.5 0 0 1-13.4 4.2L4 15"/><path d="M4 19.5V15h4.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h3M8 17h6"/>',
  gate: '<path d="M4 21V7.5h3.5V21"/><path d="M7.5 10.5H21"/><path d="M10 10.5l2-3M14 10.5l2-3M18 10.5l2-3"/><path d="M2.5 21h19"/>',
  truck: '<path d="M2.5 6.5h11v9.5h-11z"/><path d="M13.5 9.5h3.8l3.2 3.6V16h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  yard: '<rect x="3" y="6" width="13" height="8.5" rx="1.2"/><path d="M16 12.5h4.5"/><circle cx="6.5" cy="17" r="1.7"/><circle cx="11" cy="17" r="1.7"/><path d="M3 21h18" stroke-dasharray="2 2.5"/>',
  dock: '<path d="M3 20.5V9l9-5 9 5v11.5"/><path d="M7 20.5V12.5h10v8"/><path d="M7 15.5h10M7 18h10"/>',
  verify: '<rect x="4.5" y="4" width="15" height="17" rx="2.5"/><path d="M9 4h6v3H9z"/><path d="M8.8 13.2l2.3 2.3 4.4-4.5"/>',
  count: '<path d="M4 7.5l8-4 8 4v9l-8 4-8-4z"/><path d="M4 7.5l8 4 8-4M12 11.5v9"/>',
  label: '<path d="M4.5 5v14M7 5v14M10.5 5v14M13 5v14M16.5 5v14M19.5 5v14"/>',
  pallet: '<rect x="5" y="4.5" width="14" height="11" rx="1"/><path d="M12 4.5v11M5 10h14"/><path d="M3 15.5h18M3 19.5h18M5.5 15.5v4M12 15.5v4M18.5 15.5v4"/>',
  forklift: '<path d="M3 17.5V9.5h6l3.2 5v3"/><path d="M8 9.5V5.5H4.5"/><path d="M15 3.5v14h6"/><path d="M15 13.5h4"/><circle cx="5.5" cy="18.5" r="1.8"/><circle cx="10.5" cy="18.5" r="1.8"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.6 2.6L16 9.6"/>',
  building: '<path d="M3 20.5V9.5l9-5.5 9 5.5v11"/><path d="M7.5 20.5v-6h9v6"/><path d="M10 9.5h4"/>',
  split: '<path d="M4 12h5l4-6h7M13 18h7M9 12l4 6"/><path d="M17.5 3.5L20 6l-2.5 2.5M17.5 15.5L20 18l-2.5 2.5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M8 8.5v7M11 8.5v7M14 8.5v7M16.5 8.5v7"/>',
  camera: '<path d="M4 8.5h3.2L9 6h6l1.8 2.5H20V19H4z"/><circle cx="12" cy="13.5" r="3.4"/>',
  sign: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8.5 16v-4M12.5 16V8.5M16.5 16v-6"/>',
  layers: '<path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z"/><path d="M3.5 12.5l8.5 4.5 8.5-4.5"/><path d="M3.5 16.5l8.5 4.5 8.5-4.5"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  alert: '<path d="M12 4l9 15.5H3z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M7.5 7.5l1.8 1.8M14.7 14.7l1.8 1.8M7.5 16.5l1.8-1.8M14.7 9.3l1.8-1.8"/>',
  move: '<path d="M4 8.5h14.5L15 5M20 15.5H5.5L9 19"/>',
  merge: '<path d="M6 4v5a5 5 0 0 0 5 5h1M18 4v5a5 5 0 0 1-5 5h-1M12 14v6.5"/><path d="M9.5 18l2.5 2.5 2.5-2.5"/>',
  wave: '<path d="M3 12c2.2-4 4.4-4 6.6 0s4.4 4 6.6 0 3.3-3 4.8-1"/><path d="M3 17c2.2-4 4.4-4 6.6 0s4.4 4 6.6 0 3.3-3 4.8-1" opacity=".45"/>',
  wrap: '<rect x="5" y="4.5" width="14" height="12" rx="1"/><path d="M5 8l14 3.5M5 12.5l14 3.5M5 4.5l10 2.5"/><path d="M3 16.5h18M3 20h18M6 16.5V20M12 16.5V20M18 16.5V20"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V5.5"/><path d="M8.5 7.5h7M8.5 11h5"/>',
  link: '<path d="M10 14l4-4"/><path d="M8.5 11.5L6.3 13.7a3.5 3.5 0 0 0 5 5l2.2-2.2M15.5 12.5l2.2-2.2a3.5 3.5 0 0 0-5-5L10.5 7.5"/>',
  store: '<path d="M4 9.5l1.5-5h13L20 9.5"/><path d="M4 9.5c0 1.6 1.2 2.5 2.7 2.5s2.6-.9 2.6-2.5c0 1.6 1.2 2.5 2.7 2.5s2.7-.9 2.7-2.5c0 1.6 1.1 2.5 2.6 2.5S20 11.1 20 9.5"/><path d="M5.5 12v8.5h13V12"/><path d="M10 20.5v-5h4v5"/>',
  plus: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5.5" width="3.4" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.6" y="5.5" width="3.4" height="13" rx="1" fill="currentColor" stroke="none"/>',
  prev: '<path d="M15 6l-6 6 6 6"/>', next: '<path d="M9 6l6 6-6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.2c2.4-.3 4.3 1.1 4.9 4.3"/>',
  box: '<path d="M4 7.5l8-4 8 4v9l-8 4-8-4z"/><path d="M4 7.5l8 4 8-4M12 11.5v9"/>',
  report: '<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M8.5 15.5v-3M12 15.5V9M15.5 15.5v-5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  map: '<path d="M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5L15 20l-6-2.5L3.5 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
  test: '<path d="M9 3.5h6M10 3.5v6L5 18.5A1.5 1.5 0 0 0 6.3 20.5h11.4a1.5 1.5 0 0 0 1.3-2L14 9.5v-6"/><path d="M7.5 15h9"/>',
  rocket: '<path d="M12 15.5l-3.5-3.5c1.2-4.6 4.4-8 10-8.5-.5 5.6-3.9 8.8-8.5 10z"/><path d="M8.5 12l-3 .5-2 3 4 .5M12 15.5l-.5 3-3 2-.5-4"/><circle cx="14.6" cy="9.4" r="1.4"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>',
  robot: '<rect x="5" y="8" width="14" height="10.5" rx="3"/><path d="M12 4.5V8M9.5 12.5v1M14.5 12.5v1M3 12v3M21 12v3"/><circle cx="12" cy="4" r="1"/>',
  sheet: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M4.5 9h15M4.5 14.5h15M10 9v11.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  send: '<path d="M4.5 12l15-7-5 15-2.5-6.5z"/><path d="M12 13.5l7.5-8.5"/>',
  ai: '<path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  home: '<path d="M4 11l8-6.5 8 6.5"/><path d="M6 9.5V20h12V9.5"/>',
  ship: '<path d="M3.5 15.5l1.5 4h14l1.5-4z"/><path d="M6 15.5V10h12v5.5M9 10V6.5h6V10"/>',
  shield: '<path d="M12 3.5l7 3v5.5c0 4.5-3 7.5-7 8.8-4-1.3-7-4.3-7-8.8V6.5z"/><path d="M9.5 12l1.8 1.8 3.4-3.6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.5 2.4 3.5 5.4 3.5 8.5s-1 6.1-3.5 8.5c-2.5-2.4-3.5-5.4-3.5-8.5s1-6.1 3.5-8.5z"/>'
};
const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ''}</svg>`;
$$('svg[data-i]').forEach(el => { el.innerHTML = I[el.dataset.i] || ''; el.setAttribute('aria-hidden', 'true'); });

/* ================= CONTENT ================= */
const STEPS = {
  slotting: [
    { t: '货品分组', en: 'Item Grouping', m: '按销售渠道分为「专属」与「共享」，各库区按组存放。' },
    { t: '推荐库区', en: 'Zone Suggestion', m: '专属直达对应库区；共享补充至需求缺口更大的库区。' },
    { t: '就近靠台', en: 'Nearest Dock', m: '挂车停靠目标库区最近的月台，缩短场内搬运。' },
    { t: '分区上架', en: 'Zoned Put-away', m: '推荐通道与库位，同一货品集中存放。' }
  ],
  slottingNote: '各库区在同一账户下管理，可看总量，也可按渠道查看。',
  receive: [
    { t: '预告建单', en: 'Receipt', m: '客户经 EDI 预告到货，系统自动建入库单。' },
    { t: '窗口登记', en: 'Window Check-in', m: '司机到窗口登记，工作人员关联入库单并指定月台和收货员。' },
    { t: '收货任务', en: 'Receive Task', m: '系统生成收货任务，收货员在手持端打开任务。' },
    { t: '靠台核验', en: 'Dock Check', m: '扫描月台，核对柜号与封条；异常拍照留证。' },
    { t: '清点打 LP', en: 'LP Setup', m: '逐托清点，现场打印唯一 LP 并贴托。' },
    { t: '收货回传', en: 'Confirm', m: '实收与 LP 明细回写，经 EDI 944 回传客户。' }
  ],
  'cross-dock': [
    { t: '关单后查待发需求', en: 'Check Open Demand', m: '按到货预告（EDI 943）收货。关单后，WMS 检查待发零售订单（EDI 940）的库存缺口和提货预约。' },
    { t: '上架前分配', en: 'Allocate Before Put-away', m: '匹配 SKU、货主、批次和货况。多单等同一批货时，可按提货时间排序。分配量以合格实收量和订单缺口的较小值为上限，按零售规则优先整托。' },
    { t: '从收货月台直接拣出', en: 'Pick Directly from the Receiving Dock', m: '在月台贴零售标签。车到位就直装，否则按装车单暂存。逐托扫码核对，出具提单（BOL），按实发量回传 EDI 945。' },
    { t: '剩余托盘照常上架', en: 'Put Away Remaining Pallets', m: '多余或未匹配的托盘走常规上架。订单仍有缺口时，从其他库存补齐或继续等货。' }
  ],
  dispatch: [
    { t: '定时触发', en: 'Schedule', m: '调度器按工作日、时段与间隔自动运行，无需人工值守。', b: ['也可随时手动调度，或先预演再执行', '上一轮未结束，不会重复启动'] },
    { t: '筛单锁库', en: 'Select & Commit', m: '按客户专属规则筛出待发订单，批量承诺库存。', b: ['已在计划中的订单自动跳过', '承诺失败的订单剔除并标记异常，不卡整批', '承诺后可再按规则二次筛选'] },
    { t: '智能组波', en: 'Wave Building', m: '把相似订单编进同一个拣货计划，一起拣更省路。', b: ['按商品相似度自动成波', '同品同量的重复订单合并处理', '每个计划的订单数可设上下限'] },
    { t: '库位推荐', en: 'Allocation', m: '逐行推荐拣货库位与托盘，遵循先进先出或效期规则。', b: ['整托、整箱、拆零逐级匹配', '可限定拣货区域，同区库存优先', '拣货位不足时自动生成补货任务'] },
    { t: '生成任务', en: 'Task Build', m: '按拣货方法拆成拣货任务，并自动分派到人。', b: ['单件单与多件单可分别设置拣货方式', '每个任务的订单数可设上限', '按库区或默认人员自动分派'] },
    { t: '下发留痕', en: 'Release', m: '任务直达手持开始拣货，每一轮调度都可追溯。', b: ['可只自动释放需拆托的任务，整托随装车下发', '每一轮调度写入日志', '拣货全部完成后可自动关单'] }
  ],
  outhero: [
    { t: '接单', en: 'Order Intake', m: '通过 EDI 或 API 自动接收订单。' },
    { t: '调度', en: 'Dispatch', m: '按时段批量下发拣货任务。' },
    { t: '拣货', en: 'Picking', m: '手持逐个指引库位，整托、整箱、拆零同一流程。' },
    { t: '组托与包装', en: 'Build & Pack', m: '零售订单组托、缠膜、贴标；小包称重出面单。' },
    { t: '月台备货', en: 'Dock Pre-staging', m: '按提货预约，提前把整托移到对应月台。' },
    { t: '装车发运', en: 'Load & Ship', m: '逐托扫描装车，发运即 EDI 945 回传客户。' }
  ],
  prestage: [
    { t: '前一晚锁单', en: 'Commit by Appointment', m: '按提货预约，批量锁定次日订单库存。' },
    { t: '提前移库', en: 'Move to Staging', m: '按缺口一键生成移库任务，整托移至月台备货区。' },
    { t: '整托直送', en: 'Full Pallet to Load', m: '与托盘模板一致的整托不拆托，直送月台装车。' },
    { t: '零散组托', en: 'Build & Label', m: '不足一托的订单按件拣出，组托、缠膜、贴零售标签。' }
  ],
  compliance: [
    { t: '混 SKU 托盘校验', en: 'Mixed-SKU Pallet Check', m: '货主可在拣货、打印托盘 UCC 标签或装车时启用混 SKU 拦截。' },
    { t: 'UCC 托盘标签', en: 'UCC Pallet Labels', m: 'WMS 按订单匹配已配置的模板，打印带 SSCC 条码的托盘标签。' },
    { t: '扫托装车', en: 'Scan to Load', m: '扫描托盘编号时，WMS 核对托盘库存是否属于装车任务中的订单。' },
    { t: '发运回传', en: 'Ship Confirm', m: '开启 SSCC 回传后，发运确认可包含托盘标签上的 SSCC。' }
  ],
  dtc: [
    { t: '服务等级', en: 'Service Level', m: '订单只带服务等级，无需逐单指定承运商。' },
    { t: '估算包裹', en: 'Parcel Estimate', m: '按原箱或推荐纸箱，预估包裹尺寸与重量。' },
    { t: '比价写回', en: 'Rate & Assign', m: '在允许的承运商与账号间比价，最低价自动写回订单。' },
    { t: '称重出单', en: 'Weigh & Label', m: '称重即打印面单；无法预估的订单，在工位实时比价。' }
  ],
  network: [
    { t: '仿真仓网', en: 'Multi-DC Inventory Balance', m: '用真实订单回放候选仓网：单仓、多仓，或仓加末端网点。' },
    { t: '按区域备货', en: 'Regional Stocking', m: '按区域需求设定各仓库存，结合 ABC 分类与周转提示调拨。' },
    { t: '订单智能分仓', en: 'Order Routing', m: '按邮编服务区与实时库存选仓，尽量整单发出。' }
  ],
  accuracy: [
    { t: '建单派发', en: 'Count Tasks', m: '按商品或库位建盘点单，任务直达手持终端。' },
    { t: '扫码实盘', en: 'Scan to Count', m: '依次扫库位、商品、数量与托盘；空库位一键上报。' },
    { t: '账实比对', en: 'Reconcile', m: '与账面逐位比对：一致不动库存，差异复核后调整。' },
    { t: '序列号采集', en: 'Serial Capture', m: '按商品开启出库序列号采集；手持扫 LP 带出商品与应采数量，逐件扫码，采满提交。' },
    { t: '单件追溯', en: 'Serial Tracking', m: '序列号按订单、LP 与商品落库，订单详情直接可见，也可按订单或序列号查询导出。' }
  ],
  returns: [
    { t: '到货匹配', en: 'Receive & Match', m: '扫描运单自动关联退货授权单（RMA / EDI 180），兼容无预告盲收。' },
    { t: '逐项核验', en: 'Inspect', m: '型号、序列号、成色、配件与消费电子功能测试逐项核对，拍照留档。' },
    { t: '定级分流', en: 'Grade & Route', m: '按结果分流至回库、内部/外部维修或暂扣；单件绑定 Traveler ID 与独立 LP，跟踪处理周期。' },
    { t: '回库结单', en: 'Restock & Close', m: '回库数据同步 WMS 上架可售，退货单自动结单。' }
  ],
  portal: [
    { t: '全程追踪', en: 'Shipment Tracking', m: '任一单号、柜号即可检索，从订舱、海运、清关到入仓逐个里程碑。' },
    { t: '场站进出', en: 'Entry Monitor', m: '进闸、靠台、离台、出闸的时间与照片，在线可查。' },
    { t: '库存地图', en: 'Inventory Map', m: '从仓网到单个库位，库存分布按色阶呈现。' },
    { t: 'AI 助手', en: 'AI Assistant', m: '用自然语言查询入库、出库与库存。' }
  ],
  analytics: [
    { t: 'KPI 看板', en: 'KPI Board', m: '服务水平、准确率、人效与入库指标，按昨日、近 7 天、近 4 周对比目标与上期。' },
    { t: 'SLA 监控', en: 'SLA Monitor', m: 'DS / RG Order Status 按延迟、今天、未来分桶；承运商取货前仍未拣的订单提前预警。' },
    { t: '人效分析', en: 'Labor Productivity', m: '团队人效按周对标人效标准；员工拣货KPI 按每分钟件数排名，低于标准一眼可见。' },
    { t: '下钻到单', en: 'Drill-down', m: '点任一数字直达 DN 清单，状态、零售商与发运时限逐单可查。' }
  ],
  yard: [
    { t: '预约预检', en: 'Appointment', m: '承运商预约后，YMS 生成预检单，并将预检信息通过短信发给司机。' },
    { t: '进场核验', en: 'Gate Check-in', m: 'AI 辅助核验预约、司机证件与车辆设备，门岗登记车辆进场。' },
    { t: '场位与月台', en: 'Yard and Dock', m: 'YMS 分配车位与月台，并与 WMS 同步收发货作业。' },
    { t: '调车、盘场与离场', en: 'Moves, Yard Checks & Gate-out', m: '场院人员用手机执行调车、盘场和离场登记，进出场记录可回查。' }
  ],
  'yard-ocr': [
    { t: '摄像头抓拍', en: 'Camera Capture', m: '车辆经过门岗时，AI 摄像头抓拍并记录车辆事件。' },
    { t: '手机拍照填单', en: 'Mobile OCR', m: 'iOS App 从照片读取车牌、柜号、提单号和 USDOT/MC，自动填入登记表。' },
    { t: '离线识别', en: 'Offline Recognition', m: '场院信号弱时，手机仍可识别文字，恢复联网后自动同步。' }
  ],
  'yard-dispatch': [
    { t: 'AI 核验与远程接管', en: 'AI Gate & Remote Support', m: '门岗中心自动核验预约、证件与设备。遇到异常，由远程人员接手。' },
    { t: '规则派位', en: 'Spot Assignment', m: '按客户、承运商及装卸规则分配专属或共享月台与车位，分配结果在场院图上可查。' },
    { t: '手机调车与盘场', en: 'Mobile Moves and Yard Checks', m: '场院人员在手机上执行调车，并核对挂车和车位。' }
  ],
  'returns-screen': [
    { t: '到货登记', en: 'Dock Receipt', m: '按承运商、运单号、BOL 或柜号建收货单，小包与整车、零担都可登记。' },
    { t: '扫码匹配', en: 'Scan & Match', m: '扫运单号与 RMA、RMA 行、LP 或序列号，自动定位退货单；无 RMA 可盲收，也支持超收。' },
    { t: '逐项登记', en: 'Screen & Record', m: '登记包装与商品状态并拍照；核对商品、序列号与厂商料号，记录是否在保。' },
    { t: '处置分拣', en: 'Disposition & Sort', m: '选择处置结果与 RMA 类型，预打 Traveler 标签，按筛查结果放入对应 LP。' }
  ],
  'returns-restock': [
    { t: '单件追踪', en: 'Traveler ID', m: '每件退货绑定 Traveler ID，库存状态、RMA 状态、所在 LP 与库龄一览。' },
    { t: '测试与维修', en: 'Testing & Recovery', m: '消费电子按规则做功能测试；需维修的交外部服务商或 ITEM 维修网点，监控维修周期。' },
    { t: '批量回库', en: 'Restock to WMS', m: '可售件批量回库到 WMS，全新品与其他等级分别补入库存；也可暂扣、调整状态或转移 LP。' },
    { t: '上架可售', en: 'Putaway & Sell', m: 'WMS 上架到库位，库存重新可售；回库报表记录每日回库明细。' }
  ],
  gpt: [
    { t: '已到场待收货报表', en: 'Pending Receipts', m: '按 TCL Model Master 分楼，去重后共 47 个 TBM、13,497 件待收货。' },
    { t: '待卸货队列与定时任务', en: 'Offload Report & Schedule', m: '用 WMS 收货单核对 YMS 的 75 条记录，列出 25 个可卸载荷。给每 6 小时运行的报表追加两位收件人。' }
  ],
  di: [
    { t: '多协议统一接入', en: 'Unified Connectors', m: '一套平台覆盖零售 EDI（AS2 / SFTP / FTP）、Open REST API 与电商 App Connector，多渠道集中管控。' },
    { t: '标准映射与直发路由', en: 'Mapping & Routing', m: '内建 X12 报文解析与 SKU / UPC 批量映射，覆盖 943/944、940/945、846、180 及 204/997；856 ASN 可直发零售商。' },
    { t: '全链路日志与自愈', en: 'Observability & Retry', m: '每条数据流记录成功数、耗时与异常首因；回执失败自动按策略重试，并保留人工一键补推入口。' },
    { t: '多商户与灵活编排', en: 'Multi-Merchant Flow', m: '同时支撑 B2C、B2B 与 3PL 多商户隔离运行；提供默认模板快速上线，也支持按客户定制数据流与调度周期。' }
  ]
};

/* Process maps: each step shows the work, the checks and the handoff. */
const PROC = {
  inbound: [
    { ic: 'doc', t: '到货预告', en: 'Inbound Notice', rows: [
      ['客户', '经 EDI 943 或 API 发送柜号、货品、预期数量与预计到达时间。'],
      ['其他入口', '仓库也可从门户录入或导入文件。'],
      ['WMS', '建入库单，供预约、门岗和收货关联。']
    ] },
    { ic: 'calendar', t: '预约入场', en: 'Appointment', rows: [
      ['承运商', '选择到场时段，关联预约与入库单。'],
      ['甩挂', '司机留下挂车，等仓库安排靠台。'],
      ['直送', '司机随车等候，按指派靠台。']
    ] },
    { ic: 'gate', t: '门岗登记', en: 'Gate Check-in', rows: [
      ['门岗', '核对预约，登记司机、车牌、柜号和封条，现场拍照。'],
      ['YMS', '把进场记录关联到入库单，分配场位或月台。'],
      ['交接', '司机按指派停到场位或月台。']
    ] },
    { ic: 'yard', t: '场院管理', en: 'Yard Management', rows: [
      ['场院人员', '在 YMS 查看挂车位置，按作业安排调车靠台。'],
      ['盘场', '每天核对车位占用和挂车满空状态。'],
      ['卸空后', '更新为空柜，通知承运商提柜。']
    ] },
    { ic: 'verify', t: '靠台核验', en: 'Dock Check', rows: [
      ['收货员', '从手持打开收货任务，扫描月台，核对柜号与封条。'],
      ['核对一致', '开柜，开始卸货。']
    ], alert: ['柜号或封条不符', '拍照留证，立即通知客户。'] },
    { ic: 'count', t: '卸货清点', en: 'Unload & Count', rows: [
      ['收货员', '按任务逐项卸货，核对货品和预期数量。'],
      ['手持', '记录实收数量，供入库单关单核对。']
    ], alert: ['多货、少货或破损', '报告数量差异。破损拍照并提交书面报告。'] },
    { ic: 'label', t: '设置托盘 LP', en: 'Pallet LP Setup', rows: [
      ['收货员', '逐托生成唯一 LP（托盘识别码），打印并贴标。'],
      ['WMS', '将 LP 与货品、实收数量和入库单绑定。'],
      ['按需登记', '记录托盘号和托盘规格。']
    ], link: ['receive', '收货作业'] },
    { ic: 'sync', t: '关单与收货回传', en: 'Receipt Confirmation', rows: [
      ['收货员', '核对实收数量和 LP 明细，确认收货并关闭入库单。'],
      ['WMS', '关单后经 EDI 944 将收货结果回传客户。'],
      ['库存', '已收托盘可分配，等待上架或越库。']
    ] },
    { ic: 'forklift', t: '上架或越库', en: 'Put-away or Cross-dock', rows: [
      ['常规上架', 'WMS 按渠道推荐库区与库位。仓内人员扫描 LP 和库位确认。'],
      ['越库直发', '符合待发订单要求的托盘可从月台分配，送出库备货区或直装。']
    ], links: [['cross-dock', '机会式越库'], ['slotting', '智能上架']] },
    { ic: 'check', t: '入库去向', rows: [
      ['上架库存', '按库区、库位和 LP 查询库存，供后续拣货。'],
      ['越库托盘', '沿关联出库单继续贴标、装车和发运。']
    ], end: true }
  ],
  returns: [
    { ic: 'doc', t: 'RMA 授权', en: 'RMA Request', rows: [
      ['客户', '经 EDI 180、Open API 或 FTP 下发 RMA，也可在 RMS 手工创建或批量导入。'],
      ['WMS', '按原出库单查询订单与商品，RMA 关联原单。'],
      ['渠道', '终端用户退货、零售商退货与 Amazon FBA 撤仓单。']
    ] },
    { ic: 'truck', t: '到货登记', en: 'Dock Receipt', rows: [
      ['收货员', '按承运商、运单号、BOL 或柜号建收货单。'],
      ['到货方式', '小包与整车、零担都可登记，记录到货日期。']
    ] },
    { ic: 'scan', t: '扫码匹配', en: 'Scan & Match', rows: [
      ['筛查员', '扫运单号与 RMA、RMA 行、LP 或序列号，系统定位退货单。'],
      ['盲收', '无预告的包裹也可收货，支持超收。']
    ], alert: ['找不到 RMA', '记为未授权退货，待客户授权或强制关闭。'] },
    { ic: 'camera', t: '外观筛查', en: 'Visual Screening', rows: [
      ['筛查员', '登记包装状态与商品状态，拍照上传。'],
      ['商品信息', '核对商品、序列号与厂商料号；未找到或序列号无效可标记。'],
      ['其他', '记录生产日期、制造商和是否在保。']
    ], link: ['returns-screen', '收货与筛查'] },
    { ic: 'test', t: '功能测试', en: 'Function Test', rows: [
      ['测试员', '消费电子按规则逐项功能测试。'],
      ['规则', '筛查与处置规则按客户定制。']
    ] },
    { ic: 'split', t: '定级分拣', en: 'Grade & Sort', rows: [
      ['筛查员', '选择处置结果与 RMA 类型，预打 Traveler 标签。'],
      ['分拣', '按待回库、暂扣、待返工、待测试、待报废分拣到 LP。']
    ] },
    { ic: 'sync', t: '维修回收', en: 'Recovery', rows: [
      ['外部服务商', '场外维修交服务商处理，跟踪服务索赔。'],
      ['ITEM 维修网点', '在 ITEM 维修网络内修复。'],
      ['时效', '监控每件的维修周期。']
    ] },
    { ic: 'label', t: '回库 WMS', en: 'Restock to WMS', rows: [
      ['RMS', '在 Traveler ID 列表批量回库，同步到 WMS 库存。'],
      ['定级', '全新品与其他等级分别补入 WMS 库存。']
    ], link: ['returns-restock', '单件追踪与回库'] },
    { ic: 'forklift', t: '上架可售', en: 'Putaway & Sell', rows: [
      ['WMS', '回库商品上架到库位，重新可售。'],
      ['报表', '回库报表与看板记录每日回库数量。']
    ] },
    { ic: 'check', t: '退货去向', rows: [
      ['可售库存', '回库商品回到可售库存，随订单再次出库。'],
      ['按件追溯', '每件退货按 Traveler ID 查询处理状态与库龄。']
    ], end: true }
  ],
  outbound: [
    { ic: 'doc', t: '接单', en: 'Order Intake', rows: [
      ['零售商采购单', '品牌方经 EDI 940、API、门户或文件下发出库指令。'],
      ['电商', 'OMS 实时下发订单，带收货地址和配送服务。'],
      ['WMS', '建出库单，记录收货方、目的地和订单明细。']
    ] },
    { ic: 'lock', t: '库存承诺', en: 'Inventory Commit', rows: [
      ['WMS', '为订单锁定可用库存，库存不足的订单不进入调度。'],
      ['订单状态', '承诺成功的订单进入待调度。']
    ], alert: ['库存承诺失败', '标记异常，其他订单照常组波。'] },
    { ic: 'wave', t: '订单调度', en: 'Smart Order Dispatch', rows: [
      ['调度器', '按班次定时筛单、组波，按先进先出或效期规则推荐库位与 LP。'],
      ['派工', '整托、整箱、拆零分开建任务，分派到手持。']
    ], alert: ['需拆托拆箱时', '同步生成补货任务。'], link: ['dispatch', '订单调度'] },
    { ic: 'forklift', t: '拣货', en: 'Pick', rows: [
      ['拣货员', '按手持指引到库位，扫库位及 LP 或箱号。'],
      ['确认', '逐项确认实拣数量，任务完成即交接。']
    ], alert: ['找不到货', '上报调度与库存人员核查。'], link: ['replen', '库位与补货'] },
    { ic: 'box', t: '组托与包装', en: 'Build & Pack', rows: [
      ['零售商采购单', '拆零货品组托、缠膜，打印新 LP。'],
      ['电商', '扫订单和货品，核对后装箱。']
    ] },
    { ic: 'label', t: '贴标与面单', en: 'Label', rows: [
      ['零售商采购单', '按零售商模板打印箱标与托盘标（SSCC）。'],
      ['小包', '称重后打印面单；可提前比价选定承运服务。']
    ], link: ['compliance', '零售合规'] },
    { ic: 'moon', t: '月台备货', en: 'Stage', rows: [
      ['调度员', '按提货预约提前移库，托盘到月台备货区。'],
      ['整托直装', '符合托盘规格的整托直接送去装车。']
    ], link: ['prestage', '整托直装'] },
    { ic: 'scan', t: '装车与交接', en: 'Load & Hand Off', rows: [
      ['整车与零担', '逐托扫 LP 装车，录封条号，司机签提单。'],
      ['小包', '按承运商分拣，交承运商揽收。']
    ], alert: ['未打标签的托盘', '不能装车，也不能关单。'] },
    { ic: 'sync', t: '发运回传', en: 'Ship Confirmation', rows: [
      ['WMS', '经 EDI 945 或 API 回传实发数量、SSCC、提单号或追踪号。'],
      ['按需代发', '可用同一批 SSCC 生成零售商 ASN（EDI 856）。']
    ] },
    { ic: 'check', t: '两类出库', rows: [
      ['零售商采购单', '整车、零担或小包交货到门店与配送中心。'],
      ['电商', '包裹或大件末端配送，直送到家。']
    ], end: true }
  ],
  b2b: [
    { ic: 'doc', t: '接单与库存承诺', en: 'Order & Inventory Commit', rows: [
      ['品牌方', '经 EDI 940、API、门户或文件下发出库指令。'],
      ['WMS', '建出库单，记录零售商、PO、目的地和订单明细。']
    ], alert: ['库存承诺失败', '标记异常，其他订单仍可组波。'] },
    { ic: 'merge', t: '合车约车', en: 'Consolidate & Book', rows: [
      ['调度员', '按目的地合并可同运的零担单，关联到同一装车单。'],
      ['预约', '按零售商要求确认承运商和提货窗口。'],
      ['交接', '仓库按提货预约组织备货。']
    ] },
    { ic: 'wave', t: '组波与派工', en: 'Wave & Dispatch', rows: [
      ['调度器', '按时段筛单并组波，按先进先出或效期规则推荐库位、托盘。'],
      ['派工', '分开整托与拆托任务，按库区或指定人员分派到手持。']
    ], alert: ['拣货位库存不足', '可自动生成补货任务。'], link: ['dispatch', '订单调度'] },
    { ic: 'label', t: '合规贴标与复核', en: 'Label & Verify', rows: [
      ['打标员', '按零售商模板打印箱标、托盘标或装箱单。'],
      ['托盘标', '用品牌方 GS1 前缀生成 SSCC，复核标签与订单一致。']
    ], alert: ['开启混 SKU 检查时', '拣货、打标和装车都会拦下混 SKU 托盘。'], link: ['compliance', '零售合规'] },
    { ic: 'moon', t: '按约备货', en: 'Pre-stage', rows: [
      ['调度员', '按次日提货时段批量锁库，按备货缺口建移库任务。'],
      ['叉车员', '将整托移到月台备货区，等提货。'],
      ['整托直装', '符合托盘规格的整托在提货时送去装车。']
    ], link: ['prestage', '整托直装'] },
    { ic: 'forklift', t: '拣货组托', en: 'Pick & Build Pallets', rows: [
      ['拣货员', '按手持指定库位扫货位及 LP 或箱号，逐项确认实拣数量。'],
      ['拆托', '按件拣出，组托后打印新 LP。完成后在手持确认。']
    ], alert: ['找不到货', '报调度和库存人员核查，记录实拣数量。'] },
    { ic: 'scan', t: '装车或小包交接', en: 'Load or Hand Off Parcels', rows: [
      ['整车与零担', '装车员先扫月台，检查车厢内壁和地板。'],
      ['逐托登记', '扫 LP，确认托盘属于当前装车单，再登记已装。'],
      ['小包分流', '打包贴面单后，直接交包裹承运商揽收。']
    ], alert: ['要求先打标签时', '缺标签的货须补标后才能装车或关单。'] },
    { ic: 'lock', t: '封车签单', en: 'Seal & Sign BOL', rows: [
      ['整车与零担', '装车员录入封条号，拍照留存封条、车辆与点数单。'],
      ['司机', '在手持上签署主提单（BOL）。'],
      ['签收记录', '把已签主提单留在装车单下，供发运核对。']
    ] },
    { ic: 'gate', t: '离场与发运回传', en: 'Ship Confirmation', rows: [
      ['门岗', '登记车辆离场。'],
      ['WMS', '经 EDI 945 回传发运确认，可带实发数量、托盘 SSCC 和提单号。'],
      ['按需代发', '仓库可用同一批 SSCC 生成零售商 ASN（EDI 856）。']
    ] },
    { ic: 'check', t: '三种交货方式', rows: [
      ['整车', '按装车单发车，同目的地多单可合车。'],
      ['零担', '按托交接，承运商签收提单。'],
      ['小包', '按件交接，凭面单追踪包裹。']
    ], end: true }
  ],
  d2c: [
    { ic: 'store', t: '接收消费者订单', en: 'Order Intake', rows: [
      ['OMS', '实时下发订单，携带商品、数量、收货地址和配送服务。'],
      ['WMS', '建出库单，保留订单要求的服务供后续发运。'],
      ['订单服务', '小包可带服务等级，大件可带路边、入户或安装要求。']
    ] },
    { ic: 'split', t: '确定发运路线', en: 'Select Ship Method', rows: [
      ['WMS', '根据订单指定的服务和货品规格，区分包裹与大件。'],
      ['标准包裹', '按服务等级选对应的承运服务。'],
      ['大件配送', '保留订单要求的末端服务，供交接时核对。']
    ] },
    { ic: 'wave', t: '订单调度', en: 'Smart Order Dispatch', rows: [
      ['调度器', '按班次和承运商截单时间筛选订单，生成拣货任务。'],
      ['单件单', '可合入同一波次拣货。'],
      ['多件单', '可按单分开拣，任务发至手持。']
    ], link: ['dispatch', '订单调度'] },
    { ic: 'chart', t: '小包预先比价', en: 'Parcel Pre-rating', rows: [
      ['适用订单', '已启用预先比价、可估成一个包裹的小包订单。'],
      ['定时比价', '按原箱或推荐纸箱估算尺寸重量，取允许账号内的最低有效报价并写回。']
    ], alert: ['需多包或估算不了', '转打包台按实物实时比价。'], link: ['dtc', '小包预先比价'] },
    { ic: 'scan', t: '扫码拣货', en: 'Scan to Pick', rows: [
      ['拣货员', '在手持查看建议库位和数量，扫描库位及 LP 或箱号。'],
      ['拣货去向', '按任务拣入周转容器，或在现场打印 LP。'],
      ['交接', '确认实拣数量，将货品送到对应复核点。']
    ] },
    { ic: 'box', t: '复核与包装', en: 'Verify & Pack', rows: [
      ['打包员', '扫订单和货品，核对 SKU 和数量，再用原箱或外箱包装。'],
      ['序列号', '按商品配置逐件扫描。装箱单可带序列号。']
    ], link: ['accuracy', '单件序列号'] },
    { ic: 'label', t: '称重贴单', en: 'Weigh & Label', rows: [
      ['已选承运服务', '小包称重后按实测数据购买并打印面单。'],
      ['待比价小包', '打包台用实测数据比价，选定服务再出单。'],
      ['大件', '按末端配送要求贴标。']
    ] },
    { ic: 'truck', t: '交接发运', en: 'Carrier Handover', rows: [
      ['标准包裹', '按承运商分拣，交包裹承运商揽收。'],
      ['大件', '按单交给末端配送，随货交接路边、入户或安装要求。'],
      ['WMS', '记录发运状态及可用的追踪号。']
    ] },
    { ic: 'sync', t: '状态回传', en: 'Status Update', rows: [
      ['WMS', '确认发运后将状态与追踪号回传 OMS。'],
      ['OMS', '将物流进度带回商城，供订单查询。']
    ] },
    { ic: 'check', t: '四种交付服务', rows: [
      ['标准包裹', '承运商送货上门。'],
      ['路边交付', '末端团队送至约定的路边交付点。'],
      ['入户', '末端团队将货物搬入室内。'],
      ['入户安装', '搬运入户后，按订单要求完成安装。']
    ], end: true }
  ],
  /* truckload modes: two straight lanes, the same five columns as the process maps */
  liveLoad: [
    { ic: 'calendar', t: '预约靠台', en: 'Dock Appointment', rows: [
      ['司机', '按预约到场，车厢靠台后开始装车任务。']
    ] },
    { ic: 'scan', t: '逐托扫码', en: 'Scan to Load', rows: [
      ['装车员', '逐托扫码，确认托盘装入指定车厢。']
    ] },
    { ic: 'sign', t: '签署提单', en: 'Sign BOL', rows: [
      ['司机', '装车完成后签署提单（BOL）。']
    ] },
    { ic: 'lock', t: '关闭任务', en: 'Close Task', rows: [
      ['装车员', '所有装车单签齐后关闭任务。']
    ] },
    { ic: 'check', t: '关任务即发运', rows: [
      ['WMS', '确认发运，并发送已签提单。']
    ], end: true }
  ],
  preload: [
    { ic: 'yard', t: '空车厢先到位', en: 'Stage Empty Trailer', rows: [
      ['仓库', '空车厢提前靠台，创建预装任务。']
    ] },
    { ic: 'scan', t: '提前扫码装车', en: 'Load Ahead', rows: [
      ['装车员', '逐托扫码装车；提单留到提车时由司机签署。']
    ] },
    { ic: 'lock', t: '标记已预装', en: 'Mark Preloaded', rows: [
      ['装车员', '先关闭任务，此时不确认发运。'],
      ['场站系统', '把车厢标为已预装。']
    ] },
    { ic: 'truck', t: '承运商挂车', en: 'Carrier Pickup', rows: [
      ['承运商', '按 Pickup Preload 预约到场挂车。']
    ] },
    { ic: 'check', t: '提车时确认发运', rows: [
      ['WMS', '司机签字后确认发运。'],
      ['出园触发', '接入场站系统时，车厢出园也可触发。']
    ], end: true }
  ]
};

/* outbound opener: who orders, how it ships */
const CHANNELS = [
  { k: 'B2B', t: '零售商采购单', en: 'Retailer Vendor PO', art: 'p2l', who: '零售商门店与配送中心', intake: 'EDI · API · 门户 · 文件导入', ship: [['整车 TL', '同目的地多张订单可合为一车'], ['零担 LTL', '按托交承运商提货，提单签收'], ['小包', '按件打包、贴面单，承运商揽收']], go: ['b2b', '零售商采购单出库流程'], hl: [['prestage', '整托直装'], ['compliance', '零售合规'], ['load-modes', '整车装车模式']] },
  { k: 'B2C', t: '电商', en: 'E-commerce', art: 'd2c', who: '终端消费者；配送服务随单指定，仓库直送到家', intake: 'OMS · API', ship: [['标准包裹', '承运商揽收，送货上门'], ['路边交付', '大件末端配送，送至门前'], ['入户', '送货入户，搬运到位'], ['入户安装', '入户并完成安装']], go: ['d2c', '电商出库流程'], hl: [['dtc', '小包预先比价'], ['network', '多仓网络库存']] }
];


/* ================= ENGINE ================= */
const stage = $('#stage');
const slides = $$('.slide');
const ids = slides.map(slide => slide.dataset.id);
let moduleNumber = 0;
let detailNumber = 0;
const pageNumbers = slides.map(slide => {
  const role = slide.dataset.pageRole;
  if (!role) return '';
  if (role !== 'detail') {
    moduleNumber += 1;
    detailNumber = 0;
  }
  const number = role === 'module' ? String(moduleNumber) : `${moduleNumber}.${++detailNumber}`;
  $('.eyebrow', slide).prepend(h('b', {}, number));
  return number;
});
const pickerButton = $('#ovBtn');
const pagePicker = h('dialog', { id: 'pagePicker', 'aria-labelledby': 'pagePickerTitle' }, `
  <div class="page-picker-inner">
    <header class="page-picker-head">
      <div class="page-picker-caption"><h2 id="pagePickerTitle">页面总览</h2><p><span id="pagePickerCount"></span> <span>页</span></p></div>
      <button type="button" class="page-picker-close" id="pagePickerClose">关闭</button>
    </header>
    <div class="page-picker-list" id="pagePickerList"></div>
  </div>`);
stage.after(pagePicker);
pickerButton.setAttribute('aria-haspopup', 'dialog');
pickerButton.setAttribute('aria-controls', pagePicker.id);
pickerButton.setAttribute('aria-expanded', 'false');
let cur = -1;
const hooks = {};

const chromeBar = $('.chrome');
function fit() {
  const compact = matchMedia('(max-width:800px)').matches;
  const container = compact ? $('#viewport') : stage;
  if (chromeBar.parentNode !== container) container.appendChild(chromeBar);
  chromeBar.classList.toggle('mobile-chrome', compact);
  const barHeight = compact ? chromeBar.offsetHeight : 0;
  stage.style.top = `calc(50% - ${barHeight / 2}px)`;
  const scale = Math.min(innerWidth / 1920, (innerHeight - barHeight) / 1080);
  document.documentElement.style.setProperty('--s', scale);
}
addEventListener('resize', fit);
fit();
slides.forEach(slide => slide.setAttribute('aria-hidden', 'true'));

function go(n, direction = n < cur ? -1 : 1) {
  n = clamp(n, 0, slides.length - 1);
  if (n === cur) return;
  const previous = cur;
  cur = n;
  if (previous >= 0) {
    slides[previous].classList.remove('on');
    slides[previous].setAttribute('aria-hidden', 'true');
    hooks[ids[previous]]?.leave?.();
  }
  slides[n].classList.add('on');
  slides[n].setAttribute('aria-hidden', 'false');
  hooks[ids[n]]?.enter?.(direction);
  $('#pg').textContent = `${n + 1} of ${slides.length}`;
  $('.progress i').style.width = `${(n + 1) / slides.length * 100}%`;
  stage.classList.toggle('chrome-hide', n === 0);
  history.replaceState(null, '', '#' + (n + 1));
}
const goId = id => go(ids.indexOf(id));
const nav = d => { if (!hooks[ids[cur]]?.step?.(d)) go(cur + d); };
$('#prevBtn').onclick = () => nav(-1);
$('#nextBtn').onclick = () => nav(1);
$$('[data-go]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); goId(button.dataset.go); }));

// The preview builder packs six slides per row in deck order.
const previewColumns = 6;
const previewRows = Math.ceil(slides.length / previewColumns);
pagePicker.style.setProperty('--preview-size', `${100 * previewColumns}% ${100 * previewRows}%`);
const pageChoices = slides.map((slide, index) => {
  const heading = $(slide.dataset.id === 'cover' ? 'h1' : '.eyebrow', slide) ?? $('h1, h2', slide);
  const parts = [...(heading?.childNodes ?? [])]
    .filter(node => node.nodeType === Node.TEXT_NODE)
    .map(node => node.textContent.trim()).filter(Boolean);
  const label = h('span', { class: 'page-picker-label' });
  if (parts.length > 1) {
    const section = h('span', { class: 'page-picker-section' });
    section.textContent = parts[0];
    label.append(section);
  }
  const name = h('span', { class: 'page-picker-name' });
  name.textContent = parts.at(-1) ?? heading?.textContent.trim() ?? slide.dataset.id;
  label.append(name);
  const column = index % previewColumns;
  const row = Math.floor(index / previewColumns);
  const preview = h('span', {
    class: 'page-picker-preview', 'aria-hidden': 'true',
    style: `--preview-position:${100 * column / (previewColumns - 1)}% ${100 * row / Math.max(1, previewRows - 1)}%`
  });
  const summary = h('span', { class: 'page-picker-summary' });
  if (pageNumbers[index]) summary.append(h('span', { class: 'page-picker-number' }, pageNumbers[index]));
  summary.append(label);
  const button = h('button', { class: 'page-picker-item', type: 'button', 'data-page': index });
  button.append(preview, summary);
  button.onclick = () => closePagePicker(index);
  return button;
});
$('#pagePickerList').append(...pageChoices);
$('#pagePickerCount').textContent = slides.length;

function openPagePicker() {
  if (cur < 0 || pagePicker.open) return;
  const current = pageChoices[cur];
  $('[aria-current="page"]', pagePicker)?.removeAttribute('aria-current');
  current.setAttribute('aria-current', 'page');
  pagePicker.showModal();
  stage.hidden = true;
  pickerButton.setAttribute('aria-expanded', 'true');
  current.focus({ preventScroll: true });
  current.scrollIntoView({ block: 'nearest' });
}

function closePagePicker(page = cur) {
  if (!pagePicker.open) return;
  stage.hidden = false;
  go(page, 1);
  pickerButton.setAttribute('aria-expanded', 'false');
  pagePicker.close();
}
pickerButton.onclick = openPagePicker;
$('#pagePickerClose').onclick = () => closePagePicker();
pagePicker.addEventListener('cancel', event => {
  event.preventDefault();
  closePagePicker();
});

const packVideoDialog = $('#packVideoDialog');
const packVideo = $('#packVideo');
const packVideoError = $('#packVideoError');
let packVideoLoad;
$('#packVideoOpen').addEventListener('click', async () => {
  packVideoError.hidden = true;
  packVideoDialog.showModal();
  // The deck's static server does not serve byte ranges. A local Blob URL keeps seeking available.
  packVideoLoad ??= fetch(packVideo.dataset.src).then(response => {
    if (!response.ok) throw new Error(`Video request failed: ${response.status}`);
    return response.blob();
  }).then(blob => { packVideo.src = URL.createObjectURL(blob); });
  try {
    await packVideoLoad;
  } catch {
    packVideoLoad = undefined;
    packVideoError.hidden = false;
    return;
  }
  if (packVideoDialog.open) packVideo.play().catch(() => {});
});
packVideoDialog.addEventListener('close', () => packVideo.pause());

addEventListener('keydown', event => {
  if (packVideoDialog.open || event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.target.closest?.('#gptApp :is(input, textarea, select)')) return;
  const key = event.key;
  const pickerShortcut = key === 'o' || key === 'O' || key === 'g';
  if (pagePicker.open) {
    if (pickerShortcut) { event.preventDefault(); closePagePicker(); }
    return;
  }
  if ((key === ' ' || key === 'Enter') && event.target.closest?.('button, #gptApp :is(summary, a[href])')) return;
  if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(key)) { event.preventDefault(); nav(1); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(key)) { event.preventDefault(); nav(-1); }
  else if (key === 'Home') go(0);
  else if (key === 'End') go(slides.length - 1);
  else if (pickerShortcut) { event.preventDefault(); openPagePicker(); }
  else if (key === 'f' || key === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
  else hooks[ids[cur]]?.shortcut?.(event);
});
let touchStart = null;
addEventListener('touchstart', event => { touchStart = pagePicker.open || packVideoDialog.open ? null : event.touches[0].clientX; }, { passive: true });
addEventListener('touchend', event => {
  if (touchStart == null) return;
  const delta = event.changedTouches[0].clientX - touchStart;
  touchStart = null;
  if (!pagePicker.open && !packVideoDialog.open && Math.abs(delta) > 60) nav(delta < 0 ? 1 : -1);
});
setTimeout(() => { $('#hint').style.opacity = 0; }, 6500);

/* ================= MODULE MAP (overview) ================= */
const MODS = [
  { g: 0, t: '入库', en: 'Inbound', d: '从预约到上架，全程系统化。', go: 'inbound', art: 'inbound', hl: [['inflow', '入库流程'], ['receive', '收货作业']] },
  { g: 0, t: '出库', en: 'Outbound', d: '零售商采购单与电商订单。', go: 'outhero', art: 'outbound', hl: [['outflow', '出库流程'], ['b2b', '零售商采购单出库流程'], ['dispatch', '订单调度'], ['compliance', '零售合规'], ['load-modes', '整车装车模式'], ['prestage', '整托直装'], ['cross-dock', '机会式越库'], ['d2c', '电商出库流程'], ['dtc', '小包预先比价']] },
  { g: 0, t: '库存', en: 'Inventory', d: '库存贴近需求，账实一致。', go: 'network', art: 'network', hl: [['network', '多仓网络库存'], ['slotting', '智能上架'], ['replen', '智能补货'], ['accuracy', '库存精准']] },
  { g: 1, t: '场院', en: 'Yard', d: '从预约到离场，场院可视可控。', go: 'yard', art: 'yard', hl: [['yard', '模块概览'], ['yard-ocr', 'AI 门岗与图像识别'], ['yard-dispatch', '远程值守与场内调度']] },
  { g: 1, t: '退货', en: 'Returns', d: '每一件退货，都有清晰去向。', go: 'returns', art: 'returns', hl: [['returns', '模块概览'], ['returns-flow', '退货全部节点'], ['returns-screen', '收货与筛查'], ['returns-restock', '单件追踪与回库']] }
];
const BAND = [['portal', 'chat', '客户门户'], ['gis', 'map', '仓库地图 GIS'], ['analytics', 'chart', '运营分析'], ['gpt', 'ai', 'ItemGPT'], ['integration', 'sync', '集成架构'], ['di', 'layers', '数据中枢 DI']];

/* replay draw-in of isometric art each time its slide is entered */
const isoPlay = svgs => ({
  enter() { svgs.forEach(v => { v.classList.remove('run'); void v.getBoundingClientRect(); }); requestAnimationFrame(() => requestAnimationFrame(() => svgs.forEach(v => { v.classList.add('run'); try { v.setCurrentTime(0); } catch {} }))); },
  leave() { svgs.forEach(v => v.classList.remove('run')); }
});

/* Automatic warehouse panoramas share the same slide lifecycle. */
function bindWarehouse(slide) {
  const view = $('.warehouse-view', slide);
  if (!view || !window.WarehouseCover) return;
  let warehouse;
  hooks[slide.dataset.id] = {
    enter() {
      warehouse ||= WarehouseCover.mount(view);
      warehouse.show();
    },
    leave() { warehouse?.hide(); }
  };
}
bindWarehouse($('[data-id=cover]'));

/* ================= OVERVIEW (module map) ================= */
(function moduleMap() {
  const box = $('#mmap'); if (!box) return;
  [['仓内作业', 'Warehouse', '1 / 4'], ['延伸模块', 'Extensions', '4 / 6']].forEach(([t, en, columns], i) =>
    box.appendChild(h('div', { class: 'grp a', style: `--i:${3 + i};grid-column:${columns}` }, `${t}<small>${en}</small>`)));
  MODS.forEach((m, k) => {
    const c = h('div', { class: 'stage-card a', style: `--i:${3 + k}` });
    const il = window.ILLUS ? ILLUS.card(m.art) : null;
    const art = il ? `<svg class="iso" viewBox="${il.vb.join(' ')}" preserveAspectRatio="xMidYMid meet" style="--mx:${il.move[0]}px;--my:${il.move[1]}px">${il.html}</svg>` : '';
    c.innerHTML = `<button class="hit" data-to="${m.go}" aria-label="${m.t}"></button><div class="ill" style="--k:${k}">${art}</div><h3>${m.t}<span class="en">${m.en}</span></h3><p>${m.d}</p>`
      + (m.hl.length ? `<div class="hls">${m.hl.map(([id, t]) => `<button data-to="${id}">${t}${icon('arrow')}</button>`).join('')}</div>` : `<div class="hls"><button data-to="${m.go}">模块概览${icon('arrow')}</button></div>`);
    $$('[data-to]', c).forEach(b => b.onclick = e => { e.stopPropagation(); goId(b.dataset.to); });
    box.appendChild(c);
  });
  const band = h('div', { class: 'band a', style: '--i:9' }, `<span class="lbl">协同与智能</span>` + BAND.map(([id, ic, t]) => `<button class="chip" data-to="${id}">${icon(ic)}${t}</button>`).join(''));
  $$('[data-to]', band).forEach(b => b.onclick = e => { e.stopPropagation(); goId(b.dataset.to); });
  box.appendChild(band);
  hooks.overview = isoPlay($$('svg.iso', box));
})();

/* ================= PAGE TEMPLATES ================= */
const SW = 1000;   // width of the illustration panel on highlight pages (the point list gets the rest)
const mountIso = (el, r) => { const svg = s('svg', { class: 'iso bg', viewBox: r.vb.join(' ') }); svg.innerHTML = r.html; el.appendChild(svg); return svg; };
const badgeAt = (el, html, [x, y], o = {}) => {
  const a = h('div', { class: 'anc', style: `left:${x + (o.dx || 0)}px;top:${y + (o.dy || 0)}px` });
  const b = h('div', { class: 'badge show ' + (o.cls || ''), style: `translate:${-(o.ax ?? .5) * 100}% ${-(o.ay ?? 1) * 100}%` }, html);
  a.appendChild(b); el.appendChild(a); return b;
};
const pinAt = (el, k, [x, y]) => { const p = h('div', { class: 'pin2', style: `left:${x}px;top:${y}px;--k:${k}` }, `${k + 1}`); el.appendChild(p); return p; };
const addEvCard = (slide, src, tag, copy, alt = '') => {
  const list = $('.pts', slide); if (!list) return;
  list.classList.add('has-ev');
  list.appendChild(h('li', { class: 'ev-card' }, `<img src="${src}" alt="${alt}"><div><div class="ev-t">${tag}</div><p>${copy}</p></div>`));
};

/* numbered point list on the right, hover-synced with pins placed anywhere */
function ptsList(slide, key, pins = []) {
  const list = $('.pts', slide), steps = STEPS[key];
  list.innerHTML = steps.map((p, k) => `<li style="--k:${k}"><span class="n">${k + 1}</span><div><h4>${p.t}<small>${p.en}</small></h4><div class="bx"><div><p>${p.m}</p>${p.b ? `<ul class="bl">${p.b.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}</div></div></div></li>`).join('') + (STEPS[key + 'Note'] ? `<li class="note" style="--k:${steps.length}">${icon('check')}<span>${STEPS[key + 'Note']}</span></li>` : '');
  const lis = $$(':scope>li:not(.note)', list);
  const hot = (k, on) => { lis[k] && lis[k].classList.toggle('hot', on); pins[k] && pins[k].classList.toggle('hot', on); };
  const bind = (p, k) => { p.onmouseenter = () => hot(k, true); p.onmouseleave = () => hot(k, false); };
  lis.forEach((li, k) => { li.onmouseenter = () => hot(k, true); li.onmouseleave = () => hot(k, false); });
  pins.forEach((p, k) => p && bind(p, k));
  return { lis, pins, hot, add: (k, p) => { pins[k] = p; bind(p, k); } };
}

/* presenter-driven stages: → / ← (or a click on a point) walk the accordion list, then on to the next slide.
   show(k, {enter, leave, instant}) renders stage k; items replaces the point list with the slide's own controls */
function stepper(slide, n, show, items) {
  const L = items ? { lis: items } : ptsList(slide, slide.dataset.id), sub = $('#pgs');
  if (!items) $('.pts', slide).classList.add('acc');
  let at = 0;
  const go = (k, o = {}) => {
    at = k; L.lis.forEach((li, j) => li.classList.toggle('hot', j === k));
    show(k, o); if (sub) sub.textContent = o.instant ? '' : `${k + 1}/${n}`;
  };
  L.lis.forEach((li, k) => li.addEventListener('click', e => { e.stopPropagation(); go(k); }));
  go(0, { instant: 1 });
  hooks[slide.dataset.id] = {
    enter(dir) { go(dir < 0 ? n - 1 : 0, { enter: 1 }); },
    leave() { go(0, { instant: 1, leave: 1 }); },
    step(d) { const k = at + d; if (k < 0 || k >= n) return false; go(k); return true; }
  };
  return L;
}

/* ================= WAREHOUSE MODULE PANORAMAS ================= */
function warehouseModule(id, steps) {
  const slide = $('[data-id=' + id + ']');
  $('.warehouse-flow', slide).innerHTML = steps.map(({ t, m }, index) =>
    `<li><span class="warehouse-step-number">${String(index + 1).padStart(2, '0')}</span><div><h4>${t}</h4><p>${m}</p></div></li>`
  ).join('');
  const note = $('.warehouse-addendum', slide);
  if (note) note.textContent = STEPS[id + 'Note'];
  bindWarehouse(slide);
}

warehouseModule('inbound', [
  { t: '预约到仓', m: 'EDI 预告 · 按时段预约' },
  { t: '门岗与场地', m: '登记拍照 · 挂车位置可查' },
  { t: '靠台核验', m: '柜号封条核对 · 异常留证' },
  { t: '收货贴标', m: '按单清点 · 每托唯一 LP' },
  { t: '上架回传', m: '推荐库位 · EDI 944 回传' }
]);
warehouseModule('outhero', STEPS.outhero);

warehouseModule('cross-dock', STEPS['cross-dock']);
warehouseModule('dtc', STEPS.dtc);
warehouseModule('slotting', STEPS.slotting);
warehouseModule('yard', STEPS.yard);
warehouseModule('yard-ocr', STEPS['yard-ocr']);
warehouseModule('yard-dispatch', STEPS['yard-dispatch']);
warehouseModule('returns', STEPS.returns);
warehouseModule('returns-screen', STEPS['returns-screen']);
warehouseModule('returns-restock', STEPS['returns-restock']);

/* Process-map pieces shared by the snake (procPage) and the straight lanes (procLane). */
const PROC_STRIDE = 336, PROC_CARD = 304, PROC_MARK = 17;
const procArrow = (from, to, y) => {
  const mid = (from + to) / 2, dir = to > from ? 1 : -1;
  return `<path class="pth" d="M${from} ${y} H${to}"/><path class="ah" d="M${mid - 3 * dir} ${y - 5} l${6 * dir} 5 l${-6 * dir} 5"/>`;
};
/* x/y place the node absolutely (procPage); leave them out to let a grid place it (procLane). */
function procNode(step, index, x, y) {
  const rows = step.rows.map(([label, detail]) => `<div><dt>${label}</dt> <dd>${detail}</dd></div>`).join('');
  const alert = step.alert ? `<div class="ex"><dt>${icon('alert')}${step.alert[0]}</dt> <dd>${step.alert[1]}</dd></div>` : '';
  const links = step.links ?? (step.link ? [step.link] : []);
  return `<article class="pn${step.end ? ' end' : ''}" style="${x == null ? '' : `left:${x}px;top:${y}px;`}width:${PROC_CARD}px;--k:${index}">
        <span class="pn-num">${step.end ? icon(step.ic) : index + 1}</span>
        <header><h4>${step.t}${step.en ? `<small>${step.en}</small>` : ''}</h4>${step.end ? '' : icon(step.ic)}</header>
        <dl>${rows}${alert}</dl>
        ${links.map(([id, label]) => `<button class="ln" data-to="${id}">${label}${icon('arrow')}</button>`).join('')}
      </article>`;
}
function procLinks(box) {
  $$('[data-to]', box).forEach(button => button.onclick = event => { event.stopPropagation(); goId(button.dataset.to); });
}

/* Five steps across the top, then follow the connector back along the bottom. */
function procPage(box) {
  const steps = PROC[box.dataset.proc];
  const cols = 5, rowHeight = 354, markerCenter = PROC_MARK;
  const points = steps.map((_, index) => {
    const row = Math.floor(index / cols), column = index % cols;
    return { x: (row ? cols - 1 - column : column) * PROC_STRIDE, y: row * rowHeight };
  });
  const rightMarker = points[cols - 1].x + markerCenter, turn = 1670;
  const lowerRail = rowHeight + markerCenter;
  const turnPath = `M${rightMarker} ${markerCenter} H${turn - 14} Q${turn} ${markerCenter} ${turn} ${markerCenter + 14} V${lowerRail - 14} Q${turn} ${lowerRail} ${turn - 14} ${lowerRail} H${rightMarker}`;
  const links = points.slice(1).map((point, index) => {
    const previous = points[index];
    if (point.y !== previous.y) {
      const mid = markerCenter + rowHeight / 2;
      return `<path class="pth" d="${turnPath}"/><path class="ah" d="M${turn - 5} ${mid - 3} l5 6 l5 -6"/>`;
    }
    return procArrow(previous.x + markerCenter, point.x + markerCenter, point.y + markerCenter);
  });
  box.innerHTML = `<svg class="pl" viewBox="0 0 1680 690" aria-hidden="true">${links.join('')}</svg>`
    + steps.map((step, index) => procNode(step, index, points[index].x, points[index].y)).join('');
  procLinks(box);
}
$$('.proc[data-proc]').forEach(procPage);

/* One straight lane of the same nodes, for comparing variants row by row (truckload modes). */
function procLane(box) {
  const steps = PROC[box.dataset.lane];
  const links = steps.slice(1).map((_, index) => procArrow(index * PROC_STRIDE + PROC_MARK, (index + 1) * PROC_STRIDE + PROC_MARK, PROC_MARK));
  box.innerHTML = `<svg class="pl" viewBox="0 0 1680 ${PROC_MARK * 2}" aria-hidden="true">${links.join('')}</svg>`
    + steps.map((step, index) => procNode(step, index)).join('');
  procLinks(box);
}
$$('.proc-lane[data-lane]').forEach(procLane);

/* ================= OUTBOUND (channels) ================= */
(function channelsPage() {
  const box = $('#chan'); if (!box) return;
  CHANNELS.forEach((c, k) => {
    const il = window.ILLUS ? ILLUS.card(c.art) : null;
    const col = h('div', { class: 'chn a', style: `--i:${3 + k}` });
    col.innerHTML = `<div class="ill">${il ? `<svg class="iso" viewBox="${il.vb.join(' ')}" preserveAspectRatio="xMidYMid meet">${il.html}</svg>` : ''}</div>
      <div class="kt"><span class="k">${c.k}</span><h3>${c.t}</h3><small>${c.en}</small></div>
      <dl><dt>谁下单</dt><dd>${c.who}</dd><dt>怎么进单</dt><dd>${c.intake}</dd><dt>怎么交货</dt><dd class="modes">${c.ship.map(([a, b]) => `<p><b>${a}</b><span>${b}</span></p>`).join('')}</dd></dl>
      <div class="go"><button class="lnk" data-to="${c.go[0]}">${c.go[1]}${icon('arrow')}</button>${c.hl.map(([id, t]) => `<button data-to="${id}">${t}${icon('arrow')}</button>`).join('')}</div>`;
    $$('[data-to]', col).forEach(b => b.onclick = e => { e.stopPropagation(); goId(b.dataset.to); });
    box.appendChild(col);
  });
  hooks.outbound = isoPlay($$('svg.iso', box));
})();

/* ================= real-page replicas (wms-web light theme / handheld app), drawn at true size then scaled ================= */
const demoLogo = '<img class="demo-logo" src="assets/item-logo-ink.svg" alt="item">';
/* icons of the real WMS web and handheld apps (lucide outlines) */
const RI = {
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  inbound: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 14h5l1.5 2h5l1.5-2h5M12 6v6m-3-3 3 3 3-3"/>',
  outbound: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 14h5l1.5 2h5l1.5-2h5M12 12V6M9 9l3-3 3 3"/>',
  calendar: '<path d="M8 2v4M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18m-12 6 2 2 4-4"/>',
  clipList: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
  clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
  swap: '<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  down: '<path d="m6 9 6 6 6-6"/>', up: '<path d="m18 15-6-6-6 6"/>',
  back: '<path d="m12 19-7-7 7-7M19 12H5"/>',
  star: '<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.6 1.2l5.2.7a.5.5 0 0 1 .3.9l-3.8 3.7a2 2 0 0 0-.6 1.8l.9 5.2a.5.5 0 0 1-.8.5l-4.6-2.4a2 2 0 0 0-2 0L6.4 21a.5.5 0 0 1-.8-.5l.9-5.2a2 2 0 0 0-.6-1.8L2.2 9.8a.5.5 0 0 1 .3-.9l5.2-.7a2 2 0 0 0 1.6-1.2z"/>',
  box: '<path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',
  pencil: '<path d="M21.2 6.8a1 1 0 0 0-4-4L3.8 16.2a2 2 0 0 0-.5.8L2 21.4a.5.5 0 0 0 .6.6l4.4-1.3a2 2 0 0 0 .8-.5z"/><path d="m15 5 4 4"/>',
  more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 7v10M12 7v10M17 7v10"/>',
  contact: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20v-1a5 5 0 0 1 5-5h2"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><path d="M18.6 16a1.6 1.6 0 1 0 0 2"/>',
  sort: '<path d="m3 16 4 4 4-4M7 20V4M11 4h10M11 8h7M11 12h4"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
};
const ri = (n, cls = '') => `<svg class="ri ${cls}" viewBox="0 0 24 24" aria-hidden="true">${RI[n]}</svg>`;
/* demo data: id formats, lot / seal / SSCC patterns, location codes, quantities and timing follow production records;
   the parties, addresses, models and GS1 prefix are made up */
const RD = {
  site: 'Riverside DC', cust: 'NOVA ELECTRONICS NA', retail: 'SUMMIT HOME', store: '5120', carrier: 'BLUELINE FREIGHT', user: 'Maria Cruz',
  a: { code: 'NW12SVR23BW', desc: '12,000 BTU Window A/C, Remote', short: 'Window A/C 12K', upc: '061414127385' },
  b: { code: 'NH18SVR22WC', desc: '18,000 BTU Heat/Cool Window A/C', short: 'Heat/Cool 18K' },
  c: { code: 'NP10PRT21GW', desc: '10,000 BTU Portable A/C' }
};
const NAVI = { Window: 'image', Inbound: 'inbound', Outbound: 'outbound', Appointment: 'calendar', Task: 'clipList', 'Material Transaction': 'swap', 'WMS Labor': 'users', 'Overtime Request': 'clock' };
const TCI = { u: 'contact', o: 'clip', p: 'sort', l: 'clip' };
const RP = {
  table: (head, rows, cls = '') => `<div class="rtb ${cls}"><table><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr class="${r.cls || ''}">${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="rpg"><span>${rows.total || rows.length} Results</span><span class="sh">Show: <i>10</i></span><span class="pgs"><b>‹</b><b class="on">1</b><b>›</b></span></div></div>`,
  sw: on => `<i class="rsw${on ? ' on' : ''}"></i>`,
  shell: (page, nav) => `<div class="rw">
    <header class="rt"><span class="rt-brand">${demoLogo}WMS</span><span class="rt-sep" aria-hidden="true">/</span>
      <span class="bcr">${ri('box', 'cube')}WMS${ri('down', 'cv')}<s>/</s>${RD.site}${ri('down', 'cv')}${ri('star', 'fav')}<span class="cnt">12</span></span>
      <span class="sr">${ri('search')}Search orders, tasks…<kbd>Ctrl K</kbd></span><span class="dv"></span><span class="ln">${ri('globe')}EN${ri('down', 'cv')}</span>${ri('file', 'dc')}<span class="av">M</span></header>
    <aside class="rs">${nav}</aside><div class="rm"><div class="rc">${page}</div></div></div>`,
  /* sidebar menu from [label, {open, l: level, star}] rows; the active label is lit */
  side: (rows, active) => rows.map(([t, o = {}]) => `<div class="ni${o.open ? ' open' : ''}${o.l ? ' l' + o.l : ''}${t === active ? ' on' : ''}" data-nav="${t}">${o.l ? '' : ri(NAVI[t] || 'clipList', 'ic')}<span>${t}</span>${o.star != null ? ri('star', 'st') : o.l === 2 ? '' : ri(o.open ? 'up' : 'down', 'cv')}</div>`).join(''),
  nav: active => RP.side([['Window'], ['Inbound'], ['Outbound', { open: 1 }], ['Order', { l: 1, star: 1 }], ['Inventory Commitment', { l: 1, star: 1 }], ['Order Plan', { l: 1, star: 1 }], ['Order Dispatch', { l: 1, open: 1 }],
    ...['Order Dispatch Setting', 'Order Filter List', 'Order Dispatch Scheduler', 'Manual Order Dispatch', 'Order Cut Off Time'].map(t => [t, { l: 2, star: t === 'Manual Order Dispatch' ? 1 : 0 }]),
    ['Pack', { l: 1 }], ['Wave Sorting', { l: 1 }], ['Small Parcel Station', { l: 1, star: 0 }], ['Pack Work Station', { l: 1, star: 0 }], ['Small Parcel Shipment List', { l: 1, star: 0 }]], active),
  navIn: active => RP.side([['Window'], ['Inbound', { open: 1 }], ['Receipt', { l: 1, star: 1 }], ['Receipt Load', { l: 1, star: 0 }], ['Put Away', { l: 1, star: 0 }], ['Outbound'], ['Appointment'],
    ['Task', { open: 1 }], ['Receive Task', { l: 1, star: 1 }], ['Put Away Task', { l: 1, star: 0 }], ['Pick Task', { l: 1, star: 0 }], ['Load Task', { l: 1, star: 0 }], ['Material Transaction', { star: 0 }], ['WMS Labor'], ['Overtime Request', { star: 0 }]], active),
  /* detail section as the web app lays it out: centred section title, "Label: Value" pairs in columns */
  info: (title, rows) => `<section class="rif">${title ? `<h5>${title}</h5>` : ''}<dl>${rows.map(([l, v]) => `<div><dt>${l}:</dt><dd>${v}</dd></div>`).join('')}</dl></section>`,
  tabs: (names, on) => `<div class="tabs2">${names.map((t, i) => `<span${i === on ? ' class="on"' : ''}>${t}</span>`).join('')}</div>`,
  /* a whole WMS page (window, sidebar, top bar) for the focus stage: back arrow, title + status tag, header buttons, then the page body;
     a button is a dropdown, 'Edit', or '!Label' for the filled primary one */
  page: (nav, title, st, body, btns = ['Action', 'Print Action', 'Edit']) => `<div class="rwin">${RP.shell(`<div class="tw2 rv"><div class="pt">${ri('back', 'bk')}<h1>${title}</h1>${st}<span class="bts">${btns.map(b => b === 'Edit' ? `<i>${ri('pencil')}Edit</i>` : b[0] === '!' ? `<i class="p">${b.slice(1)}</i>` : `<i>${b}${ri('down')}</i>`).join('')}</span></div>${body}</div>`, nav)}</div>`,
  /* handheld: Android status bar, then the app bar (centred list title with search, or task title with the overflow menu) */
  sb: '<div class="sb"><span>10:00</span><span class="gl"><svg viewBox="0 0 16 13"><path d="M8 12.6.4 3.5a11.6 11.6 0 0 1 15.2 0z"/></svg><svg viewBox="0 0 13 13"><path d="M12.4.8v11.6H.8z"/></svg><svg viewBox="0 0 8 13"><rect x="2.4" width="3.2" height="2" rx=".6"/><rect y="1.4" width="8" height="11.6" rx="1.6"/></svg></span></div>',
  bar: (t, center) => center ? `<div class="ab">${ri('back')}<b>${t}</b>${ri('search')}</div>` : `<div class="ab l">${ri('back')}<b>${t}</b>${ri('more')}</div>`,
  phone: (title, body) => `<div class="rph">${RP.sb}${RP.bar(title, 1)}${body}</div>`,
  taskCard: (id, type, method, rows, cls = '') => `<div class="tcd ${cls}"><div class="th"><b>${id}</b><span>${type}</span><em>${method}</em></div><div class="cq">Claim Equipment</div>${rows.map(([ic, l, v]) => `<div class="tr">${ri(TCI[ic])}<div><span>${l}</span><b>${v}</b></div></div>`).join('')}</div>`
};

/* ================= ORDER DISPATCH ================= */
/* Walk through the dispatch run in the same screen carousel as receiving. */
(function dispatchPage() {
  const slide = $('[data-id=dispatch]'), el = $('#scDisp'); if (!el) return;
  const lk = t => `<a>${t}</a>`, tag = (t, c = '') => `<span class="rtag ${c}">${t}</span>`, act = '<a>Edit</a><s>|</s><a class="del">Delete</a>';
  const row = (r, cls) => Object.assign(r, { cls });
  const sched = `<div class="pt"><h1>Order Dispatch Scheduler</h1><a class="ad">+ Create Scheduler</a></div>
    <div class="card fcard"><label><span>Customer</span><i class="sel">${RD.cust}</i></label><span class="btn">Search</span></div>
    ${RP.table(['Scheduler Name', 'Is Active', 'Work Day', 'Time Range', 'Step Minutes', 'Order Dispatch Settings', 'Action'], [
      row(['Retail Replenishment', RP.sw(1), 'Mon – Sun', '07:30 – 15:00', '30', lk('Retail Order Pick'), act], 'run'),
      ['DTC Singles', RP.sw(1), 'Mon – Fri', '06:00 – 11:00', '15', lk('Singles Wave Pick'), act],
      ['DTC Multi', RP.sw(1), 'Mon – Fri', '06:00 – 11:00', '15', lk('Multi Order Pick'), act],
      ['Weekend Retail', RP.sw(0), 'Sat – Sun', '09:00 – 13:00', '60', lk('Retail Order Pick'), act]])}`;
  const fld = (l, v, k) => `<div class="fr" style="--j:${k}"><label>${l}</label>${v}</div>`;
  const chips = (...a) => `<div class="fld">${a.map(t => `<span class="cx">${t}<i>×</i></span>`).join('')}</div>`;
  const sel = t => `<div class="fld sl">${t}<em></em></div>`;
  const tg = (l, k) => `<div class="fr tgl" style="--j:${k}">${RP.sw(1)}<span>${l}</span></div>`;
  const setting = `<div class="pt"><h1>Edit Order Dispatch Setting</h1></div>
    <div class="card fm">
      ${fld('Name', sel('Retail Order Pick').replace('<em></em>', ''), 0)}
      <div class="fr" style="--j:1"><label>Customer And Order Filters</label><div class="two">${sel(RD.cust)}${chips('Retail Replenishment Orders', 'Ready to Ship')}</div></div>
      <div class="fr" style="--j:2"><label>Secondary Order Filter</label><div class="two"><div><small>Apply Timing</small>${sel('After Committed')}</div><div><small>Apply Order Filter</small>${chips('Full Pallet Orders')}</div></div></div>
      ${tg('Exclude Order If Inventory Commitment Fails', 3)}${tg('Remove Plan Orders With Error And Mark Exception', 4)}
    </div>
    <div class="tst"><i>!</i><span>Failed to do Inventory Commitment for Order ID(s): <b>DN-916251</b></span></div>`;
  const plan = `<div class="pt"><h1>Order Plan List</h1><a class="ad">+ Add Order Plan</a></div>
    ${RP.table(['ID', 'Orders', 'Create By Order Dispatch', 'Pick Method', 'Status', 'Create Time', 'Action'], Object.assign([
      row(['PLAN-1187344', lk('DN-916270') + ' ' + lk('DN-916271') + ' …', 'Singles Wave Pick', 'Wave Pick(By Item)', tag('New'), '12/02 11:00', '<a>View</a><s>|</s><a>Release</a>'], 'nw'),
      row(['PLAN-1187343', lk('DN-916258') + ' ' + lk('DN-916259') + ' …', 'Multi Order Pick', 'Order Pick', tag('New'), '12/02 11:00', '<a>View</a><s>|</s><a>Release</a>'], 'nw'),
      row(['PLAN-1187342', lk('DN-916245') + ' ' + lk('DN-916246') + ' …', 'Retail Order Pick', 'Order Pick', tag('New'), '12/02 11:00', '<a>View</a><s>|</s><a>Release</a>'], 'nw'),
      ['PLAN-1187318', lk('DN-916212') + ' …', 'Retail Order Pick', 'Order Pick', tag('Done', 'g'), '12/02 10:30', '<a>View</a>'],
      ['PLAN-1187317', lk('DN-916188') + ' ' + lk('DN-916189') + ' …', 'Singles Wave Pick', 'Wave Pick(By Item)', tag('Done', 'g'), '12/02 10:30', '<a>View</a>']]))}`;
  const head = tab => `<div class="pt"><h1>Order Plan: PLAN-1187342</h1><span class="rtag">New</span></div>
    <div class="card kv4"><div><small>Customer</small><b>${RD.cust}</b></div><div><small>Pick Method</small><b>Order Pick</b></div><div><small>Pick Mode</small><b>General Process</b></div><div><small>Create By Order Dispatch</small><b>Retail Order Pick</b></div></div>
    <div class="tabs2"><span>Orders</span><span${tab === 1 ? ' class="on"' : ''}>Pick Strategy</span><span${tab === 2 ? ' class="on"' : ''}>Pick Tasks</span></div>`;
  const fill = (t, k) => `<span class="fi" style="--j:${k}">${t}</span>`;
  const lpt = (t, k) => fill(tag(t, t === 'Pallet' ? 'b' : ''), k);
  const strat = head(1) + RP.table(['Order', 'Item', 'Qty', 'Location', 'Location Pick Type', 'LP', 'Shipping Rule'], [
    ['DN-916245', RD.a.code, '4', fill('23.095', 0), lpt('Pallet', 0), fill('ILP-468203517', 0), 'FIFO'],
    ['DN-916246', RD.b.code, '18', fill('25.051.5.1', 1), lpt('Case', 1), fill('—', 1), 'FIFO'],
    ['DN-916247', RD.c.code, '3', fill('01.016', 2), lpt('Piece', 2), fill('—', 2), 'FIFO'],
    ['DN-916248', RD.c.code, '2', fill('01.075', 3), lpt('Piece', 3), fill('—', 3), 'FIFO']], 'st');
  const stt = status => `<span class="sx"><span class="s0">${tag('New')}</span><span class="s1">${status}</span></span>`;
  const tasks = head(2) + RP.table(['Task ID', 'Pick Type', 'Orders', 'Pick From VLG', 'Assignee', 'Priority', 'Status'], [
    row(['TASK-4751208', 'Pallet Pick', 'DN-916245', 'rv-pallet-vlg', 'Jose Ramirez', 'MIDDLE', stt(tag('New'))], 'nw'),
    row(['TASK-4751209', 'Case Pick', 'DN-916246', 'rv-case-vlg', 'Ana Flores', 'MIDDLE', stt(tag('Released', 'b'))], 'nw'),
    row(['TASK-4751210', 'Piece Pick', 'DN-916247 DN-916248', 'rv-piece-vlg', 'Kevin Tran', 'MIDDLE', stt(tag('Released', 'b'))], 'nw')], 'tk');
  const card = (id, type, meth, ord, loc, cls = '') => RP.taskCard(id, type, meth, [['u', 'Customer | Retailer', `${RD.cust} | ${RD.retail}`], ['o', 'Order Number', ord], ['p', 'Priority', 'MIDDLE'], ['l', 'Suggest Location', loc]], cls);
  const phone = RP.phone('Pick Task List', `<div class="tabs"><span class="on">New(2)</span><span>In Progress(0)</span><span>Done(0)</span></div>
    <div class="lst">${card('TASK-4751210', 'Piece Pick', 'Order Pick', 'DN-916247 …', '01.016')}${card('TASK-4751209', 'Case Pick', 'Order Pick', 'DN-916246', '25.051.5.1')}</div>`);
  const web = (nav, html) => `<div class="rwin dispatch-web">${RP.shell(html, RP.nav(nav))}</div>`;
  const cards = [
    ['Order Dispatch Scheduler', sched, 'Scheduler · 定时触发'],
    ['Order Dispatch Setting', setting, 'Dispatch Setting · 筛单锁库'],
    ['Order Plan', plan, 'Order Plan List · 智能组波'],
    ['Order Plan', strat, 'Pick Strategy · 库位推荐'],
    ['Order Plan', tasks, 'Pick Tasks · 生成任务']
  ].map(([nav, html, cap], k) => ({ w: 1000, h: 580, cls: `web p${k}`, cap, html: web(nav, html) }));
  cards.push({ w: 1000, h: 580, cls: 'dispatch-release', cap: 'Pick Task List · 下发留痕', html: phone + web('Order Plan', tasks) });
  $('.pts', slide).classList.add('acc');
  filmHl(slide, 'dispatch', el, cards);
})();

const PH = {
  bar: RP.bar,
  list: (cards, tabs = ['New(3)', 'In Progress(1)', 'Done(11)'], on = 0) => `<div class="tabs">${tabs.map((t, i) => `<span class="${i === on ? 'on' : ''}">${t}</span>`).join('')}</div><div class="lst">${cards}</div>`,
  /* pick screen: location, picked / to pick, scan box, item lines; qty is the task quantity in EA */
  pick: (loc, item, lines, qty) => `<div class="pk"><div class="loc">${loc}</div><div class="qty"><span class="q0">0 / ${qty} EA</span><span class="q1">${qty} / ${qty} EA</span></div><div class="chev">${ri('up')}</div>
    <div class="scan"><span>Input or Scan LP/CartonNo</span><i>${ri('scan')}</i></div><div class="it"><b>${item}</b>${lines.map(t => `<span>${t}</span>`).join('')}</div>
    <div class="foot"><span class="ob">NEXT LOCATION</span><div class="pg"><span class="p0">0 / 1 Skus, 0 / ${qty} EA Picked</span><span class="p1">1 / 1 Skus, ${qty} / ${qty} EA Picked</span><i><b></b></i></div></div></div>`,
  start: opts => `<div class="stt"><h3>Let's Start</h3>${opts.map((o, i) => `<div class="op${i === opts.length - 1 ? ' on' : ''}"><i></i>${o}</div>`).join('')}<span class="pb">START</span></div>`,
  load: (ord, lps, extra = '') => `<div class="ld"><div class="tg"><span>Load All Orders</span><i class="rsw"></i></div>
    <div class="ring"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25"/><circle class="v" cx="30" cy="30" r="25" pathLength="1"/></svg><em><span class="z0">0%</span><span class="z1">100%</span></em><div><small>Total Orders to Load</small><b><span class="z0">0/1</span><span class="z1">1/1</span></b></div></div>
    <div class="oc"><div class="oh"><b>${ord}</b><span class="ok">Complete</span>${ri('info', 'inf')}</div><div class="orw"><span>LP Count</span><b>${lps}</b></div><div class="orw"><span>Add pro No</span><span class="pin"><em>Pro #</em>${ri('scan')}</span><span class="np">No Pro</span></div><div class="orw"><span>Upload photo of order</span><i class="plus">${ri('plus')}</i></div></div>
    ${extra}<i class="cmf">${ri('camera')}</i><span class="pb">COMPLETE LOAD</span></div>`
};
/* handheld chrome for the focus stage: Android status bar around a punch-hole camera, gesture bar */
const DV = (bar, body) => `<div class="rph flat">${RP.sb}<i class="cam"></i>${bar}${body}<i class="hb"></i></div>`;
/* retail pallet label, laid out like the production template (FROM / TO, carrier, store, PO, pallet x of y, GS1-128 SSCC) */
const bars = (seed, n, h) => { let x = 0, d = '', r = seed; for (let i = 0; i < n; i++) { r = (r * 9301 + 49297) % 233280; const w = 1 + (r % 3), g = 1 + ((r >> 3) % 3); d += `M${x} 0h${w}v${h}h-${w}z`; x += w + g; } return `<svg viewBox="0 0 ${x} ${h}" preserveAspectRatio="none"><path d="${d}"/></svg>`; };
const uccLabel = () => `<div class="ucc"><div class="u1"><div><small>FROM:</small><b>${RD.cust}</b><span>1200 Riverside Pkwy</span><span>Savannah GA 31407</span></div><div><small>TO:</small><b>${RD.retail} ${RD.store}</b><span>4400 Industrial Blvd</span><span>Columbus OH 43217</span></div></div>
  <div class="u2"><div><small>CARRIER:</small><b>${RD.carrier}</b><span>BOL#: 06141410450500263</span></div><div><small>Store #</small><b class="xl">${RD.store}</b></div></div>
  <div class="u3"><b>PO: 1201167712</b></div>
  <div class="u4"><span>DN#: DNUS6113000260</span><span>ITEM: ${RD.a.code}</span></div>
  <div class="u5"><div><small>PALLET NO:</small><b class="xl">1 OF 6</b></div><div><small>NO. OF CARTONS:</small><b class="xl">4</b></div></div>
  <div class="u6">${bars(19, 58, 70)}<b>(00) 0 0614141 000020906 4</b></div><i class="scanl"></i></div>`;
/* One system screen per point, with the current screen in focus. */
function filmHl(slide, key, el, cards) {
  /* coverflow: the focal screen sits large in the middle, the others fan out to either side as a faded backdrop, smaller and lighter with distance */
  const n = cards.length, CX = SW / 2, CY = 292, AW = 940, AH = 624;   // centre of the focal screen; box it is fitted into
  const PL = 96, PT = 90;   // the stage layer reaches past the panel (to the slide edge, up to the point list) so side screens can fade out there
  const RING = [[1, 1, 0], [.64, .46, 150], [.5, .22, 100], [.4, 0, 80]];   // by distance: scale vs its own focal size, opacity, how far it peeks past the one in front
  const fit = c => Math.min(AW / c.w, AH / c.h);
  el.classList.add('film', 'act');
  el.innerHTML = `<div class="fs-stage">${cards.map((c, k) => `<figure class="fc ${c.cls || 'ph'}" data-k="${k}" style="width:${c.w}px;height:${c.h}px"><div class="fin">${c.html}</div></figure>`).join('')}</div>
    <div class="fs-cap">${cards.map((c, k) => `<span><em>${String(k + 1).padStart(2, '0')}</em>${c.cap}</span>`).join('')}</div>
    <div class="fs-dots">${cards.map(() => `<button tabindex="-1"><i></i></button>`).join('')}</div>`;
  const fcs = $$('.fc', el), caps = $$('.fs-cap span', el), navs = $$('.fs-dots button', el);
  const L = ptsList(slide, key);
  const put = (j, x, s, op, d) => {
    const c = cards[j], f = fcs[j];
    f.style.transform = `translate(${(PL + x - c.w / 2).toFixed(1)}px,${(PT + CY - c.h / 2).toFixed(1)}px) scale(${s.toFixed(4)})`;
    /* faded toward white yet opaque, so a screen in front cleanly covers the one behind: contrast c, brightness b give out = a·in + (1 − a) */
    f.style.setProperty('--fc', (op / (2 - op)).toFixed(3)); f.style.setProperty('--fb', (2 - op).toFixed(3));
    f.style.setProperty('--fs', s.toFixed(4)); f.style.setProperty('--o', op ? 1 : 0); f.style.setProperty('--dl', `${d * 45}ms`);
    f.style.zIndex = 10 - d; f.style.pointerEvents = op ? '' : 'none';
  };
  /* screen k centred at its full focal size; walking out each side, every screen tucks behind the one in front and peeks out past its outer edge */
  const place = k => {
    const s0 = fit(cards[k]), hw0 = cards[k].w * s0 / 2;
    put(k, CX, s0, 1, 0);
    el.style.setProperty('--fy', `${(CY + cards[k].h * s0 / 2 + 24 - 570).toFixed(1)}px`);   // caption and pager ride just under the focal screen
    [-1, 1].forEach(sg => {
      let edge = hw0, off = 0;
      for (let d = 1, j = k + sg; j >= 0 && j < n; d++, j += sg) {
        const [r, op, peek] = RING[Math.min(d, RING.length - 1)], s = fit(cards[j]) * r, hw = cards[j].w * s / 2;
        off = Math.max(edge + peek - hw, d === 1 ? hw0 * .4 + hw * .75 : off + 60);
        edge = off + hw;
        put(j, CX + sg * off, s, op, d);
      }
    });
  };
  /* → / ← step through the screens, then on to the next slide. */
  let at = 0, tm = 0;
  const sub = $('#pgs'), label = k => sub && (sub.textContent = k >= 0 ? `${k + 1}/${n}` : '');
  const show = (k, delay = 700) => {
    clearTimeout(tm); at = k; place(k);
    fcs.forEach((f, j) => { f.classList.toggle('on', j === k); if (j !== k) f.classList.remove('go'); });
    navs.forEach((b, j) => { b.classList.toggle('on', j === k); b.classList.toggle('done', j < k); });
    caps.forEach((c, j) => c.classList.toggle('on', j === k));
    L.lis.forEach((li, j) => li.classList.toggle('hot', j === k));
    tm = setTimeout(() => fcs[k].classList.add('go'), delay);
  };
  /* set a step with no transition: the slide opens already composed */
  const snap = k => { el.classList.add('snap'); fcs.forEach(f => f.classList.remove('go')); show(k, 1100); void el.offsetWidth; el.classList.remove('snap'); };
  /* the active point stays lit; points, screens and the pager all jump on click */
  L.lis.forEach(node => { node.onmouseenter = node.onmouseleave = null; });
  [L.lis, fcs, navs].forEach(g => g.forEach((node, k) => node.addEventListener('click', e => { e.stopPropagation(); show(k); label(k); })));
  snap(0); clearTimeout(tm);
  hooks[slide.dataset.id] = {
    enter(dir) { const k = dir < 0 ? n - 1 : 0; snap(k); label(k); },   // first screen, or the last one when paging backwards
    leave() { clearTimeout(tm); label(-1); },
    step(d) { const k = at + d; if (k < 0 || k >= n) return false; show(k); label(k); return true; }
  };
}
const card4 = (id, type, meth, ord, loc, cls = '') => RP.taskCard(id, type, meth, [['u', 'Customer | Retailer', `${RD.cust} | ${RD.retail}`], ['o', 'Order Number', ord], ['p', 'Priority | Creator | Created Time', 'MIDDLE | auto-dispatch | 12/02/2026 23:31'], ['l', 'Suggest Location', loc]], cls);

/* ================= RECEIVING ================= */
/* the receiving walk (receipt → window check-in → receive task → dock check → LP setup → confirm) with production-shaped data:
   an EDI ocean container, two item lines, one LP per pallet; the pallets received here are the ones the outbound pages pick */
(function receivePage() {
  const slide = $('[data-id=receive]'), el = $('#scRecv'); if (!el) return;
  const tag = (t, c = '') => `<span class="rtag ${c}">${t}</span>`, lk = t => `<a>${t}</a>`, ok = '<span class="okc">✓</span>';
  const receiptId = 'RN-39982', entryId = 'ET-851207';
  const ctr = 'MSKU7741525', seal = 'SSWH20261108140217', task = 'TASK-1058214', dock = 'DOCK189';
  const lines = rcv => [[RD.a, 40, 10, 'MO2611041127B10'], [RD.b, 140, 16, 'MO2611041342F30']]
    .map(([it, q, p, lot]) => [lk(it.code), it.short, `${q} EA`, lot, p, rcv ? `<b>${q} EA</b> ${ok}` : '0']);
  const head = ['Item', 'Description', 'Expected Qty', 'Lot No', 'Pallets', 'Received Qty'];
  const receipt = RP.page(RP.navIn('Receipt'), `Receipt: ${receiptId}`, tag('Imported'),
    RP.tabs(['Info', 'Dynamic Fields', 'Photo', 'Accessorial Charges', 'Material Line', 'Attachment Upload'], 0)
    + RP.info('Receipt Info', [['Customer', RD.cust], ['Receipt Type', 'Regular Receipt'], ['Source', 'EDI'], ['Status', 'Imported'], ['Reference', '2648' + ctr], ['Container No', ctr], ['Seal', seal], ['Container Size', "40' HQ"], ['ETA', '2026-11-17 04:00']])
    + RP.tabs(['Item Lines', 'Invoice Summary', 'Invoice Details'], 0) + RP.table(head, lines(0)));
  const windowCheckIn = RP.page(RP.navIn('Window'), `Window Check-in: ${entryId}`, tag('Window Checked In', 'g'),
    RP.info('Activity', [['Type', 'Live Delivery'], ['Customer', RD.cust], ['Container No', ctr], ['Seal', seal]])
    + RP.info('Receiving Assignment', [['Receipt', lk(receiptId)], ['Dock', dock], ['Assignee', RD.user]]), []);
  const step = (name, rows) => `<div class="rstp"><div class="sh"><b>Step | ${name}</b><i>Edit Assignee</i></div>${RP.info('', rows)}</div>`;
  const recvTask = RP.page(RP.navIn('Receive Task'), `Receive Task: ${task}`, tag('New'),
    RP.info('', [['Receipt', lk(receiptId)], ['Assignee', RD.user], ['Status', 'NEW'], ['Dock', dock], ['Entry', entryId], ['Created Time', '2026-11-24 17:26:38']])
    + step('DOCK CHECK IN', [['Status', 'NEW'], ['Assignee', RD.user], ['Dock', dock], ['Container No', ctr], ['Seal', seal], ['Start Time', '']])
    + step('OFFLOAD', [['Status', 'NEW'], ['Assignee', RD.user], ['Offload Type', 'Floor Loaded'], ['Expected', '180 EA · 2 items']])
    + step('LP SETUP', [['Status', 'NEW'], ['Assignee', RD.user], ['Total Qty', '0 / 180 EA'], ['Expected Pallets', '26']]), ['!Edit Task']);
  const lpRows = Object.assign(['ILP-468203517', 'ILP-468203518', 'ILP-468203519', 'ILP-468203520'].map(id => [id, lk(RD.a.code), '4 EA', 'MO2611041127B10', dock, '2026-11-24 20:45:55']), { total: 26 });
  const done = RP.page(RP.navIn('Receipt'), `Receipt: ${receiptId}`, tag('Closed', 'b'),
    RP.info('Receipt Info', [['Customer', RD.cust], ['Status', 'Closed'], ['Total Pallets', '26'], ['In Yard Time', '2026-11-24 17:26:38'], ['Devanned Time', '2026-11-24 20:30:53'], ['Received Time', '2026-11-24 21:02:28']])
    + RP.tabs(['Item Lines', 'LP Detail', 'Invoice Summary'], 1) + RP.table(['LP', 'Item', 'Qty', 'Lot No', 'Location', 'Received Time'], lpRows)
    + `<div class="cfm"><span class="okc">✓ EDI 944</span>Sent 2026-11-24 21:02:32 · 2 lines · 180 EA · 26 pallets</div>`);
  const fld = (l, v, scan) => `<label>${l}</label><div class="in${scan ? ' sc' : ''}"><span>${v}</span>${scan ? `<i>${ri('scan')}</i>` : ''}</div>`;
  const check = `<div class="dk"><h3>Dock Check</h3>${fld('Scan Dock', dock, 1)}${fld('Container No', ctr, 1)}${fld('Seal No', seal, 1)}
    <span class="pb">CHECK</span><span class="ts">Success</span></div>`;
  const lp = `<div class="lps"><h3>LP Setup</h3><div class="ic"><b>${RD.a.code}</b><span>${RD.a.desc}</span><span>Lot MO2611041127B10 · EA UPC ${RD.a.upc}</span></div>
    ${fld('Qty per Pallet', '4 EA')}${fld('Pallet Count', '10')}
    <div class="lpo"><small>LP</small><b>ILP-468203517 – 526</b><em>10 Printed</em></div>
    <div class="pg"><span class="p0">0 / 40 EA Received</span><span class="p1">40 / 40 EA Received</span><i><b></b></i></div>
    <span class="pb">PRINT LP</span></div>`;
  filmHl(slide, 'receive', el, [
    { w: 1000, h: 580, cls: 'web', cap: 'Receipt · 预告即建单', html: receipt },
    { w: 1000, h: 580, cls: 'web', cap: 'Window Check-in · 入库单与月台', html: windowCheckIn },
    { w: 1000, h: 580, cls: 'web', cap: 'Receive Task · 三步收货任务', html: recvTask },
    { w: 360, h: 720, cap: 'Dock Check · 扫月台核柜封', html: DV(PH.bar(task), check) },
    { w: 360, h: 720, cap: 'LP Setup · 清点并打印 LP', html: DV(PH.bar(task), lp) },
    { w: 1000, h: 580, cls: 'web', cap: 'Receipt · 实收回写并回传', html: done }
  ]);
  addEvCard(slide, 'assets/real/damage-ai-cam.webp', '现场实拍 · AI 防损留证', '装卸区 AI 视觉监控自动识别破损纸箱与托盘，异常事件触发提醒并云端留证。', 'Damaged carton AI detection');
})();

/* ================= PRE-STAGING + PICK TO LOAD ================= */
(function prestagePage() {
  const slide = $('[data-id=prestage]');
  const scr = DV;
  filmHl(slide, 'prestage', $('#scPre'), [
    { w: 360, h: 720, cap: 'Pick Task List · 整托任务', html: scr(PH.bar('Pick Task List', 1), PH.list(card4('TASK-4751208', 'Pallet Pick', 'Wave Pick(By Order)', 'DN-916245', '23.095', 'nw') + card4('TASK-4751209', 'Pallet Pick', 'Wave Pick(By Order)', 'DN-916246', '23.096') + card4('TASK-4751210', 'Pallet Pick', 'Wave Pick(By Order)', 'DN-916247', '24.020.6.1'))) },
    { w: 360, h: 720, cap: 'Pick · 扫 LP 整托拣出', html: scr(PH.bar('TASK-4751208'), PH.pick('23.095', RD.a.code, [RD.a.desc, `EA UPC: ${RD.a.upc}`], 4)) },
    { w: 360, h: 720, cap: 'Load · 整托直接装车', html: scr(PH.bar('TASK-4751260'), PH.load('DN-916245', 6)) },
    { w: 360, h: 720, cap: 'Pick Mode · 现场打印 LP', html: scr(PH.bar('TASK-4751211'), PH.start(['Pick to Totecart', 'Pick to Pre Print LP', 'Pick to Live Print LP / Tote'])) }
  ]);
})();

/* ================= RETAIL COMPLIANCE ================= */
(function compliancePage() {
  const slide = $('[data-id=compliance]'), el = $('#scComp');
  const scr = DV;
  const err = `<div class="ld scanv"><div class="tg"><span>Unload Mode</span><i class="rsw"></i></div><div class="ring"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25"/></svg><em>0%</em><div><small>DN-916247 · Total Pallet</small><b>0/2</b></div></div>
    <div class="scan"><span>ILP-468204011</span><i>${ri('scan')}</i></div><div class="dlg2"><b>Error</b><p>ILP-468204011 contains multiple items. Mixed-SKU pallet cannot be loaded.</p><span>OK</span></div></div>`;
  const sent = '<span class="okc">✓ EDI 945</span>';
  const ucc = RP.page(RP.nav('Order'), 'Order #: DN-916245', '<span class="rtag b">Shipped</span>',
    RP.tabs(['Info', 'Picked Inventories', 'Shipped Inventories', 'UCC Item Detail', 'Attachment Upload'], 3)
    + RP.info('Order', [['Customer', RD.cust], ['Retailer', `${RD.retail} ${RD.store}`], ['Order Type', 'Regular Order'], ['Purchase Order No', '1201167712'], ['Reference', 'DNUS6113000260'], ['Ship Method', 'LTL'], ['Carrier', RD.carrier], ['Load No', '34031085'], ['Shipped Time', '2026-12-02 20:52:06']])
    + RP.table(['SSCC', 'LP', 'Item', 'Qty', 'Ship Confirm'], Object.assign([['(00) 0 0614141 000020906 4', 'ILP-468203517'], ['(00) 0 0614141 000020907 1', 'ILP-468203518'], ['(00) 0 0614141 000020908 8', 'ILP-468203519']].map(([c, lp]) => [c, lp, RD.a.code, '4 EA', sent]), { total: 6 })), ['Print Action', 'Action', 'Edit']);
  filmHl(slide, 'compliance', el, [
    { w: 360, h: 720, cap: 'Load · 混 SKU 托盘被拦下', html: scr(PH.bar('TASK-4751262'), err) },
    { w: 400, h: 480, cls: 'paper', cap: 'Pallet UCC · 零售商模板', html: uccLabel() },
    { w: 360, h: 720, cap: 'Load · 逐托扫描装车', html: scr(PH.bar('TASK-4751260'), PH.load('DN-916245', 6)) },
    { w: 1000, h: 580, cls: 'web', cap: 'Order · UCC Item Detail', html: ucc }
  ]);
})();

/* ================= NETWORK INVENTORY (US map) ================= */
(function networkPage() {
  const slide = $('[data-id=network]'), el = $('#scNet'); if (!window.USMAP) return;
  const M = USMAP, W = SW, H = 660, sc = 1.45, ox = (W - M.w * sc) / 2 + 20, oy = (H - M.h * sc) / 2 + 34;
  const P = ([x, y]) => [+(ox + x * sc).toFixed(1), +(oy + y * sc).toFixed(1)];
  const DC = [['洛杉矶', [54.2, 218.8], 'r'], ['达拉斯', [297.0, 266.1], 'b'], ['芝加哥', [392.3, 134.7], 't'], ['亚特兰大', [439.3, 244.5], 'r'], ['新泽西', [532.5, 128.5], 'r']];
  const near = c => DC.reduce((b, d, i) => Math.hypot(d[1][0] - c[0], d[1][1] - c[1]) < Math.hypot(DC[b][1][0] - c[0], DC[b][1][1] - c[1]) ? i : b, 0);
  const focus = 3;
  let o = `<g class="fz" transform="translate(${ox} ${oy}) scale(${sc})">`;
  for (const [k, v] of Object.entries(M.s)) o += `<path class="us${near(v.c) === focus ? ' on' : ''}" d="${v.d}"/>`;
  o += '</g>';
  // order routes: demand → nearest stocked DC
  const dem = ['FL', 'SC', 'TN', 'NC', 'AL', 'WA', 'AZ', 'NV', 'OK', 'LA', 'MN', 'OH', 'MO', 'MA', 'VA', 'NY'];
  dem.forEach((st, i) => {
    const a = P(M.s[st].c), d = DC[near(M.s[st].c)], b = P(d[1]);
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * .18;
    const path = `M${a[0]} ${a[1]}Q${mx.toFixed(1)} ${my.toFixed(1)} ${b[0]} ${b[1]}`, on = near(M.s[st].c) === focus;
    o += `<g class="fz"><path class="rt${on ? ' on' : ''}" d="${path}"/><circle cx="${a[0]}" cy="${a[1]}" r="3.2" class="dm${on ? ' on' : ''}"/>`
      + `<circle r="3.6" class="tk${on ? ' on' : ''}" opacity="0"><set attributeName="opacity" to="1" begin="${(2.4 + i * .23).toFixed(2)}s"/><animateMotion dur="${(2.6 + (i % 4) * .35).toFixed(2)}s" begin="${(2.4 + i * .23).toFixed(2)}s" repeatCount="indefinite" path="${path}" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"/></circle></g>`;
  });
  DC.forEach(([name, xy, side], i) => {
    const [x, y] = P(xy), lx = side === 'r' ? x + 16 : x, ly = side === 'b' ? y + 30 : side === 't' ? y - 18 : y + 5;
    o += `<g class="fz"><circle cx="${x}" cy="${y}" r="13" class="dch${i === focus ? ' on' : ''}"/><circle cx="${x}" cy="${y}" r="6.5" class="dc"/><text x="${lx}" y="${ly}" class="dcl" text-anchor="${side === 'r' ? 'start' : 'middle'}">${name}</text></g>`;
  });
  const svg = mountIso(el, { vb: [0, 0, W, H], html: o });
  const scen = h('div', { class: 'seg' }, `<span>仿真方案</span><button>单仓</button><button class="on">多仓</button><button>仓 + 末端网点</button>`);
  el.appendChild(scen);
  const pins = [pinAt(el, 0, [32, 44])];
  const [dx, dy] = P(DC[1][1]);
  const stock = badgeAt(el, `<div class="ch">区域备货 · 达拉斯</div>${[['A 类', 86], ['B 类', 58], ['C 类', 30]].map(([t, w]) => `<div class="gr"><span>${t}</span><i><em style="width:${w}%"></em></i></div>`).join('')}<div class="cf">${icon('move')}周转偏低时提示调拨</div>`, [34, 626], { ax: 0, ay: 1, cls: 'card gauge' });
  pins.push(pinAt(el, 1, [38, 626 - stock.offsetHeight + 4]));
  const [fx, fy] = P(M.s.FL.c);
  badgeAt(el, `<div class="ch">订单 · 佛罗里达</div><div class="kv"><span>发货仓</span><b>亚特兰大</b></div><div class="cf">${icon('check')}就近有货 · 整单发出</div>`, [fx + 40, fy - 20], { ax: 0, ay: .5, cls: 'card' });
  pins.push(pinAt(el, 2, [fx + 44, fy - 64]));
  ptsList(slide, 'network', pins);
  hooks.network = isoPlay([svg]);
})();

/* ================= SLOTTING & REPLENISHMENT ================= */
/* one floor plan, two chapters: where stock sits (slotting), then how pick faces stay stocked (replenishment) */
(function replenPage() {
  const slide = $('[data-id=replen]'), el = $('#scRp'); if (!el) return;
  const BW = 85, G = 66, X0 = 150, Y0 = 150, ROWS = 9, PX = 570, AY = 420, MIN = .3;
  const bx = b => X0 + b * (BW + G);
  const S = [];
  for (let b = 0; b < 6; b++) for (let c = 0; c < 2; c++) for (let r = 0; r < ROWS; r++) {
    const x = bx(b) + c * 45, y = Y0 + r * 27, cx = x + 20, cy = y + 11;
    const d = Math.abs(cx - PX) / 420 + (AY - cy) / 270;   // walking effort from pack-out; the warehouse weights locations along it
    S.push({ b, c, r, x, y, cx, cy, d, t: d < .55 ? 0 : d < 1.05 ? 1 : 2 });
  }
  const at = (b, c, r) => S.find(q => q.b === b && q.c === c && q.r === r);
  const aisle = q => q.c ? bx(q.b) + BW + G / 2 : bx(q.b) - G / 2, edge = q => q.c ? q.x + 40 : q.x;
  /* pick faces watched in the replenishment chapter, each fed from the reserve pallet above it */
  const F = [[0, 1, 7], [1, 0, 5], [2, 1, 8], [3, 0, 6], [4, 1, 7], [5, 0, 4]].map(a => at(...a));
  const PAL = [0, 1].flatMap(row => [...Array(20)].map((_, k) => ({ x: 150 + k * 42, y: row ? 76 : 46 })));
  const src = q => PAL.slice(20).reduce((a, p) => Math.abs(p.x + 20 - aisle(q)) < Math.abs(a.x + 20 - aisle(q)) ? p : a);
  const route = { pick: q => `M${PX} ${AY}H${aisle(q)}V${q.cy}H${edge(q)}`, put: q => `M215 486V${AY}H${aisle(q)}V${q.cy}H${edge(q)}`, rep: q => { const p = src(q); return `M${p.x + 20} 100V126H${aisle(q)}V${q.cy}H${edge(q)}`; } };
  const CAND = [at(3, 0, 8), at(1, 1, 4), at(5, 1, 1)], PUT = at(2, 1, 7);
  const EMPTY = [PUT, at(0, 0, 2), at(1, 0, 7), at(3, 1, 3), at(4, 0, 6), at(5, 1, 6), at(2, 0, 1), at(4, 1, 2)];

  let o = `<rect class="fl" x="0" y="0" width="1020" height="455" rx="18"/>
    <text class="zl" x="26" y="66">存储区</text><text class="zl en" x="26" y="86">Reserve</text>
    <text class="zl" x="26" y="262">拣货区</text><text class="zl en" x="26" y="282">Pick</text>`;
  PAL.forEach(p => o += `<rect class="pl" x="${p.x}" y="${p.y}" width="40" height="24" rx="4"/>`);
  S.forEach((q, i) => o += `<rect class="sl t${q.t}" data-i="${i}" x="${q.x}" y="${q.y}" width="40" height="22" rx="4" style="--d:${(q.d * 340).toFixed(0)}ms"/><rect class="sv" x="${q.x + 3}" y="${q.y + 3}" width="34" height="16" rx="2" style="--v:${(.35 + ((i * 37) % 61) / 100).toFixed(2)};--d:${(q.d * 240).toFixed(0)}ms"/>`);
  F.forEach((q, k) => o += `<g class="fc" data-k="${k}"><rect class="fb" x="${q.x}" y="${q.y}" width="40" height="22" rx="4"/><rect class="fg" x="${q.x + 3}" y="${q.y + 3}" width="34" height="16" rx="2"/><rect class="fv" x="${q.x + 3}" y="${q.y + 3}" width="34" height="16" rx="2"/><line class="fm" x1="${q.x + 3 + 34 * MIN}" x2="${q.x + 3 + 34 * MIN}" y1="${q.y + 1}" y2="${q.y + 21}"/></g>`);
  o += `<line class="ai" x1="24" x2="996" y1="${AY}" y2="${AY}"/><text class="lb" x="26" y="${AY - 12}">主通道</text>`;
  for (let k = 0; k < 12; k++) o += `<rect class="dr${k === 1 ? ' rcv' : ''}" x="${120 + k * 72}" y="486" width="46" height="14" rx="3"/>`;
  o += `<text class="lb" x="26" y="498">月台</text><text class="lb sm" x="215" y="522" text-anchor="middle">收货</text>
    <line class="po" x1="${PX}" x2="${PX}" y1="${AY}" y2="474"/><circle class="po" cx="${PX}" cy="${AY}" r="5"/>
    <g class="pp"><rect x="${PX - 56}" y="474" width="112" height="36" rx="10"/><text x="${PX}" y="497.5">打包台</text></g>
    <g class="paths"></g>`;
  const svg = s('svg', { class: 'fp', viewBox: '0 0 1020 560' }); svg.innerHTML = o;

  const tag = (t, c = '') => `<span class="rtag ${c}">${t}</span>`, row = (r, cls) => Object.assign(r, { cls });
  const sx = (a, b) => `<span class="sx"><span class="s0">${a}</span><span class="s1">${b}</span></span>`;
  /* the real pages behind each stage, true size then scaled: Edit Location, Location list, Replenishment Task, Predictive Workbench */
  const ck = '<i class="ck"></i>', lk = t => `<a>${t}</a>`;
  const num = (v, on) => `<div class="nb${on ? ' on' : ''}"><span>${v}</span><i></i></div>`, sel = v => `<div class="ip sl">${v}<em></em></div>`, ip = v => `<div class="ip">${v}</div>`;
  const fr = (l, v, cls = '') => `<div class="ff ${cls}"><label>${l}</label>${v}</div>`;
  const form = `<div class="pt"><h1>Edit Location</h1><span class="bts"><i>Cancel</i><i class="p">Save</i></span></div><div class="card ef">
    ${fr('Name', ip('12.038.1.1'))}${fr('Type', sel('Pick'))}${fr('Support Pick Type', sel('Case Pick'))}${fr('Occupancy Status', sel('OCCUPIED'))}
    ${fr('Put Away Suggestion Weight', num(100))}${fr('Pick Strategy Weight', num(100, 1), 'hot')}</div>`;
  const lrow = (n, ty, pt, w, st, cls) => row([ck, lk(n), ty, pt, `<b class="w">${w}</b>`, st], cls);
  const list = `<div class="pt"><h1>Location</h1><span class="bts"><i>Import Location</i><i class="p">+ Add Location</i></span></div>` + RP.table([ck, 'Name', 'Type', 'Support Pick Type', 'Put Away Suggestion Weight', 'Location Occupancy Status'], Object.assign([
    lrow('12.039.1.1', 'Pick', 'Case Pick', 100, 'EMPTY', 'r0'), lrow('12.038.1.1', 'Pick', 'Case Pick', 100, 'OCCUPIED'), lrow('15.012.1.2', 'Pick', 'Case Pick', 50, 'EMPTY'),
    lrow('21.044.3.1', 'Location', 'Pallet Pick', 10, 'EMPTY')], { total: 6418 }), 'ls');
  const TS = '2026-12-03 ';
  const tk = (id, lp, l, t, cls) => row([ck, lk(id), RD.cust, 'New', 'MIDDLE', 'replen.01', lp, l, TS + t], cls);
  const tasks = `<div class="pt"><h1>Replenishment Task</h1><span class="bts"><i>Batch Assign</i><i>Export</i><i class="p">Search</i></span></div>` + RP.table([ck, 'ID', 'Customer', 'Status', 'Priority', 'Assignee', 'To LP', 'To Location', 'Created When'], Object.assign([
    tk('TASK-4827319', 'ILP-208734102', '13.021.1.1', '10:05:12', 'x r2'), tk('TASK-4827288', 'ILP-208733877', '14.016.1.2', '07:30:04', 'x r1'), tk('TASK-4827287', 'ILP-208733861', '11.008.1.1', '07:30:02', 'x r0'),
    [ck, lk('TASK-4826950'), RD.cust, 'Closed', 'MIDDLE', 'replen.02', 'ILP-208731540', '15.046.1.1', '2026-12-02 15:30:03']], { total: 128 }), 'tl');
  const et = (t, c) => `<span class="et ${c}">${t}</span>`;
  const pr = (it, pt, al, d, a, q, id) => [ck, lk(it), al, d + ' CS', a + ' CS', `<b class="w">${q} CS</b>`, sx(et('Pending', 'wn'), et('Task Created', 'ok')), sx('', lk(id))];
  const wb = `<div class="pt"><h1>Item Replenishment</h1><span class="bts"><i>Predictive Settings</i><i>Calculate</i><i class="p gen">Generate Replenishment Task</i></span></div><div class="tabs2"><span>Standard</span><span class="on">Predictive Workbench</span></div>` + RP.table([ck, 'Item', 'Algorithm', 'Predicted Demand', 'Available Qty', 'Suggested Qty', 'Status', 'Task ID'], Object.assign([
    pr('SKU-218406', 'Case Pick', 'Simple Moving Average', 14, 6, 8, 'TASK-4827402'), pr('SKU-218417', 'Case Pick', 'Simple Moving Average', 9, 7, 2, 'TASK-4827403'), pr('SKU-305122', 'Piece Pick', 'Weighted Moving Average', 36, 20, 16, 'TASK-4827404')], { total: 3 }), 'wb');
  const URLS = ['/cf/facility/location/location/edit/284716', '/cf/facility/location/location', '/wms/task/replenishment-task', '/mdm/item-master/item-replenishment'];
  const INFO = [
    ['拣货权重', 'Pick Strategy Weight', '同一商品多处有货<br>先从高权重库位拣', [['库位权重', '仓库按动线，为每个库位设定拣货与上架权重'], ['拣货类型', '库位标明整托、整箱或拆零，按单匹配']], 0],
    ['上架推荐', 'Put-away Suggestion', '整托到货即推荐空位<br>按客户规则与上架权重', [['客户规则', '先按客户的上架规则筛出可用库位'], ['上架权重', '在可用空位中，优先推荐高权重库位']], 0],
    ['定时补货', 'Min / Max', '按设定时段自动检查<br>拣货位低于下限即补', [['补满或定量', '补到上限，或按固定数量补'], ['不重复，跳节假日', '已有任务不重复建，自动派给默认补货人']], 1],
    ['波次按需', 'On Demand', '建拣货任务时需拆托<br>补货任务同步生成', [['按单需求', '按订单计划所需数量生成补货任务'], ['建议刷新', '补货完成，拣货建议随之刷新']], 1],
    ['每日预测', 'Predictive', '按历史出货预测需求<br>提前算好建议补货量', [['三种算法', '移动平均、加权移动平均或指数平滑'], ['人工可调', '建议量可修改，一键生成补货任务']], 2]];
  const CAP = ['同一 SKU 多处有货 · 选高权重库位', '整托到货 · 推荐空位', '定时检查 · 低于 Min 即补', '订单计划已释放 · 需拆托补货', '每日预测 · 生成建议补货量'];
  el.innerHTML = `<div class="ph">
      <div class="tb"><button class="t0"><em>1</em>库位<small>Slotting</small></button><button class="t1"><em>2</em>补货<small>Replenishment</small></button></div><i class="vr"></i>
      <div class="sg">${INFO.map(([t], k) => `<button class="g${INFO[k][4] ? 1 : 0}">${t}</button>`).join('')}</div>
      <div class="cap">${CAP.map(t => `<span>${t}</span>`).join('')}</div></div>
    <div class="map"></div>
    <div class="lg"><span class="g0"><i class="t0"></i>高权重<i class="t1"></i>中<i class="t2"></i>低<small>权重由仓库按动线设定</small></span><span class="g1"><i class="lvl"></i>库存水位<i class="mn"></i>Min<i class="rtl"></i>补货路径</span></div>
    <div class="side">${INFO.map(([t, en, hd, cards]) => `<div class="inf"><div class="ey">${t}<span>${en}</span></div><h3>${hd}</h3><div class="cds">${cards.map(([a, b]) => `<div class="cd"><b>${a}</b><p>${b}</p></div>`).join('')}</div></div>`).join('')}
      <div class="ui"><div class="bw"><div class="bb"><i></i><i></i><i></i><div class="url">${URLS.map(u => `<span><b>https://unis.item.com</b>${u}</span>`).join('')}</div></div>
        <div class="bv"><div class="rl U"><div class="rwin crop">${[form, list, tasks, wb].map((p, i) => `<div class="pg u${i}">${p}</div>`).join('')}</div></div></div></div></div></div>`;
  $('.map', el).appendChild(svg);

  const slots = $$('.sl', svg), faces = $$('.fc', svg), paths = $('.paths', svg), lis = $$('.sg button', el);
  const fv = faces.map(f => $('.fv', f)), fg = faces.map(f => $('.fg', f)), lv = F.map(() => 0);
  const pgs = $$('.ui .pg', el), infos = $$('.inf', el), caps = $$('.cap span', el), gen = $('.ui .gen', el);
  $('.tb .t0', el).onclick = e => { e.stopPropagation(); lis[0].click(); };
  $('.tb .t1', el).onclick = e => { e.stopPropagation(); lis[2].click(); };
  let tms = [], run = 0;
  const after = (ms, f) => tms.push(setTimeout(f, ms));
  const level = (k, v, ms = 900) => { lv[k] = v; fv[k].style.transition = `transform ${ms}ms var(--ease)`; fv[k].style.transform = `scaleX(${v})`; };
  const ghost = (k, v) => fg[k].style.transform = `scaleX(${v})`;
  const slot = q => slots[S.indexOf(q)];
  /* draw a route, then send a token along it */
  const go = (d, t0, cls, done) => after(t0, () => {
    const tok = run, p = s('path', { d, class: 'rt ' + cls, pathLength: 1 }), dot = s('circle', { r: 7, class: 'tk ' + cls });
    paths.append(p, dot); p.getBoundingClientRect(); p.classList.add('on');
    const L = p.getTotalLength(), ms = 900 + L * 1.4;
    after(450, () => {
      const t1 = performance.now();
      const f = now => {
        if (tok !== run) return;
        const k = Math.min(1, (now - t1) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2, pt = p.getPointAtLength(e * L);
        dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1));
        if (k < 1) requestAnimationFrame(f); else { dot.classList.add('in'); done && done(); }
      };
      requestAnimationFrame(f);
    });
  });
  const reset = () => {
    run++; tms.forEach(clearTimeout); tms = []; paths.innerHTML = '';
    slots.forEach(q => q.classList.remove('cand', 'pick', 'em', 'fill'));
    faces.forEach(f => f.classList.remove('low')); F.forEach((_, k) => { level(k, 0, 0); ghost(k, 0); });
    $$('.ui tr, .ui .hot', el).forEach(r => r.classList.remove('in', 'still', 'ok', 'hi')); gen.classList.remove('pr');
  };
  const RUN = [
    t0 => {
      after(t0 + 900, () => CAND.forEach(q => slot(q).classList.add('cand')));
      after(t0 + 1900, () => { slot(CAND[0]).classList.add('pick'); $('.u0 .hot', el).classList.add('hi'); });
      go(route.pick(CAND[0]), t0 + 1900, 'p');
    },
    t0 => {
      EMPTY.forEach(q => slot(q).classList.add('em'));
      after(t0 + 700, () => slot(PUT).classList.add('cand'));
      after(t0 + 1300, () => $('.u1 tr.r0', el).classList.add('hi'));
      go(route.put(PUT), t0 + 1300, 'p', () => { slot(PUT).classList.remove('em', 'cand'); slot(PUT).classList.add('fill'); });
    },
    t0 => {
      [.8, .7, .62, .75, .55, .66].forEach((v, k) => level(k, v, 0));
      after(t0, () => [.16, .5, .2, .6, .42, .4].forEach((v, k) => level(k, v, 1800)));
      const t1 = t0 + 2100;
      after(t1, () => [0, 2].forEach(k => faces[k].classList.add('low')));
      [[0, 1, 'r0'], [2, .7, 'r1']].forEach(([k, v, r], j) => {
        after(t1 + 400 + j * 900, () => $(`.u2 tr.${r}`, el).classList.add('in'));
        go(route.rep(F[k]), t1 + 400 + j * 900, 'r', () => { faces[k].classList.remove('low'); level(k, v); });
      });
    },
    t0 => {
      [1, .55, .7, .2, .5, .45].forEach((v, k) => level(k, v, 0)); ['r0', 'r1'].forEach(r => $(`.u2 tr.${r}`, el).classList.add('in', 'still'));
      after(t0 + 300, () => faces[3].classList.add('low'));
      after(t0 + 900, () => $('.u2 tr.r2', el).classList.add('in'));
      go(route.rep(F[3]), t0 + 900, 'r', () => { faces[3].classList.remove('low'); level(3, .95); after(1400, () => level(3, .45, 1400)); });
    },
    t0 => {
      const sug = [[0, .45, .95], [1, .5, .8], [4, .35, .85]];
      [.45, .5, .7, .6, .35, .55].forEach((v, k) => level(k, v, 0));
      sug.forEach(([k, , g], j) => after(t0 + 300 + j * 250, () => ghost(k, g)));
      const t1 = t0 + 1900;
      after(t1, () => gen.classList.add('pr'));
      sug.forEach(([k, , g], j) => {
        after(t1 + 300 + j * 250, () => $$('.u3 tbody tr', el)[j].classList.add('ok'));
        go(route.rep(F[k]), t1 + 300 + j * 250, 'r', () => level(k, g));
      });
    }
  ];
  stepper(slide, INFO.length, (k, o) => {
    const tab = INFO[k][4] ? 1 : 0;
    el.dataset.s = k; el.dataset.tab = tab;
    infos.forEach((n, j) => n.classList.toggle('on', j === k)); caps.forEach((n, j) => n.classList.toggle('on', j === k));
    const pg = [0, 1, 2, 2, 3][k]; pgs.forEach((g, j) => g.classList.toggle('on', j === pg)); $$('.url span', el).forEach((u, j) => u.classList.toggle('on', j === pg));
    reset();
    if (!o.leave) RUN[k](o.instant ? 0 : o.enter ? 900 : 300);
  }, lis);
})();

/* ================= INVENTORY ACCURACY ================= */
/* the cycle count walk from a recorded run (By Item Location, not blind, no lock): the task reaches the handheld,
   each location is counted item → qty → LP, and the ticket completes with no variance and no adjustment.
   Task / ticket / LP numbers, quantities and tab counts are as recorded; customer, items, location prefix and site are masked */
(function accuracyPage() {
  const slide = $('[data-id=accuracy]'), el = $('#scAcc'); if (!el) return;
  const tag = (t, c = '') => `<span class="rtag ${c}">${t}</span>`, lk = t => `<a>${t}</a>`, ok = t => `<span class="okc">✓ ${t}</span>`;
  const ticket = 'TICKET-2862', task = 'TASK-784';
  const L1 = { loc: 'LOC-99101154', it: RD.a, lp: 'ILP-1239208567' }, L2 = { loc: 'LOC-99101155', it: RD.b, lp: 'ILP-1239208566' };
  /* task card as the app lays it out; rows the recording does not show are left off */
  const ccCard = (id, st, cust, type, rec, meth, locs) => `<div class="tcd"><div class="th"><b>${id}</b><span>${st}</span></div>
    ${[['u', 'Customer | Cycle Count Type', `${cust} | ${type}`], ['o', 'Count Record', rec], ['p', 'Count Method', meth], ['l', 'Location', locs]].filter(r => r[2]).map(([ic, l, v]) => `<div class="tr">${ri(TCI[ic])}<div><span>${l}</span><b>${v}</b></div></div>`).join('')}</div>`;
  const list = PH.list(ccCard(task, 'New', RD.cust, 'By Item Location', ticket, 'Location Item Count', `${L1.loc} | ${L2.loc}`)
    + ccCard('TASK-693', 'New', 'ATLAS OUTDOOR', 'By Location', 'TICKET-317'), ['In Progress(3)', 'New(13)', 'Done(125)'], 1);
  /* count screen: item scanned, qty entered, then the LP the item sits on is confirmed */
  const count = `<div class="cc"><div class="loc">${L1.loc}</div><small>Location Type: Location</small>
    <div class="rq"><span>Require Count Item</span><b>${L1.it.code}</b></div>
    <div class="in sc"><span class="e0">Enter or Scan Item</span><span class="e1">${L1.it.code}</span><i>${ri('scan')}</i></div>
    <label>Quantity</label><div class="qt"><div class="in"><span class="e0"></span><span class="e1">1</span></div><div class="in u">EA${ri('down')}</div></div>
    <div class="dlg2"><p>The item ${L1.it.code} exists in LP(s):<br><b>${L1.lp}</b></p><span><i>CANCEL</i>CONFIRM</span></div>
    <div class="ft"><span class="ob">REPORT EMPTY</span><span class="pb">NEXT LOCATION</span></div></div>`;
  const ccNav = active => RP.side([['Window'], ['Inbound'], ['Outbound'], ['Inventory', { open: 1 }], ['Inventory Status', { l: 1, star: 0 }], ['Cycle Count', { l: 1, open: 1 }],
    ...['Count Ticket', 'Count Task', 'Recount Task', 'Count Result Approve', 'Count Progress', 'Cycle Count Plan'].map(t => [t, { l: 2 }]), ['Adjustment', { l: 1, star: 0 }], ['Task'], ['Material Transaction', { star: 0 }]], active);
  const result = RP.page(ccNav('Count Ticket'), `Count Ticket: ${ticket}`, tag('Completed', 'b'),
    RP.info('Ticket Info', [['Customer', RD.cust], ['Type', 'By Item Location'], ['Count Method', 'Location Item Count'], ['Blind Count', 'No'], ['Is Manual Count', 'No'], ['Count Source', 'WMS'], ['Location Lock Mode', 'No Lock'], ['Count Task', `${lk(task)} (Closed)`]])
    + RP.tabs(['Items', 'Count Result', 'Adjustment'], 1)
    + RP.table(['Item', 'Location', 'LP', 'System Qty', 'Counted Qty', 'Variance', 'Result'], [L1, L2].map(({ loc, it, lp }) => [lk(it.code), loc, lp, '1 EA', '1 EA', '0', ok('Match')]))
    + `<div class="cfm">${ok('No variance')}2 locations · 2 EA counted · no adjustment, inventory stays OPEN</div>`, ['Print Action', 'Action']);
  /* LP SN Collection (More → Outbound): scan the LP, the item and the SN target come up, then one scan per unit until the count is met */
  const snLp = 'ILP-468204012', sn = ['NP10S2611C0418', 'NP10S2611C0423', 'NP10S2611C0431'], at = '2026-12-02 19:48';
  const collect = `<div class="snc"><div class="in sc"><span>${snLp}</span><i>${ri('scan')}</i></div>
    <dl><dt>DN#:</dt><dd>DN-916247</dd><dt>Item:</dt><dd>${RD.c.code}</dd><dt>SN Count:</dt><dd><span class="e0">0 / ${sn.length}</span><span class="e1">${sn.length} / ${sn.length}</span></dd></dl>
    <div class="in sc"><span class="ph">Item SN</span><i>${ri('scan')}</i></div>
    <ul>${sn.map((s, k) => `<li style="--j:${k}"><b>${s}</b><span>REMOVE</span></li>`).join('')}</ul>
    <div class="ft"><span class="ob">REMOVE ALL</span><span class="pb">SUBMIT</span></div></div>`;
  const serial = RP.page(RP.nav('Order'), 'Order #: DN-916247', tag('Shipped', 'b'),
    RP.tabs(['Info', 'Picked Inventories', 'Shipped Inventories', 'UCC Item Detail', 'Shipping SN', 'Attachment Upload'], 4)
    + RP.info('Order', [['Customer', RD.cust], ['Retailer', `${RD.retail} ${RD.store}`], ['Ship Method', 'LTL'], ['Carrier', RD.carrier], ['Shipped Time', '2026-12-02 20:52']])
    + RP.table(['SN', 'LP', 'Item', 'Created Time', 'Updated Time'], sn.map(s => [s, snLp, lk(RD.c.code), `${at} (${RD.user})`, at]))
    + `<div class="cfm">${ok('3 / 3 SN')}Collected on the handheld · also searchable and exportable under Outbound › Shipping SN</div>`, ['Print Action', 'Action', 'Edit']);
  filmHl(slide, 'accuracy', el, [
    { w: 360, h: 720, cap: 'Pending Tasks · 任务直达手持', html: DV(PH.bar('Pending Tasks', 1), list) },
    { w: 360, h: 720, cap: 'Count · 扫商品、录数量、确认 LP', html: DV(PH.bar(task), count) },
    { w: 1000, h: 580, cls: 'web', cap: 'Count Ticket · 账实一致，不调库存', html: result },
    { w: 360, h: 720, cap: 'LP SN Collection · 扫 LP、逐件扫序列号', html: DV(PH.bar('LP SN Collection', 1), collect) },
    { w: 1000, h: 580, cls: 'web', cap: 'Order · Shipping SN 随单可查', html: serial }
  ]);
})();



/* ================= CLIENT PORTAL ================= */
/* rendered by assets/portal.js; page scripts loaded after this file share these */
window.DECK = { $, $$, h, icon, STEPS, hooks, ptsList, SW, demoLogo };

/* ================= OPERATIONS ANALYTICS (WMS customize dashboard · DS Order Status · Employee Picking KPI; sample data at real-world scale) ================= */
(function analyticsPage() {
  const slide = $('[data-id=analytics]'), el = $('#scAna'); if (!slide || !el) return;
  const fx = (v, dp = 0) => v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  // tile sparkline: last 10 business days, dashed target, end dot
  const spark = (vals, tgt, k) => {
    const w = 190, ht = 26, all = [...vals, tgt];
    const lo = Math.min(...all), hi = Math.max(...all), pd = (hi - lo) * .15 || 1;
    const x = i => 4 + i * (w - 8) / (vals.length - 1), y = v => +(ht - 3 - (v - lo + pd) / (hi - lo + 2 * pd) * (ht - 6)).toFixed(1);
    const li = vals.length - 1;
    return `<svg class="ak-sp" viewBox="0 0 ${w} ${ht}" style="--k:${k}" aria-hidden="true"><line class="tl" x1="0" x2="${w}" y1="${y(tgt)}" y2="${y(tgt)}"/>`
      + `<polyline pathLength="1" points="${vals.map((v, i) => `${x(i).toFixed(1)},${y(v)}`).join(' ')}"/><circle cx="${x(li).toFixed(1)}" cy="${y(vals[li])}" r="3.5"/></svg>`;
  };
  // last 7 days vs prior 7 days; Thanksgiving week (11/26) shows as the dip in on-time rate
  const KPI = [
    { t: '准时发运率 · DTC', v: 97.1, dp: 1, u: '%', d: -.7, du: ' pts', tgt: 98, tdp: 0, lab: '目标', vals: [98.3, 97.9, 98.4, 98.1, 97.2, 96.8, 97.5, 97.3, 96.9, 96.4] },
    { t: '订单满足率', v: 99.2, dp: 1, u: '%', d: -.1, du: ' pts', tgt: 99, tdp: 0, lab: '目标', vals: [99.4, 99.3, 99.1, 99.4, 99.0, 99.2, 99.3, 99.1, 99.3, 99.2] },
    { t: '拣货准确率', v: 99.86, dp: 2, u: '%', d: .02, du: ' pts', tgt: 99.8, tdp: 1, lab: '目标', vals: [99.84, 99.88, 99.83, 99.86, 99.81, 99.85, 99.9, 99.84, 99.87, 99.86] },
    { t: '拣货人效', v: 41.6, dp: 1, u: '件/工时', d: 2.8, du: '%', tgt: 40, tdp: 0, lab: '标准', vals: [39.6, 40.3, 39.9, 40.8, 42.9, 43.4, 41.2, 40.7, 41.9, 41.6] }
  ];
  const tiles = KPI.map((m, k) => {
    const bad = m.v < m.tgt;
    return `<div class="ak-t${bad ? ' bad' : ''}"><div class="lb">${bad ? icon('alert') : ''}${m.t}</div>`
      + `<div class="vr"><span class="v">${fx(m.v, m.dp)}${m.u === '%' ? '%' : `<small>${m.u}</small>`}</span><span class="dl ${m.d > 0 ? 'up' : 'dn'}">${m.d > 0 ? '▲' : '▼'} ${Math.abs(m.d)}${m.du}</span></div>`
      + `<div class="tg"><span>${m.lab}</span> ≥ ${fx(m.tgt, m.tdp)}${m.u === '%' ? '%' : ''}</div>${spark(m.vals, m.tgt, k)}</div>`;
  }).join('');
  // DS orders due today by carrier pickup (as of 11:40): shipped / picked / not picked; not picked within 3 h of pickup = at risk
  const NOW = 11 * 60 + 40;
  const CR = [['Amazon Shipping', '14:00', 71, 64, 47], ['USPS', '15:00', 31, 38, 34], ['UPS', '16:30', 139, 133, 240], ['FedEx', '17:00', 77, 82, 224]];
  const dueN = CR.reduce((a, c) => a + c[2] + c[3] + c[4], 0), shipN = CR.reduce((a, c) => a + c[2], 0);
  const rows = CR.map(([c, t, sh, pk, np], k) => {
    const [hh, mm] = t.split(':').map(Number), m = hh * 60 + mm - NOW;
    return `<div class="ak-cr${np && m <= 180 ? ' risk' : ''}"><b>${c}</b><span class="pk">${t}<small>${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m</small></span>`
      + `<div class="ak-bar" style="--k:${k}"><i class="s" style="flex:${sh}"></i><i class="p" style="flex:${pk}"></i><i class="r" style="flex:${np}"></i></div><span class="np"><u>${np}</u>未拣</span></div>`;
  }).join('');
  // team units per labor hour (Labor Performance Report), last 8 full weeks vs the labor standard
  const WK = ['10/05', '10/12', '10/19', '10/26', '11/02', '11/09', '11/16', '11/23'], UPH = [38.9, 39.4, 39.8, 40.3, 40.9, 42.1, 43.0, 41.6], STD = 40;
  const chart = (() => {
    const W = 340, H = 128, l = 30, r = 44, t = 12, b = 20, lo = 36, hi = 44;
    const x = i => l + i * (W - l - r) / (UPH.length - 1), y = v => +(t + (hi - v) / (hi - lo) * (H - t - b)).toFixed(1);
    let g = [36, 40, 44].map(v => `<line class="gl" x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}"/><text class="tk" x="${l - 6}" y="${y(v) + 3.5}" text-anchor="end">${v}</text>`).join('');
    g += [0, 3, 7].map(i => `<text class="tk" x="${x(i)}" y="${H - 4}" text-anchor="middle">${WK[i]}</text>`).join('');
    g += `<line class="std" x1="${l}" x2="${W - r}" y1="${y(STD)}" y2="${y(STD)}"/><text class="sl" x="${W - r + 6}" y="${y(STD) + 3.5}">标准 ${STD}</text>`;
    const li = UPH.length - 1;
    g += `<polyline class="ln" pathLength="1" points="${UPH.map((v, i) => `${x(i).toFixed(1)},${y(v)}`).join(' ')}"/>`;
    g += `<circle class="ed" cx="${x(li)}" cy="${y(UPH[li])}" r="4"/><text class="vl" x="${x(li) + 8}" y="${y(UPH[li]) + 4}">${UPH[li]}</text>`;
    return `<svg class="ak-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="团队人效近 8 周趋势，最新 ${UPH[li]} 件/工时，标准 ${STD}">${g}</svg>`;
  })();
  // Employee Picking KPI: ranked by base qty per min; standard 40 units/hr = 0.67 per min
  const PSTD = STD / 60, PMAX = .95;
  const PK = [[1, 'Alex R.', .88], [2, 'Maria G.', .83], [3, 'Jordan T.', .79], [18, 'Nadia F.', .49]];
  const rank = PK.map(([n, who, v], k) => `<div class="ak-rk${v < PSTD ? ' lo' : ''}"><span class="n">${n}</span><span>${who}</span><div class="m"><i style="width:${(v / PMAX * 100).toFixed(1)}%;--k:${k}"></i><b style="left:${(PSTD / PMAX * 100).toFixed(1)}%"></b></div><span class="v">${v.toFixed(2)}</span></div>`).join('');
  // drill-down from the Amazon Shipping "not picked" count: the DN list behind the number
  const ORD = [['DN-5806214', '已计划', 'Amazon.com', '12/03 23:59'], ['DN-5806231', '拣货中', 'Walmart.com', '12/03 23:59'], ['DN-5806257', '已锁定', 'Amazon.com', '12/03 23:59']];
  el.innerHTML = `<div class="pw ak-win">
    <div class="ak-bb"><i></i><i></i><i></i><div class="ak-url"><span>https://unis.item.com/dashboard/customize</span></div></div>
    <div class="ak-hdr"><b class="tn">Thursday December 03, 2026 11:40</b><span class="lk">更改仪表盘配置</span></div>
    <div class="ak-body">
      <div class="ak-tiles">${tiles}</div>
      <div class="ak-row">
        <div class="ak-col">
          <section class="pc ak-sla"><header><b>DS Order Status</b><small>今天到期 ${fx(dueN)} 单 · 已发 ${fx(shipN)}</small><span class="ak-od">${icon('alert')}延迟待处理 47</span></header>${rows}
            <div class="ak-lg"><span><i class="s"></i>已发运</span><span><i class="p"></i>已拣货</span><span><i class="r"></i>未拣货</span></div></section>
          <section class="pc ak-dd"><header><b>Amazon Shipping · 未拣货</b><small>47 单 · 14:00 取货</small></header>
            <table><tr><th>订单号</th><th>状态</th><th>零售商</th><th>不晚于发运</th></tr>${ORD.map(([o, s, r, d]) => `<tr><td>${o}</td><td>${s}</td><td>${r}</td><td>${d}</td></tr>`).join('')}</table></section>
        </div>
        <div class="ak-col">
          <section class="pc ak-uph"><header><b>团队人效</b><small>近 8 周 · 件/工时</small></header>${chart}</section>
          <section class="pc ak-rkc"><header><b>员工拣货KPI</b><small>每分钟基础数量 · 18 人</small></header>${rank}</section>
        </div>
      </div>
    </div></div>`;
  const pins = ['.ak-tiles', '.ak-sla', '.ak-uph', '.ak-dd'].map((sel, k) => pinAt($(sel, el), k, [0, 0]));
  ptsList(slide, 'analytics', pins);
})();

/* ================= ITEMGPT ================= */
{
  const slide = $('[data-id=gpt]');
  hooks.gpt = window.mountItemGpt($('#gptApp'), ptsList(slide, 'gpt').lis, $('#pgs'));
}

/* ================= INTEGRATION 10.1: ARCHITECTURE & ECOSYSTEM ================= */
(function integrationArchPage() {
  const box = $('#intgArch'); if (!box) return;
  const lg = (file, alt) => `<span class="ia-lg"><img src="assets/logos/${file}" alt="${alt}"></span>`;
  const EXT = [
    {
      id: 'sales', t: '零售与电商渠道', en: 'Sales Channels', proto: 'API · EDI',
      sys: ['oms', 'wms'],
      body: `<div class="ia-logos">${[
        ['chan-amazon.png', 'Amazon'], ['chan-walmart.png', 'Walmart'], ['chan-wayfair.png', 'Wayfair'],
        ['chan-macys.png', "Macy's"], ['chan-shopify.png', 'Shopify'], ['chan-ebay.png', 'eBay'],
        ['chan-tiktok.png', 'TikTok'], ['chan-shein.png', 'SHEIN']
      ].map(([f, a]) => lg(f, a)).join('')}<span class="ia-more">+ Overstock · WooCommerce · 3DCart</span></div>`
    },
    {
      id: 'erp', t: '客户 ERP 与供应商', en: 'Client & Vendor ERP', proto: 'AS2 · SFTP · API',
      sys: ['wms', 'oms', 'book'],
      body: `<div class="ia-logos">${[
        ['chan-netsuite.png', 'NetSuite'], ['erp-quickbooks.png', 'QuickBooks'], ['erp-celigo.png', 'Celigo']
      ].map(([f, a]) => lg(f, a)).join('')}<span class="ia-tag">客户自建 ERP</span><span class="ia-tag">Vendor Portal</span><span class="ia-tag">Extensiv</span></div>`
    },
    {
      id: 'carrier', t: '承运商与运力系统', en: 'Carriers & Freight', proto: '204/997 · API',
      sys: ['yms', 'ship'],
      body: `<div class="ia-logos">${[
        ['carr-ups.png', 'UPS'], ['carr-fedex.png', 'FedEx'], ['carr-usps.png', 'USPS'], ['carr-dhl.png', 'DHL'],
        ['carr-ontrac.png', 'OnTrac'], ['carr-lso.png', 'LSO'], ['carr-shippo.jpg', 'Shippo'], ['carr-endicia.png', 'Endicia']
      ].map(([f, a]) => lg(f, a)).join('')}<span class="ia-more">+ Passport · FreightClub</span></div>`
    },
    {
      id: 'svc', t: 'EDI 服务商与三方服务', en: 'EDI VAN & 3rd-Party', proto: 'EDI 180 · Portal',
      sys: ['rms', 'wms'],
      body: `<div class="ia-tags"><span class="ia-tag">零售商 EDI 直连</span><span class="ia-tag">Client in-house / EDI VAN</span><span class="ia-tag">售后维修服务商 (VRM)</span><span class="ia-tag">第三方服务门户</span></div>`
    }
  ];
  const INT = [
    { id: 'wms', t: 'WMS', sub: '仓储管理', d: '入库收货、智能上架、波次拣货、LP 库存与装车发运', k: 'EDI 943 · 944 · 940 · 945 · 846' },
    { id: 'yms', t: 'YMS', sub: '场院管理', d: '承运商预约、PE# 预检、AI 门岗与月台车位调度', k: 'EDI 755 · 754 · 204/997' },
    { id: 'oms', t: 'OMS · PIM', sub: '订单与商品', d: '多渠道接单、智能分仓路由、商品价格与库存同步', k: 'App Connector · Order Routing' },
    { id: 'ship', t: 'item Ship', sub: '多承运商打单', d: '费率自动比价、API 打单、自建与平台账号配置', k: 'Rate Shopping · Label API' },
    { id: 'rms', t: 'RMS', sub: '退货售后', d: 'EDI 180 / RMA 匹配、质检定级、维修与回库可售', k: 'EDI 180 · RMA · Traveler ID' },
    { id: 'book', t: 'Bookkeeping', sub: '计费结算', d: '3PL 计费采集、AR / AP 往来结算与总账对账', k: '3PL Billing · AR / AP · GL' }
  ];
  const BASE = [
    ['shield', 'Item Pass 统一认证', '单点登录 (SSO) · 跨产品一键切换 · Microsoft AD 集成'],
    ['lock', '安全与权限审计', 'RBAC 角色权限控制 · 跨应用会话追踪 · 新设备登录告警'],
    ['link', '开放接口与扩展', 'Open Public API · 第三方系统集成 · 标准化对接模板'],
    ['globe', '全球化部署能力', '英 / 西 / 中三语 · 多时区与多币种 · 多国地址与承运商']
  ];

  box.innerHTML = `
    <div class="ia-top" id="iaTop">
      <svg class="ia-svg" id="iaSvg" aria-hidden="true"></svg>
      <div class="ia-ext">${EXT.map(c => `
        <div class="ia-card" data-ext="${c.id}">
          <div class="ia-ch"><div class="ia-ch-t"><b>${c.t}</b><small>${c.en}</small></div><span class="ia-proto">${c.proto}</span></div>
          ${c.body}
        </div>`).join('')}
      </div>
      <div class="ia-hub" id="iaHub">
        <div class="ia-hub-hd">
          <div class="ia-hub-ic">${icon('sync')}</div>
          <div class="ia-hub-tt"><b>Item Data Intelligence (DI)</b><small>Data Transfer Center</small></div>
          <span class="ia-dir-pill">Send Request ⇄ Get Update</span>
        </div>
        <div class="ia-layer">
          <div class="ia-lh"><b>协议接入层</b><small>Protocols</small></div>
          <div class="ia-chips"><span>EDI (AS2 / SFTP / FTP)</span><span>Open REST API</span><span>App Connector</span><span>Webhook / 文件</span></div>
        </div>
        <div class="ia-layer mid">
          <div class="ia-lh"><b>映射与编排引擎</b><small>Mapping &amp; Processing</small></div>
          <div class="ia-ltxt">X12 报文解析与标准转换 · SKU / UPC 批量映射 · 自定义数据流 · 多商户隔离 (B2C / B2B / 3PL)</div>
        </div>
        <div class="ia-layer">
          <div class="ia-lh"><b>运维可观测与治理</b><small>Observability</small></div>
          <div class="ia-ltxt">全链路 Data Exchange Log · 回执失败自动重试与告警 · 支持人工一键补推同步</div>
        </div>
        <div class="ia-hub-ft">
          <span><i></i>外部请求 / 订单入向</span>
          <span><i class="out"></i>状态 / 回执 / 账单回传</span>
        </div>
      </div>
      <div class="ia-int">
        <div class="ia-int-hd"><b>item.com 全链路业务套件</b><small>单点互联 · 实时协同</small></div>
        <div class="ia-sys-grid">${INT.map(s => `
          <div class="ia-sys" data-sys="${s.id}">
            <div class="ia-sys-h"><b>${s.t}</b><span>${s.sub}</span></div>
            <p>${s.d}</p>
            <div class="ia-sys-k">${s.k}</div>
          </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="ia-base">${BASE.map(([ic, t, d]) => `
      <div class="ia-pill"><div class="ia-pill-ic">${icon(ic)}</div><div><b>${t}</b><p>${d}</p></div></div>`).join('')}
    </div>`;

  const top = $('#iaTop', box), svg = $('#iaSvg', box), hub = $('#iaHub', box);
  function drawWires() {
    const tr = top.getBoundingClientRect(), hr = hub.getBoundingClientRect();
    if (!tr.width || !hr.width) return;
    const W = top.offsetWidth, H = top.offsetHeight;
    const scaleX = W / tr.width, scaleY = H / tr.height;
    const rel = el => {
      const r = el.getBoundingClientRect();
      return {
        l: (r.left - tr.left) * scaleX,
        r: (r.right - tr.left) * scaleX,
        t: (r.top - tr.top) * scaleY,
        b: (r.bottom - tr.top) * scaleY,
        cy: ((r.top + r.bottom) / 2 - tr.top) * scaleY
      };
    };
    const hb = rel(hub);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let html = '';
    const extCards = $$('.ia-card', top);
    const nExt = extCards.length;
    extCards.forEach((card, idx) => {
      const cb = rel(card), id = card.dataset.ext;
      const hyIn = hb.t + 84 + idx * ((hb.b - hb.t - 150) / Math.max(1, nExt - 1));
      const hyOut = hyIn + 14;
      const mx = (cb.r + hb.l) / 2 + (idx - 1.5) * 6;
      const dIn = `M${cb.r} ${cb.cy - 7}L${mx} ${cb.cy - 7}L${mx} ${hyIn}L${hb.l} ${hyIn}`;
      const dOut = `M${hb.l} ${hyOut}L${mx - 8} ${hyOut}L${mx - 8} ${cb.cy + 7}L${cb.r} ${cb.cy + 7}`;
      html += `<path class="ia-ln in" data-ext="${id}" d="${dIn}"/>`;
      html += `<path class="ia-pulse in" data-ext="${id}" d="${dIn}"/>`;
      html += `<path class="ia-ln out" data-ext="${id}" d="${dOut}"/>`;
      html += `<path class="ia-pulse out" data-ext="${id}" d="${dOut}"/>`;
      html += `<circle class="ia-dot" data-ext="${id}" cx="${cb.r}" cy="${cb.cy - 7}" r="3" fill="#A1A1A6"/>`;
      html += `<circle class="ia-dot" data-ext="${id}" cx="${hb.l}" cy="${hyOut}" r="3" fill="#753BBD"/>`;
    });

    const sysCards = $$('.ia-sys', top);
    sysCards.forEach((card, idx) => {
      const sb = rel(card), id = card.dataset.sys;
      const col = idx % 2, row = Math.floor(idx / 2);
      const yPort = hb.t + 96 + row * 126 + col * 36;
      const xStart = hb.r;
      const xEnd = sb.l;
      const lane = xStart + 18 + idx * 9;
      const yTarget = sb.cy + (col === 0 ? -6 : 6);
      const d = `M${xStart} ${yPort}L${lane} ${yPort}L${lane} ${yTarget}L${xEnd} ${yTarget}`;
      html += `<path class="ia-ln out" data-sys="${id}" d="${d}"/>`;
      html += `<path class="ia-pulse out" data-sys="${id}" d="${d}"/>`;
      html += `<circle class="ia-dot" data-sys="${id}" cx="${xStart}" cy="${yPort}" r="3" fill="#753BBD"/>`;
      html += `<circle class="ia-dot" data-sys="${id}" cx="${xEnd}" cy="${yTarget}" r="3" fill="#753BBD"/>`;
    });
    svg.innerHTML = html;
  }

  const clearHi = () => {
    delete top.dataset.hi;
    $$('.hot', top).forEach(el => el.classList.remove('hot'));
  };
  const hiExt = id => {
    clearHi();
    const cfg = EXT.find(e => e.id === id); if (!cfg) return;
    top.dataset.hi = id;
    $(`.ia-card[data-ext="${id}"]`, top)?.classList.add('hot');
    $$(`[data-ext="${id}"]`, svg).forEach(el => el.classList.add('hot'));
    cfg.sys.forEach(sid => {
      $(`.ia-sys[data-sys="${sid}"]`, top)?.classList.add('hot');
      $$(`[data-sys="${sid}"]`, svg).forEach(el => el.classList.add('hot'));
    });
  };
  const hiSys = id => {
    clearHi();
    top.dataset.hi = id;
    $(`.ia-sys[data-sys="${id}"]`, top)?.classList.add('hot');
    $$(`[data-sys="${id}"]`, svg).forEach(el => el.classList.add('hot'));
    EXT.filter(e => e.sys.includes(id)).forEach(e => {
      $(`.ia-card[data-ext="${e.id}"]`, top)?.classList.add('hot');
      $$(`[data-ext="${e.id}"]`, svg).forEach(el => el.classList.add('hot'));
    });
  };
  $$('.ia-card', top).forEach(c => {
    c.addEventListener('mouseenter', () => hiExt(c.dataset.ext));
    c.addEventListener('mouseleave', clearHi);
  });
  $$('.ia-sys', top).forEach(c => {
    c.addEventListener('mouseenter', () => hiSys(c.dataset.sys));
    c.addEventListener('mouseleave', clearHi);
  });

  requestAnimationFrame(drawWires);
  hooks.integration = {
    enter() { requestAnimationFrame(drawWires); },
    leave() { clearHi(); }
  };
})();

/* ================= INTEGRATION 10.2: DI CONSOLE & BUSINESS FLOWS ================= */
(function diPage() {
  const slide = $('[data-id=di]'), el = $('#scDi'); if (!slide || !el) return;
  const CHANS = [
    { t: 'Retailer EDI', proto: 'AS2 · X12', mode: '实时报文 · 997 自动回执', st: '已连接' },
    { t: 'Client ERP', proto: 'SFTP · API', mode: '每 15 分钟轮询 + Webhook', st: '已连接' },
    { t: 'Sales Channels', proto: 'App Connector', mode: 'Shopify / Amazon 实时拉单', st: '已连接' },
    { t: 'Carriers & RMS', proto: 'API · EDI 180', mode: '204/997 承运 · 退货授权', st: '已连接' }
  ];
  const DOCS = [
    {
      cls: '', t: '入库链路', sub: 'Inbound & Yard',
      items: [
        { code: '943', t: '入库预告', dir: 'in', arrow: '↓' },
        { code: '204/997', t: '承运调度', dir: 'bi', arrow: '↕' },
        { code: '755', t: '车辆到场', dir: 'out', arrow: '↑' },
        { code: '944', t: '收货确认', dir: 'out', arrow: '↑' }
      ]
    },
    {
      cls: '', t: '出库与零售合规', sub: 'Outbound & ASN',
      items: [
        { code: '940 / API', t: '出库订单', dir: 'in', arrow: '↓' },
        { code: '754', t: '运输路径指令', dir: 'out', arrow: '↑' },
        { code: '945', t: '发货确认', dir: 'out', arrow: '↑' },
        { code: '856', t: 'ASN 直发零售商', dir: 'out', arrow: '↑', hi: true }
      ]
    },
    {
      cls: 'two', t: '库存与退货', sub: 'Stock & RMS',
      items: [
        { code: '846', t: '每日库存同步', dir: 'out', arrow: '↑' },
        { code: '180 / RMA', t: '退货授权回传', dir: 'bi', arrow: '↕' }
      ]
    }
  ];
  const LOGS = [
    { flow: 'EDI 945 / 856 发货与 ASN', ch: 'Walmart · AS2', ok: '412', st: '已回执 (997)', cls: 'ok', time: '11:38' },
    { flow: '电商订单 → WMS 下发', ch: 'Shopify · App Connector', ok: '1,286', st: '实时同步', cls: 'ok', time: '11:39' },
    { flow: 'EDI 944 收货确认', ch: 'NetSuite · SFTP', ok: '28', st: '重试第 2 次成功', cls: 'retry', time: '11:32' },
    { flow: 'EDI 180 退货授权', ch: 'Retailer · REST API', ok: '19', st: '已匹配 RMA', cls: 'ok', time: '11:25' }
  ];

  el.innerHTML = `<div class="pw di-win">
    <div class="ak-bb">
      <i></i><i></i><i></i>
      <div class="ak-url di-url"><span>https://di.item.com/data-transfer-center</span></div>
      <div class="di-merch"><i></i><span>商户：消费电子多渠道 (B2B + B2C)</span></div>
    </div>
    <div class="di-body">
      <section class="pc di-sec">
        <div class="di-sec-hd">
          <b>活跃连接器与通道</b><small>Active Channels</small>
          <div class="di-meta"><span>默认模板快速上线 · 支持自定义数据流</span></div>
        </div>
        <div class="di-chans">${CHANS.map(c => `
          <div class="di-ch">
            <div class="di-ch-t"><b>${c.t}</b><span class="di-st"><i></i>${c.st}</span></div>
            <span>${c.proto} · ${c.mode}</span>
          </div>`).join('')}
        </div>
      </section>
      <section class="pc di-sec">
        <div class="di-sec-hd">
          <b>Mapping &amp; 全链路单据流</b><small>X12 / API Transformation</small>
          <div class="di-meta"><span>↓ 客户/渠道 → 仓库</span><span><em>↑</em> 仓库 → 客户/零售商</span></div>
        </div>
        <div class="di-flow-wrap">
          <div class="di-srcs">
            <div class="di-src ret"><b>Retailer 零售商</b><span>856 ASN 直发</span></div>
            <div class="di-src"><b>Client ERP / OMS / 电商渠道</b><span>943 · 940 · 944 · 945 · 846 · 180</span></div>
          </div>
          <div class="di-mapbar"><b>Mapping &amp; Processing</b><span>X12 / JSON 标准转换 · SKU / UPC 批量映射 · 客户规则过滤</span></div>
          <div class="di-groups">${DOCS.map(g => `
            <div class="di-grp ${g.cls}">
              <div class="di-grp-t"><span>${g.t}</span><small>${g.sub}</small></div>
              <div class="di-docs">${g.items.map(d => `
                <div class="di-doc ${d.dir}${d.hi ? ' hi' : ''}">
                  <div class="di-doc-l"><b>${d.code}</b><span>${d.t}</span></div>
                  <span class="di-dir">${d.arrow}</span>
                </div>`).join('')}
              </div>
            </div>`).join('')}
          </div>
          <div class="di-exec"><b>item.com 核心执行层</b><span>WMS · YMS · RMS · item Ship · Bookkeeping（3PL 账单与 AR/AP）</span></div>
        </div>
      </section>
      <section class="pc di-sec di-log">
        <div class="di-sec-hd">
          <b>Data Exchange Log</b><small>执行日志与异常自愈</small>
          <div class="di-meta">
            <span>今日 <em>14,820</em> 笔</span>
            <span>成功率 <em>99.94%</em></span>
            <span>自动重发恢复 <em>3</em></span>
            <button type="button" class="di-sync-btn" id="diSyncBtn">${icon('sync')}<span>人工同步</span></button>
          </div>
        </div>
        <table class="di-tbl">
          <thead><tr><th>数据流</th><th>通道 / 协议</th><th>成功数</th><th>状态</th><th>最近运行</th></tr></thead>
          <tbody>${LOGS.map((r, i) => `
            <tr data-log="${i}"><td class="nm">${r.flow}</td><td>${r.ch}</td><td>${r.ok}</td><td><span class="di-badge ${r.cls}">${r.st}</span></td><td class="di-tm">${r.time}</td></tr>`).join('')}
          </tbody>
        </table>
      </section>
    </div>
  </div>`;

  const syncBtn = $('#diSyncBtn', el);
  syncBtn?.addEventListener('click', () => {
    const lbl = $('span', syncBtn);
    const tm = $('[data-log="1"] .di-tm', el);
    syncBtn.classList.add('done');
    if (lbl) lbl.textContent = '已触发同步';
    if (tm) tm.textContent = '11:40';
    setTimeout(() => {
      syncBtn.classList.remove('done');
      if (lbl) lbl.textContent = '人工同步';
    }, 1800);
  });

  const pins = [
    pinAt(el, 0, [42, 78]),
    pinAt(el, 1, [42, 180]),
    pinAt(el, 2, [42, 422]),
    pinAt(el, 3, [594, 48])
  ];
  ptsList(slide, 'di', pins);
})();



/* ================= BOOT ================= */
// tighten full-width punctuation inside headlines (CJK comma/colon take a full em otherwise)
$$('.slide h1, .slide h2').forEach(el => {
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3 && /[，、：；]/.test(c.nodeValue)) {
      const frag = document.createDocumentFragment();
      const parts = c.nodeValue.split(/([，、：；])/).filter(Boolean);
      parts.forEach((t, i) => frag.appendChild(/^[，、：；]$/.test(t) && i < parts.length - 1 ? h('span', { class: 'pz' }, t) : document.createTextNode(t)));
      c.replaceWith(frag);
    } else if (c.nodeType === 1) walk(c);
  });
  walk(el);
});
const start = parseInt((location.hash || '#1').slice(1), 10) - 1;
requestAnimationFrame(() => go(isNaN(start) ? 0 : start));
})();

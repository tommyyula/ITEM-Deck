/* ============================================================
   i18n — 中文 ⇄ English for the deck.
   Load after deck.js. Chinese is the source; in EN mode the
   rendered DOM is translated in place from the dictionary below
   (keyed by the exact, trimmed Chinese string), and a
   MutationObserver keeps translating anything rendered later.
   Switching language reloads the page on the current slide.
   Console: I18N.missing() lists any CJK text left in EN mode.
   ============================================================ */
(() => {
'use strict';

const STORE = 'deck.lang';
const CJK = /[　-〿㐀-䶿一-鿿豈-﫿＀-￯]/;
const SKIP = 'script,style,[data-i18n="skip"]';
const ATTRS = ['aria-label', 'title', 'alt'];

const lang = document.documentElement.lang.split('-')[0];
if (new URLSearchParams(location.search).has('lang')) {
  try { localStorage.setItem(STORE, lang); } catch {}
}

const norm = s => s.replace(/\s+/g, ' ').trim();

/* ---------- dictionary: zh (trimmed, single-spaced) → en ---------- */
const T = lang === 'ja' ? window.deckJapanese : {
  /* chrome, title, generic */
  'UNIS 全渠道履约全流程': 'UNIS Omni Channel Fulfillment, End to End',
  '全渠道履约全流程解决方案': 'End-to-End Omni Channel Fulfillment',
  '上一页': 'Previous', '下一页': 'Next', '总览': 'Overview', '翻页': 'Navigate', '全屏': 'Full screen',
  '页面总览': 'Slides', '页': 'pages', '关闭': 'Close',
  '能力概览': 'Capabilities', '流程图': 'Process Map', '本模块亮点': 'Highlights', '出库全链路': 'END TO END', '入库全链路': 'END TO END',

  /* slide titles: <b>NN</b>flow<i></i>node<span>English</span><em>pill</em> */
  '全部节点': 'Full Process', '收货': 'Receiving', '订单类型': 'Order Types',
  '贴标装车': 'Labeling & Loading', '承运与面单': 'Small Parcel Shipping', '仓网布局': 'Multi-DC Inventory Balance', '循环盘点': 'Cycle Count',
  '进场到离场': 'Gate In to Gate Out', '收货到回库': 'Receipt to Restock', '可视': 'Visibility', '仓内地图': 'Warehouse Map',
  '智能': 'AI', '系统': 'Systems', '数据对接': 'Integration', '集成架构与生态': 'Architecture & Ecosystem', '数据中枢与单据流': 'Data Intelligence & Flows', '亮点': 'Highlight',

  /* cover */
  '全渠道履约全流程': 'Omni Channel fulfillment, end to end.',
  '从入库到交付': 'From receiving to delivery.',
  '为大件消费电子品牌履约，覆盖零售商采购单（Retailer Vendor PO）和电商订单（E-commerce）。按零售商要求生成标签，装车时逐托扫码核验。通过 EDI 或 API 接单并回传发运确认。':
    'We fulfill Retailer Vendor PO and E-commerce orders for bulky consumer electronics brands. We generate retailer-specific labels and scan each pallet to verify loading. Orders and shipment confirmations flow via EDI or API.',
  '仓储与履约解决方案': 'Warehousing & Fulfillment',
  '智能上架': 'Smart Slotting', '按约备货': 'Pre-staging',
  '整托直装': 'Pick To Load', '出库交接': 'Outbound Handoff', '数据回传': 'Data Sync',

  /* platform scale & proof */
  '实力': 'Scale', '平台底座': 'Platform Foundation',
  '近二十年北美仓储与履约系统沉淀，经大件消费电子与头部零售商高并发实景验证。':
    'Nearly two decades of North American warehousing and fulfillment engineering, proven at scale with bulky consumer electronics and leading retailers.',
  '统计口径：2023.05–2024.04 item.com 平台运营实绩': 'Source: item.com platform operations, May 2023 – Apr 2024',
  '年至今': 'to present', '持续自研演进（WMS · YMS · RMS · OMS）': 'Continuous in-house evolution (WMS · YMS · RMS · OMS)',
  '4.2亿+': '420M+', '件': 'units', '年度 B2B 履约件数（34.2 万订单）': 'Annual B2B units fulfilled (342K orders)',
  '250万+': '2.5M+', '单': 'orders', '年度 B2C 履约订单（890 万+ 件）': 'Annual B2C orders fulfilled (8.9M+ units)',
  '名': 'users', '北美 12+ 州仓网活跃运营用户': 'Active ops users across 12+ U.S. states',
  '标杆客户': 'Representative Clients', '消费电子 · 大家电 · 零售消费品': 'Consumer Electronics · Appliances · Retail CPG',
  '实拍 · 北美多月台集装箱场院': 'On-site · Multi-dock container yard in North America',
  '实拍 · 大件整托地堆与条码库位作业': 'On-site · Bulky palletized floor storage & barcode bay ops',
  'RMS 退货系统': 'RMS Returns', 'FMS 现场服务': 'FMS Field Service', 'YMS 场院系统': 'YMS Yard',
  'WISE 平台': 'WISE Platform', 'item.com 云化与 AI': 'item.com Cloud & AI',

  /* overview */
  '全景': 'Overview',
  '一套系统，覆盖履约全链路': 'One system. Every step of fulfillment.',
  '每个模块先看能力全貌，再看亮点做法。点击模块或亮点直接进入。': 'Each module opens with the full picture, then its highlights. Click a module or highlight to jump in.',
  '仓内作业': 'Warehouse Operations', '延伸模块': 'Extended Modules',
  '入库': 'Inbound', '出库': 'Outbound', '库存': 'Inventory', '场院': 'Yard', '退货': 'Returns',
  '从预约到上架，全程系统化。': 'Appointment to put-away, all in one system.',
  '零售补货、平台代发与消费者直送。': 'Retail replenishment, drop-ship and DTC.',
  '零售补货、代发与消费者直送。': 'Retail replenishment, drop-ship and DTC.',
  '零售商采购单与电商订单。': 'Retailer vendor POs and e-commerce orders.',
  '库存贴近需求，账实一致。': 'Stock near demand, books that match the shelf.',
  '从预约到离场，场院可视可控。': 'Appointment to gate-out, in full view.',
  '每一件退货，都有清晰去向。': 'Every return, a clear disposition.',
  '入库流程': 'Inbound Process', '越库直发': 'Cross-dock',
  '机会式越库': 'Opportunistic Cross-Docking',
  '零售商采购单出库流程': 'Retailer Vendor PO Process', '平台代发流程': 'Drop-ship Process', '电商出库流程': 'E-commerce Outbound Process',
  '订单调度': 'Smart Order Dispatch',
  '零售合规': 'Retail Compliance', '小包预先比价': 'Parcel Pre-rating',
  '多仓网络库存': 'Multi-DC Inventory', '库存精准': 'Inventory Accuracy', '模块概览': 'Module Overview',
  '协同与智能': 'Collaboration & AI', '客户门户': 'Client Portal', '仓库地图 GIS': 'Warehouse Map (GIS)', '集成架构': 'Integration Arch', '数据中枢 DI': 'Data Hub (DI)',

  /* inbound hero */
  '从预约到上架，全程系统化': 'Appointment to put-away. One system.',
  '门岗、场地、月台与仓内作业由同一套系统贯通；每个节点扫描留痕，收货即回传客户。':
    'Gate, yard, dock and floor on one system. Every step scanned; receipts post back on close.',
  '存储区': 'Storage', '收货区': 'Receiving', '库区 A': 'Zone A', '库区 B': 'Zone B',
  /* opportunistic cross-docking */
  '收货关单后，把合格来货分给正在等货的订单。匹配的托盘跳过上架，直接从月台进入出库流程。':
    'Once the receipt closes, eligible pallets fill waiting orders. Matched pallets skip put-away and move from receiving straight into outbound operations.',
  '出库暂存': 'Outbound staging',
  '关单后查待发需求': 'Check Open Demand',
  '按到货预告（EDI 943）收货。关单后，WMS 检查待发零售订单（EDI 940）的库存缺口和提货预约。':
    'Receive against the inbound notice (EDI 943). When the receipt closes, WMS checks open retail orders (EDI 940) for shortages and pickup appointments.',
  '上架前分配': 'Allocate Before Put-away',
  '匹配 SKU、货主、批次和货况。多单等同一批货时，可按提货时间排序。分配量以合格实收量和订单缺口的较小值为上限，按零售规则优先整托。':
    'Match SKU, owner, lot and condition. Orders can be ranked by pickup time. Allocate up to the lesser of eligible receipts and order need. Prioritize full pallets per retailer rules.',
  '从收货月台直接拣出': 'Pick Directly from the Receiving Dock',
  '在月台贴零售标签。车到位就直装，否则按装车单暂存。逐托扫码核对，出具提单（BOL），按实发量回传 EDI 945。':
    'Apply retail labels at the dock. Load when the trailer is ready, or stage by load. Scan each pallet, issue the bill of lading and send actual shipped quantities via EDI 945.',
  '剩余托盘照常上架': 'Put Away Remaining Pallets',
  '多余或未匹配的托盘走常规上架。订单仍有缺口时，从其他库存补齐或继续等货。':
    'Put away surplus or unmatched pallets. Fill remaining shortages from other stock or leave them on backorder.',
  '预约到仓': 'Appointment', 'EDI 预告 · 按时段预约': 'EDI notice · Time-slot booking',
  '门岗与场地': 'Gate & Yard', '登记拍照 · 挂车位置可查': 'Check-in photos · Trailer locator',
  '靠台核验': 'Dock Check', '柜号封条核对 · 异常留证': 'Container & seal check · Exceptions on record',
  '收货贴标': 'Receive & Label', '按单清点 · 每托唯一 LP': 'Count to order · Unique LP per pallet',
  '上架回传': 'Put-away & Confirm', '推荐库位 · EDI 944 回传': 'Suggested locations · EDI 944 sent',
  '入库流程图': 'Inbound Process Map',

  /* inbound process */
  '入库 · 全部节点': 'Inbound · End to End',
  '九个环节，每一步都有记录': 'Nine steps, every one on record',
  '从到货预告到收货回传，每个环节由谁做、在哪个系统完成、异常怎样处理，一图可查。':
    'From notice to receipt: who does each step, in which system, and how exceptions are handled.',
  '到货预告': 'Inbound Notice', '客户经 EDI / API 预告柜号与货品，系统自动建入库单。': 'The client sends container and item details via EDI / API; the receipt is created automatically.',
  '也支持门户录入与文件导入': 'Portal entry and file import also supported', '入库单带货品、数量与预计到达': 'Receipt carries items, quantities and ETA',
  '预约入场': 'Dock Appointment', '承运商按时段预约入场。': 'Carriers book an arrival time slot.',
  '支持甩挂与直送': 'Drop trailer or live unload', '预约关联入库单，到场即识别': 'Linked to the receipt, recognized on arrival',
  '门岗登记': 'Gate Check-in', '登记司机、车牌、柜号与封条并拍照。': 'Logs driver, plate, container and seal, with photos.',
  '分配场位或月台': 'Assigns a yard spot or dock door', '进场记录关联入库单': 'Gate-in record linked to the receipt',
  '场院管理': 'Yard Management', '挂车位置实时可查。': 'Live trailer locations.',
  '每日盘场，核对满柜与空柜': 'Daily yard check of loads and empties', '空柜通知提柜': 'Empties trigger pickup notices',
  '手持扫描月台，核对柜号与封条。': 'Scan the door on the handheld; verify container and seal.',
  '一致后开柜卸货': 'Open and unload once matched', '不一致：立即通知客户，拍照留证': 'Mismatch: client notified at once, with photo evidence',
  '卸货清点': 'Unload & Count', '按收货任务逐项卸货清点。': 'Unload and count line by line against the receiving task.',
  '数量一致即关单': 'Receipt closes when counts match', '多短货出报告；破损拍照并书面报告': 'Overages and shortages reported; damage photographed and documented',
  'LP 设置': 'LP Setup', '每托生成唯一 LP，现场打印标签。': 'Every pallet gets a unique LP, labeled on the spot.',
  'LP 绑定货品、数量与收货单': 'LP tied to item, quantity and receipt', '可记录托盘号与托盘规格': 'Optional pallet ID and pallet type',
  '手持终端': 'Handheld', '上架': 'Put-away', '系统推荐库位，扫描 LP 与库位完成上架。': 'The system suggests a location; scan LP and location to complete.',
  '按渠道分区，同品集中存放': 'Zoned by channel, like items together',
  '收货回传': 'Receipt Confirm', '收货确认回传客户。': 'Receipt confirmation sent to the client.',
  '可直发的货走越库，不上架': 'Cross-dock eligible freight skips put-away',
  '收货完成，库存可用': 'Received. Inventory available.',

  /* receiving (real screens) */
  '入库 · 收货': 'Inbound · Receiving', '亮点 · 逐步扫描留痕': 'Highlight · Scan-verified Receiving',
  '窗口登记后生成收货任务。收货员用手持端扫码核验、清点贴 LP，系统自动发送 EDI 944。':
    'Window check-in creates the receive task. Scan, count and label on the handheld. WMS sends EDI 944.',
  '预告建单': 'Receipt', '客户经 EDI 预告到货，系统自动建入库单。': 'The client\'s EDI notice creates the receipt automatically.',
  '窗口登记': 'Window Check-in', '司机到窗口登记，工作人员关联入库单并指定月台和收货员。': 'The driver checks in. The clerk links the receipt and assigns a dock and receiver.',
  '收货任务': 'Receive Task', '系统生成收货任务，收货员在手持端打开任务。': 'WMS creates the task. The receiver opens it on the handheld.',
  '扫描月台，核对柜号与封条；异常拍照留证。': 'Scan the dock, verify container and seal; mismatches are photographed.',
  '清点打 LP': 'LP Setup', '逐托清点，现场打印唯一 LP 并贴托。': 'Count each pallet; print and apply a unique LP on the spot.',
  '实收与 LP 明细回写，经 EDI 944 回传客户。': 'Received quantities and LPs post back; confirmation goes out by EDI 944.',
  'Receipt · 预告即建单': 'Receipt · Created from the notice', 'Window Check-in · 入库单与月台': 'Window Check-in · Receipt and dock',
  'Receive Task · 三步收货任务': 'Receive Task · Three steps',
  'Dock Check · 扫月台核柜封': 'Dock Check · Dock, container and seal', 'LP Setup · 清点并打印 LP': 'LP Setup · Count and print LP',
  'Receipt · 实收回写并回传': 'Receipt · Received and confirmed',
  '现场实拍 · AI 防损留证': 'On-site · AI Damage Detection',
  '装卸区 AI 视觉监控自动识别破损纸箱与托盘，异常事件触发提醒并云端留证。':
    'Loading-area vision AI flags damaged cartons and pallets, triggers alerts, and archives clips in the cloud.',

  /* slotting */
  '入库 · 上架': 'Inbound · Put-away', '亮点 · 智能上架': 'Highlight · Smart Slotting',
  '卸货之前，已确定存放库区': 'The zone is set before the doors open.',
  '货品按渠道分为「专属」与「共享」。专属货品直达对应库区；共享货品补充至需求缺口更大的库区。':
    "Dedicated stock goes to its channel's zone; shared stock fills the zone with the bigger demand gap.",
  '渠道 A 专属': 'Channel A', '渠道 B 专属': 'Channel B', '共享': 'Shared',
  '共享货品 · 比较需求缺口': 'Shared items · Demand gap', '补充至缺口更大的库区': 'Fill the zone with the larger gap',
  '货品分组': 'Item Grouping', '按销售渠道分为「专属」与「共享」，各库区按组存放。': 'Split into dedicated and shared by sales channel; each zone stores by group.',
  '推荐库区': 'Zone Suggestion', '专属直达对应库区；共享补充至需求缺口更大的库区。': 'Dedicated goes to its own zone; shared fills the zone with the larger demand gap.',
  '就近靠台': 'Nearest Dock', '挂车停靠目标库区最近的月台，缩短场内搬运。': 'Trailers dock at the door nearest the target zone, cutting travel.',
  '分区上架': 'Zoned Put-away', '推荐通道与库位，同一货品集中存放。': 'Suggested aisle and location keep like items together.',
  '各库区在同一账户下管理，可看总量，也可按渠道查看。': 'All zones sit under one account: view total stock or by channel.',

  /* outbound module page */
  '接单到装车一套系统闭环：每一托扫描装车，发运即回传客户。':
    'One system from intake to trailer door: every pallet scanned on, every shipment confirmed.',
  '通过 EDI 或 API 自动接收订单。': 'Orders arrive automatically via EDI or API.',
  '调度': 'Dispatch', '按时段批量下发拣货任务。': 'Picking tasks are released in batches on a schedule.',
  '手持逐个指引库位，整托、整箱、拆零同一流程。': 'The handheld directs every pick: pallet, case or each.',
  '组托与包装': 'Build & Pack', '零售订单组托、缠膜、贴标；小包称重出面单。': 'Retail pallets built, wrapped, labeled; parcels weighed.',
  '月台备货': 'Dock Pre-staging', '按提货预约，提前把整托移到对应月台。': 'Full pallets staged at the door ahead of pickup.',
  '装车发运': 'Load & Ship', '逐托扫描装车，发运即 EDI 945 回传客户。': 'Every pallet scanned on; EDI 945 sent at departure.',
  '40万+': '400K+', '41.6万': '416K', '台': 'units', '车': 'trailers', '个': 'doors',
  '单月出库量': 'Units shipped in a month', '11 月出库量': 'Nov units shipped', '日均外发挂车': 'Outbound trailers a day', '10–11 月外发挂车': 'Oct–Nov outbound trailers', '单日外发峰值': 'Peak outbound day', '月台门': 'Dock doors',
  '实拍 · 大件整托存储与条码库位': 'On-site · Bulky pallet storage & barcode bays',
  '数据：某消费电子客户双子仓 2026 年运营实绩，已向下取整': "Source: 2026 operations at a consumer electronics client's twin-building site, rounded down",
  '数据：某消费电子客户双子仓 WMS 运营记录，2026 年 10–11 月': "Source: twin-building WMS logs for a consumer electronics client, Oct–Nov 2026",

  /* outbound channels */
  '出库 · 接单': 'Outbound · Order Intake',
  '一个仓，三类订单': 'One warehouse. Three order types.',
  '先看谁下单，再看怎样交货。系统按订单类型套用各自的拣货、包装、标签与运输规则。':
    'Who orders, then how it ships. Each order type gets its own picking, packing, labeling and shipping rules.',
  '谁下单': 'Buyer', '怎么进单': 'Intake', '怎么交货': 'Delivery',
  '零售商采购单': 'Retailer Vendor PO', '零售补货': 'Retail Replenishment', '零售商门店与配送中心': 'Retail stores and DCs',
  'EDI · API · 门户 · 文件导入': 'EDI · API · Portal · File import',
  '整车 TL': 'Truckload (TL)', '零担 LTL': 'LTL', '小包': 'Small Parcel', '整车': 'Truckload', '零担': 'LTL',
  '同目的地多张订单可合为一车': 'Orders to one destination consolidated on one truck',
  '按托交承运商提货，提单签收': 'Palletized, picked up by the carrier against a signed BOL',
  '按件打包、贴面单，承运商揽收': 'Packed and labeled per unit, carrier pickup',
  '平台代发': 'Drop-ship', '消费者在电商平台或零售商网店下单，仓库直接发给消费者': 'Consumers order on marketplaces or retailer sites; we ship direct to them',
  '包裹': 'Parcel', '称重贴单，按承运商分拣揽收': 'Weighed, labeled and sorted by carrier for pickup',
  '平台提货': 'Marketplace Pickup', '平台物流上门提货': 'Marketplace carrier picks up on site',
  '大件零担': 'Bulky LTL', '大件按托交零担承运商': 'Bulky items palletized for LTL carriers',
  '单件序列号': 'Serial Tracking',
  '电商': 'E-commerce', '消费者直送': 'Direct to Consumer', '终端消费者；配送服务随单指定，仓库直送到家': 'End consumers; delivery service set per order, shipped direct to the home',
  '标准包裹': 'Standard Parcel', '承运商揽收，送货上门': 'Carrier pickup, doorstep delivery',
  '路边交付': 'Curbside', '大件末端配送，送至门前': 'Bulky, delivered to the curb',
  '入户': 'Room of Choice', '送货入户，搬运到位': 'Carried in and placed',
  '入户安装': 'White Glove', '入户并完成安装': 'Delivered and installed',

  /* order dispatch (slide 8, current + upcoming copy) */
  '出库 · 订单调度': 'Outbound · Smart Order Dispatch', '亮点 · 自动调度': 'Highlight · Auto Dispatch',
  '订单进来，按规则自动成批派发': 'Orders in. Batched and released by rule.',
  '订单进来，系统自动排好每一波拣货': 'Orders in. Every pick wave, planned automatically.',
  '按客户设定筛单规则与放单节奏，系统定时把订单分组建成拣货计划，选好拣货方法，任务直接下发到手持。':
    'Per-client rules and cadence: orders grouped into pick plans, method chosen, tasks sent to handhelds.',
  '调度器按班次定时运行，一轮完成筛单、承诺库存、组波、推荐库位、生成并分派任务。':
    'Runs every shift. One pass filters, commits inventory, builds waves, allocates and assigns tasks.',
  'Scheduler · 定时触发': 'Scheduler · Scheduled Run',
  'Dispatch Setting · 筛单锁库': 'Dispatch Setting · Filter & Commit',
  'Order Plan List · 智能组波': 'Order Plan List · Wave Building',
  'Pick Strategy · 库位推荐': 'Pick Strategy · Allocation',
  'Pick Tasks · 生成任务': 'Pick Tasks · Task Build',
  'Pick Task List · 下发留痕': 'Pick Task List · Release & Log',
  '定时触发': 'Scheduled Run', '调度器按工作日、时段与间隔自动运行，无需人工值守。': 'Runs on its own by workday, time window and interval. No one has to watch it.',
  '也可随时手动调度，或先预演再执行': 'Run manually anytime, or dry-run first', '上一轮未结束，不会重复启动': 'A new run waits until the last one finishes',
  '筛单锁库': 'Filter & Commit', '按客户专属规则筛出待发订单，批量承诺库存。': 'Client-specific rules select orders to release and commit inventory in bulk.',
  '已在计划中的订单自动跳过': 'Orders already planned are skipped', '承诺失败的订单剔除并标记异常，不卡整批': 'Failed commits are pulled and flagged without holding the batch',
  '承诺后可再按规则二次筛选': 'Optional second filter after commit',
  '智能组波': 'Wave Building', '把相似订单编进同一个拣货计划，一起拣更省路。': 'Similar orders go into one pick plan, so pickers walk less.',
  '按商品相似度自动成波': 'Waves built by item similarity', '同品同量的重复订单合并处理': 'Identical orders (same item and quantity) handled together',
  '每个计划的订单数可设上下限': 'Min and max orders per plan',
  '库位推荐': 'Allocation', '逐行推荐拣货库位与托盘，遵循先进先出或效期规则。': 'A pick location and pallet for every line, following FIFO or FEFO rules.',
  '整托、整箱、拆零逐级匹配': 'Matches pallet, then case, then each', '可限定拣货区域，同区库存优先': 'Pick zones can be restricted; same-zone stock first',
  '拣货位不足时自动生成补货任务': 'Replenishment tasks created when pick faces run short',
  '生成任务': 'Task Build', '按拣货方法拆成拣货任务，并自动分派到人。': 'Split into pick tasks by pick method and assigned automatically.',
  '单件单与多件单可分别设置拣货方式': 'Separate pick methods for single- and multi-unit orders', '每个任务的订单数可设上限': 'Max orders per task',
  '按库区或默认人员自动分派': 'Auto-assigned by zone or default user',
  '下发留痕': 'Release & Log', '任务直达手持开始拣货，每一轮调度都可追溯。': 'Tasks land on handhelds ready to pick; every run is traceable.',
  '可只自动释放需拆托的任务，整托随装车下发': 'Optionally auto-release only break-pallet tasks; full pallets release at loading',
  '每一轮调度写入日志': 'Every run is logged', '拣货全部完成后可自动关单': 'Orders can auto-close once picking completes',

  /* B2B retail process */
  '出库 · 零售补货': 'Outbound · Retail Replenishment',
  '零售补货：从接单到发货确认': 'Retail replenishment: order to ship confirm',
  '整托或整箱为主，按零售商标准贴标与预约；整车、零担、小包三种方式交货，同目的地零担单可合为一车。':
    'Pallets and cases to retailer specs. Ships TL, LTL or parcel; LTL to one destination rides one truck.',
  '接单': 'Order Intake', '零售商订单经品牌方系统下发。': "Retailer orders flow in from the brand's system.",
  'EDI、API、门户或文件导入': 'EDI, API, portal or file import', '下单即承诺库存，失败单标异常': 'Inventory committed on receipt; failures flagged',
  '合车约车': 'Consolidate & Route', '同目的地零担单合车，按零售商要求预约提货。': 'LTL orders to one destination are consolidated; pickup booked per retailer requirements.',
  '一张装车单可关联多张订单': 'One load can carry multiple orders',
  '按规则定时建拣货计划。': 'Pick plans built on a rule-based schedule.', '整托可出与需拆托的单分开': 'Full-pallet and break-pallet orders kept apart',
  '任务自动分派到手持': 'Tasks auto-assigned to handhelds',
  '按预约锁库，整托提前移至月台备货区。': 'Inventory locked by appointment; full pallets moved to dock staging ahead of time.',
  '拣货组托': 'Pick & Build', '系统按托盘规格推荐整托拣货。': 'Full-pallet picks suggested by pallet configuration.',
  '扫描库位与 LP，数量逐项确认': 'Scan location and LP, confirm each quantity', '不足一托按件拣出，现场打印 LP': 'Partial pallets picked by unit, LP printed on the spot',
  '合规贴标': 'Compliance Labels', '按零售商模板打印箱标、托盘标与装箱单。': 'Carton labels, pallet labels and packing lists printed from retailer templates.',
  '混 SKU 托盘：拣货、打标、装车三处拦截': 'Mixed-SKU pallets blocked at pick, label and load',
  '扫描装车': 'Scan to Load', '扫描月台、检查车辆后逐托扫描装车。': 'Scan the door, inspect the trailer, then scan each pallet on.',
  '车厢内壁与地板逐项检查': 'Trailer walls and floor inspected', '一车可装多张订单': 'Multiple orders per trailer',
  '未贴标托盘不能装车、不能关单': "Unlabeled pallets can't be loaded or closed out",
  '封车签单': 'Seal & BOL', '录入封条号，司机在手持上签署主提单。': 'Seal number recorded; the driver signs the master BOL on the handheld.',
  '封条、车辆与点数单拍照留档': 'Seal, trailer and count sheet photographed',
  '离场回传': 'Ship Confirm', '门岗放行，发货确认回传客户。': 'Released at the gate; ship confirmation sent to the client.',
  '实发数量、托盘 SSCC 与提单号': 'Shipped quantities, pallet SSCCs and BOL number',
  '三种交货方式': 'Three ship modes',

  /* pre-staging */
  '亮点 · 按约备货': 'Highlight · Pre-staging',
  '前一晚备好，提货时整托直装': 'Staged the night before. Loaded as full pallets.',
  '按提货预约批量锁单，整托提前移至月台备货区；提货当天整托直送装车，零散订单组托贴标。':
    'Staged overnight by pickup appointment. Full pallets load direct; partials are built and labeled.',
  'Pick Task List · 整托任务': 'Pick Task List · Full-pallet tasks', 'Pick · 扫 LP 整托拣出': 'Pick · Scan LP, pick full pallet',
  'Load · 整托直接装车': 'Load · Straight onto the truck', 'Pick Mode · 现场打印 LP': 'Pick Mode · Print LP on the spot',
  '前一晚锁单': 'Commit by Appointment', '按提货预约，批量锁定次日订单库存。': "Next-day orders' inventory locked in bulk by pickup appointment.",
  '提前移库': 'Move to Staging', '按缺口一键生成移库任务，整托移至月台备货区。': 'One click creates move tasks for the shortfall; full pallets go to dock staging.',
  '整托直送': 'Full Pallet to Load', '与托盘模板一致的整托不拆托，直送月台装车。': 'Pallets that match the pallet template stay intact and go straight to the dock.',
  '零散组托': 'Build & Label', '不足一托的订单按件拣出，组托、缠膜、贴零售标签。': 'Partial orders are picked by unit, palletized, wrapped and retailer-labeled.',
  '月台备货区': 'Dock Staging', '组托区': 'Pallet Build', '备货区': 'Staging',

  /* retail compliance */
  '出库 · 贴标装车': 'Outbound · Labeling & Loading', '亮点 · 零售合规': 'Highlight · Retail Compliance',
  '标签对、托盘对、ASN 对得上': 'Right label. Right pallet. Matching ASN.',
  'WMS 按货主配置校验托盘和打印 UCC 标签，并可在发运确认中回传托盘 SSCC。':
    'WMS follows the customer’s rules for pallet checks and UCC labels, and can include pallet SSCCs in the ship confirmation.',
  'Load · 混 SKU 托盘被拦下': 'Load · Mixed-SKU pallet blocked', 'Pallet UCC · 零售商模板': 'Pallet UCC · Retailer template',
  'Load · 逐托扫描装车': 'Load · Scan each pallet on',
  '混 SKU 托盘校验': 'Mixed-SKU Pallet Check',
  '货主可在拣货、打印托盘 UCC 标签或装车时启用混 SKU 拦截。': 'Customers can enable this check at picking, UCC pallet label printing, or loading.',
  'UCC 托盘标签': 'UCC Pallet Labels',
  'WMS 按订单匹配已配置的模板，打印带 SSCC 条码的托盘标签。': 'WMS matches the order to a configured template and prints pallet labels with SSCC barcodes.',
  '扫托装车': 'Scan to Load',
  '扫描托盘编号时，WMS 核对托盘库存是否属于装车任务中的订单。': 'WMS checks the scanned pallet against the orders in the loading task.',
  '开启 SSCC 回传后，发运确认可包含托盘标签上的 SSCC。': 'When configured, the ship confirmation can include the SSCCs from pallet labels.',

  /* truckload modes */
  '整车装车模式': 'Live Load & Preload',
  '两种模式都用同一套装车任务逐托扫码，并保留提单记录。发运确认的时点随交接方式而定。':
    'Both modes use the same load task to scan each pallet and keep the bill of lading. The handoff determines when WMS confirms shipment.',
  '司机到场等装车': 'The driver waits at the dock while the warehouse loads the trailer',
  '预约靠台': 'Dock appointment', '按预约到场，车厢靠台后开始装车任务。': 'Arrives for the appointment; loading starts once the trailer is at the dock.',
  '装车员': 'Loader', '逐托扫码': 'Scan to load', '逐托扫码，确认托盘装入指定车厢。': 'Scans each pallet onto the assigned trailer.',
  '签署提单': 'Sign the BOL', '装车完成后签署提单（BOL）。': 'Signs the bill of lading (BOL) after loading.',
  '关闭任务': 'Close the task', '所有装车单签齐后关闭任务。': 'Closes the task once every load is signed.',
  '关任务即发运': 'Ship at task close', '确认发运，并发送已签提单。': 'Confirms shipment and sends the signed BOL.',
  '仓库先装好车厢，承运商按约提车': 'The warehouse loads the trailer before the carrier arrives for pickup',
  '空车厢先到位': 'Stage the empty trailer', '仓库': 'Warehouse', '空车厢提前靠台，创建预装任务。': 'Creates a preload task once the empty trailer is at the dock.',
  '提前扫码装车': 'Load ahead', '逐托扫码装车；提单留到提车时由司机签署。': 'Scans each pallet on; the driver signs the BOL at pickup.',
  '标记已预装': 'Mark as preloaded', '先关闭任务，此时不确认发运。': 'Closes the task; shipment is not confirmed yet.',
  '场站系统': 'Yard system', '把车厢标为已预装。': 'Marks the trailer as preloaded.',
  '承运商挂车': 'Carrier pickup', '按 Pickup Preload 预约到场挂车。': 'Hooks up the trailer at the Pickup Preload appointment.',
  '提车时确认发运': 'Ship at pickup', '司机签字后确认发运。': 'Confirms shipment once the driver signs.',
  '出园触发': 'Gate-out trigger', '接入场站系统时，车厢出园也可触发。': 'With the yard system connected, the trailer leaving the yard can also trigger it.',

  /* B2C drop-ship process */
  '出库 · 平台代发': 'Outbound · Drop-ship',
  '平台代发：从下单到包裹出库': 'Drop-ship: order to parcel out the door',
  '消费者在电商平台或零售商网店下单，仓库直接发给消费者；包裹、平台物流提货与大件零担随订单而定。':
    'Marketplace and retailer-site orders, shipped direct: parcel, marketplace pickup or bulky LTL.',
  '电商平台与零售商网店订单经 EDI / API 下发。': 'Marketplace and retailer web orders arrive via EDI / API.',
  '服务等级随单带入': 'Service level comes with the order', '按承运商与配送服务设截单时间': 'Cutoff times by carrier and service',
  '预先比价': 'Pre-rating', '拣货前按服务等级比价，最低价写回订单。': 'Rate-shopped by service level before picking; lowest rate written back to the order.',
  '截单前定时放单。': 'Scheduled release ahead of cutoff.', '单件单走波次拣货': 'Single-unit orders wave-picked', '多件单按单拣货': 'Multi-unit orders picked by order',
  '拣货': 'Pick', '手持按建议库位拣货，扫码确认。': 'Pick from suggested locations on the handheld; scan to confirm.',
  '可拣入周转车或现场打印 LP': 'Pick to tote cart or print LP on the spot',
  '包裹台复核': 'Pack & Verify', '扫码复核装箱。': 'Scan-verified at pack.',
  '需要时逐件采集序列号': 'Serials captured per unit when required', '装箱单可显示序列号': 'Serials can print on the packing list',
  '称重贴单': 'Weigh & Label', '称重即打印面单。': 'Label prints on weigh.', '追踪号写回订单': 'Tracking number written back to the order',
  '交接发运': 'Handover', '包裹按承运商分拣揽收。': 'Parcels sorted by carrier for pickup.', '大件按托走零担': 'Bulky items ship LTL on pallets',
  '发运回传': 'Ship Confirm', '发运状态与追踪号回传平台或零售商。': 'Ship status and tracking sent back to the marketplace or retailer.',
  '包裹 · 平台物流提货 · 大件零担': 'Parcel · Marketplace pickup · Bulky LTL',

  /* DTC process */
  '出库 · 消费者直送': 'Outbound · Direct to Consumer',
  'DTC：按配送服务，一路送到消费者手中': 'DTC: delivered to the consumer, service by service',
  '订单经 OMS 实时进仓，配送服务随单带入；系统按服务选定发运方式，直送到家。':
    'OMS orders arrive in real time with a delivery service that sets the ship method, all the way home.',
  '订单经 OMS 实时进仓，配送服务随单带入；系统按服务决定发运方式，标准包裹交承运商，大件走末端配送。':
    'OMS orders arrive with a delivery service: standard parcels go to the carrier, bulky items to final mile.',
  '订单经 OMS 实时下发。': 'Orders flow in from the OMS in real time.', '配送服务随单带入': 'Delivery service comes with the order',
  '服务映射': 'Service Mapping', '按配送服务与是否超大件，确定发运方式与末端服务。': 'Delivery service and oversize status set the ship method and final-mile service.',
  '单件单与多件单分开拣': 'Single- and multi-unit orders picked separately',
  '标准包裹在拣货前比价，最低价写回订单。': 'Standard parcels are rate-shopped before picking; lowest rate written back.',
  '按商品逐件采集序列号': 'Serials captured per unit, by item', '标准包裹称重即打面单。': 'Standard parcels: label prints on weigh.',
  '大件按末端服务贴标': 'Bulky items labeled per final-mile service', '标准包裹交承运商揽收。': 'Standard parcels handed to the carrier.',
  '大件交末端配送：路边、入户或安装': 'Bulky to final mile: curbside, room of choice or white glove',
  '状态回传': 'Status Update', '发运状态与追踪号经 OMS 实时回传。': 'Ship status and tracking sent back via OMS in real time.',
  '发运状态与追踪号经 OMS 回传商城。': 'Ship status and tracking sent back via OMS.',
  '四种交付服务': 'Four delivery services',

  /* Detailed process maps */
  '预约与入库单随车关联。收货关单后，托盘可上架或从月台越库直发。': 'The booking links the arriving trailer to its receipt. After closeout, pallets go to storage or cross-dock from the door.',
  '仓库按提货预约备货，按零售商要求复核标签，再交给整车、零担或小包承运商。': 'The warehouse stages by pickup slot and verifies retailer labels before handing off to a TL, LTL or parcel carrier.',
  '配送服务随订单下发。小包交快递承运商，大件按订单要求交给末端配送团队。': 'Delivery service comes with the order. Parcels go to parcel carriers and bulky items to the final-mile team.',
  '客户': 'Client', '其他入口': 'Other channels', '甩挂': 'Drop trailer', '直送': 'Live unload',
  '门岗': 'Gate staff', '交接': 'Handoff', '场院人员': 'Yard staff', '盘场': 'Yard check',
  '卸空后': 'Once empty', '收货员': 'Receiver', '收货作业': 'Receiving', '核对一致': 'If matched', '手持': 'Handheld',
  '柜号或封条不符': 'Container or seal mismatch', '多货、少货或破损': 'Overage, shortage or damage',
  '设置托盘 LP': 'Pallet LP Setup', '按需登记': 'Optional', '关单与收货回传': 'Receipt Confirmation',
  '上架或越库': 'Put-away or Cross-dock', '常规上架': 'Put-away', '入库去向': 'Inbound Outcomes',
  '上架库存': 'Stored stock', '越库托盘': 'Cross-docked pallets',
  '经 EDI 943 或 API 发送柜号、货品、预期数量与预计到达时间。': 'Sends container ID, items, expected quantities and ETA via EDI 943 or API.',
  '仓库也可从门户录入或导入文件。': 'Warehouse staff can also enter a receipt in the portal or import a file.',
  '建入库单，供预约、门岗和收货关联。': 'Creates the inbound receipt for booking, gate-in and receiving.',
  '选择到场时段，关联预约与入库单。': 'Books an arrival slot against the receipt.',
  '司机留下挂车，等仓库安排靠台。': 'Driver drops the trailer for later docking.',
  '司机随车等候，按指派靠台。': 'Driver stays with the trailer and docks as directed.',
  '核对预约，登记司机、车牌、柜号和封条，现场拍照。': 'Checks the booking, logs the driver, plate, container and seal, and takes photos.',
  '把进场记录关联到入库单，分配场位或月台。': 'Links gate-in to the receipt and assigns a yard spot or door.',
  '司机按指派停到场位或月台。': 'Driver parks in the assigned spot or door.',
  '在 YMS 查看挂车位置，按作业安排调车靠台。': 'Uses YMS trailer locations to coordinate moves to the dock.',
  '每天核对车位占用和挂车满空状态。': 'Check occupied spots and loaded or empty trailers each day.',
  '更新为空柜，通知承运商提柜。': 'Mark the container empty and notify the carrier for pickup.',
  '从手持打开收货任务，扫描月台，核对柜号与封条。': 'Opens the receiving task, scans the door and verifies the container ID and seal.',
  '开柜，开始卸货。': 'Open the container and start unloading.',
  '拍照留证，立即通知客户。': 'Take photos and notify the client immediately.',
  '按任务逐项卸货，核对货品和预期数量。': 'Unloads line by line and checks items and expected quantities.',
  '记录实收数量，供入库单关单核对。': 'Records actual counts for receipt closeout.',
  '报告数量差异。破损拍照并提交书面报告。': 'Report quantity differences. Photograph and document damage.',
  '逐托生成唯一 LP（托盘识别码），打印并贴标。': 'Creates a unique license plate (LP) for each pallet, prints it and applies it.',
  '将 LP 与货品、实收数量和入库单绑定。': 'Links the LP to the item, actual count and receipt.',
  '记录托盘号和托盘规格。': 'Record the pallet ID and type.',
  '核对实收数量和 LP 明细，确认收货并关闭入库单。': 'Verifies actual counts and LP details, then closes the receipt.',
  '关单后经 EDI 944 将收货结果回传客户。': 'Sends receipt confirmation to the client via EDI 944 after closeout.',
  '已收托盘可分配，等待上架或越库。': 'Received pallets are available for allocation pending put-away or cross-dock.',
  'WMS 按渠道推荐库区与库位。仓内人员扫描 LP 和库位确认。': 'WMS suggests a zone and location by channel. Staff scan the LP and location to confirm.',
  '符合待发订单要求的托盘可从月台分配，送出库备货区或直装。': 'Allocate eligible pallets at the dock. Move them to outbound staging or load them directly.',
  '按库区、库位和 LP 查询库存，供后续拣货。': 'Look up stock for later picking by zone, location or LP.',
  '沿关联出库单继续贴标、装车和发运。': 'Label, load and ship against the linked outbound order.',

  '接单与库存承诺': 'Order & Inventory Commit', '品牌方': 'Brand', '库存承诺失败': 'If inventory cannot be reserved',
  '调度员': 'Planner', '预约': 'Booking', '组波与派工': 'Wave & Dispatch', '调度器': 'Scheduler', '派工': 'Task assignment',
  '拣货位库存不足': 'Pick face short', '叉车员': 'Forklift operator', '拣货员': 'Picker', '拆托': 'Partial pallet',
  '找不到货': 'Missing stock', '合规贴标与复核': 'Label & Verify', '打标员': 'Labeling staff', '托盘标': 'Pallet label',
  '开启混 SKU 检查时': 'Mixed-SKU rule', '装车或小包交接': 'Load or Hand Off Parcels',
  '整车与零担': 'TL and LTL', '逐托登记': 'Scan each pallet', '小包分流': 'Parcel route',
  '要求先打标签时': 'If label required', '司机': 'Driver', '签收记录': 'Signed record',
  '离场与发运回传': 'Ship Confirmation', '按需代发': 'Optional ASN',
  '经 EDI 940、API、门户或文件下发出库指令。': 'Sends the ship order via EDI 940, API, portal or file.',
  '建出库单，记录零售商、PO、目的地和订单明细。': 'Creates the outbound order with the retailer, PO, destination and lines.',
  '标记异常，其他订单仍可组波。': 'Flags the order and continues waving the others.',
  '按目的地合并可同运的零担单，关联到同一装车单。': 'Combines eligible LTL orders for the same destination on one load.',
  '按零售商要求确认承运商和提货窗口。': 'Confirm the carrier and pickup window to meet retailer requirements.',
  '仓库按提货预约组织备货。': 'Warehouse staff stage stock by pickup appointment.',
  '按时段筛单并组波，按先进先出或效期规则推荐库位、托盘。': 'Builds waves on schedule. Suggests locations and pallets by FIFO or expiry.',
  '分开整托与拆托任务，按库区或指定人员分派到手持。': 'Sends full- and partial-pallet tasks to handhelds by zone or worker.',
  '可自动生成补货任务。': 'WMS can create a replenishment task.',
  '按次日提货时段批量锁库，按备货缺口建移库任务。': 'Reserves stock by next-day pickup slot and creates moves for staging shortfalls.',
  '将整托移到月台备货区，等提货。': 'Moves full pallets to dock staging for pickup.',
  '符合托盘规格的整托在提货时送去装车。': 'Send pallets that match the required configuration straight to loading.',
  '按手持指定库位扫货位及 LP 或箱号，逐项确认实拣数量。': 'Follows the handheld, scans the location and LP or carton, then confirms each count.',
  '按件拣出，组托后打印新 LP。完成后在手持确认。': 'Picks units, builds a pallet, prints a new LP and confirms on the handheld.',
  '报调度和库存人员核查，记录实拣数量。': 'Report to planning and inventory staff. Record the actual count.',
  '按零售商模板打印箱标、托盘标或装箱单。': 'Prints carton or pallet labels and packing lists from retailer templates.',
  '用品牌方 GS1 前缀生成 SSCC，复核标签与订单一致。': 'Uses the brand’s GS1 prefix for SSCC. Match the label to the order.',
  '拣货、打标和装车都会拦下混 SKU 托盘。': 'If on, blocks mixed pallets at pick, label and load.',
  '装车员先扫月台，检查车厢内壁和地板。': 'Loader scans the door and checks trailer walls and floor.',
  '扫 LP，确认托盘属于当前装车单，再登记已装。': 'Verify the LP against the load. Record it as loaded.',
  '打包贴面单后，直接交包裹承运商揽收。': 'Pack, label and hand off to the parcel carrier.',
  '缺标签的货须补标后才能装车或关单。': 'Apply missing labels before loading or closing.',
  '装车员录入封条号，拍照留存封条、车辆与点数单。': 'Loader enters the seal number and photographs the seal, trailer and count sheet.',
  '在手持上签署主提单（BOL）。': 'Signs the master bill of lading (BOL) on the handheld.',
  '把已签主提单留在装车单下，供发运核对。': 'Keep the signed BOL with the load for shipment verification.',
  '登记车辆离场。': 'Records the trailer departure.',
  '经 EDI 945 回传发运确认，可带实发数量、托盘 SSCC 和提单号。': 'Sends EDI 945. It can include shipped counts, pallet SSCCs and the BOL number.',
  '仓库可用同一批 SSCC 生成零售商 ASN（EDI 856）。': 'The warehouse can generate the retailer’s ASN (EDI 856) using the same SSCCs.',
  '按装车单发车，同目的地多单可合车。': 'Dispatch by load. Orders for one destination can share a truck.',
  '按托交接，承运商签收提单。': 'Hand off pallets and obtain the carrier’s BOL signature.',
  '按件交接，凭面单追踪包裹。': 'Hand off individual parcels and track them by label.',

  '接收消费者订单': 'Order Intake', '订单服务': 'Service details', '确定发运路线': 'Select Ship Method',
  '大件配送': 'Bulky delivery', '单件单': 'Single-unit orders', '多件单': 'Multi-unit orders',
  '适用订单': 'Eligible orders', '定时比价': 'Scheduled rating', '需多包或估算不了': 'Multi-parcel or no estimate',
  '扫码拣货': 'Scan to Pick', '拣货去向': 'Pick destination', '复核与包装': 'Verify & Pack', '打包员': 'Packer',
  '已选承运服务': 'Carrier service set', '待比价小包': 'Parcel still needs rates', '大件': 'Bulky items',
  '实时下发订单，携带商品、数量、收货地址和配送服务。': 'Sends items, quantities, ship-to address and delivery service in real time.',
  '建出库单，保留订单要求的服务供后续发运。': 'Creates the ship order with the requested service.',
  '小包可带服务等级，大件可带路边、入户或安装要求。': 'Parcels carry a service level. Bulky orders can specify curbside, in-home or installation.',
  '根据订单指定的服务和货品规格，区分包裹与大件。': 'Routes orders to parcel or bulky shipping by requested service and item specs.',
  '按服务等级选对应的承运服务。': 'Match the service level to an eligible carrier service.',
  '保留订单要求的末端服务，供交接时核对。': 'Keep the requested final-mile service for handoff.',
  '按班次和承运商截单时间筛选订单，生成拣货任务。': 'Selects orders by shift and carrier cutoff and creates pick tasks.',
  '可合入同一波次拣货。': 'Can be picked together in a wave.',
  '可按单分开拣，任务发至手持。': 'Can be picked by order. Tasks go to handhelds.',
  '已启用预先比价、可估成一个包裹的小包订单。': 'Orders that fit one parcel when pre-rating is enabled.',
  '按原箱或推荐纸箱估算尺寸重量，取允许账号内的最低有效报价并写回。': 'Estimate size and weight from the original or suggested box. Save the carrier and service at the lowest approved rate.',
  '转打包台按实物实时比价。': 'Get live rates at the pack station.',
  '在手持查看建议库位和数量，扫描库位及 LP 或箱号。': 'Uses the suggested location and quantity, then scans the location and LP or carton.',
  '按任务拣入周转容器，或在现场打印 LP。': 'Pick into a tote or print an LP at the point of pick.',
  '确认实拣数量，将货品送到对应复核点。': 'Confirm picked counts and send goods to the assigned verification point.',
  '扫订单和货品，核对 SKU 和数量，再用原箱或外箱包装。': 'Scans the order and items to verify SKU and quantity, then packs in the original carton or an outer box.',
  '按商品配置逐件扫描。装箱单可带序列号。': 'Scan per unit when configured. The packing list can include serial numbers.',
  '小包称重后按实测数据购买并打印面单。': 'Weigh the parcel, then buy and print the label using actual package data.',
  '打包台用实测数据比价，选定服务再出单。': 'Compare rates with actual measurements, select a service and print the label.',
  '按末端配送要求贴标。': 'Label to final-mile requirements.',
  '按承运商分拣，交包裹承运商揽收。': 'Sort by carrier for pickup.',
  '按单交给末端配送，随货交接路边、入户或安装要求。': 'Hand off by order with curbside, in-home or installation instructions.',
  '记录发运状态及可用的追踪号。': 'Records ship status and available tracking numbers.',
  '确认发运后将状态与追踪号回传 OMS。': 'Returns ship status and tracking numbers to the OMS after shipping.',
  '将物流进度带回商城，供订单查询。': 'Updates order tracking in the storefront.',
  '承运商送货上门。': 'Carrier delivers to the door.',
  '末端团队送至约定的路边交付点。': 'Final-mile crew delivers to the agreed curbside location.',
  '末端团队将货物搬入室内。': 'Final-mile crew carries the item inside.',
  '搬运入户后，按订单要求完成安装。': 'Crew delivers inside and installs as ordered.',

  /* parcel pre-rate */
  '出库 · 承运与面单': 'Outbound · Small Parcel Shipping', '亮点 · 预先比价': 'Highlight · Pre-rating',
  '拣货之前，运费已比好': 'Rate-shopped before the pick.',
  '小包订单只需带服务等级，系统在品牌允许的承运商与账号内自动选最低价，打包台不再等报价。':
    'Orders carry only a service level; the lowest approved rate is set up front, so packing never waits.',
  '小包订单': 'Parcel Order', '服务等级': 'Service Level', '标准': 'Standard', '2-Days 标准': '2-Days Standard', '承运商': 'Carrier', '由系统选定': 'System-selected',
  '多承运商比价': 'Multi-carrier rate shop', '承运商 A': 'Carrier A', '承运商 B': 'Carrier B', '承运商 C': 'Carrier C',
  '账号 1': 'Acct 1', '账号 2': 'Acct 2', 'S2ND · 协议': 'S2ND · Contract', 'ST_2DAYS · 自有': 'ST_2DAYS · Own Acct', '2Day · 自有': '2Day · Own Acct',
  '已对接主流承运商': 'Integrated Carriers',
  '现场实拍 · 打包台 AI 核验': 'On-site · Pack Station AI Check',
  '播放打包台 AI 核验视频': 'Play Pack Station AI Check video',
  '视频加载失败，请关闭后重试。': 'The video could not load. Close the player and try again.',
  '工位视觉监控实时核验贴标与封箱规范，保障包裹出库作业一致性。': 'Overhead vision verifies labeling and taping standards at the pack bench in real time.', '最低': 'Best', '最低价写回订单': 'Lowest rate written to the order',
  '订单只带服务等级，无需逐单指定承运商。': 'The order specifies a delivery service level. The system selects the carrier.',
  '估算包裹': 'Parcel Estimate', '按原箱或推荐纸箱，预估包裹尺寸与重量。': 'Estimate the parcel size and weight using the original or suggested carton.',
  '比价写回': 'Rate & Assign', '在允许的承运商与账号间比价，最低价自动写回订单。': 'Compare approved carriers and accounts, then save the lowest eligible rate to the order.',
  '称重出单': 'Weigh & Label', '称重即打印面单；无法预估的订单，在工位实时比价。': 'Buy and print the label after weighing. Rate orders without an estimate at the pack station.',

  /* network */
  '库存 · 仓网布局': 'Inventory · Multi-DC Inventory Balance', '亮点 · 多仓网络库存': 'Highlight · Multi-DC Inventory',
  '库存放在离需求最近的地方': 'Inventory, closest to demand.',
  '基于真实订单设计仓网、按区域配置库存，并为每张订单选择最合适的发货仓。':
    'Design the network from real orders, position stock by region, and ship every order from the best-fit DC.',
  '洛杉矶': 'Los Angeles', '达拉斯': 'Dallas', '芝加哥': 'Chicago', '亚特兰大': 'Atlanta', '新泽西': 'New Jersey', '佛罗里达': 'Florida',
  '仿真方案': 'Scenario', '单仓': 'Single DC', '多仓': 'Multi-DC', '仓 + 末端网点': 'DC + Final-mile Hubs',
  '区域备货 · 达拉斯': 'Regional Stock · Dallas', 'A 类': 'Class A', 'B 类': 'Class B', 'C 类': 'Class C',
  '周转偏低时提示调拨': 'Transfer prompt on low turns',
  '订单 · 佛罗里达': 'Order · Florida', '发货仓': 'Ship from', '就近有货 · 整单发出': 'In stock nearby · Ships complete',
  '仿真仓网': 'Multi-DC Inventory Balance', '用真实订单回放候选仓网：单仓、多仓，或仓加末端网点。': 'Replay real orders against candidate networks: single DC, multi-DC, or DCs plus final-mile hubs.',
  '按区域备货': 'Regional Stocking', '按区域需求设定各仓库存，结合 ABC 分类与周转提示调拨。': 'Stock each DC to regional demand, with transfer prompts from ABC class and turns.',
  '订单智能分仓': 'Order Routing', '按邮编服务区与实时库存选仓，尽量整单发出。': 'The DC is chosen by ZIP service area and live inventory, shipping complete wherever possible.',

  /* inventory accuracy */
  '库存 · 循环盘点': 'Inventory · Cycle Count', '亮点 · 库存精准': 'Highlight · Inventory Accuracy',
  '每一件，数得清、追得到': 'Every unit. Counted. Traceable.',
  '按库位循环盘点，账实比对后才调整库存；需要序列号管理的货品，出库按 LP 逐件采集，随单可查。':
    'Cycle counts by location, adjusted only after reconciliation; serials captured per LP, traceable by order.',
  '发运暂存': 'Ship Staging', '盘点任务': 'Count Task', '扫描库位': 'Scan location', '扫描商品': 'Scan item',
  '录入数量': 'Enter quantity', '确认托盘': 'Confirm pallet', '空库位 · 已上报': 'Empty location · Reported',
  '账实比对': 'Reconcile', '账面': 'System', '实盘': 'Counted', '一致': 'Match',
  '一致不动库存 · 差异复核后调整': 'Match: no change · Variance: recount, then adjust',
  'Pending Tasks · 任务直达手持': 'Pending Tasks · Straight to the handheld', 'Count · 扫商品、录数量、确认 LP': 'Count · Scan item, enter qty, confirm LP',
  'Count Ticket · 账实一致，不调库存': 'Count Ticket · Matched, no adjustment', 'LP SN Collection · 扫 LP、逐件扫序列号': 'LP SN Collection · Scan the LP, then each serial',
  'Order · Shipping SN 随单可查': 'Order · Shipping SN on the order',
  '单件追溯': 'Serial Tracking', '序列号': 'Serial #', '逐件扫码': 'Scanned per unit', '绑定': 'Linked to',
  '托盘 LP': 'Pallet LP', '发运确认': 'Ship confirm', '随单带回': 'Returned per order',
  '建单派发': 'Count Tasks', '按商品或库位建盘点单，任务直达手持终端。': 'Counts created by item or location; tasks go straight to handhelds.',
  '扫码实盘': 'Scan to Count', '依次扫库位、商品、数量与托盘；空库位一键上报。': 'Scan location, item, quantity and pallet; report an empty location in one tap.',
  '与账面逐位比对：一致不动库存，差异复核后调整。': 'Checked against the books location by location: matches stay put, variances are recounted before adjustment.',
  '序列号采集': 'Serial Capture', '按商品开启出库序列号采集；手持扫 LP 带出商品与应采数量，逐件扫码，采满提交。': 'Turned on per item. Scan the LP on the handheld to bring up the item and serial count, scan each unit, submit when complete.',
  '序列号按订单、LP 与商品落库，订单详情直接可见，也可按订单或序列号查询导出。': 'Serials are stored by order, LP and item: visible on the order, searchable by order or serial, and exportable.',

  /* yard */
  '场院 · 进场到离场': 'Yard · Gate In to Gate Out',
  '从预约到离场，场院全程可视可控': 'Appointment to gate-out, the whole yard in view',
  '车辆到场前完成预约预检，到场后由 AI 辅助核验，场位和月台安排与仓内收发货同步。':
    'Pre-check before arrival, verify with AI at the gate and sync yard and dock assignments with WMS.',
  '车位': 'Spots', '可用': 'Open', '占用': 'Occupied', '预留': 'Reserved', '停用': 'Inactive',
  '预约预检': 'Appointment Pre-check',
  '承运商预约后，YMS 生成预检单，并将预检信息通过短信发给司机。': 'When the carrier books a slot, YMS creates a pre-check and texts the details to the driver.',
  '进场核验': 'Gate Check-in',
  'AI 辅助核验预约、司机证件与车辆设备，门岗登记车辆进场。': 'AI helps verify appointments, driver credentials and equipment at check-in.',
  '场位与月台': 'Yard Spots and Dock Doors',
  'YMS 分配车位与月台，并与 WMS 同步收发货作业。': 'YMS assigns yard spots and dock doors and syncs receiving and shipping with WMS.',
  'AI 门岗与图像识别': 'AI Gate and Image Recognition',
  '门岗摄像头记录现场，工作人员也可以用 iOS App 拍照读取登记信息。': 'Gate cameras capture vehicle events. Staff can also scan check-in details with the iOS app.',
  '摄像头抓拍': 'Camera Capture',
  '车辆经过门岗时，AI 摄像头抓拍并记录车辆事件。': 'AI cameras capture and log vehicle events as trucks pass the gate.',
  '手机拍照填单': 'Mobile OCR',
  'iOS App 从照片读取车牌、柜号、提单号和 USDOT/MC，自动填入登记表。': 'The iOS app reads plates, container IDs, BOL numbers and USDOT/MC from photos and fills in the check-in form.',
  '离线识别': 'Offline Recognition',
  '场院信号弱时，手机仍可识别文字，恢复联网后自动同步。': 'Text recognition works offline and syncs automatically when the phone reconnects.',
  '远程值守与场内调度': 'Remote Gate and Yard Dispatch',
  '门岗异常由远程人员处理，车辆入场后按作业规则安排车位或月台。': 'Remote staff handle gate exceptions. YMS assigns yard spots or dock doors by rule.',
  'AI 核验与远程接管': 'AI Verification and Remote Support',
  '门岗中心自动核验预约、证件与设备。遇到异常，由远程人员接手。': 'The gate center checks appointments, credentials and equipment automatically. Remote staff handle exceptions.',
  '规则派位': 'Spot Assignment',
  '按客户、承运商及装卸规则分配专属或共享月台与车位，分配结果在场院图上可查。':
    'YMS assigns dedicated or shared doors and spots by customer, carrier and loading rules. The yard map shows each assignment.',
  '调车、盘场与离场': 'Moves, Yard Checks and Gate-out',
  '场院人员用手机执行调车、盘场和离场登记，进出场记录可回查。': 'Yard staff handle moves, yard checks and checkout on mobile. Gate-in and gate-out records stay available.',
  '手机调车与盘场': 'Mobile Moves and Yard Checks',
  '场院人员在手机上执行调车，并核对挂车和车位。': 'Yard staff use their phones to carry out moves and verify trailers and yard spots.',
  'YMS 场位看板': 'YMS Yard Status',
  'YMS 场位看板，按区域显示各车位状态': 'YMS yard status board showing each spot by zone',
  '门岗抓拍与 OCR': 'Gate Camera Capture and OCR', '识别框标出车头与挂车上的文字。': 'Detection boxes mark text on the tractor and trailer.',
  '夜间 AI 摄像头': 'AI Camera at Night', '记录车辆进入检测区的事件。': 'Logs vehicle entry into the detection zone.',
  '门岗抓拍的车头与挂车，红框标出 OCR 识别区域': 'Gate camera image of a tractor and trailer with red OCR detection boxes',
  '夜间门岗摄像头拍到挂车进入检测区': 'Nighttime gate camera image of a trailer entering the detection zone',

  /* returns details (item RMS) */
  'RMA 先行授权，到货扫码匹配；每件退货绑定 Traveler ID，筛查定级后维修或回库，重新上架可售。': 'RMAs are authorized up front and matched on arrival. Every unit is tracked by Traveler ID until restocked.',
  '收货与筛查': 'Receiving & Screening',
  '扫运单即定位退货单，同一屏完成包装、商品、序列号与处置登记，按筛查结果分拣到 LP。': 'Scan the tracking number to find the return, record every check on one screen, then sort to an LP by result.',
  'RMS 外观筛查页面：运单号、退货单定位、包装与商品状态、处置和分拣': 'RMS Visual Screening screen: tracking, return lookup, package and item condition, disposition and sorting',
  'RMS 外观筛查': 'RMS Visual Screening',
  '运单号加 RMA、RMA 行、LP 或序列号定位退货，逐项登记后提交。': 'Tracking plus RMA, RMA line, LP or serial number locates the return. Record each field, then submit.',
  '筛查结果下拉选项：待回库、暂扣、待返工、待功能测试、待报废': 'Screening result options: Ready for Restock, Return Hold, Pending Rework, Pending Function Test, Pending Scrap',
  '筛查结果': 'Screening Result',
  '待回库、暂扣、待返工、待功能测试、待报废，各有代码。': 'Restock, hold, rework, function test or scrap, each with a code.',
  '单件追踪与回库': 'Unit Tracking & Restock',
  '每件退货按 Traveler ID 管理状态与库龄；维修完成或判定可售后，批量回库到 WMS。': 'Each return is tracked by Traveler ID. Once repaired or graded sellable, units go back to WMS in batches.',
  'RMS Traveler ID 列表，批量操作菜单展开：暂扣、回库到 WMS、状态调整、转移到 LP': 'RMS Traveler ID list with the batch action menu open: Hold, Restock to WMS, Status Change, Transfer to LP',
  'Traveler ID 列表': 'Traveler ID List',
  '按库存状态、RMA 状态与库龄查看单件；批量暂扣、回库到 WMS 或转移 LP。': 'View each unit by inventory status, RMA status and aging. Hold, restock to WMS or transfer to an LP in batches.',
  'RMS 看板：待处理收货单、今日筛查、今日回库与各环节库龄': 'RMS dashboard: open dock receipts, screened today, restocked today and aging by stage',
  'RMS 看板': 'RMS Dashboard',
  '今日筛查与回库数量，收货、测试、回库各环节库龄。': 'Today\'s screening and restock counts, with aging at receiving, testing and restock.',
  '到货登记': 'Dock Receipt',
  '按承运商、运单号、BOL 或柜号建收货单，小包与整车、零担都可登记。': 'Create a dock receipt by carrier, tracking number, BOL or container. Small parcel, TL and LTL are all supported.',
  '扫码匹配': 'Scan & Match',
  '扫运单号与 RMA、RMA 行、LP 或序列号，自动定位退货单；无 RMA 可盲收，也支持超收。': 'Scan the tracking number and RMA, RMA line, LP or serial to find the return automatically. Blind receiving and over-receiving are supported.',
  '逐项登记': 'Screen & Record',
  '登记包装与商品状态并拍照；核对商品、序列号与厂商料号，记录是否在保。': 'Record package and item condition with photos. Check item, serial and manufacturer part number, and note warranty status.',
  '处置分拣': 'Disposition & Sort',
  '选择处置结果与 RMA 类型，预打 Traveler 标签，按筛查结果放入对应 LP。': 'Choose the disposition and RMA type, pre-print the Traveler label, and sort into the LP for that screening result.',
  '单件追踪': 'Traveler ID',
  '每件退货绑定 Traveler ID，库存状态、RMA 状态、所在 LP 与库龄一览。': 'Every returned unit carries a Traveler ID, with inventory status, RMA status, LP and aging at a glance.',
  '测试与维修': 'Testing & Recovery',
  '消费电子按规则做功能测试；需维修的交外部服务商或 ITEM 维修网点，监控维修周期。': 'Consumer electronics get rule-based functional tests. Repairs go to outside service providers or the ITEM depot network, with lead time monitored.',
  '批量回库': 'Restock to WMS',
  '可售件批量回库到 WMS，全新品与其他等级分别补入库存；也可暂扣、调整状态或转移 LP。': 'Restock sellable units to WMS in batches, like-new and other grades separately. Units can also be held, re-statused or moved to another LP.',
  '上架可售': 'Putaway & Sell',
  'WMS 上架到库位，库存重新可售；回库报表记录每日回库明细。': 'WMS puts units away to locations and they are sellable again. The restock report logs every day\'s restocks.',
  'RMA 授权': 'RMA Request',
  '经 EDI 180、Open API 或 FTP 下发 RMA，也可在 RMS 手工创建或批量导入。': 'Sends RMAs by EDI 180, Open API or FTP. RMAs can also be created or imported in RMS.',
  '按原出库单查询订单与商品，RMA 关联原单。': 'Looks up the original outbound order and items, and links the RMA to it.',
  '渠道': 'Channels',
  '终端用户退货、零售商退货与 Amazon FBA 撤仓单。': 'End-user returns, retailer returns and Amazon FBA withdrawal orders.',
  '按承运商、运单号、BOL 或柜号建收货单。': 'Creates a dock receipt by carrier, tracking number, BOL or container.',
  '到货方式': 'Arrival',
  '小包与整车、零担都可登记，记录到货日期。': 'Small parcel, TL and LTL are all logged with the received date.',
  '筛查员': 'Screener',
  '扫运单号与 RMA、RMA 行、LP 或序列号，系统定位退货单。': 'Scans the tracking number and RMA, RMA line, LP or serial. The system finds the return.',
  '盲收': 'Blind receiving',
  '无预告的包裹也可收货，支持超收。': 'Packages without notice can still be received. Over-receiving is supported.',
  '找不到 RMA': 'No RMA found',
  '记为未授权退货，待客户授权或强制关闭。': 'Logged as an unauthorized return until the client authorizes it or it is force-closed.',
  '外观筛查': 'Visual Screening',
  '登记包装状态与商品状态，拍照上传。': 'Records package and item condition and uploads photos.',
  '商品信息': 'Item details',
  '核对商品、序列号与厂商料号；未找到或序列号无效可标记。': 'Checks item, serial and manufacturer part number. Missing items or invalid serials can be flagged.',
  '其他': 'Other',
  '记录生产日期、制造商和是否在保。': 'Records manufacture date, manufacturer and warranty status.',
  '测试员': 'Tester',
  '消费电子按规则逐项功能测试。': 'Runs rule-based functional tests on consumer electronics.',
  '规则': 'Rules',
  '筛查与处置规则按客户定制。': 'Screening and disposition rules are set per client.',
  '定级分拣': 'Grade & Sort',
  '选择处置结果与 RMA 类型，预打 Traveler 标签。': 'Chooses the disposition and RMA type and pre-prints the Traveler label.',
  '分拣': 'Sorting',
  '按待回库、暂扣、待返工、待测试、待报废分拣到 LP。': 'Sorts to LPs by Ready for Restock, Hold, Rework, Function Test or Scrap.',
  '维修回收': 'Recovery',
  '外部服务商': 'Service providers',
  '场外维修交服务商处理，跟踪服务索赔。': 'Off-site repairs go to service providers, with service claims tracked.',
  'ITEM 维修网点': 'ITEM depots',
  '在 ITEM 维修网络内修复。': 'Units are repaired within the ITEM depot network.',
  '时效': 'Lead time',
  '监控每件的维修周期。': 'Recovery lead time is monitored for every unit.',
  '回库 WMS': 'Restock to WMS',
  '在 Traveler ID 列表批量回库，同步到 WMS 库存。': 'Restocks in batches from the Traveler ID list and syncs to WMS inventory.',
  '定级': 'Grading',
  '全新品与其他等级分别补入 WMS 库存。': 'Like-new and other grades are replenished to WMS inventory separately.',
  '回库商品上架到库位，重新可售。': 'Puts restocked items away to locations, ready to sell again.',
  '报表': 'Reports',
  '回库报表与看板记录每日回库数量。': 'The restock report and dashboard log daily restock counts.',
  '退货去向': 'Return Outcomes',
  '可售库存': 'Sellable stock',
  '回库商品回到可售库存，随订单再次出库。': 'Restocked items rejoin sellable inventory and ship again on new orders.',
  '每件退货按 Traveler ID 查询处理状态与库龄。': 'Look up the status and aging of every return by Traveler ID.',
  '退货全部节点': 'Returns Process',
  '按件追溯': 'Unit traceability',

  /* returns */
  '退货 · 收货到回库': 'Returns · Receipt to Restock', '退货管理': 'Returns Management',
  '每一件退货，都有清晰去向': 'Every return, a clear disposition.',
  '到货扫码自动关联退货单，逐项核验定级后按去向分流；回库完成，系统自动结单。':
    'Scan to match the RMA, inspect, grade and route. Once restocked, the return closes itself.',
  '退货收货': 'Returns Receiving', '回库': 'Restock', '维修': 'Repair', '暂扣': 'Hold',
  '核验清单': 'Inspection Checklist', '型号': 'Model', '成色': 'Condition', '功能测试': 'Functional Test', '配件齐套': 'Accessories complete',
  '拍照留档': 'Photos on file', '去向': 'Disposition',
  '到货匹配': 'Receive & Match', '扫描运单自动关联退货授权单（RMA / EDI 180），兼容无预告盲收。': 'Scan the tracking label to match the RMA (EDI 180), with blind receiving supported.',
  '逐项核验': 'Inspect', '型号、序列号、成色、配件与消费电子功能测试逐项核对，拍照留档。': 'Model, serial, condition, accessories and consumer electronics functional testing verified line by line with photos.',
  '定级分流': 'Grade & Route', '按结果分流至回库、内部/外部维修或暂扣；单件绑定 Traveler ID 与独立 LP，跟踪处理周期。': 'Routed to restock, in-house or external repair, or hold; each unit gets a Traveler ID and unique LP with lead-time tracking.',
  '回库结单': 'Restock & Close', '回库数据同步 WMS 上架可售，退货单自动结单。': 'Restock syncs to WMS for put-away as sellable stock, and the RMA closes automatically.',

  /* client portal */
  '可视 · 客户门户': 'Visibility · Client Portal',
  '一个入口，看清全链路': 'One portal. The whole chain in view.',
  '从起运港到收货月台、从仓网到单个库位，客户在同一门户自助查询，并可直接向 AI 助手提问。':
    'Origin port to dock, network to bin: clients self-serve in one portal and can ask the AI assistant.',
  '输入单号、柜号或 PO': 'Search order, container or PO #', '首页': 'Home', '货运追踪': 'Shipments', '场站进出': 'Entry Monitor',
  '仓库地图': 'Warehouse Map', 'AI 助手': 'AI Assistant', '海运 · 整柜': 'Ocean · FCL', '清关放行': 'Customs Released',
  '海运': 'Ocean', '清关': 'Customs', '陆运': 'Inland', '入仓': 'Receiving',
  '已订舱': 'Booked', '海运中': 'In Transit', '已到港': 'Arrived', '提柜派送': 'Drayage', '入仓收货': 'Received',
  '进闸': 'Gate In', '靠台': 'Dock In', '离台': 'Dock Out', '出闸': 'Gate Out',
  '库存分布': 'Stock by location', '少': 'Low', '多': 'High',
  'CNTR-0001 什么时候能入仓？': 'When will CNTR-0001 reach the warehouse?',
  '已清关放行，预计明日提柜，送达后当天收货。': 'Customs released. Pickup expected tomorrow; received the same day it arrives.',
  '全程追踪': 'Shipment Tracking', '任一单号、柜号即可检索，从订舱、海运、清关到入仓逐个里程碑。': 'Search any order or container number and follow every milestone: booking, ocean, customs, receiving.',
  '进闸、靠台、离台、出闸的时间与照片，在线可查。': 'Gate-in, dock-in, dock-out and gate-out times and photos, online.',
  '库存地图': 'Inventory Map', '从仓网到单个库位，库存分布按色阶呈现。': 'From network to single location, stock shown as a heat map.',
  '用自然语言查询入库、出库与库存。': 'Ask about inbound, outbound and inventory in plain language.',

  /* GIS */
  '可视 · 仓内地图': 'Visibility · Warehouse Map',
  '一张地图，看清仓内运营': 'One map. Every operation in the building.',
  '仓库布局数字化，库存、作业动线与设备状态叠加在同一张地图上，异常一眼可见。':
    'The digitized layout: inventory, task paths and device status on one map, exceptions at a glance.',
  '收发货区': 'Shipping & Receiving', '地堆区': 'Bulk Storage', '图层': 'Layers', '库区': 'Zone', '货架': 'Rack',
  '地堆': 'Bulk', '月台': 'Dock', '平面': 'Map', '卫星': 'Satellite', '货架 A-07': 'Rack A-07',
  '托盘': 'Pallet', '货品': 'Item', '货主': 'Owner', '客户 A': 'Client A',
  '巡检比对': 'Audit Check', '系统缺失': 'Missing in system', '现场缺失': 'Missing on floor',
  '空间建模': 'Spatial Model', '绘制或导入仓库布局，库区、货架、地堆与月台分层管理。': 'Draw or import the layout; zones, racks, bulk areas and docks managed as layers.',
  '库存着色': 'Inventory Heat Map', '按库存量、拣货频次或饱和度着色；点击货架即见托盘与货品。': 'Color by on-hand, pick frequency or utilization; click a rack to see its pallets and items.',
  '动线回放': 'Path Replay', '回放拣货、上架与移库路径，找出绕行与拥堵。': 'Replay pick, put-away and move paths to find detours and congestion.',
  '设备巡检': 'Device Audit', '摄像头、门禁与机器人标注在图上；巡检结果与系统逐位比对。': 'Cameras, access control and robots on the map; audit results checked against the system, location by location.',
  '现场实拍 · 月台监控联动': 'On-site · Live Dock Camera Sync',
  '地图摄像头节点直连现场监控与月台占用识别，仓内状态与实景画面同步核对。': 'Map camera pins link directly to live dock feeds and AI occupancy detection for instant visual verification.',

  /* GIS evidence pages */
  "库位生成工具的参数表单和布局预览": "Location generator with configuration fields and a layout preview",
  "按规则生成库位布局": "Generate a layout from rules",
  "输入仓库尺寸和月台位置，设置通道、货架与编号规则，再预览 GIS 排布。正式库位在 WMS 建立。": "Enter warehouse dimensions and dock positions, set aisle, rack and numbering rules, then preview the GIS layout. Create operational locations in WMS.",
  "库存饱和度地图，货架按占用比例着色": "Inventory utilization map with racks colored by occupancy",
  "分色查看库存，逐货架下钻": "Change the inventory view and drill down by rack",
  "按库存量、拣货频率或库存饱和度着色。选中货架可查看托盘、货品和货主明细。": "Color racks by on-hand stock, pick frequency or utilization. Select a rack to see pallets, items and inventory owners.",
  "仓内地图与库存下钻": "Warehouse Mapping and Inventory Drill-down",
  "把仓库布局与 WMS 库位关联，在地图上查看空间利用和库存明细": "Link the warehouse layout to WMS locations to see space utilization and inventory details on the map",
  "资料来源《item GIS 产品介绍》第 7–8 页，产品界面截图": "Source: item GIS Product Introduction, pp. 7–8. Product screenshots.",
  "AGV 盘点地图及三类比对状态的筛选器": "AGV inventory map with filters for the three verification statuses",
  "按差异类型定位槽位": "Locate slots by discrepancy type",
  "地图区分匹配、系统缺失和现场缺失。按检查日期和货架层筛选后，可导出盘点明细。": "The map distinguishes matches, stock missing in WMS and stock missing on the floor. Filter by inspection date or rack level and export the details.",
  "AGV 槽位明细，含现场照片、占用状态和最后检查时间": "AGV slot details with inspection photographs, occupancy and the last inspection time",
  "用现场照片复核差异": "Review discrepancies using inspection photos",
  "打开槽位明细，核对 AGV 拍摄的照片、占用状态与检查时间。库存调整在 WMS 完成。": "Open the slot details to review AGV photos, occupancy and inspection time. Apply inventory adjustments in WMS.",
  "AGV 自动盘点比对": "AGV Inventory Verification",
  "把机器人扫描结果与 WMS 记录逐槽位比对，在地图上定位差异": "Compare robot scans with WMS records for each slot and locate discrepancies on the map",
  "资料来源《item GIS 产品介绍》第 9 页，产品界面截图": "Source: item GIS Product Introduction, p. 9. Product screenshots.",
  "仓内通道按任务经过次数由绿到红着色": "Warehouse aisles colored from green to red by task count",
  "按经过次数绘制通道热力": "Map traffic by task count",
  "按任务类型、人员或客户筛选。选中任务可查看经过的库位、行走距离和每步作业记录。": "Filter by task type, worker or customer. Select a task to see the locations visited, distance traveled and the record of each step.",
  "工人位置视图及人员轨迹回放入口": "Worker location view and route replay controls",
  "回看人员移动轨迹": "Replay worker movements",
  "查看人员最近所在库位与空闲时间，并回放近一周的移动轨迹。": "See each worker’s last known location and idle time, and replay their movements over the past week.",
  "作业热力与轨迹回放": "Task Heat Maps and Route Replay",
  "用任务经过次数识别高频通道，再回看具体作业路径": "Use task counts to find frequently used aisles, then review individual task routes",
  "资料来源《item GIS 产品介绍》第 10 页，产品界面截图": "Source: item GIS Product Introduction, p. 10. Product screenshots.",
  "园区三维画面，旁边显示四路入口车道视频": "3D yard view alongside four live gate lane camera feeds",
  "God’s Eye View 实景巡查": "God’s Eye View site monitoring",
  "在独立应用中，用中文或英文请求查看闸口。语音 Agent 定位设备并打开实时画面，最多同看四路车道机位。": "In the standalone app, ask for a gate in Chinese or English. The voice agent locates it and opens the live view with up to four lane cameras.",
  "三维仓库演示中的第一人称视角，可见货架、托盘和地面标线": "First-person view in the 3D warehouse demo showing racks, pallets and floor markings",
  "3D 仓库第一人称漫游": "First-person warehouse walkthrough",
  "在总览中跳转到指定仓区，再沿通道查看货架、托盘、地面标线和库位编号。": "Jump to a warehouse bay from the overview, then walk the aisles to inspect racks, pallets, floor markings and location labels.",
  "三维巡查与仓内漫游": "3D Site Monitoring and Warehouse Walkthroughs",
  "园区巡查可从地图调取闸口实况，仓库内部可切换到第一人称视角": "Open live gate feeds from the site map and switch to a first-person view inside the warehouse",
  "资料来源《item GIS 产品介绍》第 14–17 页，产品界面截图与演示视频帧": "Source: item GIS Product Introduction, pp. 14–17. Product screenshot and demo video still.",

  /* ItemGPT */
  '智能 · ItemGPT': 'AI · ItemGPT',
  '回放 El Paso 的两个真实业务场景，展示待收货报表、卸货优先级和定时报表配置。':
    'Replay two El Paso scenarios: pending receipts, offload priorities, and scheduled report delivery.',
  '已到场待收货报表': 'Arrived TBMs Pending Receipt',
  '按 TCL Model Master 分楼，去重后共 47 个 TBM、13,497 件待收货。':
    'Assign buildings using the TCL Model Master. The report shows 47 unique TBMs and 13,497 pieces pending receipt.',
  '待卸货队列与定时任务': 'Offload Queue and Scheduled Report',
  '用 WMS 收货单核对 YMS 的 75 条记录，列出 25 个可卸载荷。给每 6 小时运行的报表追加两位收件人。':
    'Check 75 YMS records against WMS receipts, identify 25 loads ready to offload, and add two recipients to a report scheduled every 6 hours.',
  'ItemGPT：懂仓储的智能体': 'ItemGPT: an AI agent that knows warehousing.',
  '用一句话查询实时数据、生成报表、沉淀常用技能；涉及修改的操作，先出方案、经人工确认后执行。':
    'Query live data, build reports, save skills, in one sentence. Changes run only after human approval.',
  '新对话': 'New chat', '智能体': 'Agents', '仓储运营助手': 'Ops Assistant', '技能': 'Skills',
  '次日待计划订单': 'Next-day orders to plan', '待卸货排序': 'Unload queue', '库存周报': 'Weekly inventory report',
  '历史': 'History', '月台占用查询': 'Dock occupancy', '退货待检清单': 'Returns to inspect',
  '仓库 A': 'Warehouse A', '只读查询 · 修改需审批': 'Read-only · Changes need approval', '向 ItemGPT 提问…': 'Ask ItemGPT…',
  '已到场待卸货的柜子，按等待时间排一下': 'Rank containers waiting to unload by wait time',
  '按到场先后排序，前两柜已匹配收货单，可立即卸货：': 'Sorted by arrival. The first two are matched to receipts and ready to unload:',
  '柜号': 'Container', '场位': 'Yard Spot', '状态': 'Status', '立即卸货': 'Unload now', '待匹配收货单': 'Awaiting receipt',
  '来源 WMS · YMS ｜ 仓库 A ｜ 取数 09:30': 'Source: WMS · YMS | Warehouse A | As of 09:30',
  '导出 Excel': 'Export to Excel', '设为定时推送': 'Schedule delivery',
  '运行技能：次日待计划订单': 'Run skill: Next-day orders to plan',
  '订单': 'Order', '零售商': 'Retailer', '预约提货': 'Pickup Appt', '零售商 A': 'Retailer A', '零售商 B': 'Retailer B',
  '明日 08:00': 'Tomorrow 08:00', '明日 10:30': 'Tomorrow 10:30', '明日 14:00': 'Tomorrow 14:00',
  '充足': 'Available', '缺口': 'Short', '起草确认邮件': 'Draft confirmation email',
  'ORD-0003 的缺口从 B 区补货，先出方案': 'ORD-0003 is short. Replenish from Zone B; show me the plan first.',
  '补货移库方案': 'Replenishment Move Plan', '待审批': 'Pending approval', '自': 'From', '至': 'To', '方式': 'Method',
  '整托': 'Full pallet', '确认执行': 'Approve & run', '修改': 'Edit', '已执行': 'Done',
  '实时问数': 'Live Answers', '一句话查询库存、订单与场院状态，结果注明来源与取数时间。': 'Ask about inventory, orders or yard status in one sentence; answers cite their source and timestamp.',
  '报表自动化': 'Automated Reports', '查询结果一键导出 Excel，或设为定时推送。': 'Export any result to Excel in one click, or schedule it.',
  '技能沉淀': 'Reusable Skills', '常用查询沉淀为技能，团队一键复用。': 'Frequent queries become skills the whole team reuses in one click.',
  '审批执行': 'Approve to Act', '涉及修改的操作先生成方案，人工确认后才执行。': 'Changes start as a proposed plan and run only after human approval.',

  /* integration 10.1 & 10.2 */
  '以 Item Data Intelligence (DI) 为数据中枢，通过 EDI、Open API 与 App Connector 双向连接外部四方生态与内部全链路系统。':
    'Powered by Item Data Intelligence (DI), connecting four external partner ecosystems and the full internal suite over EDI, Open API and App Connector.',
  '可视化配置多商户通道与字段映射，全链路报文自动流转并实时留痕；异常自动重试，也支持人工同步。':
    'Configure multi-merchant channels and field mapping visually. Messages flow end to end with live logs, auto-retry on failure and manual sync.',
  '零售与电商渠道': 'Retail & E-commerce Channels', '客户 ERP 与供应商': 'Client & Vendor ERP',
  '承运商与运力系统': 'Carriers & Freight', 'EDI 服务商与三方服务': 'EDI VAN & 3rd-Party',
  '客户自建 ERP': 'In-house ERP', '零售商 EDI 直连': 'Direct Retailer EDI',
  '售后维修服务商 (VRM)': 'Recovery Partners (VRM)', '第三方服务门户': '3rd-Party Service Portal',
  'Data Transfer Center · 数据传输中枢': 'Data Transfer Center',
  '协议接入层': 'Protocol Layer', 'Webhook / 文件': 'Webhook / File',
  '映射与编排引擎': 'Mapping & Orchestration',
  'X12 报文解析与标准转换 · SKU / UPC 批量映射 · 自定义数据流 · 多商户隔离 (B2C / B2B / 3PL)':
    'X12 parsing & transformation · Bulk SKU / UPC mapping · Custom data flows · Multi-merchant isolation (B2C / B2B / 3PL)',
  '运维可观测与治理': 'Observability & Governance',
  '全链路 Data Exchange Log · 回执失败自动重试与告警 · 支持人工一键补推同步':
    'End-to-end Data Exchange Log · Auto-retry & alerts on failed ACK · One-click manual sync',
  '外部请求 / 订单入向': 'External Requests / Inbound Orders',
  '状态 / 回执 / 账单回传': 'Status / ACKs / Billing Sync',
  'item.com 全链路业务套件': 'item.com Full-Link Suite',
  '单点互联 · 实时协同': 'Single Hub · Real-Time Sync',
  '仓储管理': 'Warehouse', '入库收货、智能上架、波次拣货、LP 库存与装车发运': 'Receiving, smart slotting, wave picking, LP stock & shipping',
  '场院管理': 'Yard', '承运商预约、PE# 预检、AI 门岗与月台车位调度': 'Carrier booking, PE# pre-check, AI gate & dock assignment',
  '订单与商品': 'Orders & Items', '多渠道接单、智能分仓路由、商品价格与库存同步': 'Multi-channel orders, smart routing, SKU price & stock sync',
  '多承运商打单': 'Shipping', '费率自动比价、API 打单、自建与平台账号配置': 'Auto rate shopping, API labeling, BYO & platform accounts',
  '退货售后': 'Returns', 'EDI 180 / RMA 匹配、质检定级、维修与回库可售': 'EDI 180 / RMA match, grading, repair & restock to WMS',
  '计费结算': 'Billing & GL', '3PL 计费采集、AR / AP 往来结算与总账对账': '3PL billing capture, AR / AP settlement & ledger sync',
  'Item Pass 统一认证': 'Item Pass Unified SSO',
  '单点登录 (SSO) · 跨产品一键切换 · Microsoft AD 集成': 'Single sign-on · One-click product switch · Microsoft AD',
  '安全与权限审计': 'Security & Access Control',
  'RBAC 角色权限控制 · 跨应用会话追踪 · 新设备登录告警': 'RBAC role access · Cross-app session tracking · New-device alerts',
  '开放接口与扩展': 'Open API & Extensibility',
  'Open Public API · 第三方系统集成 · 标准化对接模板': 'Open Public API · 3rd-party integration · Standard templates',
  '全球化部署能力': 'Global Readiness',
  '英 / 西 / 中三语 · 多时区与多币种 · 多国地址与承运商': 'EN / ES / ZH · Multi-timezone & currency · Global carriers',

  /* DI console (10.2) */
  '商户：消费电子多渠道 (B2B + B2C)': 'Merchant: Consumer Electronics (B2B + B2C)',
  '活跃连接器与通道': 'Active Connectors & Channels',
  '默认模板快速上线 · 支持自定义数据流': 'Quick-start defaults · Custom data flows',
  '实时报文 · 997 自动回执': 'Live X12 · Auto 997 ACK',
  '每 15 分钟轮询 + Webhook': '15-min poll + Webhook',
  'Shopify / Amazon 实时拉单': 'Shopify / Amazon live pull',
  '204/997 承运 · 退货授权': '204/997 freight · RMA sync',
  'AS2 · X12 · 实时报文 · 997 自动回执': 'AS2 · X12 · Live X12 · Auto 997 ACK',
  'SFTP · API · 每 15 分钟轮询 + Webhook': 'SFTP · API · 15-min poll + Webhook',
  'App Connector · Shopify / Amazon 实时拉单': 'App Connector · Shopify / Amazon live pull',
  'API · EDI 180 · 204/997 承运 · 退货授权': 'API · EDI 180 · 204/997 freight · RMA sync',
  '已连接': 'Connected',
  'Mapping & 全链路单据流': 'Mapping & End-to-End Flows',
  '↓ 客户/渠道 → 仓库': '↓ Client / Channel → WMS',
  '↑': '↑', '仓库 → 客户/零售商': 'WMS → Client / Retailer',
  'Retailer 零售商': 'Retailer', '856 ASN 直发': 'Direct 856 ASN',
  'Client ERP / OMS / 电商渠道': 'Client ERP / OMS / Channels',
  'X12 / JSON 标准转换 · SKU / UPC 批量映射 · 客户规则过滤': 'X12 / JSON transform · SKU / UPC mapping · Custom filters',
  '入库链路': 'Inbound Flow', '出库与零售合规': 'Outbound & Compliance', '库存与退货': 'Stock & Returns',
  '入库预告': 'Inbound Notice', '承运调度': 'Carrier Tender', '车辆到场': 'Gate Arrival', '收货确认': 'Receipt Advice',
  '出库订单': 'Shipping Order', '运输路径指令': 'Routing Instructions', '发货确认': 'Ship Advice', 'ASN 直发零售商': 'Retailer ASN',
  '每日库存同步': 'Daily Stock Sync', '退货授权回传': 'RMA / Return Sync',
  'item.com 核心执行层': 'item.com Core Execution',
  'WMS · YMS · RMS · item Ship · Bookkeeping（3PL 账单与 AR/AP）': 'WMS · YMS · RMS · item Ship · Bookkeeping (3PL Billing & AR/AP)',
  '执行日志与异常自愈': 'Audit Log & Auto-Recovery',
  '今日 14,820 笔': 'Today: 14,820 msgs', '成功率 99.94%': 'Success: 99.94%', '自动重发恢复 3': 'Auto-retried: 3',
  '今日': 'Today:', '笔': 'msgs', '成功率': 'Success:', '自动重发恢复': 'Auto-retried:',
  '人工同步': 'Manual Sync', '已触发同步': 'Sync Triggered',
  '数据流': 'Flow', '通道 / 协议': 'Channel / Protocol', '成功数': 'Success', '状态': 'Status', '最近运行': 'Last Run',
  'EDI 945 / 856 发货与 ASN': 'EDI 945 / 856 Ship & ASN',
  '电商订单 → WMS 下发': 'E-com Orders → WMS',
  'EDI 944 收货确认': 'EDI 944 Receipt Advice',
  'EDI 180 退货授权': 'EDI 180 Return Auth',
  '已回执 (997)': 'ACKed (997)', '实时同步': 'Live Sync', '重试第 2 次成功': 'Retry #2 OK', '已匹配 RMA': 'RMA Matched',
  '多协议统一接入': 'Unified Connectors',
  '一套平台覆盖零售 EDI（AS2 / SFTP / FTP）、Open REST API 与电商 App Connector，多渠道集中管控。':
    'One hub for retail EDI (AS2 / SFTP / FTP), Open REST API and e-commerce App Connectors under unified control.',
  '标准映射与直发路由': 'Mapping & Routing',
  '内建 X12 报文解析与 SKU / UPC 批量映射，覆盖 943/944、940/945、846、180 及 204/997；856 ASN 可直发零售商。':
    'Built-in X12 parsing and bulk SKU / UPC mapping across 943/944, 940/945, 846, 180 and 204/997, plus direct retailer 856 ASN.',
  '全链路日志与自愈': 'Observability & Retry',
  '每条数据流记录成功数、耗时与异常首因；回执失败自动按策略重试，并保留人工一键补推入口。':
    'Tracks success counts, latency and first exception per flow. Failed ACKs auto-retry, with one-click manual sync anytime.',
  '多商户与灵活编排': 'Multi-Merchant Flow',
  '同时支撑 B2C、B2B 与 3PL 多商户隔离运行；提供默认模板快速上线，也支持按客户定制数据流与调度周期。':
    'Isolates B2C, B2B and 3PL merchants in one workspace. Start fast with defaults or customize flows and schedules per client.',

  /* closing */
  '感谢': 'Thank you',
  '背景：某消费电子客户双子仓库存快照 · 1.6 万+ 托': "Backdrop: inventory snapshot of a consumer electronics client's twin warehouse · 16K+ pallets",

  /* ---- client portal points (assets/portal.js) — titles reuse the entries above; the mock UI stays English ---- */
  '帮我查一下进行中的RN单': 'Show my in-progress RNs',
  '本周到仓的柜子有哪些': 'Which containers arrive this week?',
  '帮我查一下上个月已完成的RN单有多少': 'How many RNs closed last month?',
  '帮我查一下上个月已完成的RN单有哪些': 'Which RNs closed last month?',
  '凭货运单号、提单号或柜号检索，航线、进度与业务里程碑一页看清。': 'Search by shipment, bill of lading or container number: route, progress and business milestones on one page.',
  '海运、清关、提柜派送、预约到仓、收货逐段呈现': 'Ocean, customs, drayage, warehouse appointment and receiving, stage by stage',
  '预计到港、到仓时间与承运信息随单可查': 'Port and warehouse ETAs plus carrier details with every shipment',
  '车辆进闸、靠台、离台、出闸，每一步的时间与现场照片在线可查。': 'Gate-in, dock-in, dock-out and gate-out: every step timestamped, with on-site photos, online.',
  '司机、承运商、车头、挂车与封条一并呈现': 'Driver, carrier, tractor, trailer and seal in one view',
  '关联月台位置与收货单、装车单': 'Linked to the dock door and its receipt or load',
  '在地图上切换仓库、按库位查看库存，色阶标示多少。': 'Switch warehouses on the map and see stock by location, color-coded by quantity.',
  '按客户、货权与货品检索': 'Search by customer, title and item',
  '库区、货架、地堆、月台图层可开关': 'Toggle zone, rack, bulk and dock layers',
  '点开库位即见托盘、货品与数量': 'Open a location to see its pallets, items and quantities',
  '用自然语言查询入库、出库与库存，无需在模块间来回切换。': 'Ask about inbound, outbound and inventory in plain language, without switching modules.',
  '答案基于实时业务数据，注明来源与取数时间': 'Answers come from live business data, with source and timestamp',
  '批量与复杂任务可转入智能体工作台': 'Batch and complex tasks move to the Agent Workstation',

  /* operations analytics */
  '运营分析': 'Operations Analytics', '可视 · 运营分析': 'Visibility · Operations Analytics',
  '服务水平、SLA 风险与拣货人效在同一看板呈现；指标对标目标与上期，点任一数字即可下钻到订单。':
    'Service levels, SLA risk and picking productivity on one board. Every metric is measured against target and the prior period, and any number drills down to its orders.',
  '更改仪表盘配置': 'Change Dashboard Configuration',
  '准时发运率 · DTC': 'On-time ship rate · DTC', '订单满足率': 'Order fill rate', '拣货准确率': 'Picking accuracy', '拣货人效': 'Units per labor hour',
  '目标': 'Target', '件/工时': 'units/hr',
  '今天到期 1,180 单 · 已发 318': '1,180 due today · 318 shipped', '延迟待处理 47': '47 delayed',
  '未拣': 'unpicked', '已发运': 'Shipped', '已拣货': 'Picked', '未拣货': 'Not picked',
  'Amazon Shipping · 未拣货': 'Amazon Shipping · Not picked', '47 单 · 14:00 取货': '47 orders · pickup 14:00',
  '订单号': 'Order No', '零售商': 'Retailer', '不晚于发运': 'Ship No Later',
  '已计划': 'Planned', '拣货中': 'Picking', '已锁定': 'Committed',
  '团队人效': 'Team productivity', '近 8 周 · 件/工时': 'Last 8 weeks · units/hr', '标准 40': 'Std 40',
  '团队人效近 8 周趋势，最新 41.6 件/工时，标准 40': 'Team units per labor hour, last 8 weeks: latest 41.6, standard 40',
  '员工拣货KPI': 'Employee Picking KPI', '每分钟基础数量 · 18 人': 'Base Qty Per Min · 18 pickers',
  'KPI 看板': 'KPI Board', 'SLA 监控': 'SLA Monitor', '人效分析': 'Labor Productivity', '下钻到单': 'Drill-down',
  '服务水平、准确率、人效与入库指标，按昨日、近 7 天、近 4 周对比目标与上期。': 'Service, accuracy, productivity and inbound metrics, compared with target and the prior period for yesterday, 7 days or 4 weeks.',
  'DS / RG Order Status 按延迟、今天、未来分桶；承运商取货前仍未拣的订单提前预警。': 'DS / RG Order Status buckets orders as delayed, today and future; orders still unpicked ahead of a carrier pickup are flagged early.',
  '团队人效按周对标人效标准；员工拣货KPI 按每分钟件数排名，低于标准一眼可见。': 'Weekly team productivity against the labor standard; Employee Picking KPI ranks pickers by units per minute, so anyone below standard stands out.',
  '点任一数字直达 DN 清单，状态、零售商与发运时限逐单可查。': 'Click any number for the DN list, with each order\'s status, retailer and ship-by time.',

  /* outbound full process */
  '零售商采购单与电商订单共用一条主线：接单、调度、拣货、包装贴标、装车发运；到交接环节，再按整车、零担或小包分流。': 'Retailer vendor POs and e-commerce orders share one backbone: intake, dispatch, pick, pack and label, load and ship. Only at hand-off do they split into truckload, LTL or parcel.',
  '出库流程': 'Outbound Process', '库存承诺': 'Inventory Commit', '贴标与面单': 'Labels', '装车与交接': 'Load & Hand Off', '两类出库': 'Two Outbound Channels',
  '品牌方经 EDI 940、API、门户或文件下发出库指令。': 'Brands send orders by EDI 940, API, portal or file.',
  'OMS 实时下发订单，带收货地址和配送服务。': 'The OMS sends orders in real time with address and delivery service.',
  '建出库单，记录收货方、目的地和订单明细。': 'An outbound order is created with consignee, destination and lines.',
  '为订单锁定可用库存，库存不足的订单不进入调度。': 'Available stock is committed to each order; orders without stock stay out of dispatch.',
  '承诺成功的订单进入待调度。': 'Committed orders wait for dispatch.',
  '标记异常，其他订单照常组波。': 'Flagged as an exception; other orders wave as usual.',
  '按班次定时筛单、组波，按先进先出或效期规则推荐库位与 LP。': 'Runs by shift: selects orders, builds waves and suggests locations and LPs by FIFO or expiry.',
  '整托、整箱、拆零分开建任务，分派到手持。': 'Pallet, case and piece picks become separate tasks on handhelds.',
  '需拆托拆箱时': 'When a pallet or case must be broken', '同步生成补货任务。': 'A replenishment task is created in the same pass.',
  '按手持指引到库位，扫库位及 LP 或箱号。': 'Guided to the location; scans location and LP or carton.',
  '逐项确认实拣数量，任务完成即交接。': 'Confirms each picked quantity and hands off when done.',
  '上报调度与库存人员核查。': 'Reported to dispatch and inventory control.',
  '拆零货品组托、缠膜，打印新 LP。': 'Loose picks are built into pallets, wrapped and given a new LP.',
  '扫订单和货品，核对后装箱。': 'Order and items are scanned and verified, then packed.',
  '按零售商模板打印箱标与托盘标（SSCC）。': "Carton and pallet labels (SSCC) print from each retailer's template.",
  '称重后打印面单；可提前比价选定承运服务。': 'Weighed, then labeled; the carrier service can be rate-shopped in advance.',
  '按提货预约提前移库，托盘到月台备货区。': 'Stock moves ahead of the pickup appointment to the dock staging lane.',
  '符合托盘规格的整托直接送去装车。': 'Full pallets that meet spec go straight to the truck.',
  '逐托扫 LP 装车，录封条号，司机签提单。': 'Each pallet LP is scanned onto the trailer, the seal recorded and the BOL signed.',
  '按承运商分拣，交承运商揽收。': 'Sorted by carrier and handed over for pickup.',
  '未打标签的托盘': 'Unlabeled pallets', '不能装车，也不能关单。': 'Cannot be loaded and the order cannot close.',
  '经 EDI 945 或 API 回传实发数量、SSCC、提单号或追踪号。': 'EDI 945 or API returns shipped quantities, SSCCs, BOL or tracking numbers.',
  '可用同一批 SSCC 生成零售商 ASN（EDI 856）。': "The same SSCCs can generate the retailer's ASN (EDI 856).",
  '整车、零担或小包交货到门店与配送中心。': 'Truckload, LTL or parcel to stores and distribution centers.',
  '包裹或大件末端配送，直送到家。': 'Parcel or big-and-bulky final mile, straight to the home.',
  /* slotting & replenishment */
  '库位与补货': 'Slotting & Replenishment',
  '亮点 · 智能补货': 'Highlight · Smart Replenishment',
  '智能补货': 'Smart Replenishment',
  '商品按出货量分级，库位按权重排序；定时、波次、预测三种方式自动生成补货任务，让拣货位及时有货。': 'Items are ranked by shipped volume and locations by weight. Scheduled, wave-driven and predictive replenishment create tasks on their own, so pick faces stay stocked.',
  '库位': 'Slotting',
  '补货': 'Replenishment',
  '拣货区': 'Pick',
  '主通道': 'MAIN AISLE',
  '打包台': 'Pack-out',
  '高权重': 'High weight',
  '中': 'Medium',
  '低': 'Low',
  '权重由仓库按动线设定': 'Weights set by the warehouse along its walk paths',
  '库存水位': 'Stock level',
  '补货路径': 'Replenishment route',
  '拣货权重': 'Pick Weight',
  '上架推荐': 'Put-away',
  '定时补货': 'Min / Max',
  '波次按需': 'On Demand',
  '每日预测': 'Predictive',
  '同一商品多处有货': 'Stock in several places?',
  '先从高权重库位拣': 'Pick from the highest weight first',
  '库位权重': 'Location weight',
  '仓库按动线，为每个库位设定拣货与上架权重': 'Each location carries a pick and a put-away weight, set along the walk path',
  '拣货类型': 'Pick type',
  '库位标明整托、整箱或拆零，按单匹配': 'Locations are marked pallet, case or piece pick and matched per order',
  '整托到货即推荐空位': 'Suggests a location on arrival',
  '按客户规则与上架权重': 'by customer rules and put-away weight',
  '客户规则': 'Customer rules',
  '先按客户的上架规则筛出可用库位': 'The customer\'s put-away rules narrow the eligible locations',
  '上架权重': 'Put-away weight',
  '在可用空位中，优先推荐高权重库位': 'Among open locations, the highest weight is suggested first',
  '按设定时段自动检查': 'Checked automatically on schedule',
  '拣货位低于下限即补': 'Refilled once a pick face drops below Min',
  '补满或定量': 'Top off or fixed qty',
  '补到上限，或按固定数量补': 'Refill up to Max, or by a fixed quantity',
  '不重复，跳节假日': 'No duplicates, no holidays',
  '已有任务不重复建，自动派给默认补货人': 'Open tasks are never duplicated; new ones go to the default assignee',
  '建拣货任务时需拆托': 'A pick needs a pallet broken down?',
  '补货任务同步生成': 'Replenishment is created in the same pass',
  '按单需求': 'Order-driven',
  '按订单计划所需数量生成补货任务': 'Tasks are sized to what the order plan needs',
  '建议刷新': 'Suggestions refresh',
  '补货完成，拣货建议随之刷新': 'Once refilled, pick suggestions update to match',
  '按历史出货预测需求': 'Demand forecast from shipping history',
  '提前算好建议补货量': 'Suggested refills worked out ahead',
  '三种算法': 'Three algorithms',
  '移动平均、加权移动平均或指数平滑': 'Moving average, weighted moving average or exponential smoothing',
  '人工可调': 'Adjustable',
  '建议量可修改，一键生成补货任务': 'Edit the suggestion, then create tasks in one click',
  '整托到货 · 推荐空位': 'Pallet arrives · location suggested',
  '定时检查 · 低于 Min 即补': 'Scheduled check · refill below Min',
  '订单计划已释放 · 需拆托补货': 'Order plan released · pallet break needed',
  '每日预测 · 生成建议补货量': 'Daily forecast · suggested refills',
  '同一 SKU 多处有货 · 选高权重库位': 'One SKU, several locations · highest weight wins',
  '订单状态': 'Order status',
  '确认': 'Confirm',
  '亮点 · 按渠道分区': 'Highlight · Channel Zoning',
  /* lone punctuation (headline tightening splits these out) */
  '，': ', ', '、': ', ', '：': ': ', '；': '; '
};

/* strings with inline markup that don't read well fragment by fragment: matched on innerHTML */
const H = {
  '<kbd>←</kbd><kbd>→</kbd> 翻页　<kbd>O</kbd> 总览　<kbd>F</kbd> 全屏':
    lang === 'ja' ? '<kbd>←</kbd><kbd>→</kbd> ページ移動　<kbd>O</kbd> 一覧　<kbd>F</kbd> 全画面' : '<kbd>←</kbd><kbd>→</kbd> Navigate&emsp;<kbd>O</kbd> Overview&emsp;<kbd>F</kbd> Full screen'
};
for (const k of Object.keys(H)) { const n = norm(k); if (n !== k) { H[n] = H[k]; delete H[k]; } }

/* strings typed out character by character (ItemGPT): partial text maps to a proportional prefix */
const TYPED = Object.keys(T).filter(k => k === '已到场待卸货的柜子，按等待时间排一下' || k === 'ORD-0003 的缺口从 B 区补货，先出方案');

/* ---------- engine ---------- */
const done = new WeakMap();           // text nodes we translated (originally CJK)

function typedPrefix(k) {
  const key = TYPED.find(t => t.startsWith(k) && t !== k);
  if (!key) return null;
  const en = T[key];
  let p = 0; while (p < k.length && k[p] === en[p]) p++;   // shared ASCII lead (e.g. "ORD-0003 ")
  return en.slice(0, p + Math.round((k.length - p) / (key.length - p) * (en.length - p)));
}
function lookup(v) { const k = norm(v); return T[k] ?? typedPrefix(k); }

function textNode(n) {
  const v = n.nodeValue;
  if (done.get(n) === v || !CJK.test(v) || n.parentElement?.closest(SKIP)) return;
  const en = lookup(v); if (en == null) return;
  const lead = /^\s/.test(v) ? ' ' : '', trail = /\s$/.test(v) && !/\s$/.test(en) ? ' ' : '';
  n.nodeValue = lead + en + trail;
  done.set(n, n.nodeValue);
}
function attrs(el) {
  for (const a of ATTRS) { const v = el.getAttribute(a); if (v && CJK.test(v)) { const en = lookup(v); if (en != null && en !== v) el.setAttribute(a, en); } }
}
function htmlEntry(el) {
  const en = H[norm(el.innerHTML)];
  if (en == null) return false;
  el.innerHTML = en; return true;
}
/* an English sub-label right after a Chinese label (<small>Overview</small> etc.) repeats the translated label: hide it.
   Eyebrow sub-labels always restate the topic; elsewhere only word-like labels count (acronym lists stay). */
function markSubs(root) {
  const scope = root.nodeType === 1 ? root : document.body;
  const cand = [...scope.querySelectorAll('.eyebrow > span, small, span.en')];
  if (scope.matches?.('.eyebrow > span, small, span.en')) cand.push(scope);
  for (const el of cand) {
    if (CJK.test(el.textContent) || (!/[a-z]/.test(el.textContent) && !el.matches('.eyebrow > span'))) continue;
    let p = el.previousSibling;
    while (p && p.nodeType === 3 && !p.nodeValue.trim()) p = p.previousSibling;
    if (p && CJK.test(p.textContent)) el.classList.add('i18n-sub');
  }
}
/* headline tightening wraps CJK punctuation in <span class="pz"> — unwrap so whole headlines match */
function unwrapPz(root) {
  const scope = root.nodeType === 1 ? root : document.body;
  for (const s of scope.querySelectorAll('.pz')) { const p = s.parentNode; s.replaceWith(s.textContent); p.normalize(); }
}
/* cover map pins size their pill from the Chinese character count: refit to the English label */
function refitPins(root) {
  const scope = root.nodeType === 1 ? root : document;
  for (const g of scope.querySelectorAll('svg g.pin g[transform]')) {
    const rect = g.querySelector(':scope > rect'), txt = g.querySelectorAll(':scope > text')[1];
    if (!rect || !txt || !done.has(txt.firstChild)) continue;
    const w0 = +rect.getAttribute('width'), w = Math.ceil(+txt.getAttribute('x') + txt.getComputedTextLength() + 16);
    const m = /translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/.exec(g.getAttribute('transform')); if (!m) continue;
    rect.setAttribute('width', w);
    if (+m[1] < -15) g.setAttribute('transform', `translate(${+m[1] - (w - w0)} ${m[2]})`);   // left-side pill grows leftward
  }
}

function apply(root = document.body) {
  if (root.nodeType === 3) { textNode(root); return; }
  if (root.nodeType !== 1 || root.closest?.(SKIP)) return;
  unwrapPz(root); markSubs(root);
  const texts = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) if (CJK.test(n.nodeValue)) texts.push(n);
  const seen = new Set();
  for (const n of texts) {
    if (!n.isConnected) continue;
    let el = n.parentElement;
    for (let d = 0; d < 3 && el && root.contains(el); d++, el = el.parentElement) {   // element-level entries first
      if (seen.has(el)) break; seen.add(el);
      if (htmlEntry(el)) break;
    }
    if (n.isConnected) textNode(n);
  }
  attrs(root); root.querySelectorAll('[aria-label],[title],[alt]').forEach(attrs);
  refitPins(root);
}

function missing(log = true) {
  const out = [], where = n => { const s = (n.nodeType === 1 ? n : n.parentElement)?.closest('[data-id]'); return s ? s.dataset.id : 'chrome'; };
  if (CJK.test(document.title)) out.push({ slide: 'head', kind: 'title', text: document.title });
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) if (CJK.test(n.nodeValue) && !n.parentElement.closest(SKIP)) out.push({ slide: where(n), kind: 'text', text: norm(n.nodeValue) });
  document.body.querySelectorAll('*').forEach(el => { if (el.closest(SKIP)) return; for (const a of ATTRS) { const v = el.getAttribute(a); if (v && CJK.test(v)) out.push({ slide: where(el), kind: '@' + a, text: v }); } });
  if (log) out.length ? console.table(out) : console.log('I18N: no CJK left');
  return out;
}

function set(l) {
  if (!['zh', 'en', 'ja'].includes(l) || l === lang) return;
  let stored = true; try { localStorage.setItem(STORE, l); } catch { stored = false; }
  const u = new URL(location.href);
  if (!stored || u.searchParams.has('lang')) { u.searchParams.set('lang', l); location.replace(u.href); }
  else location.reload();
}

/* ---------- toggle in the pager ---------- */
(function toggle() {
  const pager = document.querySelector('.chrome .pager'); if (!pager) return;
  const labels = {
    zh: ['语言', '日间', '夜间', '切换显示模式'],
    en: ['Language', 'Day', 'Night', 'Switch display mode'],
    ja: ['言語', '昼間', '夜間', '表示モード切替']
  }[lang];
  const group = document.createElement('div');
  group.className = 'deck-languages';
  group.dataset.i18n = 'skip';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', labels[0]);
  for (const [code, name] of [['zh','中文'], ['en','EN'], ['ja','日本語']]) {
    const button = document.createElement('button');
    button.lang = code;
    button.textContent = name;
    button.setAttribute('aria-pressed', String(code === lang));
    button.onclick = () => set(code);
    group.append(button);
  }
  const theme = document.createElement('button');
  theme.id = 'themeBtn';
  theme.dataset.i18n = 'skip';
  const sync = () => {
    const night = document.documentElement.dataset.theme === 'night';
    theme.textContent = night ? '☾ ' + labels[2] : '☀ ' + labels[1];
    theme.setAttribute('aria-label', labels[3] + ' · ' + (night ? labels[1] : labels[2]));
    theme.setAttribute('aria-pressed', String(night));
  };
  theme.onclick = () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
    try { localStorage.setItem('deck.theme', root.dataset.theme); } catch {}
    sync();
  };
  sync();
  pager.append(group, theme);
})();

window.I18N = { lang, set, missing, apply, dict: T };
if (lang === 'zh') return;

/* ---------- EN: translate now (before first paint), then keep watching ---------- */
const t0 = T[norm(document.title)]; if (t0) document.title = t0;
apply(document.body);
document.documentElement.classList.remove('i18n-pending');   // shown now (hidden by the inline script in <head>)
new MutationObserver(ms => {
  for (const m of ms) {
    if (m.type === 'childList') m.addedNodes.forEach(n => apply(n));
    else if (m.type === 'characterData') textNode(m.target);
    else if (m.type === 'attributes') attrs(m.target);
  }
}).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();

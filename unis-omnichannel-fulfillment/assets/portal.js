/* Interactive Client Portal walkthrough for the deck. All records are demo data. */
(() => {
'use strict';

const slide = document.querySelector('[data-id=portal]');
const el = document.getElementById('scPortal');
const { $, $$, STEPS, hooks, ptsList } = window.DECK;

STEPS.portal = [
  { t: '全程追踪', en: 'Shipment Tracking', m: '凭货运单号、提单号或柜号检索，航线、进度与业务里程碑一页看清。', b: ['海运、清关、提柜派送、预约到仓、收货逐段呈现', '预计到港、到仓时间与承运信息随单可查'] },
  { t: '场站进出', en: 'Entry Monitor', m: '车辆进闸、靠台、离台、出闸，每一步的时间与现场照片在线可查。', b: ['司机、承运商、车头、挂车与封条一并呈现', '关联月台位置与收货单、装车单'] },
  { t: '仓库地图', en: 'Warehouse Map', m: '在地图上切换仓库、按库位查看库存，色阶标示多少。', b: ['按客户、货权与货品检索', '库区、货架、地堆、月台图层可开关', '点开库位即见托盘、货品与数量'] },
  { t: 'AI 助手', en: 'AI Assistant', m: '用自然语言查询入库、出库与库存，无需在模块间来回切换。', b: ['答案基于实时业务数据，注明来源与取数时间', '批量与复杂任务可转入智能体工作台'] }
];

/* ---------- icons: lucide line set, as used by the real Client Portal (24-unit grid, stroked) ---------- */
const P = {
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  box: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="m7.5 4.27 9 5.15"/>',
  wh: '<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect width="12" height="12" x="6" y="10"/>',
  outb: '<path d="M12 22v-9"/><path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"/><path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"/><path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z"/>',
  send: '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  map: '<path d="M14.11 5.55a2 2 0 0 0 1.79 0l3.66-1.83A1 1 0 0 1 21 4.62v12.76a1 1 0 0 1-.55.9l-4.55 2.27a2 2 0 0 1-1.79 0l-4.21-2.1a2 2 0 0 0-1.79 0l-3.66 1.83A1 1 0 0 1 3 19.38V6.62a1 1 0 0 1 .55-.9l4.55-2.27a2 2 0 0 1 1.79 0z"/><path d="M15 5.76v15"/><path d="M9 3.24v15"/>',
  gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  home: '<path d="M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z" fill="currentColor" stroke="none"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  lang: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  shield: '<path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" fill="currentColor" stroke="none"/><path d="M12 8.2v3.6M12 15.3v.1" stroke="#fff" stroke-width="2.2"/>',
  chev: '<path d="m9 18 6-6-6-6"/>',
  updn: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  pin: '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  cam: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  inv: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  bld: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  hist: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  swap: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  fit: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
  ship: '<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',
  shield2: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  sliders: '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>'
};
const ic = (n, c = '') => `<svg class="cp-i${c ? ' ' + c : ''}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const tag = (t, c = '') => `<span class="cp-tag ${c}">${t}</span>`;
/* the item hexagon mark — the portal's own logo next to "Client Portal" */
const HEX = 'M184.716 47.5373L109.345 3.26979C102.354 -0.793707 93.7071 -0.793707 86.7159 3.26979L11.2841 47.5373C4.29287 51.6008 0 59.2353 0 67.4239V156.02C0 164.209 4.29287 171.844 11.2841 175.907L86.7159 220.175C93.7071 224.238 102.354 224.238 109.345 220.175L184.716 175.907C191.707 171.844 196 164.209 196 156.02V67.4239C196 59.2353 191.707 51.6008 184.716 47.5373ZM122.653 191.607C122.653 193.7 121.549 195.609 119.771 196.655L100.944 207.738C100.085 208.23 99.0426 208.477 98.0613 208.477C97.0801 208.477 96.0989 208.23 95.179 207.738L76.3517 196.655C74.5732 195.609 73.4693 193.7 73.4693 191.607V146.416C73.4693 145.184 73.8373 144.015 74.5119 143.091C74.8799 143.584 75.3705 144.076 75.9224 144.507L81.8098 148.017C81.8098 148.017 95.4856 156.02 95.5469 156.02C96.3442 156.451 97.2028 156.636 98.1227 156.636C98.9812 156.636 99.8398 156.451 100.698 156.02C100.76 156.02 114.436 148.017 114.436 148.017C114.436 148.017 120.262 144.569 120.323 144.507C120.875 144.138 121.365 143.645 121.733 143.091C122.408 144.015 122.776 145.184 122.776 146.416L122.653 191.607ZM122.653 122.589C122.653 124.682 121.549 126.529 119.832 127.576L100.944 138.658C100.024 139.212 99.0425 139.459 98 139.397C97.0188 139.397 95.9762 139.151 95.0563 138.658L76.1677 127.576C74.3892 126.529 73.3467 124.621 73.3467 122.589V100.486C73.3467 99.9319 73.4693 99.3778 73.592 98.8236C74.0213 97.4076 74.8799 96.2378 76.1677 95.4374L95.1177 84.2935C96.0376 83.7394 97.0188 83.4931 98.0613 83.5547C99.0426 83.5547 99.9625 83.801 100.821 84.2935L119.771 95.4374C121.059 96.1762 121.979 97.4076 122.347 98.8236C122.531 99.3778 122.592 99.8703 122.592 100.486L122.653 122.589Z';
const logo = `<div class="cp-logo"><svg class="cp-hex" viewBox="0 0 196 224" aria-hidden="true"><path fill-rule="evenodd" d="${HEX}"/></svg><b>Client Portal</b></div>`;

const CUSTOMER = 'NOVA ELECTRONICS NA';
const FACILITIES = [
  { id: 'north', name: 'EL PASO NORTH', pin: [221, 269], building: [317, 344, -42] },
  { id: 'south', name: 'EL PASO SOUTH', pin: [233, 280], building: [290, 122, -42] }
];
const [NORTH, SOUTH] = FACILITIES;
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const button = (label, action, options = '') => `<button type="button" data-action="${action}" ${options}>${label}</button>`;
const primary = '<button type="submit" class="cp-primary">Search</button>';
const reset = '<button type="reset" class="cp-outline">Reset</button>';
const field = (label, input) => `<label class="cp-field"><span>${label}</span>${input}</label>`;
const option = (value, label = value) => `<option value="${value}">${label}</option>`;
const select = (name, options) => `<select name="${name}">${options.join('')}</select>`;
const input = (name, placeholder = '', type = 'search') => `<input type="${type}" name="${name}" placeholder="${placeholder}">`;
const table = (columns, rows, empty = 'No matching records.') => `<table><thead><tr>${columns.map(title => `<th scope="col">${title}</th>`).join('')}</tr></thead>
  <tbody>${rows.length ? rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('') : `<tr><td class="cp-empty" colspan="${columns.length}">${empty}</td></tr>`}</tbody></table>`;
const matches = (query, ...values) => values.some(value => String(value).toLowerCase().includes(query.trim().toLowerCase()));

const NAV = [
  ['cart', 'Purchase Management'], ['cart', 'Sales Order'], ['grid', 'Work Order'], ['box', 'Inbound'], ['wh', 'Inventory'],
  ['outb', 'Outbound'], ['send', 'Integrations'], ['undo', 'Returns'], ['truck', 'Yard Management', 'Entry Monitor', 1],
  ['wh', 'Supply Chain Mgmt'], ['send', 'International', 'Shipment Tracking', 0], ['wallet', 'Finance'], ['map', 'Warehouse Map', 'My Inventory', 2]
];
const navItem = ([icon, label, child, module]) => child
  ? `${button(`${ic(icon)}<span>${label}</span>${ic('chev', 'cv')}`, 'module', `class="cp-ni" data-module="${module}" aria-expanded="false"`)}
     <div class="cp-sub" data-sub="${module}" hidden>${button(child, 'module', `data-module="${module}"`)}</div>`
  : `<div class="cp-ni">${ic(icon)}<span>${label}</span>${ic('chev', 'cv')}</div>`;
const user = '<div class="cp-usr"><i>DE</i><span>Demo customer</span></div>';
const sideMain = `<div class="cp-sbm">${logo}<div class="cp-sch">${ic('search')}Search menu or function</div>
  <nav class="cp-nav" aria-label="Client Portal modules">${NAV.map(navItem).join('')}</nav>
  <div class="cp-sec sys">System</div>${navItem(['gear', 'System Management'])}
  ${button(`<i>${ic('bot')}</i><div><b>AI Agents</b><small>Your AI agent</small></div>${ic('chev', 'cv')}`, 'module', 'class="cp-agc" data-module="3"')}${user}</div>`;
const sideAI = `<div class="cp-sba" hidden>${logo}
  ${button(`${ic('back')}Back to Menu`, 'main-menu', 'class="cp-bk"')}
  <div class="cp-agh"><i>${ic('bot')}</i><b>AI Agents</b></div>
  ${button('Chat', 'new-chat', 'class="cp-am on"')}<div class="cp-am">Agent Workstation</div><div class="cp-am">Customize</div><div class="cp-am">Marketplace</div>
  <div class="cp-rc">${ic('hist')}RECENTS</div><div class="cp-recents"></div>${user}</div>`;
const top = `<div class="cp-top">${ic('panel', 'sbt')}<span class="hm">${ic('home')}</span><span class="ht">${ic('heart')}</span>
  <span class="r">${ic('help')}Help</span><span>${ic('moon')}</span><span>${ic('lang')}</span>
  ${button(`${ic('shield')}Assistant`, 'module', 'class="as" data-module="3"')}</div>`;

const SHIPMENT_STATUS = ['Booked', 'In Transit', 'Arrived', 'Customs Released', 'Available', 'Dispatched', 'OFD', 'Delivered', 'Receiving', 'Received'];
const SHIPMENTS = [
  { no: 'NBRVS2611207', mbl: 'MAEU263845120', bol: 'BOL-2611207', load: 'LD-40196', container: 'MSKU8812048', status: 'Dispatched', eta: 'Nov 28, 2026 06:00', facility: NORTH.id },
  { no: 'NBRVS2611284', mbl: 'MAEU263845197', bol: 'BOL-2611284', load: 'LD-40201', container: 'MSKU8812053', status: 'In Transit', eta: 'Dec 05, 2026 12:00', facility: NORTH.id },
  { no: 'NBRVS2611291', mbl: 'MAEU263845201', bol: 'BOL-2611291', load: 'LD-40205', container: 'MSKU8812082', status: 'Arrived', eta: 'Dec 02, 2026 08:00', facility: SOUTH.id },
  { no: 'NBRVS2611306', mbl: 'MAEU263845217', bol: 'BOL-2611306', load: 'LD-40212', container: 'MSKU8812121', status: 'Customs Released', eta: 'Dec 01, 2026 15:00', facility: SOUTH.id },
  { no: 'NBRVS2611311', mbl: 'MAEU263845232', bol: 'BOL-2611311', load: 'LD-40218', container: 'MSKU8812150', status: 'Booked', eta: 'Dec 10, 2026 14:00', facility: NORTH.id },
  { no: 'NBRVS2611318', mbl: 'MAEU263845244', bol: 'BOL-2611318', load: 'LD-40221', container: 'MSKU8812166', status: 'In Transit', eta: 'Dec 08, 2026 11:00', facility: SOUTH.id },
  { no: 'NBRVS2611325', mbl: 'MAEU263845260', bol: 'BOL-2611325', load: 'LD-40232', container: 'MSKU8812187', status: 'Arrived', eta: 'Dec 03, 2026 14:00', facility: NORTH.id },
  { no: 'NBRVS2611329', mbl: 'MAEU263845266', bol: 'BOL-2611329', load: 'LD-40236', container: 'MSKU8812201', status: 'In Transit', eta: 'Dec 06, 2026 06:00', facility: NORTH.id },
  { no: 'NBRVS2611332', mbl: 'MAEU263845271', bol: 'BOL-2611332', load: 'LD-40241', container: 'MSKU8812211', status: 'Available', eta: 'Dec 01, 2026 07:00', facility: SOUTH.id },
  { no: 'NBRVS2611341', mbl: 'MAEU263845289', bol: 'BOL-2611341', load: 'LD-40252', container: 'MSKU8812238', status: 'Received', eta: 'Nov 29, 2026 06:00', facility: NORTH.id }
];
const PH = [['Ocean', 'oc'], ['Customs', 'cu'], ['Drayage', 'dr'], ['Warehouse', 'wh']];
const facilityOptions = [option('', 'All Facilities'), ...FACILITIES.map(facility => option(facility.id, facility.name))];
const customerOptions = [option(CUSTOMER)];
const heading = (title, back = '') => `<div class="cp-hd">${back}<h1>${title}</h1></div>`;
const back = (label, action) => button(ic('back') + label, action, 'class="cp-back"');
const shipmentPage = `<div class="cp-pad cp-shipment-list">${heading('Shipment Tracking')}
  <form class="cp-card cp-ship-form" data-form="shipment">${field('Customer', select('customer', customerOptions))}
    ${field('Facility', select('facility', facilityOptions))}
    ${field('<span class="cp-sr">Search shipment identifiers</span>', input('query', 'Search Shipment No., HBL, MBL, BOL, Load #, Container No.'))}
    <div class="cp-form-actions">${button(ic('sliders') + 'Advanced Filters', 'shipment-advanced', 'class="cp-outline" aria-expanded="false"')}${primary}</div>
    <div class="cp-advanced" hidden>${field('Origin', input('origin', 'Origin'))}${field('Destination', input('destination', 'Destination'))}</div>
  </form>
  <div class="cp-status-filters"></div><div class="cp-shipment-results"></div>
</div><div class="cp-pad cp-shipment-detail" hidden></div>`;

const kv = (label, value, detail = '') => `<div class="cp-kv"><small>${label}</small><b>${value}</b>${detail ? `<em>${detail}</em>` : ''}</div>`;
const shipStatus = status => tag(status, ({
  Arrived: 'amber', 'In Transit': 'bl', Received: 'gn', Dispatched: 'pu', 'Customs Released': 'gn'
})[status] || '');
const SHIP_COLUMNS = ['Shipment No. / HBL', 'Status', 'Container(s)', 'Origin', 'Destination', 'ETA (ARV)', 'Customer', 'Received Time'];
const SHIP_TABS = ['Overview', 'Containers (Drayage)', 'Items SKUs', 'Customs Clearance', 'Drayage Load'];
/* route map: simplified coastlines in Web Mercator, framed on the two reported points; the line between them
   is the great circle, as the real map draws it (so it leaves the frame over the North Pacific) */
const MW = 646, MH = 262, LON0 = 95, S = MW / (200 * Math.PI / 180), YT = Math.log(Math.tan(Math.PI / 4 + 62 * Math.PI / 360));
const prj = ([lon, lat]) => [((lon < 0 ? lon + 360 : lon) - LON0) * Math.PI / 180 * S, (YT - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))) * S];
const poly = pts => 'M' + pts.map(p => prj(p).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
const LAND = [
  /* North & Central America */
  [[-170, 66], [-165, 62], [-162, 58.5], [-157, 57], [-152, 58], [-146, 61], [-140, 59.8], [-136, 58], [-133, 55], [-130, 54], [-128, 51], [-124.5, 48.5], [-124, 46], [-124.2, 42], [-123.8, 39.5], [-122.5, 37.5],
   [-120.6, 34.6], [-118.3, 33.8], [-117.1, 32.5], [-115.8, 30.3], [-114.5, 28], [-112.2, 26], [-109.9, 22.9], [-110.6, 24.6], [-112.2, 27.6], [-113.6, 30.8], [-114.7, 31.8], [-112.8, 31.3], [-110.9, 27.9], [-109.3, 26],
   [-106.4, 23.2], [-105.3, 20.5], [-103.7, 18.5], [-101, 17.3], [-98, 16.1], [-94.5, 16.1], [-92.2, 14.5], [-90, 13.7], [-87.5, 13], [-85.7, 11.1], [-85.8, 10], [-83.6, 8.5], [-80, 7.2], [-77.8, 7.5], [-77.3, 8.6],
   [-79.5, 9.4], [-81.8, 9], [-83.6, 10.8], [-83.4, 14.9], [-85, 16], [-88.2, 15.8], [-88.3, 18.5], [-87.5, 21.5], [-90.4, 21.1], [-91.4, 18.7], [-94.4, 18.2], [-96.5, 19.9], [-97.7, 22], [-97.2, 25.9], [-97.4, 27.8],
   [-94.7, 29.4], [-91.5, 29.5], [-89.2, 30.2], [-89.4, 29], [-88.5, 30.4], [-85.3, 29.7], [-84, 30], [-82.8, 28.2], [-82, 26.5], [-81, 25.2], [-80.1, 25.8], [-80.6, 28.4], [-81.4, 30.7], [-81.1, 32.1], [-79.2, 33.2],
   [-77.9, 34], [-75.5, 35.3], [-76.3, 37], [-75.9, 38.3], [-74, 40.5], [-71, 41.5], [-70, 41.8], [-70.6, 43.1], [-67, 44.8], [-64.7, 45.2], [-61, 45.3], [-60, 46.2], [-64.5, 48.5], [-59.5, 47.6], [-56, 52],
   [-61, 56], [-64.5, 60], [-70, 61], [-78, 62.5], [-95, 70], [-120, 70], [-140, 70], [-160, 70]],
  /* South America (northern part) */
  [[-77.3, 8.6], [-76, 9.4], [-75.5, 10.5], [-73.3, 11.3], [-71.6, 12.4], [-70, 12.2], [-68.2, 10.5], [-64, 10.6], [-61.8, 10.7], [-60, 8.5], [-57.5, 6], [-54, 5.7], [-51.5, 4.2], [-50, 1.8], [-48.5, -1],
   [-44.5, -2.5], [-40, -2.9], [-35.2, -5.5], [-35, -20], [-75, -20], [-76, -14], [-80.5, -6], [-81, -3], [-80, -1.5], [-80.4, 0.5], [-79, 1.6], [-78.5, 2.5], [-77.4, 4], [-77.4, 7]],
  /* Cuba, Hispaniola, Jamaica */
  [[-84.9, 21.9], [-82.6, 22.7], [-80, 23.1], [-77.2, 21.6], [-74.2, 20.2], [-75.6, 19.9], [-77.7, 19.9], [-78.7, 21.6], [-81.8, 22.2], [-83.5, 21.9]],
  [[-74.4, 19.8], [-72.8, 19.9], [-70, 19.7], [-68.4, 18.5], [-70, 18.2], [-71.4, 17.6], [-74.3, 18.3]],
  [[-78.3, 18.4], [-76.2, 18], [-76.9, 17.8], [-78, 18.2]],
  /* East & Southeast Asia, Russian Far East */
  [[90, 22], [92, 21.8], [94.3, 18.5], [94.6, 16], [97.5, 16.5], [98.3, 13.5], [98.6, 9.5], [98.3, 8], [100.3, 6.4], [101, 3], [103.5, 1.3], [104.2, 1.4], [103.4, 4.2], [102.2, 6.2], [100.5, 7.4], [99.2, 9.2],
   [100, 12.6], [100.9, 13.5], [102.6, 12.2], [103.6, 10.5], [104.8, 8.6], [106.2, 9.4], [109, 11.6], [109.3, 13.4], [108.8, 15.4], [106.8, 17.3], [105.7, 18.9], [106.6, 20.3], [108, 21.5], [110, 21.3], [111.6, 21.6],
   [113.5, 22.2], [116.5, 22.9], [117.3, 23.6], [119.6, 25.6], [120.4, 26.9], [121.6, 28.3], [121.9, 29.9], [121.9, 30.9], [120.7, 32.4], [120.3, 34.3], [119.2, 35], [120.6, 36.1], [122.5, 37], [121, 37.7], [118.9, 37.5],
   [117.8, 38.6], [118.6, 39.2], [121, 40.9], [121.3, 39.5], [121.6, 38.9], [122.3, 40.4], [124.2, 39.8], [124.7, 38.1], [126.1, 37.7], [126.5, 36], [126.3, 34.5], [127.5, 34.6], [129.3, 35.3], [129.4, 36.8], [128.4, 38.6],
   [127.5, 39.8], [129.7, 40.9], [129.8, 42.4], [131, 42.7], [133, 42.8], [135.5, 43.9], [138.2, 46.9], [140.4, 48.8], [140.5, 51.5], [141.4, 53.3], [137, 54], [135.2, 54.8], [137.8, 56.5], [142, 59], [150, 59.5],
   [155, 59.3], [156.8, 61.5], [163, 62], [160, 60], [156.7, 57.5], [156, 51], [158.3, 52.9], [162, 56], [163.3, 58], [170, 60], [180, 65], [180, 72], [90, 72]],
  /* Japan, Taiwan, Hainan */
  [[129.8, 33.2], [130.6, 31.2], [131.5, 31.6], [132, 33], [133.6, 33.4], [134.7, 33.8], [135.8, 33.5], [136.9, 34.3], [138.8, 34.6], [139.8, 35], [140.8, 35.7], [140.6, 36.9], [141, 38.3], [141.9, 39.5], [141.4, 41.4],
   [140, 40.6], [139.9, 39.2], [139, 37.9], [137.3, 36.8], [136.7, 37.2], [136, 35.7], [133.2, 35.6], [131, 34.4]],
  [[140, 41.5], [141.2, 41.8], [143.2, 42], [145.5, 43.3], [144.3, 44.2], [141.9, 45.5], [141.4, 43.5], [140.3, 43.3]],
  [[120.1, 23], [121, 22], [121.9, 24.9], [121.5, 25.3], [120.7, 24.5]],
  [[108.6, 19.2], [110, 20.1], [111, 19.6], [110.1, 18.2], [108.7, 18.5]],
  /* Philippines */
  [[119.8, 16.4], [120.6, 18.6], [122.3, 18.4], [122, 16], [124, 13.8], [123.3, 13], [121.7, 13.9], [120.6, 14.2], [120, 15]],
  [[124.3, 12.5], [125.6, 11.3], [125, 10.1], [124.3, 11.3]],
  [[122, 7], [123.5, 8.5], [125.5, 9.7], [126.5, 7.2], [125.5, 5.8], [124, 6.4]],
  /* Borneo, Sumatra, Sulawesi, New Guinea */
  [[109, 1.5], [110.1, 1.7], [111.5, 2.6], [113, 3.2], [115.5, 5.2], [117, 7], [118.6, 5.6], [119.3, 5.2], [118, 4.3], [117.7, 1], [116.6, -1.5], [116, -3.8], [114.5, -4], [111.7, -3.2], [110.2, -2.9], [109.5, -0.6]],
  [[95.3, 5.6], [97.5, 5.2], [100.4, 2.2], [103.8, -0.6], [106, -3], [105.8, -5.9], [104.5, -5.9], [102.3, -4], [100.3, -0.8], [98.6, 1.7]],
  [[119.4, -5.5], [119.6, -0.5], [120.8, 1.3], [124.9, 1.5], [123, 0.5], [121, 0.4], [121.3, -1], [123.3, -0.9], [121.4, -1.9], [122.5, -4.6], [121.3, -4.8], [120.4, -3.2]],
  [[131, -1.2], [134, -0.9], [137.8, -1.5], [141, -2.6], [145, -4.8], [147.5, -6.1], [150.6, -10.6], [146, -8], [144, -7.8], [141, -9.1], [138.9, -8.1], [137.6, -5.2], [134.2, -3.9], [132.4, -4.1], [131.9, -2.8]],
  /* Hawaii (Big Island + Maui/Oahu as one speck each) */
  [[-155.9, 19.1], [-155, 19.5], [-155.9, 20.2], [-156.1, 19.7]], [[-158.3, 21.6], [-157.7, 21.3], [-158.1, 21.3]]
];
const ORIG = [121.6, 29.9], DEST = [-81.1, 32.1];   // Ningbo → Savannah
const gc = (() => {
  const r = Math.PI / 180, v = ([lo, la]) => [Math.cos(la * r) * Math.cos(lo * r), Math.cos(la * r) * Math.sin(lo * r), Math.sin(la * r)];
  const a = v(ORIG), b = v(DEST), w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), out = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64, k1 = Math.sin((1 - t) * w) / Math.sin(w), k2 = Math.sin(t * w) / Math.sin(w), p = a.map((x, j) => k1 * x + k2 * b[j]);
    out.push(prj([Math.atan2(p[1], p[0]) / r, Math.asin(p[2]) / r]));
  }
  return 'M' + out.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L');
})();
const lbl = (t, ll, c = 'cn') => { const [x, y] = prj(ll); return `<text class="${c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${t}</text>`; };
const [ox, oy] = prj(ORIG), [dx, dy] = prj(DEST);
const routeSvg = `<svg class="cp-rmap" viewBox="0 75 ${MW} 156" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Shipment route from Ningbo to Savannah">
  <rect width="${MW}" height="${MH}" class="sea"/>${LAND.map(p => `<path class="ld" d="${poly(p)}"/>`).join('')}
  ${lbl('China', [112, 33])}${lbl('Japan', [138.5, 37.6])}${lbl('Philippines', [122.5, 11.2])}${lbl('United States', [-98, 38])}${lbl('Mexico', [-102, 24])}${lbl('Canada', [-105, 56])}
  ${lbl('Colombia', [-73.5, 5])}${lbl('Indonesia', [114, -1])}${lbl('Pacific Ocean', [-150, 30], 'oc')}${lbl('North Pacific Ocean', [168, 42], 'oc')}${lbl('Gulf of Mexico', [-90, 25.2], 'oc sm')}
  <path class="rte" d="${gc}" pathLength="1"/>
  <circle class="og" cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="5"/><circle class="ar" cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="5"/>
  <text class="mk" x="${(ox + 9).toFixed(1)}" y="${(oy + 4).toFixed(1)}">Origin</text><text class="mk" x="${(dx - 9).toFixed(1)}" y="${(dy + 4).toFixed(1)}" text-anchor="end">Arrival Port</text>
</svg>`;
/* [phase icon, title, badge, rows: [status, @where, time, state d=done c=current]] */
const MS = [
  ['ship', 'International Transportation', 'Completed', [['Booked', '@ Ningbo', 'Oct 16, 2026 10:05', 'd'], ['Departed', '@ Ningbo', 'Oct 24, 2026 18:20', 'd'], ['Arrived', '@ Savannah', 'Nov 28, 2026 06:42', 'd']]],
  ['shield2', 'Customs Clearance', 'Completed', [['Customs Released', '', 'Nov 30, 2026 15:12', 'd']]],
  ['truck', 'Drayage', 'In Progress', [['Available', '', 'Dec 01, 2026 08:00', 'd'], ['Dispatched', '', 'Dec 03, 2026 07:40', 'c'], ['OFD'], ['Delivered'], ['Returned']]],
  ['bld', 'Warehouse Appointment', '', [['Vehicle Arrived'], ['Unloading']]],
  ['wh', 'Warehouse Receiving', '', [['Receiving'], ['Received']]]
];
function timelineFor(shipment) {
  const cutoff = SHIPMENT_STATUS.indexOf(shipment.status);
  const statuses = new Map(Object.entries({ Departed: 'In Transit', 'Vehicle Arrived': 'Delivered', Unloading: 'Receiving' }));
  return `<div class="cp-card cp-ms"><b class="tt">Business Milestone Timeline</b>${MS.map(([icon, title, , rows]) => {
    const milestones = rows.map(([name, where = '', time = '']) => {
      const index = SHIPMENT_STATUS.indexOf(statuses.get(name) || name);
      const state = index >= 0 && index <= cutoff ? (index === cutoff ? 'c' : 'd') : '';
      const timestamp = shipment === SHIPMENTS[0] ? time : name === 'Arrived' ? shipment.eta : '';
      return { name, where, state, timestamp };
    });
    const done = milestones.every(row => row.state);
    const started = milestones.some(row => row.state);
    return `<div class="gp ${done ? 'd' : started ? 'c' : ''}"><div class="gh"><i>${ic(icon)}</i><b>${title}</b>${done ? tag('Completed', 'gn') : started ? tag('In Progress', 'pu') : ''}</div>
      ${milestones.map(({ name, where, state, timestamp }) => `<div class="mr ${state}"><i></i><span class="ch">${name}</span><span class="w">${where}</span>
        ${state && timestamp ? `<span class="tm">${ic('clock')}${timestamp}</span>` : ''}</div>`).join('')}</div>`;
  }).join('')}</div>`;
}

function shipmentDetail(shipment) {
  const progress = { Booked: 5, 'In Transit': 14, Arrived: 25, 'Customs Released': 50, Available: 55, Dispatched: 60, Received: 100 }[shipment.status];
  const arrived = progress >= 25;
  const info = `<aside class="cp-card cp-info">${kv('CUSTOMER', CUSTOMER)}${tag('Ocean', 'bl pill')}
    ${kv('SHIPMENT NO.', shipment.no)}${kv('HBL', shipment.no)}${kv('MBL', shipment.mbl)}${kv('CONTAINER', shipment.container)}
    ${kv('CARRIER / VESSEL', 'OCEAN CARRIER · VOYAGE 62')}${kv('CURRENT MILESTONE', shipment.status)}
    ${kv('POD ETA', shipment.eta)}${kv('WAREHOUSE ETA', progress >= 55 ? 'Dec 03, 2026 13:00' : '—')}${kv('WEIGHT', '6,912 KG', 'Full Container Load')}</aside>`;
  const overall = `<div class="cp-card cp-prog"><div class="hdr"><b>Overall Progress</b><span class="pct">${progress}%</span></div>
    <div class="bar">${PH.map(([, color], index) => `<i><b style="width:${Math.min(100, Math.max(0, (progress - index * 25) * 4))}%;background:var(--cp-${color})"></b></i>`).join('')}</div>
    <div class="lb">${PH.map(([name]) => `<span>${name.toUpperCase()}</span>`).join('')}</div></div>`;
  const shipmentRoute = `<div class="cp-card cp-route"><div class="hdr"><div><b>Shipment Route</b><small>2 reported route points</small></div>
    ${button(ic('expand'), 'route-expand', 'class="cp-outline" aria-label="Expand shipment route" aria-expanded="false"')}</div>
    <div class="mp">${routeSvg}<div class="cp-route-tools">
      ${button(ic('fit'), 'route-reset', 'aria-label="Reset route map"')}${button('−', 'route-zoom-out', 'aria-label="Zoom out"')}${button('+', 'route-zoom-in', 'aria-label="Zoom in"')}</div></div>
    <div class="ft"><div><b><i class="dt gy"></i>Origin</b><em>${progress > 5 ? 'Departed' : 'Booked'}</em><span>Ningbo</span></div>
      <div><b><i class="dt ${arrived ? 'gr' : 'gy'}"></i>Arrival Port</b><em>${arrived ? 'Arrived' : 'ETA'}</em><span>Savannah</span><small>${shipment.eta}</small></div><div class="gz"></div></div></div>`;
  const overview = `<div class="cp-sd">${info}<div class="cp-sdr"><div class="cp-od"><span><i class="dt g"></i>ORIGIN: <b>Ningbo</b></span>
    ${ic('chev', 'ar')}<span><i class="dt r"></i>DESTINATION: <b>Savannah</b></span>
    <span class="ph">PHASE: ${PH.map(([name, color]) => `<i class="dt ${color}"></i>${name}`).join('')}</span></div>${overall}${shipmentRoute}${timelineFor(shipment)}</div></div>`;
  const tabs = [
    overview,
    table(['Container No.', 'Load No.', 'Status'], [[shipment.container, shipment.load, shipStatus(shipment.status)]]),
    table(['Item', 'Description', 'Quantity'], [['NW12SVR23BW', 'Server component', '40 EA']]),
    table(['MBL', 'Status'], [[shipment.mbl, progress >= 50 ? 'Customs Released' : 'Pending']]),
    table(['Load No.', 'Facility', 'Status'], [[shipment.load, FACILITIES.find(f => f.id === shipment.facility).name, progress >= 55 ? shipment.status : 'Pending']])
  ];
  return `${heading('Shipment Detail', back('Back', 'shipment-back'))}<nav class="cp-tabs" aria-label="Shipment detail">
    ${SHIP_TABS.map((name, index) => button(name, 'shipment-tab', `data-value="${index}" aria-pressed="${index === 0}"`)).join('')}</nav>
    ${tabs.map((content, index) => `<div class="cp-ship-tab" data-tab="${index}" ${index ? 'hidden' : ''}>${content}</div>`).join('')}`;
}

const ENTRY_STEPS = ['Gate Check-in', 'Window Check-in', 'Dock Check-in', 'Dock Check-out', 'Gate Check-out'];
const ENTRY_STATUS = ['Gate Checked In', 'Window Checked In', 'Dock Checked In', 'Dock Checked Out', 'Gate Checked Out'];
const ENTRY_TYPES = ['Live Delivery', 'Live Load'];
const ENTRIES = [
  { id: 'ET-852288', facility: NORTH.id, dock: 'DOCK 189', times: ['06:12', '06:20', '06:41', '09:18', '09:34'], date: '2026-12-02',
    driver: 'Demo driver A', carrier: 'Demo Gateway Drayage', tractor: '4471', equipment: 'Container',
    trailer: 'TR-4471', container: 'TGHU6618307', seal: 'ML-CN4471902', type: ENTRY_TYPES[0], direction: 'Inbound',
    receipt: 'RN-40196', load: '', photos: [['gate-ocr.webp', 'Gate check-in'], ['dock-ai-cam.webp', 'Dock check-in']] },
  { id: 'ET-852316', facility: SOUTH.id, dock: 'DOCK 192', times: ['07:11', '07:26'], date: '2026-12-02',
    driver: 'Demo driver B', carrier: 'Demo Valley Transport', tractor: '5316', equipment: 'Trailer',
    trailer: 'TR-5316', container: '', seal: '', type: ENTRY_TYPES[1], direction: 'Outbound',
    receipt: '', load: 'LD-40201', photos: [] }
];
const entryStatus = entry => ENTRY_STATUS[entry.times.length - 1];
const entryPage = `<div class="cp-pad cp-entry-list">${heading('Entry Monitor')}
  <div class="cp-rsum"></div>
  <form class="cp-card cp-flt" data-form="entry">
    ${field('Customer *', select('customer', customerOptions))}
    ${field('Facility *', select('facility', facilityOptions))}
    ${field('Status', select('status', [option('', 'All Status'), ...ENTRY_STATUS.map(t => option(t))]))}
    ${field('Entry Type', select('type', [option('', 'All Types'), ...ENTRY_TYPES.map(t => option(t))]))}
    ${field('Gate Check-in From', input('from', '', 'date'))}${field('Gate Check-in To', input('to', '', 'date'))}
    ${field('Entry ID', input('id', 'e.g. ET-852288'))}${field('Trailer', input('trailer', 'Full trailer number'))}
    ${field('Driver', input('driver', 'Type driver name to find candidates'))}
    <div class="cp-form-actions">${reset}${primary}</div>
  </form>
  <div class="cp-entry-results"></div></div><div class="cp-pad cp-entry-detail" hidden></div>`;
const entryTimestamp = (entry, index) => entry.times[index] ? `Dec 02, 2026 ${entry.times[index]} (MST)` : '—';
const entryPhoto = ([image, label], index) => `<figure>${button(`<img src="assets/real/${image}" alt="${label}">`, 'entry-photo', `data-value="${index}" aria-label="View ${label} photo"`)}<figcaption>${label}</figcaption></figure>`;
const photos = entry => entry.photos.length ? `<div class="cp-photos">${entry.photos.map(entryPhoto).join('')}</div>` : '<p class="cp-empty">No photos for this entry.</p>';
function entryCard(entry, expanded) {
  const detail = `data-value="${entry.id}" class="cp-link"`;
  return `<article class="cp-card cp-ent" data-entry="${entry.id}"><div class="eh"><b>${entry.id}</b>${tag(entryStatus(entry), expanded ? 'gy dot' : 'gn dot')}
    <span class="lc">${ic('pin')}${entry.dock}</span>${tag(CUSTOMER, 'pu')}
    <span class="r">${entry.photos.length ? ic('cam') + ` ${entry.photos.length} Photos` : ''}</span>
    ${button(ic('eye') + 'View Details', 'entry-details', detail)}</div>
    ${expanded ? `<div class="eb">
      <div class="c tl"><small>CHECK IN / OUT</small>${ENTRY_STEPS.map((label, index) => `<div><span>${label}</span><b>${entryTimestamp(entry, index)}</b></div>`).join('')}</div>
      <div class="c"><small>DRIVER</small><b>${entry.driver}</b><span>${entry.carrier}</span></div>
      <div class="c"><small>EQUIPMENT</small><b>${entry.equipment}</b><span>Tractor: ${entry.tractor}</span><span>Trailer: ${entry.trailer}</span><span>Container: ${entry.container || '—'}</span><span>Seal: ${entry.seal || '—'}</span></div>
      <div class="c"><small>ENTRY TYPE</small><b>${entry.type}</b><span>Load ID: ${entry.load || '—'}</span><span>Receipt ID: ${entry.receipt || '—'}</span></div>
      <div class="c"><small>LOCATION</small><b>${entry.dock}</b></div>
    </div>${entry.photos.length ? photos(entry) : ''}` : ''}</article>`;
}
function entrySection(title, data) {
  return `<section class="cp-card cp-entry-section"><h3>${title}</h3><dl>${data.map(([key, value]) => `<div><dt>${key}</dt><dd>${value || '—'}</dd></div>`).join('')}</dl></section>`;
}
function entryDetail(entry) {
  const timestamp = (label, index) => `<div><dt>${label}</dt><dd>${entryTimestamp(entry, index)}${entry.times[index] ? '' : '<small>Not reached yet</small>'}</dd></div>`;
  return `${heading('Entry Monitor', back('Back to Entry Monitor', 'entry-back'))}
  <div class="cp-entry-title"><h2>Entry # <span>${entry.id}</span></h2>${tag(entryStatus(entry), 'gn dot')}${tag('Manual Check In', 'pu')}
    <div>${ic('pin')}${entry.dock} · ${CUSTOMER}</div></div>
  <div class="cp-entry-grid" data-entry="${entry.id}"><div>
    <section class="cp-card cp-entry-section"><h3>Timeline</h3><dl class="cp-entry-timeline">${ENTRY_STEPS.map(timestamp).join('')}</dl></section>
    ${entrySection('Equipment', [['Equipment Type', entry.equipment], ['Tractor', entry.tractor], ['Trailer', entry.trailer], ['Container', entry.container], ['Freight Carrier', entry.carrier], ['Seal', entry.seal]])}
    ${entrySection('Direction & Load', [['Direction', entry.direction], ['Load Task', '—'], ['Load ID', entry.load], ['Load No.', entry.load], ['Receipt ID', entry.receipt], ['Appointment ID', '—'], ['Scheduled Time', '—'], ['Notes', '—']])}
    <section class="cp-card cp-entry-section"><h3>Photos & Camera (${entry.photos.length})</h3>${photos(entry)}</section>
    </div><div>
    ${entrySection('Driver', [['Name', entry.driver], ['Phone', '—'], ['License', '—'], ['Carrier', entry.carrier]])}
    ${entrySection('Location', [['Dock', entry.dock]])}
    ${entrySection('Entry Type', [['Type', entry.type], ['Direction', entry.direction]])}
  </div></div>`;
}

const LOCATIONS = [
  { id: '01.075', type: 'Floor Storage', packs: [34, 28, 52, 24] },
  { id: 'RL3', type: 'Staging', packs: [12, 12] },
  { id: '23.095', type: 'Location', packs: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4] },
  { id: '25.051', type: 'Location', packs: [30, 50, 24, 16, 20] },
  { id: '02.030', type: 'Location', packs: [22, 14, 38] },
  { id: '01.016', type: 'Location', packs: [3] },
  { id: '18.073', type: 'Rack', packs: [48, 50, 64, 74] },
  { id: 'YARD45', type: 'Yard', packs: [96] }
];
const ITEMS = [
  { code: 'NW12SVR23BW', title: 'Server components', description: 'Server component' },
  { code: 'NV54CAB88BK', title: 'Network accessories', description: 'Network cable' }
];
const LAYERS = [['Zone', '#9CA3AF'], ['Rack', '#74A5D4'], ['Bulk', '#BE9D43'], ['Dock', '#469e7a']];
const RAMP = ['#FCEFEA', '#F8CBB5', '#F0906D', '#D93B2F', '#A11B1E'];
const summary = packs => packs.reduce((sum, qty) => sum + qty, 0);
const facilityChooser = `<details class="cp-facility" open><summary>${ic('bld')}<span>Please select a warehouse first</span>${ic('updn')}</summary>
    <div class="cp-facility-list">${field('<span class="cp-sr">Search facility name</span>', input('fac-search', 'Search facility name'))}
      <small>TX</small><div>${FACILITIES.map(f => button(ic('bld') + f.name, 'facility', `data-value="${f.id}"`)).join('')}</div>
    </div></details>`;
const mapLayer = (name, color) => `<label><i style="--layer-color:${color}"></i><span>${name}</span><input type="checkbox" value="${name.toLowerCase()}" data-layer checked></label>`;
const warehousePage = `<div class="cp-mapw"><div class="cp-rail">${ic('menu')}
    ${button(ic('inv'), 'inventory-panel', 'aria-label="Inventory" aria-pressed="true"')}
    ${button(ic('layers'), 'layer-panel', 'aria-label="Layer Control" aria-pressed="true"')}</div>
  <aside class="cp-ip">${facilityChooser}
    <p class="cp-map-empty">${ic('shield2')}Please select a warehouse first</p>
    <div class="cp-stock" hidden><h2>Inventory</h2>
      <form class="sf" data-form="inventory">
        ${field('CUSTOMER', select('customer', customerOptions))}
        ${field('TITLE', select('title', [option('', 'Select'), ...ITEMS.map((item, i) => option(i, item.title))]))}
        ${field('ITEM', select('item', [option('', 'Select'), ...ITEMS.map((item, i) => option(i, item.code))]))}
        ${primary}
      </form><div class="cp-stock-results"></div>
    </div>
  </aside>
  <div class="cp-map">
    <div class="cp-map-visual"></div>
    <div class="cp-mt" aria-label="Map type">${button('Map', 'map-type', 'data-value="map" aria-pressed="true"')}
      ${button('Satellite', 'map-type', 'data-value="satellite" aria-pressed="false" disabled title="Select a warehouse to view aerial imagery"')}</div>
    ${button(ic('fit'), 'map-fit', 'class="cp-fit" aria-label="Fit map"')}
    <div class="cp-fac-chip" hidden>Facility: <b></b>${button(ic('x'), 'facility-clear', 'aria-label="Return to warehouse network"')}</div>
    <div class="cp-layer-card" hidden><div class="cp-layer-title"><b>Layer Control</b>${button(ic('undo'), 'layer-reset', 'aria-label="Reset map layers"')}</div>
      ${LAYERS.map(([name, color]) => mapLayer(name, color)).join('')}
      <b class="cp-legend-title">Inventory Legend</b>
      ${['0–40', '40–80', '80–120', '120–160', '160+'].map((range, index) => `<div class="cp-lgd"><i style="background:${RAMP[index]}"></i>${range}</div>`).join('')}
      <div class="cp-lgd"><i class="cp-match"></i>Search Match</div>
    </div>
    <span class="cp-map-source" hidden>Imagery: USDA NAIP</span>
  </div></div>`;

function networkMap() {
  const M = window.USMAP;
  const projectPin = f => `left:${100 * f.pin[0] / M.w}%;top:${100 * f.pin[1] / M.h}%`;
  return `<div class="cp-network"><svg viewBox="0 0 ${M.w} ${M.h}" preserveAspectRatio="none" role="img" aria-label="United States warehouse network">
    ${Object.entries(M.s).map(([state, shape]) => `<path d="${shape.d}"/><text x="${shape.c[0]}" y="${shape.c[1]}">${state}</text>`).join('')}</svg>
    ${FACILITIES.map(f => button(ic('pin') + `<span>${f.name}</span>`, 'facility', `class="cp-map-pin" data-value="${f.id}" style="${projectPin(f)}"`)).join('')}</div>`;
}
function locationMap(facility, stock) {
  const [x, y, angle] = facility.building;
  const selected = new Set(stock.map(loc => loc.id));
  const rack = LOCATIONS.map((loc, index) => {
    const qty = summary(loc.packs);
    const col = index % 4, row = Math.floor(index / 4);
    const tone = RAMP[Math.min(4, Math.floor(qty / 40))];
    return `<g class="cp-rack ${selected.has(loc.id) ? 'matched' : ''}" transform="translate(${-88 + col * 44} ${-37 + row * 38})" data-action="location" data-value="${loc.id}" role="button" tabindex="0" aria-label="View inventory for ${loc.id}">
      <rect width="40" height="28" rx="1" fill="${tone}"/><path d="M10 0v28m10-28v28m10-28v28"/><text x="20" y="17">${loc.id}</text></g>`;
  }).join('');
  const mapX = Math.min(90, Math.max(0, x - 330));
  const mapY = Math.min(85, Math.max(0, y - 190));
  return `<svg class="cp-site" viewBox="${mapX} ${mapY} 660 380" preserveAspectRatio="xMidYMid slice" aria-label="${facility.name} warehouse map">
    <image class="cp-site-aerial" href="assets/portal-aerial-${facility.id}.webp" width="750" height="465"/>
    <g class="cp-site-base"><rect width="750" height="465"/><path class="cp-park" d="M600 0h150v200l-100-100-130 20zM0 230l190 50-22 185H0z"/>
      <path class="cp-road major" d="M-16 130L295 480M78-18L766 340M548-15L770 115"/><path class="cp-road minor" d="M122 0l97 465M-10 250L760 35M398 480L750 150M10 414L686 112"/>
      <text x="548" y="296" transform="rotate(27 548 296)">Commerce Drive</text></g>
    <g transform="translate(${x} ${y}) rotate(${angle})">
      <rect class="cp-zone" data-map-layer="zone" x="-110" y="-60" width="220" height="120" rx="2"/>
      <rect class="cp-bulk" data-map-layer="bulk" x="86" y="-36" width="19" height="63" rx="2"/>
      <g data-map-layer="rack">${rack}</g>
      <g class="cp-docks" data-map-layer="dock">${Array.from({ length: 10 }, (_, index) => `<rect x="${-98 + index * 20}" y="54" width="12" height="6" rx="1"/>`).join('')}</g>
    </g>
  </svg>`;
}
function locationModel(location, count) {
  const scene = window.ISO.Scene(25);
  const kraft = { s: '#885D3F', t: '#D6AF84', l: '#B7895F', r: '#9D6E4B' };
  const bayCount = Math.max(3, Math.ceil(count / 6));
  window.ISO.rack(scene, 0, 0, bayCount, { fill: (bay, row, side) => bay * 6 + row * 2 + side < count ? kraft : null });
  const { html, vb } = scene.render({ fit: [500, 212], shift: [0, -12] });
  return `<div class="cp-model"><svg viewBox="${vb.join(' ')}" role="img" aria-label="Rack model for location ${location.id}">${html}</svg></div>`;
}

const AIROWS = [['Final / Completed', 'Closed', 1284], ['', 'Force Closed', 9], ['Active / In-Process', 'Imported', 27], ['', 'Open', 4], ['', 'In Progress', 3], ['', 'Reopened', 1]];
const aiPage = `<div class="cp-ai"><div class="cp-ai-toolbar">
  ${button(ic('plus'), 'new-chat', 'aria-label="New chat"')}
  ${button(ic('hist'), 'last-chat', 'aria-label="Open most recent chat"')}
  <span class="cp-chat-title" hidden></span><span class="cp-copilot" hidden>All-in-One Copilot</span>
</div><div class="cp-ai-welcome">
  <div class="cp-chat-mark">${ic('chat')}</div><div class="cp-ai-agent">${ic('swap')}Switch Agent ${select('agent', [option('copilot', 'All-in-One Copilot')])}</div>
  <h2>What can I help you with?</h2><p>Ask about order status, inbound tracking, inventory, and outbound progress in one place. No need to switch modules to get the result.</p>
  <div class="cp-ai-context">${ic('grid')}Cross-module data ${ic('search')}Real business context ${ic('layers')}Complex tasks → Agent Workstation</div>
</div><div class="cp-messages" role="log" aria-label="Conversation" hidden></div>
  <form class="cp-composer" data-form="chat">
    <div class="cp-message-box"><textarea name="message" rows="2" required aria-label="Ask the AI assistant" placeholder="Ask anything about inbound, inventory, or outbound…"></textarea>
      <div class="cp-message-tools">${ic('clip')}${ic('smile')}${ic('sliders')}${ic('mic')}<small>Shift+Enter for newline</small><button type="submit" aria-label="Send message" disabled>${ic('up')}</button></div>
    </div><p>Enter to send · Need a batch workflow? <span>Go to Agent Workstation</span></p>
  </form></div>`;

function aiAnswer(message) {
  const detail = (title, content, total = '') => `<b>Data Overview</b><ul>
    <li><strong>Data Time Stamp:</strong> December 3, 2026</li>
    <li><strong>Data Source:</strong> Client Portal demo data</li>
    <li><strong>Scope:</strong> ${CUSTOMER}</li>${total ? `<li>${total}</li>` : ''}
  </ul><b>${title}</b>${content}`;
  if (/inbound|receipt|receiving|\brn\b|入库|收货/i.test(message)) {
    return detail("Today's RN Orders Status Breakdown", table(['Category', 'RN Status', 'Order Count'],
      AIROWS.map(([category, status, qty]) => [category, status, qty.toLocaleString('en-US')])), '<strong>Total Verified RN Records:</strong> 1,328');
  }
  if (/outbound|ship|load|dispatch|出库|订单|发货/i.test(message)) {
    return detail('Outbound Load Status', table(['Load No.', 'Container', 'Status'], SHIPMENTS
      .filter(row => ['Dispatched', 'Available', 'Received'].includes(row.status))
      .map(row => [row.load, row.container, shipStatus(row.status)])));
  }
  if (/inventory|stock|location|库存|库位/i.test(message)) {
    return detail('Inventory by Location', table(['Location Prefix', 'Location Type', 'Total Qty'],
      LOCATIONS.map(loc => [loc.id, loc.type, summary(loc.packs)])));
  }
  return '<p>This preview can answer using the sample inbound, outbound, and inventory records. Try “Show today’s inbound RN status”.</p>';
}

const pages = [shipmentPage, entryPage, warehousePage, aiPage];
el.classList.add('cp-scene');
el.innerHTML = `<div class="cp-win" data-i18n="skip" lang="en"><aside class="cp-sb">${sideMain}${sideAI}</aside>
  <div class="cp-main">${top}<div class="cp-body">${pages.map((page, index) => `<section class="cp-pg cp-p${index}" aria-label="${STEPS.portal[index].en}" hidden>${page}</section>`).join('')}
  <div class="cp-overlay" hidden></div></div><div class="cp-foot"><span>© 2026 Item.com</span><span>Demo data</span></div></div></div>`;

const find = selector => $(selector, el);
const all = selector => $$(selector, el);
const panels = all('.cp-pg');
const points = ptsList(slide, 'portal').lis;
$('.pts', slide).classList.add('acc');
const pageStatus = $('#pgs');
const overlay = find('.cp-overlay');
const shipForm = find('[data-form="shipment"]');
const entryForm = find('[data-form="entry"]');
const invForm = find('[data-form="inventory"]');
const chatForm = find('[data-form="chat"]');
const facilityList = find('.cp-facility');
const chats = [];
let module = 0, lastMain = 0, shipmentStatus = '', shipmentZoom = 1;
let shipmentTrigger, entryTrigger, focusBeforeOverlay;
let facility = null, mapType = 'map', mapZoom = 1, locationInView = null, inventoryResult = [], chat = null;

function jumpTo(panel, selector) {
  const target = find(selector);
  target.focus({ preventScroll: true });
  panels[panel].scrollTop = 0;
}
function goModule(next) {
  if (!overlay.hidden) closeOverlay(false);
  if (module !== 3) lastMain = module;
  module = next;
  panels.forEach((panel, index) => { panel.hidden = index !== next; });
  points.forEach((point, index) => {
    point.classList.toggle('hot', index === next);
    point.setAttribute('aria-pressed', String(index === next));
  });
  all('.cp-nav [aria-expanded]').forEach(item => item.setAttribute('aria-expanded', String(+item.dataset.module === next)));
  all('[data-sub]').forEach(item => { item.hidden = +item.dataset.sub !== next; });
  find('.cp-sbm').hidden = next === 3;
  find('.cp-sba').hidden = next !== 3;
  if (slide.classList.contains('on')) pageStatus.textContent = `${next + 1}/${pages.length}`;
}

function renderShipments() {
  const { query, facility, origin, destination } = Object.fromEntries(new FormData(shipForm));
  const filtered = SHIPMENTS.filter(row => (!facility || row.facility === facility)
    && matches(query, row.no, row.mbl, row.bol, row.load, row.container) && matches(origin, 'Ningbo') && matches(destination, 'Savannah'));
  const statuses = ['', ...SHIPMENT_STATUS];
  const counts = filtered.reduce((map, row) => map.set(row.status, (map.get(row.status) || 0) + 1), new Map());
  find('.cp-status-filters').innerHTML = `<span>STATUS</span>${statuses.map(status => button(
    `${status || 'All'} <small>${status ? counts.get(status) || 0 : filtered.length}</small>`, 'shipment-status',
    `data-value="${status}" aria-pressed="${status === shipmentStatus}"`
  )).join('')}`;
  const visible = filtered.filter(row => !shipmentStatus || row.status === shipmentStatus);
  find('.cp-shipment-results').innerHTML = table(SHIP_COLUMNS, visible.map(row => [
    button(row.no, 'shipment-details', `data-value="${row.no}" class="cp-link"`), shipStatus(row.status), row.container, 'NINGBO', 'SAVANNAH',
    row.eta, CUSTOMER, row.status === 'Received' ? 'Nov 30, 2026 09:30' : '—'
  ])) + `<div class="cp-result-count" role="status">${visible.length} shipment${visible.length === 1 ? '' : 's'} · Page 1 of 1</div>`;
}

function renderEntries() {
  const { facility, status, type, from, to, id, trailer, driver } = Object.fromEntries(new FormData(entryForm));
  const visible = ENTRIES.filter(entry => (!facility || entry.facility === facility) && (!status || entryStatus(entry) === status)
    && (!type || entry.type === type) && (!from || entry.date >= from) && (!to || entry.date <= to)
    && matches(id, entry.id) && matches(trailer, entry.trailer) && matches(driver, entry.driver));
  const anomaliesFilter = find('[data-anomalies]');
  const anomaliesOnly = anomaliesFilter?.checked ?? false;
  const filterHadFocus = document.activeElement === anomaliesFilter;
  find('.cp-rsum').innerHTML = `<span role="status">${visible.length} results</span><span class="ok">${ic('check')}${visible.length} verified</span>
    <span class="bad">${ic('alert')}0 mismatch</span><span>0 not comparable</span><span>0 not calculated</span>
    <label><input type="checkbox" data-anomalies ${anomaliesOnly ? 'checked' : ''}>Anomalies Only</label>`;
  if (filterHadFocus) find('[data-anomalies]').focus();
  find('.cp-entry-results').innerHTML = visible.length && !anomaliesOnly
    ? visible.map((entry, index) => entryCard(entry, index === 0)).join('')
    : '<p class="cp-empty" role="status">No matching entries.</p>';
}

function locationRecords(location) {
  return location.packs.map((qty, index) => ({
    lp: `ILP-${facility.id === NORTH.id ? '4' : '5'}68203${517 + LOCATIONS.indexOf(location) * 12 + index}`,
    item: location.id === '23.095' || index % 2 === 0 ? ITEMS[0] : ITEMS[1],
    qty: facility.id === NORTH.id ? qty : qty + 2
  }));
}
function updateLayers() {
  all('[data-layer]').forEach(hide => {
    const layer = find(`[data-map-layer="${hide.value}"]`);
    if (layer) layer.toggleAttribute('hidden', !hide.checked);
  });
}
function renderInventory() {
  const filters = Object.fromEntries(new FormData(invForm));
  inventoryResult = facility ? LOCATIONS.map(loc => {
    const records = locationRecords(loc).filter(row => (!filters.title || row.item === ITEMS[+filters.title])
      && (!filters.item || row.item === ITEMS[+filters.item]));
    return { ...loc, records, qty: summary(records.map(row => row.qty)) };
  }).filter(loc => loc.records.length) : [];
  find('.cp-stock-results').innerHTML = `<div class="cp-stock-summary"><b>Inventory Summary</b><span role="status">Total: ${inventoryResult.length}</span></div>` +
    table(['Location<br>Prefix', 'Location<br>Type', 'Total Qty', 'View Detail'], inventoryResult.map(loc => [
      loc.id, loc.type, tag(loc.qty.toLocaleString('en-US'), 'bl'),
      button(ic('eye'), 'location', `class="cp-outline" data-value="${loc.id}" aria-label="View inventory detail for ${loc.id}"`)
    ]));
  const filtered = filters.item !== '' || filters.title !== '';
  find('.cp-map-visual').innerHTML = facility ? locationMap(facility, filtered ? inventoryResult : []) : networkMap();
  if (facility) {
    all('.cp-rack').forEach(rack => {
      const loc = inventoryResult.find(row => row.id === rack.dataset.value);
      if (loc) $('rect', rack).setAttribute('fill', RAMP[Math.min(4, Math.floor(loc.qty / 40))]);
      else {
        rack.classList.add('unmatched');
        rack.removeAttribute('tabindex');
        rack.setAttribute('aria-disabled', 'true');
      }
    });
    updateLayers();
  }
}
function syncMapType() {
  find('.cp-map').dataset.type = mapType;
  find('.cp-map-source').hidden = mapType !== 'satellite';
  all('[data-action="map-type"]').forEach(item => item.setAttribute('aria-pressed', String(mapType === item.dataset.value)));
}
function setMapZoom(zoom) {
  mapZoom = Math.min(3, Math.max(1, zoom));
  find('.cp-map-visual').style.transform = `scale(${mapZoom})`;
}
function selectFacility(value) {
  facility = FACILITIES.find(item => item.id === value) || null;
  $('.cp-facility summary span', el).textContent = facility?.name || 'Please select a warehouse first';
  facilityList.open = !facility;
  find('[name=fac-search]').value = '';
  all('.cp-facility-list button').forEach(item => { item.hidden = false; });
  find('.cp-map-empty').hidden = Boolean(facility);
  find('.cp-stock').hidden = !facility;
  find('.cp-layer-card').hidden = !facility;
  find('.cp-fac-chip').hidden = !facility;
  find('.cp-fac-chip b').textContent = facility?.name || '';
  const satellite = find('[data-value="satellite"]');
  satellite.disabled = !facility;
  satellite.title = facility ? '' : 'Select a warehouse to view aerial imagery';
  find('[data-action="layer-panel"]').disabled = !facility;
  find('[data-action="layer-panel"]').setAttribute('aria-pressed', String(Boolean(facility)));
  find('[data-action="inventory-panel"]').setAttribute('aria-pressed', 'true');
  find('.cp-mapw').classList.remove('panel-closed');
  if (!facility) mapType = 'map';
  syncMapType();
  invForm.reset();
  setMapZoom(1);
  renderInventory();
}

function showOverlay(title, body, className, trigger) {
  if (overlay.hidden) {
    focusBeforeOverlay = trigger;
    panels[module].inert = true;
    overlay.hidden = false;
  }
  overlay.innerHTML = `<div class="cp-scrim" data-action="overlay-close"></div><section class="cp-modal ${className}" role="dialog" aria-modal="true" aria-labelledby="cp-dialog-title">
    <header><h2 id="cp-dialog-title">${title}</h2>${button(ic('x'), 'overlay-close', 'class="cp-close-icon" aria-label="Close dialog"')}</header>${body}
    <footer>${button('Close', 'overlay-close', 'class="cp-outline"')}</footer></section>`;
  find('.cp-close-icon').focus({ preventScroll: true });
}
function closeOverlay(restoreFocus = true) {
  overlay.hidden = true;
  overlay.innerHTML = '';
  panels[module].inert = false;
  locationInView = null;
  if (restoreFocus) focusBeforeOverlay?.focus({ preventScroll: true });
}
function showInventoryDetail(location, trigger, view = 'table', page = 1) {
  locationInView = location;
  const perPage = 8;
  const pageCount = Math.ceil(location.records.length / perPage);
  const toggles = `<div class="cp-view-toggle">${['Table View', 'Model View'].map((label, i) => button(
    ic(i ? 'eye' : 'grid') + label, 'inventory-view', `data-value="${i ? 'model' : 'table'}" aria-pressed="${view === (i ? 'model' : 'table')}"`
  )).join('')}</div>`;
  const range = location.records.slice((page - 1) * perPage, page * perPage);
  const rows = range.map(row => [location.id, row.lp, row.item.code, row.item.description, row.item.title, CUSTOMER, `${row.qty} EA`]);
  const pagination = `<div class="cp-result-count"><span>Total ${location.records.length} · ${perPage}/page</span>
    ${Array.from({ length: pageCount }, (_, index) => button(index + 1, 'inventory-page', `data-value="${index + 1}" aria-current="${page === index + 1 ? 'page' : 'false'}"`)).join('')}
  </div>`;
  showOverlay(`Inventory Detail - ${location.id}`, `<div class="cp-location-summary"><span>Total Records: ${tag(location.records.length, 'gn')}</span>
    <span>Total Qty: ${tag(location.qty, 'bl')}</span>${toggles}</div>${view === 'model' ? locationModel(location, location.records.length) :
    table(['Location', 'LP', 'Item', 'Description', 'Title', 'Customer', 'Quantity'], rows) + pagination}`,
    'cp-inventory-dialog', trigger);
}
function renderChat() {
  find('.cp-ai-welcome').hidden = Boolean(chat);
  find('.cp-messages').hidden = !chat;
  find('.cp-ai').classList.toggle('has-chat', Boolean(chat));
  const chatTitle = find('.cp-chat-title');
  chatTitle.hidden = !chat;
  chatTitle.textContent = chat?.title || '';
  find('.cp-copilot').hidden = !chat;
  const messages = find('.cp-messages');
  messages.innerHTML = chat ? chat.turns.map(({ message, answer }) => `<div class="cp-user-message">${esc(message)}</div><div class="cp-answer">${answer}</div>`).join('') : '';
  if (!chat) messages.scrollTop = 0;
  find('.cp-recents').innerHTML = chats.map((item, index) => button(ic('chat') + `<span>${esc(item.title)}</span>`, 'open-chat',
    `class="cp-rci" data-value="${index}" aria-pressed="${item === chat}"`)).join('');
  chatForm.elements.message.placeholder = chat ? 'Send a message…' : 'Ask anything about inbound, inventory, or outbound…';
}
function sendChat() {
  const message = chatForm.elements.message.value.trim();
  if (!message) return;
  if (!chat) {
    chat = { title: message, turns: [] };
    chats.unshift(chat);
  }
  chat.turns.push({ message, answer: aiAnswer(message) });
  chatForm.reset();
  $('button[type="submit"]', chatForm).disabled = true;
  renderChat();
  chatForm.elements.message.focus({ preventScroll: true });
  const messages = find('.cp-messages');
  const lastMessage = $$('.cp-user-message', messages).at(-1);
  messages.scrollTop = Math.max(0, lastMessage.offsetTop - 8);
}

function setRouteZoom(zoom) {
  shipmentZoom = Math.min(2.2, Math.max(1, zoom));
  find('.cp-rmap').style.transform = `scale(${shipmentZoom})`;
}
function openShipment(value, trigger) {
  shipmentTrigger = trigger;
  find('.cp-shipment-list').hidden = true;
  const detail = find('.cp-shipment-detail');
  detail.innerHTML = shipmentDetail(SHIPMENTS.find(row => row.no === value));
  detail.hidden = false;
  shipmentZoom = 1;
  jumpTo(0, '.cp-shipment-detail .cp-back');
}
function openEntry(value, trigger) {
  entryTrigger = trigger;
  find('.cp-entry-list').hidden = true;
  const detail = find('.cp-entry-detail');
  detail.innerHTML = entryDetail(ENTRIES.find(entry => entry.id === value));
  detail.hidden = false;
  jumpTo(1, '.cp-entry-detail .cp-back');
}
function backToList(area, trigger) {
  find(`.cp-${area}-detail`).hidden = true;
  find(`.cp-${area}-list`).hidden = false;
  trigger?.focus();
}
function toggle(button) {
  const next = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(next));
  return next;
}
const actions = {
  module: (_, control) => goModule(+control.dataset.module),
  'main-menu': () => goModule(lastMain),
  'shipment-advanced': (_, control) => {
    const advanced = find('.cp-advanced');
    advanced.hidden = !advanced.hidden;
    if (advanced.hidden) {
      shipForm.elements.origin.value = '';
      shipForm.elements.destination.value = '';
      renderShipments();
    }
    control.setAttribute('aria-expanded', String(!advanced.hidden));
  },
  'shipment-status': value => {
    shipmentStatus = value;
    renderShipments();
    all('.cp-status-filters button').find(item => item.dataset.value === value)?.focus();
  },
  'shipment-details': openShipment,
  'shipment-back': () => backToList('shipment', shipmentTrigger),
  'shipment-tab': (value, control) => {
    all('[data-tab]').forEach(tab => { tab.hidden = tab.dataset.tab !== value; });
    all('.cp-tabs [aria-pressed]').forEach(item => item.setAttribute('aria-pressed', String(item === control)));
  },
  'route-zoom-in': () => setRouteZoom(shipmentZoom * 1.25),
  'route-zoom-out': () => setRouteZoom(shipmentZoom / 1.25),
  'route-reset': () => setRouteZoom(1),
  'route-expand': (_, control) => {
    const expanded = find('.cp-route').classList.toggle('expanded');
    const map = find('.cp-rmap');
    map.setAttribute('viewBox', `0 ${expanded ? 0 : 75} ${MW} ${expanded ? MH : 156}`);
    map.setAttribute('preserveAspectRatio', expanded ? 'xMidYMid meet' : 'xMidYMid slice');
    control.setAttribute('aria-expanded', String(expanded));
  },
  'entry-details': openEntry,
  'entry-back': () => backToList('entry', entryTrigger),
  'entry-photo': (index, control) => {
    const record = ENTRIES.find(entry => entry.id === control.closest('[data-entry]').dataset.entry);
    const [file, label] = record.photos[+index];
    showOverlay(label, `<img class="cp-photo-large" src="assets/real/${file}" alt="${label}">`, 'cp-photo-dialog', control);
  },
  facility: value => {
    selectFacility(value);
    find('.cp-facility summary').focus();
  },
  'facility-clear': () => {
    selectFacility(null);
    find('.cp-facility summary').focus();
  },
  'inventory-panel': (_, control) => find('.cp-mapw').classList.toggle('panel-closed', !toggle(control)),
  'layer-panel': (_, control) => { find('.cp-layer-card').hidden = !toggle(control); },
  'map-type': value => { mapType = value; syncMapType(); },
  'map-fit': () => setMapZoom(1),
  'layer-reset': () => { all('[data-layer]').forEach(layer => { layer.checked = true; }); updateLayers(); },
  location: (value, control) => {
    const location = inventoryResult.find(item => item.id === value);
    if (location) showInventoryDetail(location, control);
  },
  'inventory-view': value => {
    showInventoryDetail(locationInView, null, value);
    find(`[data-action="inventory-view"][data-value="${value}"]`).focus();
  },
  'inventory-page': value => {
    showInventoryDetail(locationInView, null, 'table', +value);
    find('[data-action="inventory-page"][aria-current="page"]').focus();
  },
  'overlay-close': () => closeOverlay(),
  'new-chat': () => {
    chat = null;
    chatForm.reset();
    $('button[type="submit"]', chatForm).disabled = true;
    renderChat();
    chatForm.elements.message.focus();
  },
  'last-chat': () => { if (chats.length) { chat = chats[0]; renderChat(); } },
  'open-chat': index => { chat = chats[+index]; renderChat(); }
};
const submit = { shipment: renderShipments, entry: renderEntries, inventory: renderInventory, chat: sendChat };

el.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (control) actions[control.dataset.action]?.(control.dataset.value, control);
});
el.addEventListener('submit', event => {
  event.preventDefault();
  submit[event.target.dataset.form]?.();
});
el.addEventListener('reset', event => {
  if (event.target === entryForm) requestAnimationFrame(renderEntries);
});
el.addEventListener('change', event => {
  if (event.target.matches('[data-layer]')) updateLayers();
  if (event.target.matches('[data-anomalies]')) renderEntries();
});
el.addEventListener('input', event => {
  if (event.target === chatForm.elements.message) {
    $('button[type="submit"]', chatForm).disabled = !event.target.value.trim();
  }
  if (event.target.name === 'fac-search') {
    all('.cp-facility-list button').forEach(item => { item.hidden = !matches(event.target.value, item.textContent); });
  }
});
find('.cp-map-visual').addEventListener('wheel', event => {
  event.preventDefault();
  setMapZoom(mapZoom * (event.deltaY < 0 ? 1.12 : 1 / 1.12));
}, { passive: false });
el.addEventListener('keydown', event => {
  if (!overlay.hidden) {
    event.stopPropagation();
    if (event.key === 'Escape') {
      event.preventDefault();
      closeOverlay();
    } else if (event.key === 'Tab') {
      const buttons = $$('button:not([disabled])', overlay);
      const boundary = event.shiftKey ? buttons[0] : buttons.at(-1);
      if (event.target === boundary) {
        event.preventDefault();
        (event.shiftKey ? buttons.at(-1) : buttons[0]).focus();
      }
    }
    return;
  }
  if (event.target.closest('input, select, textarea, summary')) {
    event.stopPropagation();
    if (event.target === chatForm.elements.message && event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      sendChat();
    }
  }
  if (event.target.matches('.cp-rack') && ['Enter', ' '].includes(event.key)) {
    event.preventDefault();
    event.stopPropagation();
    actions.location(event.target.dataset.value, event.target);
  }
});

points.forEach((point, index) => {
  point.onmouseenter = point.onmouseleave = null;
  point.tabIndex = 0;
  point.setAttribute('role', 'button');
  point.addEventListener('click', event => { event.stopPropagation(); goModule(index); });
  point.addEventListener('keydown', event => {
    if (['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      goModule(index);
    }
  });
});
hooks.portal = {
  enter(direction) { goModule(direction < 0 ? pages.length - 1 : 0); },
  leave() {
    if (!overlay.hidden) closeOverlay(false);
    pageStatus.textContent = '';
  },
  step(direction) {
    const next = module + direction;
    if (next < 0 || next >= pages.length) return false;
    goModule(next);
    return true;
  }
};
renderShipments();
renderEntries();
selectFacility(null);
goModule(0);
})();

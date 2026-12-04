(() => {
'use strict';

const icon = name => `<svg class="ig-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="assets/itemgpt-icons.svg#${name}"></use></svg>`;
const glyph = (name, tone = '') => `<span class="ig-glyph" data-tone="${tone}">${icon(name)}</span>`;
const tag = (name, tone = '') => `<span class="ig-tag" data-tone="${tone}">${name}</span>`;
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const t = (zh, en) => {
  const language = document.documentElement.lang;
  if (language === 'ja') return window.deckJapanese[zh] ?? en;
  return language === 'en' ? en : zh;
};

const AGENTS = [
  ['ItemGPT Agent', 'super-agent', 'Routes requests to the right specialist and coordinates work.'],
  ['WMS Agent', 'wms-agent', 'Answers warehouse, inventory, receiving, and outbound-order questions.'],
  ['FMS Agent', 'fms-agent', 'Supports fleet, shipping quotes, and tracking.'],
  ['BI Agent', 'bi-agent', 'Builds operational summaries and metrics.'],
  ['Presentation Agent', 'presentation-agent', 'Creates structured business presentations.'],
  ['Jira Agent', 'jira-agent', 'Finds and summarizes issues and project work.']
];
const MODELS = ['GPT-6.2 Sol', 'GPT-6.1 Sol'];

function plainRequest(record) {
  const content = document.createElement('div');
  content.innerHTML = record.request;
  return [...content.children].map(block => block.matches('ul')
    ? [...block.children].map(item => '• ' + item.textContent).join('\n')
    : block.textContent).join('\n\n');
}

function table(columns, rows) {
  return `<table><thead><tr>${columns.map(column => `<th scope="col">${column}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function metrics(items) {
  return `<div class="ig-metrics">${items.map(([name, label, value, tone]) =>
    `<span><i style="color:var(--ig-${tone})">${icon(name)}</i>${label} <b>${value}</b></span>`
  ).join('')}<span>Details ${icon('chevron-down')}</span></div>`;
}

window.mountItemGpt = (panel, points, progress) => {
  panel.dataset.i18n = 'skip';
  panel.innerHTML = `<div class="ig-shell" aria-label="ItemGPT">
    <aside class="ig-side" aria-label="Primary navigation">
      <div class="ig-brand"><strong>ItemGPT</strong>${icon('chevron-left')}</div>
      <button type="button" class="ig-new ig-primary" data-action="home">New Chat ${icon('plus')}</button>
      <button type="button" class="ig-nav" data-action="agents">${icon('user-round')} Agent</button>
      <div class="ig-side-heading">Chats <span>${icon('square-check-big')}${icon('trash-2')}</span></div>
      <label class="ig-search">${icon('search')}<input type="search" aria-label="Search chat titles" placeholder="Search chat titles…"></label>
      <div class="ig-history"></div>
      <div class="ig-profile"><span class="ig-avatar">E</span><span><strong>El Paso Ops</strong><small>UNIS · 146-El Paso</small></span>${icon('ellipsis-vertical')}</div>
    </aside>
    <div class="ig-main">
      <header class="ig-top">
        <button type="button" class="ig-model" data-action="model-menu" aria-expanded="false" aria-controls="igModelMenu"><span></span>${icon('chevron-down')}</button>
        <div class="ig-model-menu" id="igModelMenu" hidden>${MODELS.map(model => `<button type="button" data-action="model" data-model="${model}">${model}</button>`).join('')}</div>
        <div class="ig-top-right" aria-hidden="true">
          <span class="ig-utility">${icon('bell')}</span><span class="ig-utility">${icon('moon')}</span>
          <span class="ig-utility">${icon('users')} UNIS Tran...</span><span class="ig-utility">${icon('building')} 146-El Paso</span>
        </div>
      </header>
      <div class="ig-view"></div>
      <div class="ig-overlay" hidden>
        <section class="ig-agent-detail" role="dialog" aria-labelledby="igAgentTitle">
          <button type="button" class="ig-detail-close" data-action="close-detail" aria-label="Close">×</button>
          <h3 id="igAgentTitle">WMS Agent</h3>
          <p class="ig-agent-id">wms-agent</p>
          <div class="ig-agent-purpose"><p>${AGENTS[1][2]}</p>${tag('System','blue')} ${tag('main-chat','gray')}</div>
          <h4>Configuration</h4>
          <p class="ig-agent-id">Model</p><p>GPT-6.2 Sol</p>
          <details open><summary>System prompt ${tag('System','blue')}</summary><p>Help users investigate warehouse operations. Use the selected WMS warehouse and report missing records.</p></details>
          <h4>Capabilities</h4>
          <p class="ig-agent-id">Tools (3)</p>
          <p>${tag('query_inventory')} ${tag('list_outbound_orders')} ${tag('get_receipt_status')}</p>
          <p class="ig-agent-id">Skills (2)</p>
          <p>${tag('Inventory Exception Review','blue')} ${tag('Evidence-First Summary','blue')}</p>
          <footer><button type="button" class="ig-control" data-action="close-detail">Close</button>
            <button type="button" class="ig-control ig-primary" data-action="wms">${icon('message-square')} Chat</button></footer>
        </section>
      </div>
      <div class="ig-overlay ig-workbook" hidden>
        <section class="ig-agent-detail ig-workbook-detail" role="dialog" aria-labelledby="igWorkbookTitle"></section>
      </div>
      <form class="ig-compose">
        <span aria-hidden="true">${icon('plus')}</span>
        <textarea rows="1" aria-label="Message" placeholder="Message…"></textarea>
        <span aria-hidden="true">${icon('mic')}</span>
        <button class="ig-send ig-primary" type="submit" aria-label="Send" disabled>${icon('arrow-up')}</button>
      </form>
    </div>
  </div>`;

  const view = panel.querySelector('.ig-view');
  const top = panel.querySelector('.ig-top');
  const modelButton = panel.querySelector('.ig-model');
  const modelMenu = panel.querySelector('.ig-model-menu');
  const overlay = panel.querySelector('.ig-overlay');
  const workbookOverlay = panel.querySelector('.ig-workbook');
  const workbookBody = workbookOverlay.querySelector('.ig-workbook-detail');
  const search = panel.querySelector('.ig-search input');
  const history = panel.querySelector('.ig-history');
  const context = document.createElement('div');
  context.className = 'ig-substeps';
  context.setAttribute('role', 'group');
  let workbookTrigger = null;
  let records = [];
  const sidebar = panel.querySelector('.ig-side');
  const agentButton = panel.querySelector('.ig-nav');
  const form = panel.querySelector('.ig-compose');
  const input = form.querySelector('textarea');
  const send = form.querySelector('[type=submit]');
  let model = MODELS[0];
  let page = 'home';
  let activeRecord = null;
  let messages = [];
  let pendingExample = null;
  let revision = 0;
  const hasPopup = () => !overlay.hidden || !workbookOverlay.hidden || !modelMenu.hidden;

  function setModelMenu(open) {
    modelMenu.hidden = !open;
    modelButton.setAttribute('aria-expanded', String(open));
  }

  function setDetail(open) {
    overlay.hidden = !open;
    view.inert = sidebar.inert = open;
  }

  function home() {
    const suggestions = records.map((record,index) => ['box', 'teal', 'WMS', record.title, index]);
    return `<div class="ig-home">
      <div class="ig-greeting"><h3>How can I help, El Paso Ops?</h3><p>Connected to <span class="ig-accent">6+ agents</span> across WMS, TMS, BI, Camera &amp; more</p></div>
      ${metrics([
        ['message-square','Conversation Turns','128','accent'], ['upload','Input','486.2K','sky'],
        ['download','Output','52.3K','teal'], ['zap','Total','538.5K','amber']
      ])}
      <div><div class="ig-section-label"><span>Try asking</span><span>${icon('refresh-cw')} Refresh</span></div>
        <div class="ig-suggestions">${suggestions.map(([name, tone, category, prompt, index]) => `
          <button type="button" data-action="prefill" data-index="${index}"><b>${glyph(name,tone)}${category}</b><p>${escape(prompt)}</p></button>`).join('')}</div></div>
      <section class="ig-agents-box">
        <div class="ig-agents-heading"><b>Agents</b><button type="button" data-action="agents">Manage Agents ${icon('arrow-right')}</button></div>
        <div class="ig-agent-tiles" aria-label="Agents">${AGENTS.map(([name], index) => index === 1
          ? `<button type="button" data-action="wms">${glyph('star')}${name}</button>`
          : `<span>${glyph('star')}${name}</span>`).join('')}<span class="ig-create">${glyph('plus','gray')}Create</span></div>
      </section>
    </div>`;
  }

  function library(skills) {
    const kind = skills ? 'Skills' : 'Agents';
    const headline = skills ? 'Manage your dynamic skills, create new ones or upload skill packages' :
      'Manage your agents and configure system agents';
    return `<section class="ig-library">
      <div class="ig-library-head">
        <div>${skills ? `<button type="button" data-action="agents">${icon('chevron-left')} Agents</button>` : ''}</div>
        <h3>${icon(skills ? 'zap' : 'bot')} ${kind}</h3>
        <div class="ig-controls">${skills ? `<span class="ig-control">${icon('sun')}</span>` :
          `<button type="button" class="ig-control" data-action="skills">${icon('zap')} Skills</button><span class="ig-control">${icon('server')} MCP</span><span class="ig-control">${icon('clock')} Tasks</span><span class="ig-control">${icon('sun')}</span>`}</div>
        <p>${headline}</p>
      </div>
      ${skills ? `<div class="ig-library-table">
        <div class="ig-filters"><span class="ig-primary">All</span><span>Public</span><span>Private</span><span>Learned</span>
          <span class="ig-control">${icon('search')} Search by name or description…</span>
          <div class="ig-library-tools" aria-hidden="true"><span>${icon('upload')} Upload Zip</span><span class="ig-primary">${icon('plus')} Create</span></div>
        </div>
        <table>
          <thead><tr>${['Name','Description','Source','Category','Scripts','Files','Status','Actions'].map(column => `<th scope="col">${column}</th>`).join('')}</tr></thead>
          <tbody>${[
            ['Weekly Operations Brief','reporting','Formats a weekly brief from approved operations data.','Public','Reporting',0,1],
            ['Inventory Exception Review','inventory','Checks inventory exceptions and preserves source evidence.','Private','Warehouse',1,2],
            ['Evidence-First Summary','evidence','Formats conclusions alongside their supporting sources.','Public','Quality',0,1],
            ['Preferred Action Table','format','Uses the team’s preferred Owner, Due Date, Evidence, and Status fields.','Private','Learned',0,1]
          ].map(([name,label,description,source,category,scripts,files]) => `<tr><td><b>${name}</b>${tag(label)}</td><td>${description}</td><td>${tag(source,source === 'Public' ? 'blue' : 'gray')}</td><td>${category}</td><td>${scripts}</td><td>${files}</td><td>${tag('Active','green')}</td><td></td></tr>`).join('')}</tbody>
        </table>
        <div class="ig-library-footer"><span>Showing 1 to 4 of 4 entries</span><span>Show <span class="ig-control">10 ${icon('chevron-down')}</span> entries</span><span class="ig-primary">1</span></div>
      </div>` : `
      ${metrics([['bot','Agents','6','accent'],['activity','Active','4','teal'],['zap','Today Tasks','12','amber']])}
      <div class="ig-filters"><span class="ig-primary">All</span><span>Public</span><span>Private</span><span class="ig-control">${icon('search')} Search by ID, name, description…</span></div>
      <div class="ig-agent-grid">${AGENTS.map(([name, slug, description], index) => {
        const details = `<header>${glyph('bot','blue')}<span><b>${name}</b><small>${slug}</small></span></header><p>${description}</p>`;
        return index === 1 ? `<button type="button" class="ig-agent-card" data-action="agent-detail">${details}</button>` :
          `<article class="ig-agent-card">${details}</article>`;
      }).join('')}</div>`}
    </section>`;
  }

  function workbookLink(workbook, content, className, label = '') {
    return `<a class="${className}" href="assets/${workbook.name}"${label ? ` aria-label="${label}" title="${label}"` : ''} download>${content}</a>`;
  }

  function fileCard(workbook, index) {
    const preview = t('预览截图汇总','Preview screenshot summary');
    const download = t('下载 Excel 汇总','Download Excel summary');
    return `<div class="ig-file">
      ${glyph('file-spreadsheet')}
      <span class="ig-file-name"><b title="${workbook.name}">${workbook.name}</b><small>Excel · ${t('截图汇总','Screenshot summary')}</small></span>
      <button type="button" class="ig-file-action" data-action="preview" data-index="${index}" title="${preview}" aria-label="${preview}">${icon('eye')}</button>
      ${workbookLink(workbook, icon('download'), 'ig-file-action', download)}
    </div>`;
  }

  function answer(index) {
    const record = records[index];
    if (!record) return `<div class="ig-answer"><p>${t('从左侧 Chats 打开 El Paso 对话回放。','Open an El Paso conversation replay from Chats.')}</p></div>`;
    return `<div class="ig-answer">
      <header class="ig-response-byline">${icon('sparkles')} <b>ItemGPT</b> <time>${record.timestamp}</time></header>
      <details class="ig-steps">
        <summary>${icon('list-checks')} ${(document.documentElement.lang === "ja" ? `${record.steps} ステップ` : t(`${record.steps} 个步骤`, `${record.steps} steps`))} ${icon('chevron-down')}</summary>
        <p>${t('步骤数来自原对话截图。','Step count from the original conversation screenshot.')}</p>
      </details>
      ${record.workbook ? fileCard(record.workbook, index) : ''}
      <div class="ig-reply">${record.reply}</div>
    </div>`;
  }

  function chat() {
    return `<section class="ig-chat" aria-label="Conversation replay">
      ${messages.map(message => `<article class="ig-message"><div class="ig-prompt">${message.example == null ? escape(message.prompt) : records[message.example].request}</div>${answer(message.example)}</article>`).join('')}
    </section>`;
  }

  function filterHistory() {
    const query = search.value.trim().toLowerCase();
    history.querySelectorAll('button').forEach(button => {
      const scene = records[Number(button.dataset.index)].scene;
      button.hidden = !records.some(record => record.scene === scene && record.title.toLowerCase().includes(query));
    });
  }

  function renderHistory() {
    const activeScene = records[activeRecord]?.scene;
    progress.textContent = activeRecord == null ? '' : `${activeRecord + 1}/${records.length}`;
    history.innerHTML = `<p>${t('El Paso 对话','El Paso conversations')}</p>${[0,1].map(index => {
      const record = records[index];
      return `<button type="button" data-action="history" data-index="${index}" aria-current="${record.scene === activeScene}">${record.title}</button>`;
    }).join('')}`;
    filterHistory();
    points.forEach((point, i) => {
      point.classList.toggle('hot', i === activeScene);
      point.querySelector('.ig-point').setAttribute('aria-pressed', String(i === activeScene));
    });
    context.setAttribute('aria-label', t('场景 2 的两个部分','Parts of scenario 2'));
    context.querySelectorAll('button').forEach((button, index) => {
      button.textContent = index === 0 ? t('待卸货报表','Offload report') : t('定时任务','Scheduled task');
      button.setAttribute('aria-pressed', String(activeRecord === index + 1));
    });
  }

  function render() {
    const inLibrary = page === 'agents' || page === 'skills';
    form.hidden = top.hidden = inLibrary;
    modelButton.querySelector('span').textContent = model;
    modelMenu.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.model === model)));
    agentButton.setAttribute('aria-current', inLibrary ? 'page' : 'false');
    view.innerHTML = inLibrary ? library(page === 'skills') : page === 'chat' ? chat() : home();
    view.scrollTop = 0;
    renderHistory();
  }

  function setDraft(value, example = null) {
    input.value = value;
    pendingExample = example;
    send.disabled = !value.trim();
  }

  function go(next) {
    page = next;
    activeRecord = null;
    messages = [];
    setDraft('');
    setModelMenu(false);
    setDetail(false);
    workbookOverlay.hidden = true;
    render();
  }

  function showRecord(index) {
    const record = records[index];
    page = 'chat';
    activeRecord = index;
    model = record.model;
    messages = [{example:index}];
    setDraft('');
    setModelMenu(false);
    setDetail(false);
    workbookOverlay.hidden = true;
    render();
  }

  function showWorkbook(index, trigger) {
    const {workbook} = records[index];
    workbookTrigger = trigger;
    workbookBody.innerHTML = `<button type="button" class="ig-detail-close" data-action="close-workbook" aria-label="Close">×</button>
      <h3 id="igWorkbookTitle">${t('Excel 截图汇总','Excel screenshot summary')}</h3>
      <p class="ig-workbook-name">${workbook.name}</p>
      ${table(workbook.columns, workbook.rows)}
      <p class="ig-workbook-note">${workbook.note}</p>
      <footer>${workbookLink(workbook, `${icon('download')} ${t('下载汇总','Download summary')}`, 'ig-control ig-primary')}</footer>`;
    workbookOverlay.hidden = false;
    view.inert = sidebar.inert = true;
    workbookBody.querySelector('button').focus();
  }

  function closeWorkbook() {
    workbookOverlay.hidden = true;
    view.inert = sidebar.inert = false;
    workbookTrigger?.focus();
    workbookTrigger = null;
  }

  points.forEach((point, index) => {
    point.onmouseenter = point.onmouseleave = null;
    const title = point.querySelector('h4');
    title.id = `itemgpt-point-${index + 1}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ig-point';
    button.setAttribute('aria-labelledby', title.id);
    button.setAttribute('aria-keyshortcuts', String(index + 1));
    button.addEventListener('click', () => showRecord(index));
    point.prepend(button);
  });

  [1,2].forEach(index => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-keyshortcuts', String(index + 1));
    button.addEventListener('click', () => showRecord(index));
    context.appendChild(button);
  });
  points[1].querySelector('.bx').after(context);
  search.addEventListener('input', filterHistory);

  panel.addEventListener('click', event => {
    const control = event.target.closest('[data-action]');
    if (!control) return;
    const {action, index, model: selected} = control.dataset;
    if (action !== 'model-menu' && !modelMenu.hidden) setModelMenu(false);
    switch (action) {
      case 'home': go('home'); break;
      case 'agents': go('agents'); break;
      case 'skills': go('skills'); break;
      case 'history': showRecord(Number(index)); history.querySelector('[aria-current="true"]').focus(); break;
      case 'preview': showWorkbook(Number(index), control); break;
      case 'close-workbook': closeWorkbook(); break;
      case 'agent-detail':
        setDetail(true);
        overlay.querySelector('.ig-detail-close').focus();
        break;
      case 'close-detail':
        setDetail(false);
        view.querySelector('[data-action="agent-detail"]').focus();
        break;
      case 'wms': go('home'); input.focus(); break;
      case 'model-menu': setModelMenu(modelMenu.hidden); break;
      case 'model':
        model = selected;
        modelButton.querySelector('span').textContent = model;
        modelMenu.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.model === model)));
        modelButton.focus();
        break;
      case 'prefill': setDraft(plainRequest(records[Number(index)]), Number(index)); input.focus(); break;
    }
  });

  panel.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.isComposing || event.keyCode === 229) return;
    if (!overlay.hidden) overlay.querySelector('.ig-detail-close').click();
    else if (!workbookOverlay.hidden) closeWorkbook();
    else if (!modelMenu.hidden) {
      setModelMenu(false);
      modelButton.focus();
    } else if (event.target === input || event.target === search) event.target.blur();
    else return;
    event.preventDefault();
  });

  input.addEventListener('input', () => {
    pendingExample = null;
    send.disabled = !input.value.trim();
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const prompt = input.value.trim();
    if (!prompt) return;
    const exactMatch = records.findIndex(record => plainRequest(record) === prompt);
    const example = pendingExample ?? (exactMatch >= 0 ? exactMatch : null);
    if (example != null) {
      showRecord(example);
      input.focus();
      return;
    }
    setDraft('');
    if (page !== 'chat') messages = [];
    page = 'chat';
    messages.push({prompt});
    render();
    view.scrollTop = view.scrollHeight;
    input.focus();
  });

  return {
    enter(direction) {
      const ticket = ++revision;
      const reset = () => {
        if (ticket !== revision) return;
        records = window.itemGptElPaso(t);
        search.value = '';
        showRecord(direction < 0 ? records.length - 1 : 0);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reset, {once:true});
      else reset();
    },
    leave() {
      revision++;
      setModelMenu(false);
      progress.textContent = '';
    },
    step(direction) {
      if (hasPopup()) return true;
      const next = (activeRecord ?? -1) + direction;
      if (!records[next]) return false;
      showRecord(next);
      return true;
    },
    shortcut(event) {
      if (!/^[1-9]$/.test(event.key) || hasPopup()) return;
      const index = Number(event.key) - 1;
      if (!records[index]) return;
      event.preventDefault();
      if (!event.repeat) showRecord(index);
    }
  };
};
})();

/* BossBuddy preview: Talk to CAI, working buttons, phone layout. Sample data only. */
(function () {
  var LOGO = 'lion.svg';
  var ICON = {
    send: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>',
    x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
  };

  /* ---------- what CAI knows (the same sample numbers as the designs) ---------- */
  var ANSWERS = [
    { k: ['money', 'income', 'earn', 'revenue', 'paid', 'cash'], a: 'Money in this month is £12,480, up 18% on November.\nMoney out is £4,215, so you kept about £8,265.\nPatel Homes paid the most: £3,200.', act: ['See invoices', 'Opening your invoices.'] },
    { k: ['unpaid', 'late', 'overdue', 'invoice', 'reminder', 'owe'], a: '4 invoices are not paid yet, £3,900 in all.\nLate: #1042 Green Lane Dental £1,200 (5 days), #1039 Kiran Builds £700 (2 days).\nDue soon: #1045 Tom Evans £1,100, #1046 R. Gupta £900.', act: ['Send 2 reminders', 'Done. Polite reminders went to Green Lane Dental and Kiran Builds.'] },
    { k: ['customer', 'client', 'deal', 'win', 'quote', 'price'], a: 'You won 42% of deals this month and got 5 new customers.\n4 prices are waiting for an answer, worth £18,400.\nA follow-up within 2 days wins more often.', act: ['Follow up all 4', 'Done. I drafted 4 short follow-ups for you to check in Drafts.'] },
    { k: ['enquir', 'lead', 'website', 'came from', 'source'], a: '38 enquiries this month, up 19%.\nWebsite 60%, email 30%, phone 10%.\nYou reply in 4h 05m on average. 2 are still waiting.', act: ['Open enquiries', 'Opening the 2 waiting enquiries.'] },
    { k: ['post', 'marketing', 'social', 'instagram', 'whatsapp', 'linkedin', 'facebook'], a: '22 of 32 planned posts went out, on 15 of 28 days.\nWhatsApp 8, Instagram 6, Facebook 5, LinkedIn 3.\nWeekends are your quiet days.', act: ['Plan a Saturday post', 'Done. A short Saturday post is in your plan for 10:00.'] },
    { k: ['task', 'work', 'meeting', 'todo', 'to do', 'remind'], a: '18 of 24 tasks are done. 3 are past their date:\n• Send quote to R. Gupta\n• Order tiles for Patel kitchen\n• Call back Tom Evans\nNext meeting: site visit, Priya Shah, Fri 10:30.', act: ['Move the 3 to tomorrow', 'Done. The 3 late tasks are now due tomorrow.'] },
    { k: ['cai', 'you do', 'drafts', 'saved', 'time'], a: 'This month I did 64 things for you: 21 emails, 17 posts, 14 invoices and 12 replies while you were away.\nThat saved you about 9 hours.', act: ['See drafts', 'Opening your drafts.'] },
    { k: ['health', 'score', 'how is', 'how are', 'business', 'overall', 'summary', 'today', 'do next', 'what should'], a: 'Your business scores 77 out of 100, up 5 on November.\nBest: CAI 90 and Work 82. Lowest: Customers 64.\nThe one thing to do today: send reminders for the 2 late invoices.', act: ['Send the reminders', 'Done. Reminders went to Green Lane Dental and Kiran Builds.'] },
    { k: ['explain', 'this page', 'what is this', 'help'], a: 'This is Analytics. Each card is one part of your business for the period you pick (Week, Month or Year).\nTap any card to see more, or ask me about money, invoices, customers, enquiries, posts, tasks or what I did.' }
  ];
  var CHIPS = ['How is my business?', 'Which invoices are late?', 'Where do enquiries come from?', 'What should I do today?', 'How are my posts doing?', 'What did you do for me?'];
  var ACTIONS = {
    'send reminder': 'unpaid', 'send reminders': 'unpaid', 'see invoices': 'money', 'follow up': 'customer', 'open deals': 'customer',
    'plan posts': 'post', 'see tasks': 'task', 'see drafts': 'cai', 'open enquiries': 'enquir', 'see what': 'cai',
    'see all': 'summary', 'send reminder now': 'unpaid', 'reply now': 'enquir', 'new post': 'post', 'add post': 'post'
  };

  function answer(q) {
    var s = q.toLowerCase();
    for (var i = 0; i < ANSWERS.length; i++) for (var j = 0; j < ANSWERS[i].k.length; j++) if (s.indexOf(ANSWERS[i].k[j]) >= 0) return ANSWERS[i];
    return { a: 'In this preview I can answer about money, unpaid invoices, customers and deals, enquiries, posts, tasks, and what I did for you. Try one of the buttons below.' };
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- toast ---------- */
  var toast = el('div'); toast.id = 'toast'; toast.setAttribute('role', 'status');
  var tt;
  function showToast(t) { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 2400); }

  /* ---------- Talk to CAI panel (same look as the Workspace design's CAI panel) ---------- */
  var FACE = 'cai.webp';
  var SV = function (p) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    pen: SV('<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>'),
    hide: SV('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="m8 9 3 3-3 3"/>'),
    up: SV('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'),
    mic: SV('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>'),
    lock: SV('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>')
  };
  var NEEDS = [['bad', '2 invoices late', '£1,900 · Green Lane Dental, Kiran Builds', 'Which invoices are late?'],
    ['wait', '2 enquiries waiting', 'From your website', 'Where do enquiries come from?'],
    ['info', '4 prices waiting for an answer', '£18,400', 'Which prices are waiting?'],
    ['good', 'Patel Homes paid £3,200', 'Say thank you', 'Tell me about Patel Homes'],
    ['info', 'Next: site visit, Priya Shah', 'Fri 10:30', 'When is my next meeting?']];
  var where = (document.querySelector('.rail .ri.on') || { textContent: 'Analytics' }).textContent.replace(/\d+/g, '').trim() || 'Analytics';
  var shade = el('div'); shade.id = 'cai-shade';
  var panel = el('aside'); panel.id = 'cai-panel'; panel.setAttribute('aria-label', 'Talk to CAI'); panel.setAttribute('aria-hidden', 'true');
  panel.innerHTML = '<div class="ccp-grab" aria-hidden="true"></div>' +
    '<div class="ccp-head"><span class="ccp-face"><img src="' + FACE + '" alt=""></span><div class="ccp-who"><strong>Talk to CAI</strong><span>Looking at ' + where + '</span></div>' +
    '<button type="button" class="ccp-ib ccp-new" aria-label="New chat">' + IC.pen + '</button><button type="button" class="ccp-ib cp-x" aria-label="Hide Talk to CAI">' + IC.hide + '</button></div>' +
    '<div class="ccp-thread" role="log" aria-live="polite" aria-label="Conversation with CAI"></div>' +
    '<div class="ccp-foot"><div class="ccp-chips" aria-label="Suggestions"></div>' +
    '<form class="ccp-composer"><div class="ccp-cform"><label class="ccp-sr" for="cp-in">Talk to CAI</label><input id="cp-in" autocomplete="off" placeholder="Talk to CAI">' +
    '<button type="button" class="ccp-ib ccp-mic" aria-label="Speak to CAI" aria-pressed="false">' + IC.mic + '</button><button type="submit" class="ccp-send" aria-label="Send">' + IC.up + '</button></div>' +
    '<p class="ccp-hint">' + IC.lock + ' Nothing goes out without your yes</p></form></div>';
  var body = panel.querySelector('.ccp-thread'), chips = panel.querySelector('.ccp-chips'), input = panel.querySelector('input');
  function needsCard() {
    var c = el('section', 'ccp-needs'); c.setAttribute('aria-label', 'Needs your attention');
    c.innerHTML = '<h3>Needs your attention</h3>' + NEEDS.map(function (n) { return '<div class="ccp-nrow"><span class="ccp-dot ' + n[0] + '"></span><span class="ccp-nb">' + n[1] + ' <span class="ccp-mu">· ' + n[2] + '</span></span><button type="button" class="ccp-nbtn" data-say="' + n[3] + '">Ask CAI</button></div>'; }).join('') +
      '<button type="button" class="ccp-all" data-say="What should I do today?">Go through it with CAI</button>';
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-say]'); if (b) ask(b.dataset.say); });
    return c;
  }
  function fresh() { body.innerHTML = ''; body.appendChild(needsCard()); add('cp-ai', 'Hi Rajesh. I can see your numbers for December. What would you like to know?'); }
  CHIPS.forEach(function (c) { var b = el('button', 'ccp-chip', c); b.type = 'button'; b.onclick = function () { ask(c); }; chips.appendChild(b); });
  var greeted = false;
  function add(cls, text) {
    var me = cls.indexOf('cp-me') >= 0;
    var m = el('div', 'ccp-msg ' + (me ? 'ccp-me' : 'ccp-cai'));
    var t = el('div', 'ccp-text'); t.textContent = text; m.appendChild(t);
    body.appendChild(m); body.scrollTop = body.scrollHeight; return t;
  }
  function reply(r) {
    var m = el('div', 'ccp-msg ccp-cai'); m.innerHTML = '<span class="ccp-typing" aria-label="CAI is typing"><i></i><i></i><i></i></span>'; body.appendChild(m); body.scrollTop = body.scrollHeight;
    setTimeout(function () {
      m.remove(); var t = add('cp-ai', r.a);
      if (r.act) {
        var o = el('div', 'ccp-opts'); var b = el('button', 'ccp-yes', r.act[0]); b.type = 'button';
        var n = el('button', 'ccp-no', 'Not now'); n.type = 'button';
        b.onclick = function () { o.remove(); add('cp-me', r.act[0]); setTimeout(function () { add('cp-ai', r.act[1]); showToast(r.act[1]); }, reduce ? 0 : 500); };
        n.onclick = function () { o.remove(); add('cp-ai', 'Okay. I will keep it ready for later.'); };
        o.appendChild(b); o.appendChild(n); t.appendChild(o);
      }
      body.scrollTop = body.scrollHeight;
    }, reduce ? 0 : 900);
  }
  function ask(q) { if (!q.trim()) return; add('cp-me', q); reply(answer(q)); }
  function tellParent(on) { try { if (window.parent !== window) window.parent.postMessage({ bbCai: on }, '*'); } catch (e) {} }
  function openCai(q) {
    tellParent(true);
    document.body.classList.add('cai-open'); panel.setAttribute('aria-hidden', 'false');
    if (!greeted) { greeted = true; fresh(); }
    if (q) ask(q);
    setTimeout(function () { input.focus({ preventScroll: true }); }, 300);
  }
  function closeCai() { tellParent(false); document.body.classList.remove('cai-open'); panel.setAttribute('aria-hidden', 'true'); }
  panel.querySelector('.cp-x').onclick = closeCai; shade.onclick = closeCai;
  panel.querySelector('.ccp-new').onclick = function () { fresh(); showToast('New chat started.'); };
  var mic = panel.querySelector('.ccp-mic');
  mic.onclick = function () { var on = mic.getAttribute('aria-pressed') !== 'true'; mic.setAttribute('aria-pressed', on); showToast(on ? 'Listening… (voice is not part of this preview, type instead)' : 'Stopped listening.'); };
  panel.querySelector('form').onsubmit = function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCai(); });

  var fab = el('button'); fab.id = 'cai-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'Talk to CAI');
  fab.innerHTML = '<img src="' + FACE + '" alt=""><span>Talk to CAI</span>'; fab.onclick = function () { openCai(); };

  /* ---------- every menu item opens a screen (sample data) ---------- */
  var MODS = {
    Today: { sub: 'Good morning, Rajesh. Three things matter today.', stats: [['To do today', '6'], ['Enquiries waiting', '2'], ['Late invoices', '2'], ['Meetings', '1']],
      lists: [['Do these first', 'check', [['Send reminders for 2 late invoices', 'Green Lane Dental, Kiran Builds'], ['Reply to 2 enquiries', 'From your website, this morning'], ['Call back Tom Evans', 'About his £4,600 price'], ['Post on WhatsApp', 'Thinking about starting a build this year? · 9:30am']]],
        ['Coming up', 'row', [['Site visit · Priya Shah', 'Fri 10:30', 'When is my next meeting?'], ['Tiles arrive · Patel kitchen', 'Mon', 'What tasks are late?']]]] },
    Customers: { sub: 'Everyone you work with, and who needs you next.', stats: [['New this month', '5'], ['Come back', '23'], ['Open deals', '9'], ['Win rate', '42%']],
      lists: [['Customers', 'row', [['Patel Homes', 'Paid £3,200 · 2h ago', 'Tell me about Patel Homes', 'Top customer'], ['Green Lane Dental', 'Invoice #1042 is 5 days late', 'Which invoices are late?', '£1,200 late'], ['Tom Evans', 'Price sent £4,600 · waiting', 'Which prices are waiting?', 'Waiting'], ['Priya Shah', 'New · site visit Fri 10:30', 'When is my next meeting?', 'New'], ['Kiran Builds', 'Invoice #1039 is 2 days late', 'Which invoices are late?', '£700 late'], ['R. Gupta', 'Invoice #1046 due in 9 days', 'Which invoices are unpaid?', '£900']]]] },
    Money: { sub: 'December so far.', stats: [['Money in', '£12,480'], ['Money out', '£4,215'], ['Unpaid', '£3,900'], ['Late', '£1,200']],
      lists: [['Invoices', 'row', [['#1042 · Green Lane Dental', 'Late 5 days', 'Which invoices are late?', '£1,200'], ['#1045 · Tom Evans', 'Due in 3 days', 'Which invoices are unpaid?', '£1,100'], ['#1046 · R. Gupta', 'Due in 9 days', 'Which invoices are unpaid?', '£900'], ['#1039 · Kiran Builds', 'Late 2 days', 'Which invoices are late?', '£700'], ['#1041 · Patel Homes', 'Paid 2h ago', 'How much money came in?', '£3,200']]]] },
    Business: { sub: 'Your company details, team and services.', stats: [['Team', '4'], ['Services', '5'], ['Areas you cover', '3'], ['Reviews', '4.8']],
      lists: [['Services', 'row', [['Extensions', 'Most asked for', 'What do customers ask for most?'], ['Kitchens', '3 jobs this month', 'What do customers ask for most?'], ['Bathrooms', '2 jobs this month', 'What do customers ask for most?'], ['Repairs', 'Quick jobs', 'What do customers ask for most?'], ['Loft conversions', 'New', 'What do customers ask for most?']]],
        ['Team', 'row', [['Rajesh Kumar', 'Owner', 'How is my business?'], ['Site lead', '2 jobs on now', 'What tasks are late?'], ['Office', 'Quotes and invoices', 'Which invoices are unpaid?']]]] },
    Marketing: { sub: 'Your posts this week, on every platform.', stats: [['Posts done', '22 of 32'], ['Posting days', '15 of 28'], ['Enquiries', '38'], ['Best platform', 'WhatsApp']],
      lists: [['This week', 'row', [['Thinking about starting a build this year?', 'WhatsApp · today 9:30am', 'Help me plan posts', 'Today'], ['A house gets built in a set order', 'Instagram · tomorrow 7:30pm', 'Help me plan posts'], ['The cheapest choice on site is rarely the cheapest', 'Facebook · Sat 1pm', 'Help me plan posts'], ['What a fair building quote should list', 'LinkedIn · Sun 11am', 'Help me plan posts']]]] },
    Analytics: { sub: 'How your business is doing, in one place.', stats: [['Health score', '77'], ['Money in', '£12,480'], ['New customers', '5'], ['Things CAI did', '64']],
      lists: [['Parts of your business', 'row', [['Money', 'Score 78 · up 4', 'How much money came in?'], ['Customers', 'Score 64 · lowest', 'How are my customers?'], ['Marketing', 'Score 71', 'How are my posts doing?'], ['Work', 'Score 82', 'What tasks are late?'], ['CAI', 'Score 90 · best', 'What did CAI do?']]]] },
    Workspace: { sub: 'Tasks, meetings and reminders. Tick one when it is done.', stats: [['Done', '18 of 24'], ['Late', '3'], ['Meetings', '7'], ['Time saved', '9h']],
      lists: [['Tasks', 'check', [['Send quote to R. Gupta', 'Late · was due Mon'], ['Order tiles for Patel kitchen', 'Late · was due Tue'], ['Call back Tom Evans', 'Late · was due Wed'], ['Book skip for Green Lane job', 'Due Fri'], ['Check plans for Priya Shah', 'Before Fri 10:30']]]] },
    Knowledge: { sub: 'Guides you and CAI use to answer customers.', stats: [['Guides', '12'], ['Used by CAI', '41 times'], ['Added this month', '3']],
      lists: [['Guides', 'row', [['How we price an extension', 'Used 14 times', 'How should I price an extension?'], ['What a fair quote should list', 'Used 9 times', 'What should a quote list?'], ['Kitchen fit, step by step', 'Used 7 times', 'How long does a kitchen fit take?'], ['Building rules checklist', 'Used 6 times', 'What building rules apply?']]]] },
    Community: { sub: 'Builders helping builders. Tap the heart to like a post.', stats: [['Members', '1,240'], ['New posts today', '18'], ['Your posts', '3']],
      lists: [['Latest', 'like', [['How do you handle customers who change the plan half way?', 'Sam · Leeds · 12 replies'], ['Best way to price a loft conversion in 2027?', 'Amir · Bristol · 8 replies'], ['Photo: before and after, garden room', 'Jo · Kent · 21 likes'], ['Which van racking do you use?', 'Dev · Leicester · 5 replies']]]] },
    Apps: { sub: 'Connect the apps you already use. Tap to connect or disconnect.', stats: [['Connected', '3'], ['Ready to add', '3']],
      lists: [['Apps', 'connect', [['WhatsApp Business', 'Messages and posts', 1], ['Gmail', 'Emails CAI drafts for you', 1], ['Instagram', 'Posts', 1], ['Outlook', 'Send from your own address', 0], ['Xero', 'Invoices and payments', 0], ['Google Calendar', 'Meetings', 0]]]] },
    Settings: { sub: 'How BossBuddy and CAI work for you.', stats: [],
      lists: [['CAI', 'toggle', [['Auto mode', 'CAI sends routine replies without asking', 0], ['Morning summary', 'A short note at 8am', 1], ['Weekly report by email', 'Every Monday', 1]]],
        ['Notifications', 'toggle', [['New enquiries', 'Straight away', 1], ['Late invoices', 'Once a day', 1], ['Community replies', 'Off by default', 0]]]] },
    More: { sub: 'Everything in BossBuddy.', stats: [], lists: [['Sections', 'nav', [['Business'], ['Marketing'], ['Analytics'], ['Workspace'], ['Knowledge'], ['Community'], ['Apps'], ['Settings']]]] }
  };
  var RAIL = {}, HOME = null, modEl = null;
  function railName(r) { return (r.textContent || '').replace(/\d+/g, '').trim(); }
  function setOn(name) {
    Object.keys(RAIL).forEach(function (k) { RAIL[k].classList.toggle('on', k === name); if (k === name) RAIL[k].setAttribute('aria-current', 'page'); else RAIL[k].removeAttribute('aria-current'); });
    document.querySelectorAll('#bnav button').forEach(function (b) { var on = b.dataset.go === name || (b.dataset.go === 'More' && !document.querySelector('#bnav button[data-go="' + name + '"]')); b.classList.toggle('on', on); });
  }
  var WS = { Today: 'WorkspaceToday', Customers: 'WorkspaceCustomers', Money: 'WorkspaceMoney', Business: 'WorkspaceBusiness', Marketing: 'WorkspaceMarketing', Workspace: 'WorkspaceCalendar', Apps: 'WorkspaceApps', Settings: 'WorkspaceAccount' };
  try { var mk = /\/([A-Z])\.html/.exec(location.pathname); if (mk) sessionStorage.setItem('bbDesign', mk[1]); } catch (e) {}
  function go(name) {
    if (name !== HOME && WS[name]) { location.href = '../w/' + WS[name] + '.html?v=9'; return; }
    var page = document.querySelector('.page:not(.bbmod)');
    if (name === HOME) { if (modEl) modEl.remove(); modEl = null; if (page) page.style.display = ''; setOn(name); return; }
    var m = MODS[name]; if (!m || !page) return;
    if (modEl) modEl.remove();
    modEl = el('div', 'page bbmod'); modEl.setAttribute('role', 'main');
    var icon = RAIL[name] && RAIL[name].querySelector('svg');
    var h = '<div class="bm-head"><span class="bm-ic">' + (icon ? icon.outerHTML : '') + '</span><div><h1>' + name + '</h1><p>' + m.sub + '</p></div>' +
      '<button type="button" class="bm-ask" data-q="Tell me about ' + name.toLowerCase() + '">' + '<img src="' + LOGO + '" alt="">Ask CAI</button></div>';
    if (m.stats.length) h += '<div class="bm-stats">' + m.stats.map(function (s) { return '<div class="bm-stat"><span>' + s[0] + '</span><b>' + s[1] + '</b></div>'; }).join('') + '</div>';
    m.lists.forEach(function (L) {
      h += '<section class="bm-card"><h2>' + L[0] + '</h2>';
      L[2].forEach(function (r, i) {
        var right = '';
        if (L[1] === 'row') right = r[3] ? '<em>' + r[3] + '</em>' : '<i class="bm-go">›</i>';
        if (L[1] === 'check') right = '';
        if (L[1] === 'like') right = '<i class="bm-heart" aria-hidden="true">♡</i>';
        if (L[1] === 'connect') right = '<em class="bm-pill' + (r[2] ? ' on' : '') + '">' + (r[2] ? 'Connected' : 'Connect') + '</em>';
        if (L[1] === 'toggle') right = '<i class="bm-tog' + (r[2] ? ' on' : '') + '" aria-hidden="true"></i>';
        if (L[1] === 'nav') right = '<i class="bm-go">›</i>';
        var lead = L[1] === 'check' ? '<i class="bm-box" aria-hidden="true"></i>' : (L[1] === 'nav' && RAIL[r[0]] ? '<span class="bm-ic sm">' + RAIL[r[0]].querySelector('svg').outerHTML + '</span>' : '');
        h += '<button type="button" class="bm-row" data-kind="' + L[1] + '" data-i="' + i + '"' + (r[2] && typeof r[2] === 'string' ? ' data-q="' + r[2] + '"' : '') + (L[1] === 'nav' ? ' data-go="' + r[0] + '"' : '') +
          ((L[1] === 'toggle' || L[1] === 'check') ? ' role="switch" aria-checked="' + (r[2] ? 'true' : 'false') + '"' : '') + '>' + lead +
          '<span class="bm-tx"><span class="bm-t">' + r[0] + '</span>' + (r[1] ? '<span class="bm-s">' + r[1] + '</span>' : '') + '</span>' + right + '</button>';
      });
      h += '</section>';
    });
    modEl.innerHTML = h;
    page.style.display = 'none'; page.parentNode.insertBefore(modEl, page.nextSibling);
    modEl.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var kind = b.dataset.kind;
      if (b.classList.contains('bm-ask')) return openCai(b.dataset.q);
      if (kind === 'row') return openCai(b.dataset.q || 'Tell me about ' + b.querySelector('.bm-t').textContent);
      if (kind === 'nav') return go(b.dataset.go);
      if (kind === 'check') { var on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); b.classList.toggle('done', on); return showToast(on ? 'Done. Nice work.' : 'Moved back to your list.'); }
      if (kind === 'toggle') { var t = b.querySelector('.bm-tog'); t.classList.toggle('on'); var v = t.classList.contains('on'); b.setAttribute('aria-checked', v); return showToast(b.querySelector('.bm-t').textContent + (v ? ' is on.' : ' is off.')); }
      if (kind === 'like') { var hh = b.querySelector('.bm-heart'); var l = hh.textContent === '♡'; hh.textContent = l ? '♥' : '♡'; hh.classList.toggle('on', l); return; }
      if (kind === 'connect') { var p = b.querySelector('.bm-pill'); var c = !p.classList.contains('on'); p.classList.toggle('on', c); p.textContent = c ? 'Connected' : 'Connect'; return showToast(b.querySelector('.bm-t').textContent + (c ? ' connected (preview).' : ' disconnected.')); }
    });
    modEl.scrollTop = 0; setOn(name);
    try { stack(modEl); } catch (e) {}
  }

  /* ---------- make the shell work ---------- */
  function keyable(n, label, fn) {
    n.setAttribute('role', 'button'); n.setAttribute('tabindex', '0'); if (label) n.setAttribute('aria-label', label);
    n.addEventListener('click', fn);
    n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
  }
  function wire() {
    var cai = document.querySelector('.cai'); if (cai) keyable(cai, 'Talk to CAI', function () { openCai(); });
    var search = document.querySelector('.search'); if (search) keyable(search, 'Search or ask CAI', function () { openCai(); });
    document.querySelectorAll('.rail .ri').forEach(function (r) {
      var name = (r.textContent || '').replace(/\d+/g, '').trim();
      RAIL[name] = r; if (r.classList.contains('on')) HOME = name;
      keyable(r, name, function () { go(name); });
    });
    var pills = document.querySelectorAll('.top .pillb');
    pills.forEach(function (p, i) {
      var tog = p.querySelector('.tog');
      if (tog) keyable(p, 'Auto mode', function () { tog.classList.toggle('onx'); showToast(tog.classList.contains('onx') ? 'Auto is on: CAI sends routine replies for you.' : 'Auto is off: CAI asks before sending.'); });
      else if (i === pills.length - 1) keyable(p, 'Your account', function () { showToast('Signed in as Rajesh Kumar (preview)'); });
      else keyable(p, 'Notifications', function () { openCai('What should I do today?'); });
    });
    /* action buttons and links inside the designs */
    var all = document.querySelectorAll('.page span, .page div, .page button, .page a');
    all.forEach(function (n) {
      if (n.closest('[data-open],[data-close],[data-per],label,.per2')) return;
      if (n.children.length > 3) return;
      var t = (n.textContent || '').trim().toLowerCase().replace(/\s+/g, ' ');
      if (t.length > 28) return;
      var hit = null;
      for (var k in ACTIONS) if (t === k || t === k + ' →') hit = k;
      if (!hit) return;
      if (n.parentElement && (n.parentElement.textContent || '').trim().toLowerCase() === t && n.parentElement.hasAttribute('data-act')) return;
      n.setAttribute('data-act', hit);
      keyable(n, null, function (e) { e.stopPropagation(); openCai(answer(ACTIONS[hit]).a ? 'Tell me about ' + ACTIONS[hit] : t); });
    });
    /* S, T, U pop-up buttons: open CAI with the matching question */
    document.querySelectorAll('.modal .abtn').forEach(function (b) {
      var t = b.textContent.trim().toLowerCase();
      var key = ACTIONS[t] || null;
      b.addEventListener('click', function (e) { e.stopPropagation(); setTimeout(function () { openCai(key ? 'Tell me about ' + key : t); }, 50); });
    });
  }

  /* ---------- phone: bottom tabs + make wide rows stack ---------- */
  function bottomNav() {
    var nav = el('nav'); nav.id = 'bnav'; nav.setAttribute('aria-label', 'Main');
    var items = document.querySelectorAll('.rail .ri');
    var on = document.querySelector('.rail .ri.on'); var onName = on ? (on.textContent || '').replace(/\d+/g, '').trim() : 'Analytics';
    var want = ['Today', 'Customers', 'Money', onName, 'More'];
    want.forEach(function (w) {
      var src = null; items.forEach(function (r) { if ((r.textContent || '').replace(/\d+/g, '').trim() === w) src = r; });
      if (!src) return;
      var svg = src.querySelector('svg'); var badge = src.querySelector('.b');
      var b = el('button', src.classList.contains('on') ? 'on' : '');
      b.type = 'button';
      b.innerHTML = '<span class="bi">' + (svg ? svg.outerHTML : '') + '</span>' + w + (badge ? '<span class="b">' + badge.textContent + '</span>' : '');
      if (src.classList.contains('on')) b.setAttribute('aria-current', 'page');
      b.dataset.go = w; b.onclick = function () { go(w); };
      nav.appendChild(b);
    });
    document.body.appendChild(nav);
  }
  function stack(rootEl) {
    if (!window.matchMedia('(max-width:767px)').matches) return;
    var page = rootEl && rootEl.nodeType === 1 ? rootEl : document.querySelector('.page'); if (!page) return;
    var inModal = page.classList && page.classList.contains('modal');
    var pills = document.querySelectorAll('.top .pillb'); if (pills.length > 2) pills[0].style.display = 'none';
    function rows() {
      var out = [];
      page.querySelectorAll('div,section,span,label').forEach(function (n) {
        if (n.closest('svg,#cai-panel') || (!inModal && n.closest('.modal'))) return;
        var cs = getComputedStyle(n);
        if ((cs.display === 'flex' || cs.display === 'inline-flex') && cs.flexDirection === 'row' && n.children.length >= 2) out.push(n);
      });
      return out;
    }
    for (var pass = 0; pass < 4; pass++) {
      rows().forEach(function (n) {
        if (n.hasAttribute('data-col') || n.hasAttribute('data-scroll')) return;
        var kids = Array.prototype.slice.call(n.children);
        var labels = kids.filter(function (c) { return c.tagName === 'LABEL' || c.classList.contains('tab'); }).length;
        var over = n.scrollWidth > n.clientWidth + 2;
        if (labels >= 3) { if (over) n.setAttribute('data-scroll', ''); return; }
        var cramped = kids.some(function (c) {
          var w = c.offsetWidth, txt = (c.textContent || '').trim().length;
          return w > 0 && w < 150 && (txt > 24 || c.offsetHeight > 150);
        });
        if (cramped) n.setAttribute('data-col', '');
        else if (over) n.setAttribute('data-wrap', '');
      });
    }
    page.querySelectorAll('[style*="height:"]').forEach(function (n) {
      if (n.closest('svg')) return;
      var m = /(?:^|;)\s*height:\s*(\d+)px/.exec(n.getAttribute('style') || '');
      if (m && +m[1] >= 100 && n.scrollHeight > n.clientHeight + 4) n.setAttribute('data-autoh', '');
    });
    page.querySelectorAll('svg[preserveAspectRatio="none"]').forEach(function (s) {
      var p = s.parentElement; if (p && (p.offsetHeight < 80 || p.offsetWidth < 120)) p.setAttribute('data-chart', '');
    });
  }

  function start() {
    document.body.appendChild(shade); document.body.appendChild(panel); document.body.appendChild(fab); document.body.appendChild(toast);
    wire(); bottomNav(); stack();
    var gp = /[?&]go=(\w+)/.exec(location.search); if (gp && gp[1] !== HOME) go(gp[1]); window.addEventListener('load', function () { stack(); });
    var mq = window.matchMedia('(max-width:767px)'); if (mq.addEventListener) mq.addEventListener('change', function () { location.reload(); });
    window.BBcai = openCai;
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-open]')) return;
      setTimeout(function () { document.querySelectorAll('.modal').forEach(function (m) { if (m.offsetParent) stack(m); }); }, 30);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

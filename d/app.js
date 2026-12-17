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

  /* ---------- CAI panel ---------- */
  var shade = el('div'); shade.id = 'cai-shade';
  var panel = el('aside'); panel.id = 'cai-panel'; panel.setAttribute('aria-label', 'Talk to CAI'); panel.setAttribute('aria-hidden', 'true');
  panel.innerHTML = '<div class="cp-head"><img src="' + LOGO + '" alt=""><div><div class="t">CAI</div><div class="s">Your business assistant</div></div><button class="cp-x" type="button" aria-label="Close CAI">' + ICON.x + '</button></div>' +
    '<div class="cp-body" aria-live="polite"></div><div class="cp-chips"></div>' +
    '<form class="cp-form"><label for="cp-in">Message CAI</label><input id="cp-in" autocomplete="off" placeholder="Ask CAI anything…"><button class="cp-send" type="submit" aria-label="Send">' + ICON.send + '</button></form>';
  var body = panel.querySelector('.cp-body'), chips = panel.querySelector('.cp-chips'), input = panel.querySelector('input');
  CHIPS.forEach(function (c) { var b = el('button', 'cp-chip', c); b.type = 'button'; b.onclick = function () { ask(c); }; chips.appendChild(b); });
  var greeted = false;
  function add(cls, text) { var m = el('div', 'cp-msg ' + cls); m.textContent = text; body.appendChild(m); body.scrollTop = body.scrollHeight; return m; }
  function reply(r) {
    var t = add('cp-ai typing', 'CAI is thinking…');
    setTimeout(function () {
      t.classList.remove('typing'); t.textContent = r.a;
      if (r.act) {
        var b = el('button', 'cp-do', r.act[0]); b.type = 'button';
        b.onclick = function () { b.disabled = true; b.style.opacity = '.5'; add('cp-me', r.act[0]); setTimeout(function () { add('cp-ai', r.act[1]); showToast(r.act[1]); }, reduce ? 0 : 500); };
        t.appendChild(document.createElement('br')); t.appendChild(b);
      }
      body.scrollTop = body.scrollHeight;
    }, reduce ? 0 : 650);
  }
  function ask(q) { if (!q.trim()) return; add('cp-me', q); reply(answer(q)); }
  function tellParent(on) { try { if (window.parent !== window) window.parent.postMessage({ bbCai: on }, '*'); } catch (e) {} }
  function openCai(q) {
    tellParent(true);
    document.body.classList.add('cai-open'); panel.setAttribute('aria-hidden', 'false');
    if (!greeted) { greeted = true; add('cp-ai', 'Hi Rajesh. I can see your numbers for December. What would you like to know?'); }
    if (q) ask(q);
    setTimeout(function () { input.focus({ preventScroll: true }); }, 300);
  }
  function closeCai() { tellParent(false); document.body.classList.remove('cai-open'); panel.setAttribute('aria-hidden', 'true'); }
  panel.querySelector('.cp-x').onclick = closeCai; shade.onclick = closeCai;
  panel.querySelector('form').onsubmit = function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCai(); });

  var fab = el('button'); fab.id = 'cai-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'Talk to CAI');
  fab.innerHTML = '<img src="' + LOGO + '" alt=""><span>Talk to CAI</span>'; fab.onclick = function () { openCai(); };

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
      keyable(r, name, function () { if (r.classList.contains('on')) return; showToast(name + ' is not part of this preview. Analytics is live.'); });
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
      b.onclick = function () { if (!b.classList.contains('on')) showToast(w + ' is not part of this preview. Analytics is live.'); };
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
    wire(); bottomNav(); stack(); window.addEventListener('load', function () { stack(); });
    var mq = window.matchMedia('(max-width:767px)'); if (mq.addEventListener) mq.addEventListener('change', function () { location.reload(); });
    window.BBcai = openCai;
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-open]')) return;
      setTimeout(function () { document.querySelectorAll('.modal').forEach(function (m) { if (m.offsetParent) stack(m); }); }, 30);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

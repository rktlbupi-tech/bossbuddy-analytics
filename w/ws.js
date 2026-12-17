/* BossBuddy Workspace preview: makes the design pages work. Sample data only; nothing is sent. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = window.matchMedia('(max-width: 767px)');
  var narrow = window.matchMedia('(max-width: 1023px)');
  var shell = document.querySelector('.shell');
  var panel = document.getElementById('cai');
  var strip = document.getElementById('cai-strip');
  var thread = document.getElementById('thread');
  var input = document.getElementById('say');
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }

  /* where the "Analytics" rail item goes: the design the person came from */
  var back = 'S';
  try { back = sessionStorage.getItem('bbDesign') || 'S'; } catch (e) {}
  document.querySelectorAll('[data-analytics]').forEach(function (a) { a.href = '../d/' + back + '.html?v=9'; });
  document.querySelectorAll('[data-go]').forEach(function (a) { a.href = '../d/' + back + '.html?v=9&go=' + a.getAttribute('data-go'); });

  /* ---------- toast ---------- */
  var toasts = el('div', 'toasts'); toasts.setAttribute('role', 'status'); document.body.appendChild(toasts);
  var tt;
  function toast(text) {
    toasts.innerHTML = ''; var t = el('div', 'toast'); var b = el('div', 'body'); b.textContent = text; t.appendChild(b); toasts.appendChild(t);
    clearTimeout(tt); tt = setTimeout(function () { toasts.innerHTML = ''; }, 2600);
  }

  /* ---------- Talk to CAI ---------- */
  function reply(text) {
    var t = text.toLowerCase();
    if (t.indexOf('chase') >= 0 || t.indexOf('owe') >= 0 || t.indexOf('overdue') >= 0) return ['Two invoices are overdue: £680 from the Clifton Hotel and Harbourside. I have drafted a polite reminder for each. Send both?', 'Send both', 'Done. Both reminders are sent.'];
    if (t.indexOf('week') >= 0 || t.indexOf('plan') >= 0) return ['This week: Clifton Hotel delivery on Monday, a call with Tom at Avon on Monday, and the Harbourside delivery on Tuesday. I kept Wednesday afternoon free for you.'];
    if (t.indexOf('needs me') >= 0 || t.indexOf('go through') >= 0) return ['Four things need you: two overdue invoices, the wreath post, the website draft and the Avon invoice. Shall we start with the invoices?', 'Start with the invoices', 'Two reminders are drafted. Clifton Hotel £420, Harbourside £260. Send them?'];
    if (t.indexOf('idea') >= 0) return ['Idea: a December wreath workshop for your hotel customers. I can draft the invite and a post for it.', 'Draft it', 'Done. The invite and the post are in Marketing, waiting for your yes.'];
    if (t.indexOf('wreath') >= 0) return ['Here is the wreath post for Instagram, Wednesday 6:30pm. Approve it, or tell me what to change.', 'Approve the post', 'Approved. It goes out on Wednesday at 6:30pm.'];
    if (t.indexOf('avon') >= 0 || t.indexOf('raise') >= 0) return ['I have drafted the £1,850 invoice for Avon Weddings, due in 14 days. Send it?', 'Send the invoice', 'Sent. I will tell you when Avon pays.'];
    if (t.indexOf('cash') >= 0 || t.indexOf('money') >= 0) return ['Cash this month: £4,120 in, £1,640 out. £2,808 is still owed to you, £680 of it overdue.'];
    if (t.indexOf('vat') >= 0 || t.indexOf('tax') >= 0) return ['Your VAT return for this quarter is ready to check: £1,214 to pay by 7 Feb. Want me to draft it?', 'Draft the return', 'Drafted. It is in Money, VAT, ready for you to check.'];
    if (t.indexOf('customer') >= 0 || t.indexOf('lead') >= 0 || t.indexOf('find') >= 0) return ['3 new leads this week. The best fit is the Clifton Hotel events team. Want me to write to them?', 'Write to them', 'Drafted. It is waiting for your yes in Customers.'];
    if (t.indexOf('voice') >= 0) return ['Voice is not part of this preview. You can type to me here.'];
    return ['On it. I will draft that and show you before anything goes out.'];
  }
  function add(me, text) {
    var m = el('div', 'msg ' + (me ? 'me' : 'cai')); var t = el('div', 'text'); var p = el('p'); p.textContent = text; t.appendChild(p); m.appendChild(t);
    thread.appendChild(m); thread.scrollTop = thread.scrollHeight; return t;
  }
  function ask(text) {
    if (!text || !text.trim()) return;
    openCai(); add(true, text.trim());
    var typing = el('div', 'msg cai', '<span class="typing" aria-label="CAI is typing"><i></i><i></i><i></i></span>'); thread.appendChild(typing); thread.scrollTop = thread.scrollHeight;
    setTimeout(function () {
      typing.remove(); var r = reply(text); var t = add(false, r[0]);
      if (r[1]) {
        var o = el('div', 'opts'); var y = el('button', 'btn btn-primary btn-sm', r[1]); var n = el('button', 'btn btn-secondary btn-sm', 'Not now');
        y.type = n.type = 'button';
        y.onclick = function () { o.remove(); add(true, r[1]); setTimeout(function () { add(false, r[2]); toast(r[2]); }, reduce ? 0 : 500); };
        n.onclick = function () { o.remove(); add(false, 'Okay. I will keep it ready for later.'); };
        o.appendChild(y); o.appendChild(n); t.appendChild(o);
      }
      thread.scrollTop = thread.scrollHeight;
    }, reduce ? 0 : 900);
  }
  var startHTML = thread ? thread.innerHTML : '';
  var scrim = el('div', 'ws-scrim'); document.body.appendChild(scrim);
  function tellParent(on) { try { if (window.parent !== window) window.parent.postMessage({ bbCai: on }, '*'); } catch (e) {} }
  function setMode(m) {
    shell.classList.remove('cai-docked', 'cai-strip', 'cai-full'); shell.classList.add('cai-' + m);
    panel.hidden = m === 'strip'; strip.hidden = m !== 'strip';
    panel.classList.toggle('full', m === 'full'); panel.classList.toggle('docked', m !== 'full');
    var fb = panel.querySelector('[data-act="cai-full"]'); if (fb) fb.setAttribute('aria-label', m === 'full' ? 'Back to the page' : 'Full-screen chat');
  }
  function openCai() {
    if (narrow.matches) { panel.hidden = false; panel.classList.add('open'); document.body.classList.add('ws-cai-open'); tellParent(true); }
    else if (!shell.classList.contains('cai-docked') && !shell.classList.contains('cai-full')) setMode('docked');
  }
  function closeCai() {
    if (narrow.matches) { panel.classList.remove('open'); document.body.classList.remove('ws-cai-open'); tellParent(false); }
    else setMode('strip');
  }
  scrim.onclick = closeCai;
  if (panel) {
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button, a'); if (!b) return;
      var act = b.getAttribute('data-act');
      if (b.hasAttribute('data-say')) { e.preventDefault(); return ask(b.getAttribute('data-say')); }
      if (act === 'newchat') { thread.innerHTML = startHTML; return toast('New chat started.'); }
      if (act === 'cai-full') return setMode(shell.classList.contains('cai-full') ? 'docked' : 'full');
      if (act === 'cai-close') return closeCai();
      if (act === 'mic') { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); return toast(on ? 'Listening… (voice is not part of this preview, type instead)' : 'Stopped listening.'); }
      if (act === 'hear') return ask('Play the ' + b.getAttribute('data-v') + ' voice');
      if (act === 'choose-avatar') { var v = b.getAttribute('data-v'); add(true, 'I choose the ' + v + ' voice'); return setTimeout(function () { add(false, 'Lovely. From now on you will hear me in the ' + v + ' voice. What should we start with?'); }, reduce ? 0 : 600); }
      if (b.classList.contains('send')) { var v2 = input.value; input.value = ''; return ask(v2); }
    });
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var v = input.value; input.value = ''; ask(v); } });
  }
  if (strip) strip.addEventListener('click', function () { setMode('docked'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('ws-cai-open')) closeCai(); });

  /* top bar: search asks CAI, bell, CAI button */
  var q = document.getElementById('q');
  if (q) q.addEventListener('keydown', function (e) { if (e.key === 'Enter' && q.value.trim()) { e.preventDefault(); var v = q.value; q.value = ''; ask(v); } });
  document.addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && q) { e.preventDefault(); q.focus(); } });

  /* ---------- every other button on the page ---------- */
  var tip = el('div', 'tip'); tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); var tipFor = null;
  function hideTip() { tip.classList.remove('show'); if (tipFor) tipFor.setAttribute('aria-expanded', 'false'); tipFor = null; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, [role="switch"], a[href^="#"], tr.is-link, .card.clickable');
    if (!b || b.closest('#cai') || b.closest('#cai-strip')) { if (!e.target.closest('.i-btn')) hideTip(); return; }
    if (b.classList.contains('i-btn')) {
      e.preventDefault(); if (tipFor === b) return hideTip(); hideTip();
      tip.textContent = b.getAttribute('data-tip') || b.getAttribute('aria-label'); tip.classList.add('show'); tipFor = b; b.setAttribute('aria-expanded', 'true');
      var r = b.getBoundingClientRect(); var w = Math.min(280, innerWidth - 24);
      tip.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px'; tip.style.top = (r.bottom + 8) + 'px'; return;
    }
    hideTip();
    var act = b.getAttribute('data-act');
    if (act === 'cai-open') return openCai();
    if (act === 'notif') return ask('What needs me?');
    if (act === 'demo') return toast('Demo controls are not part of this preview.');
    if (b.tagName === 'A') { e.preventDefault(); return; }
    if (b.getAttribute('role') === 'switch') { var on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); return toast((b.getAttribute('aria-label') || 'Setting') + (on ? ' is on.' : ' is off.')); }
    if (b.hasAttribute('aria-pressed')) {
      var group = Array.prototype.filter.call(b.parentElement.children, function (x) { return x.hasAttribute('aria-pressed') && x.className === b.className; });
      if (group.length > 1) group.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      return;
    }
    var label = (b.getAttribute('aria-label') || b.textContent || '').replace(/\s+/g, ' ').trim();
    if (/ask cai|cai/i.test(label) && b.tagName === 'BUTTON') return ask(label);
    toast(label ? label + ': done. Nothing goes out without your yes.' : 'Done.');
  });

  /* rings and bars animate in, as in the design */
  requestAnimationFrame(function () { document.querySelectorAll('.ring').forEach(function (r) { r.classList.add('is-in'); }); });

  /* ---------- phone: bottom tab bar + CAI button ---------- */
  var RI = {}; document.querySelectorAll('.rail .rail-item').forEach(function (a) { RI[(a.getAttribute('aria-label') || '').split(',')[0].trim()] = a; });
  var curItem = document.querySelector('.rail .rail-item[aria-current="page"]');
  var curName = curItem ? curItem.getAttribute('aria-label').split(',')[0].trim() : 'Today';
  var tabs = ['Today', 'Customers', 'Money', 'Analytics'];
  var bar = el('nav', 'tabbar'); bar.setAttribute('aria-label', 'Main');
  tabs.forEach(function (n) {
    var src = RI[n]; if (!src) return; var a = el('a'); a.href = src.href;
    a.innerHTML = src.querySelector('svg').outerHTML + n + (src.querySelector('.count') ? src.querySelector('.count').outerHTML : '');
    if (n === curName) a.setAttribute('aria-current', 'page'); bar.appendChild(a);
  });
  var more = el('a'); more.href = '#more'; more.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>More';
  if (tabs.indexOf(curName) < 0) more.setAttribute('aria-current', 'page');
  bar.appendChild(more); document.body.appendChild(bar);
  var sheet = el('div', 'ws-more'); sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'More');
  sheet.innerHTML = '<div class="grab" aria-hidden="true"></div><h2>More</h2>' + ['Business', 'Marketing', 'Workspace', 'Apps', 'Knowledge', 'Community', 'Settings'].map(function (n) {
    var src = RI[n]; if (!src) return '';
    return '<a class="row" href="' + src.getAttribute('href') + '"><span class="tile sm">' + src.querySelector('svg').outerHTML + '</span><span class="body">' + n + '</span></a>';
  }).join('');
  document.body.appendChild(sheet);
  more.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); document.body.classList.add('ws-more-open'); });
  scrim.addEventListener('click', function () { document.body.classList.remove('ws-more-open'); });
  var fab = el('button', 'cai-fab'); fab.type = 'button'; fab.setAttribute('aria-label', 'Talk to CAI'); fab.innerHTML = '<span class="cai-face" style="width:56px;height:56px"><img src="cai.webp" alt=""></span>';
  fab.onclick = function (e) { e.stopPropagation(); openCai(); }; document.body.appendChild(fab);
  function onSize() { if (!narrow.matches) { panel.classList.remove('open'); document.body.classList.remove('ws-cai-open', 'ws-more-open'); setMode(shell.classList.contains('cai-strip') ? 'strip' : shell.classList.contains('cai-full') ? 'full' : 'docked'); } else { strip.hidden = true; } }
  narrow.addEventListener ? narrow.addEventListener('change', onSize) : narrow.addListener(onSize); onSize();
})();

/* BossBuddy app prototype: moves between screens, uses the active design of each section, design picker (?edit=1). */
(function () {
  var S = window.BB_SECTIONS, ORDER = window.BB_ORDER;
  var q = new URLSearchParams(location.search);
  var EDIT = q.get('edit') === '1';
  /* Inside the app shell (index.html) the page sits in the shell's stack: taps go to the shell. */
  var P = null; try { if (q.get('embed') === '1' && window.parent !== window && window.parent.BBS) P = window.parent.BBS; } catch (e) {}
  var saidAt = 0;
  var here = (location.pathname.split('/').pop() || '').replace('.html', '');
  var cur = null;
  ORDER.forEach(function (k) { S[k].opts.forEach(function (o) { if (o[1] === here) cur = k; }); });

  function readChoice() {
    var c = {};
    ORDER.forEach(function (k) { c[k] = S[k].def; });
    var saved = null;
    try { saved = EDIT ? JSON.parse(localStorage.getItem('bbProtoChoice') || 'null') : null; } catch (e) {}
    if (saved) for (var k in saved) if (S[k]) c[k] = saved[k];
    (q.get('d') || '').split(',').forEach(function (p) { var kv = p.split(':'); if (S[kv[0]] && kv[1]) c[kv[0]] = kv[1]; });
    return c;
  }
  var choice = readChoice();
  if (cur) { var mine = S[cur].opts.filter(function (o) { return o[1] === here; })[0]; if (mine) choice[cur] = mine[0]; }

  function dParam() {
    return ORDER.filter(function (k) { return choice[k] !== S[k].def; }).map(function (k) { return k + ':' + choice[k]; }).join(',');
  }
  function fileFor(k) {
    var o = S[k].opts.filter(function (x) { return x[0] === choice[k] && x[1].charAt(0) !== '@'; })[0] || S[k].opts.filter(function (x) { return x[0] === S[k].def; })[0] || S[k].opts[0];
    return o[1];
  }
  function href(k, edit) {
    var p = new URLSearchParams();
    var d = dParam(); if (d) p.set('d', d);
    if (edit) p.set('edit', '1');
    var s = p.toString();
    return fileFor(k) + '.html' + (s ? '?' + s : '');
  }
  var leaving = false;
  function go(k) {
    if (P) { saidAt = Date.now(); return P.go(k); }
    if (!S[k] && k !== 'community') return false;
    if (k === 'community') {
      var seen = false; try { seen = sessionStorage.getItem('bbCommSeen') === '1'; } catch (e) {}
      if (!seen && cur !== 'welcome') { try { sessionStorage.setItem('bbCommSeen', '1'); } catch (e) {} k = 'welcome'; }
    }
    if (k === 'community') k = 'feed';
    if (k === cur) return true;
    leaving = true;
    location.href = href(k, EDIT);
    return true;
  }
  function back() {
    if (P) { saidAt = Date.now(); return P.back(); }
    leaving = true;
    if (history.length > 1 && document.referrer && document.referrer.indexOf(location.host) > -1) history.back();
    else location.href = href('home', EDIT);
    return true;
  }
  var inComm = function () { return /^(welcome|feed|members|events|commchat|connect|post|commsettings)$/.test(cur || ''); };

  /* What a button's message means */
  var MSG = [
    [/^Back to the Community menu/i, function () { return go('menu'); }],
    [/^Back to Messages/i, function () { return go('commchat'); }],
    [/^Back\b/i, back],
    [/menu|^Opening More|all hubs|^Opening Hubs/i, function () { return go('menu'); }],
    [/^Switch between/i, function () { return go(inComm() ? 'home' : 'community'); }],
    [/Opens Messages|^Chat with/i, function () { return go('commchat'); }],
    [/replies|^Opening the post|^Opening the reply|New post with your/i, function () { return go('post'); }],
    [/invite link|^Invite/i, function () { return go('invite'); }],
    [/Rockstar|leaderboard|your progress|badge/i, function () { return go('progress'); }],
    [/Opens My account|Opens Settings|Back to Settings/i, function () { return go('account'); }],
    [/WhatsApp community|Fellow Founders/i, function () { return go('community'); }],
    [/Enter the Community/i, function () { return go('feed'); }]
  ];
  /* Words on a tapped row that lead somewhere */
  var WORDS = [
    [/^back$/i, '__back'], [/^home$/i, 'home'], [/^community$/i, 'community'], [/^enter the community$/i, 'feed'],
    [/^(feed|posts?)$/i, 'feed'], [/^members$/i, 'members'], [/^events$/i, 'events'],
    [/^(messages|chat|inbox)$/i, 'commchat'], [/^(connect|connections|requests|founders to meet)$/i, 'connect'],
    [/^(edit profile|my profile)$/i, 'commsettings'], [/^(account|my account|settings)$/i, 'account'],
    [/^(email settings|emails?)$/i, 'email'], [/^(invite|invite a founder|invite founders)$/i, 'invite'],
    [/^(insights|read insights)$/i, 'insights'], [/^calculators?$/i, 'calclist'],
    [/^(my progress|progress|badges)$/i, 'progress'], [/^(video meetings?|zoom|google meet)$/i, 'video'],
    [/^meet fellow founders$/i, 'community'], [/^set me up in 3 minutes$/i, 'home']
  ];
  var DATA_A = { home: 'home', comm: 'community', me: 'account' };

  function toast(t) {
    var el = document.getElementById('bbToast');
    if (!el) { el = document.createElement('div'); el.id = 'bbToast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.className = 'on';
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.className = ''; }, 1800);
  }

  /* ---------- Back / close controls drawn by the designs ----------
     Many designs draw the back arrow as a bare icon (no "Back" word), some with a handler that only says
     "Back to …", some with none. A tap on any back arrow, close X, "Back" word or the design's own scrim:
     the design goes first (it may close its own sheet or leave an in-page sub-screen); if that changed
     nothing, the page goes back in the shell, as the app would. */
  var BACK_LABEL = /^(back|go back|close|back to\b.*)$/i;
  var BACK_ICON = [
    /M15 ?6l-6 6 6 6/i, /M15 ?18l-6-6 6-6/i, /m15 18-6-6 6-6/i, /15 18 9 12 15 6/,  // chevron left
    /M19 12H5/i, /M11 ?6l-6 6 6 6/i, /m12 19-7-7 7-7/i,                             // arrow left
    /M18 6L?6 18/i, /M6 6l12 12/i, /m6 6 12 12/i, /m18 6-12 12/i                     // close X
  ];
  function isBackIcon(svg) {
    var d = Array.prototype.map.call(svg.querySelectorAll('path,polyline,line'), function (p) {
      return p.getAttribute('d') || p.getAttribute('points') || [p.getAttribute('x1'), p.getAttribute('y1'), p.getAttribute('x2'), p.getAttribute('y2')].join(' ');
    }).join(' ').replace(/,/g, ' ').replace(/\s+/g, ' ');
    for (var i = 0; i < BACK_ICON.length; i++) if (BACK_ICON[i].test(d)) return true;
    return false;
  }
  /* The back / close control a tap landed in, or null. Stops at anything labelled or worded otherwise. */
  function backControl(t) {
    var el = t && t.nodeType === 1 ? t : t && t.parentElement, hops = 0;
    if (el && el.closest && el.closest('label,form,[role=search]')) return null;   // a clear-search X is not back
    while (el && el !== document.body && el.id !== 'app' && hops < 6) {
      if (el.hasAttribute('data-a')) return null;                       // bell, home, comm, me: handled below
      if (el.classList.contains('scrim')) return el;                    // the design's own scrim
      var lab = (el.getAttribute('aria-label') || el.getAttribute('title') || '').trim();
      if (lab) return BACK_LABEL.test(lab) ? el : null;                 // labelled Search, Menu, Profile…: not back
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') return null;
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (/^back$/i.test(txt)) return el;
      if (txt || el.querySelector('img,input')) return null;            // words, avatars, fields: not a bare icon
      var own = el.tagName.toLowerCase() === 'svg', svg = own ? el : el.querySelector('svg');
      if (svg && (own || el.querySelectorAll('svg').length === 1) && isBackIcon(svg)) return el;
      el = el.parentElement; hops++;
    }
    return null;
  }
  /* A tap just beside a bare back arrow (on its row, not on another control) counts as on it: a finger is wider than 22 px. */
  function nearBackIcon(t, x, y) {
    if (!t || !t.querySelectorAll || t.closest('button,a,input,[role=button],[data-dch],[data-a]')) return null;
    var svgs = t.querySelectorAll('svg');
    for (var i = 0; i < svgs.length; i++) {
      var b = svgs[i].getBoundingClientRect();
      if (b.width && b.left < 80 && x >= b.left - 14 && x <= b.right + 14 && y >= b.top - 14 && y <= b.bottom + 14 && isBackIcon(svgs[i])) return svgs[i];
    }
    return null;
  }
  var backTap = false, inst0 = null, startKey = null;
  /* State of the design, leaving out search / filter words (a list's own back may clear those). */
  function stateKey() {
    var dc = inst0 || window.__dc, s = dc && dc.state, o = {};
    try {
      if (s && typeof s === 'object') { for (var k in s) if (!/^(q|query|search|typed|cat|grp|group|filter|sort|toast|toastText)$/.test(k)) o[k] = s[k]; return JSON.stringify(o); }
    } catch (x) {}
    var r = document.getElementById('app'); return r ? r.innerHTML : '';
  }
  document.addEventListener('click', function (e) {
    if (leaving || cur === 'home') return;                              // Home is the base: its top-left icon is the design's own (menu)
    var bc = backControl(e.target) || nearBackIcon(e.target, e.clientX, e.clientY); if (!bc) return;
    e.bbBack = true;
    var before = stateKey();
    /* At the page's first state there is nothing of the design's own to close: back leaves the page,
       even when the design's handler would open something (a list behind a calculator, a menu). */
    var atStart = startKey !== null && before === startKey;
    backTap = true;
    setTimeout(function () {                                            // after the design's handler and its re-draw
      backTap = false;
      if (leaving) return;
      if (!atStart && stateKey() !== before) return;                    // the design closed its own sheet / sub-screen
      back();
    }, 0);
  }, true);

  window.NAV = {
    attach: function (inst) {
      inst0 = inst; startKey = stateKey();
      var orig = inst.say ? inst.say.bind(inst) : null;
      inst.say = function (m) {
        var t = String(m || '');
        if (backTap && /^(back|close)\b/i.test(t)) return;               // the back tap is handled above
        for (var i = 0; i < MSG.length; i++) if (MSG[i][0].test(t)) { if (MSG[i][1]()) return; }
        if (P && P.say(t)) { saidAt = Date.now(); return; }
        if (orig) orig(m); else toast(t);
      };
    },
    after: function () {}
  };

  document.addEventListener('click', function (e) {
    if (leaving || e.bbBack) return;
    if (P && Date.now() - saidAt < 300) return;
    if (e.target.classList && (e.target.classList.contains('dim') || e.target.classList.contains('home'))) { back(); return; }
    var a = e.target.closest && e.target.closest('[data-a]');
    if (a) {
      var k = DATA_A[a.getAttribute('data-a')];
      if (k) { go(k); return; }
      if (P && a.getAttribute('data-a') === 'bell') { P.run('screen:notifications'); return; }
      if (P && P.tap(a.getAttribute('aria-label') || a.textContent || '')) return;
      toast(a.getAttribute('data-a') === 'bell' ? 'Notifications open here' : 'This part is not in the preview yet');
      return;
    }
    var el = e.target, hops = 0;
    while (el && el !== document.body && hops < 6) {
      var t = ((el.getAttribute && el.getAttribute('aria-label')) || el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length <= 30) for (var i = 0; i < WORDS.length; i++) if (WORDS[i][0].test(t) && WORDS[i][1] !== cur) { if (WORDS[i][1] === '__back') back(); else go(WORDS[i][1]); return; }
      if (P && (cur === 'home' || cur === 'menu') && t.length <= 30 && !(el.getAttribute && el.getAttribute('data-dch')) && P.tap(t)) return;
      if (P && el.getAttribute && el.getAttribute('data-dch')) break;
      el = el.parentElement; hops++;
    }
  });

  /* Design picker, only with ?edit=1 */
  function picker() {
    var pill = document.createElement('button');
    pill.type = 'button'; pill.id = 'bbPick'; pill.textContent = 'Designs';
    var sheet = document.createElement('div'); sheet.id = 'bbSheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Pick the active design for each section');
    function draw() {
      var h = '<div class="hd"><span class="tt">Active designs</span><button type="button" data-x="close" aria-label="Close">Close</button></div>' +
        '<p class="nt">Tap a letter to make it the active design for that section. The customer link below carries your choices.</p>';
      ORDER.forEach(function (k) {
        if (S[k].opts.length < 2 && !S[k].show) return;
        h += '<div class="sec"><div class="row"><span class="lb">' + S[k].label + (k === cur ? ' · this screen' : '') + '</span><button type="button" class="go" data-go="' + k + '">Open</button></div><div class="chips">';
        S[k].opts.forEach(function (o) {
          h += '<button type="button" class="chip' + (choice[k] === o[0] ? ' on' : '') + '" data-k="' + k + '" data-o="' + o[0] + '" title="' + (o[2] || '') + '">' + o[0] + '</button>';
        });
        h += '</div></div>';
      });
      h += '<div class="ft"><button type="button" data-x="copy" class="pri">Copy customer link</button><button type="button" data-x="cust">Open as customer</button><button type="button" data-x="reset">Reset</button></div>';
      sheet.innerHTML = h;
    }
    function custUrl() { var d = dParam(); return location.href.split('/s/')[0] + '/' + (d ? '?d=' + encodeURIComponent(d) : ''); }
    function save() { try { localStorage.setItem('bbProtoChoice', JSON.stringify(choice)); } catch (e) {} }
    pill.addEventListener('click', function (e) { e.stopPropagation(); draw(); sheet.classList.toggle('on'); });
    sheet.addEventListener('click', function (e) {
      e.stopPropagation();
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.k) {
        choice[t.dataset.k] = t.dataset.o; save();
        if (t.dataset.k === cur) { leaving = true; location.replace(href(cur, true)); return; }
        draw(); return;
      }
      if (t.dataset.go) { save(); go(t.dataset.go); return; }
      var x = t.dataset.x;
      if (x === 'close') sheet.classList.remove('on');
      if (x === 'copy') { var u = custUrl(); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast('Customer link copied'); }, function () { prompt('Customer link', u); }); }
      if (x === 'cust') window.open(custUrl(), '_blank');
      if (x === 'reset') { ORDER.forEach(function (k) { choice[k] = S[k].def; }); save(); leaving = true; location.replace(href(cur || 'home', true)); }
    });
    document.body.appendChild(pill); document.body.appendChild(sheet);
  }
  if (EDIT && !P) document.addEventListener('DOMContentLoaded', picker);
  window.BB = { go: go, href: href, choice: choice };
})();

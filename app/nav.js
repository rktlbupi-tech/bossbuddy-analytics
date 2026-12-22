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

  window.NAV = {
    attach: function (inst) {
      var orig = inst.say ? inst.say.bind(inst) : null;
      inst.say = function (m) {
        var t = String(m || '');
        for (var i = 0; i < MSG.length; i++) if (MSG[i][0].test(t)) { if (MSG[i][1]()) return; }
        if (P && P.say(t)) { saidAt = Date.now(); return; }
        if (orig) orig(m); else toast(t);
      };
    },
    after: function () {}
  };

  document.addEventListener('click', function (e) {
    if (leaving) return;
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

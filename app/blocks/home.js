/* home blocks: BB.block('name', function (b, lib, c) {...}) — see screens/README.md
   Home v3 (lib/features/home/home_v3_screen.dart, home_chrome.dart), design E1 "white", 22 Dec 2026:
   the chat's header (menu, the BossBuddy lockup, the search pill), a full-width white hero, then white cards
   (radius 20, no shadow) on the grey band, and the ask bar floating at the foot. Theme variables only. */
(function () {
  if (!window.BB || !BB.block) return;

  /* A tap that never leaks to a parent row/card. */
  function tap(el, open, lib) {
    el.addEventListener('click', function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); if (!lib.local(open, el)) lib.run(open); });
  }
  function btn(lib, cls, html, open, label) {
    var b = lib.h('button', cls, html); b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    if (open) tap(b, open, lib);
    return b;
  }

  /* HomeTopBar: menu (opens the drawer), the lockup, the search pill taking the rest of the row. */
  BB.block('homeTop', function (b, lib) {
    var el = lib.h('div', 'hm-top');
    var m = b.menu || {};
    el.appendChild(btn(lib, 'hm-menu', lib.ic('menu'), m.open || 'menu', m.label || 'Company'));
    el.appendChild(lib.h('span', 'hm-logo', ''));
    var s = b.search || {};
    el.appendChild(btn(lib, 'hm-search', lib.ic('search') + '<span>' + lib.esc(s.label || 'Search anything') + '</span>', s.open || 'sheet:search', s.label));
    return el;
  });

  /* _Hero: date (caption muted), greeting (title 500), then _NextStepBox. */
  BB.block('homeHero', function (b, lib) {
    var el = lib.h('div', 'hm-hero', '<div class="hm-date">' + lib.esc(b.date || '') + '</div><h1 class="hm-hello">' + lib.esc(b.hello || '') + '</h1>');
    var r = b.ring || {}, done = r.done || 0, total = r.total || 1, R = 25, C = 2 * Math.PI * R;
    var box = lib.h('div', 'hm-next',
      '<span class="hm-ring"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="' + R + '" class="tr"/>' +
      '<circle cx="28" cy="28" r="' + R + '" class="pr" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + (C * (1 - done / total)).toFixed(2) + '"/></svg>' +
      '<b>' + lib.esc(r.label || (done + '/' + total)) + '</b></span>' +
      '<span class="hm-nt"><span class="hm-over">' + lib.esc(b.over || '') + '</span><span class="hm-step">' + lib.esc(b.title || '') + '</span>' +
      (b.sub ? '<span class="hm-sub">' + lib.esc(b.sub) + '</span>' : '') + '</span>');
    if (b.button) box.appendChild(btn(lib, 'hm-show', lib.esc(b.button.label), b.button.open));
    el.appendChild(box);
    return el;
  });

  /* _Numbers: one bordered card, four equal cells split by inset lines; figure (title 500) over label (footnote muted). */
  BB.block('homeNumbers', function (b, lib) {
    var el = lib.h('div', 'hm-card hm-nums');
    (b.items || []).forEach(function (s) {
      var cell = btn(lib, 'hm-num' + (s.tone === 'danger' ? ' danger' : ''), '<span class="v">' + lib.esc(s.value) + '</span><span class="l">' + lib.esc(s.label) + '</span>', s.open);
      el.appendChild(cell);
    });
    return el;
  });

  /* _Approvals: black/white filter pills on the band, then one white card of _ApprovalRow (soft tile by kind,
     title 500, one line, solid black pill). The chips filter the rows in place. */
  var KIND_ICON = { money: 'circle-dollar-sign', messages: 'mail', posts: 'megaphone', other: 'sparkles' };
  BB.block('homeApprovals', function (b, lib) {
    var wrap = lib.h('div', 'hm-appr'), chips = lib.h('div', 'hm-chips'), card = lib.h('div', 'hm-card hm-list');
    var items = b.items || [];
    function show(kind) {
      card.innerHTML = '';
      var rows = items.filter(function (it) { return !kind || it.kind === kind; });
      if (!rows.length) { card.appendChild(lib.h('p', 'hm-empty', lib.esc(b.empty || 'Nothing here is waiting for your yes.'))); return; }
      rows.forEach(function (it) {
        var k = it.kind || 'other';
        var row = btn(lib, 'hm-ar', '<span class="hm-tile ' + k + '">' + lib.ic(it.icon || KIND_ICON[k] || 'sparkles') + '</span>' +
          '<span class="hm-at"><span class="t">' + lib.esc(it.title) + '</span>' + (it.sub ? '<span class="s">' + lib.esc(it.sub) + '</span>' : '') + '</span>', it.open);
        row.appendChild(btn(lib, 'hm-pill', lib.esc(it.pill || 'Review'), it.open));
        card.appendChild(row);
      });
    }
    (b.chips || []).forEach(function (ch, i) {
      var cb = lib.h('button', 'hm-chip' + (i === 0 ? ' on' : ''), lib.esc(ch.label)); cb.type = 'button';
      cb.addEventListener('click', function () {
        var all = chips.querySelectorAll('.hm-chip'); for (var j = 0; j < all.length; j++) all[j].classList.remove('on');
        cb.classList.add('on'); show(ch.kind || null);
      });
      chips.appendChild(cb);
    });
    show(null);
    wrap.appendChild(chips); wrap.appendChild(card);
    return wrap;
  });

  /* _SectionHead: the heading inside the card; the link in fg with a chevron-right. */
  function head(h, lib) {
    var el = lib.h('div', 'hm-head', '<h2>' + lib.esc(h.title || '') + '</h2>');
    if (h.link) el.appendChild(btn(lib, 'hm-link', '<span>' + lib.esc(h.link.label) + '</span>' + lib.ic('chevron-right'), h.link.open));
    return el;
  }

  /* _ThisWeek: day and time (caption muted) in a 56 column, a 3 px brand bar, the event (body). */
  BB.block('homeWeek', function (b, lib) {
    var el = lib.h('div', 'hm-card hm-pad');
    el.appendChild(head(b.head || {}, lib));
    (b.items || []).forEach(function (it) {
      el.appendChild(btn(lib, 'hm-ev', '<span class="when"><span>' + lib.esc(it.day) + '</span><span>' + lib.esc(it.time) + '</span></span><i></i><span class="what">' + lib.esc(it.title) + '</span>', it.open));
    });
    return el;
  });

  /* _SetUp: head, _StepDots, "Next: {step}, then {after}" (the step in 500), the steps left (or all of them),
     then the "See all 8 steps" link that swaps the list in place. Done steps do not tap. */
  BB.block('homeSetup', function (b, lib) {
    var el = lib.h('div', 'hm-card hm-pad');
    el.appendChild(head(b.head || {}, lib));
    var steps = b.steps || [], next = -1;
    for (var i = 0; i < steps.length; i++) if (!steps[i].done) { next = i; break; }
    var dots = lib.h('div', 'hm-dots');
    steps.forEach(function (s, i) {
      if (i > 0) dots.appendChild(lib.h('i', 'ln' + (steps[i - 1].done && s.done ? ' on' : ''), ''));
      dots.appendChild(lib.h('span', 'dot' + (s.done ? ' done' : i === next ? ' next' : ''), s.done ? lib.ic('check') : String(i + 1)));
    });
    el.appendChild(dots);
    if (next >= 0) {
      var after = steps[next + 1];
      el.appendChild(lib.h('p', 'hm-nl', 'Next: <b>' + lib.esc(steps[next].title) + '</b>' + (after ? ', then ' + lib.esc(after.title) : '')));
    }
    var list = lib.h('div', 'hm-steps'), all = false;
    function draw() {
      list.innerHTML = '';
      steps.forEach(function (s, i) {
        if (!all && s.done) return;
        var html = '<span class="n' + (s.done ? ' done' : '') + '">' + (s.done ? lib.ic('check') : String(i + 1)) + '</span><span class="t">' + lib.esc(s.title) + '</span>' +
          (s.done ? '<span class="r">' + lib.esc(b.doneWord || 'Done') + '</span>' : i === next ? '<span class="r">' + lib.esc(b.nextWord || 'Next') + '</span>' : '');
        list.appendChild(s.done ? lib.h('div', 'hm-sr done', html) : btn(lib, 'hm-sr', html, s.open));
      });
    }
    draw();
    el.appendChild(list);
    var more = lib.h('button', 'hm-more', lib.esc(b.more || 'See all steps')); more.type = 'button';
    more.addEventListener('click', function () { all = !all; more.textContent = all ? (b.less || 'Show only what is left') : (b.more || 'See all steps'); draw(); });
    el.appendChild(more);
    return el;
  });

  /* _Routines: "2 routines running", then each routine (label 500) and when (caption muted). Not tappable. */
  BB.block('homeRoutines', function (b, lib) {
    var el = lib.h('div', 'hm-card hm-pad');
    el.appendChild(head(b.head || {}, lib));
    if (b.count) el.appendChild(lib.h('p', 'hm-body', lib.esc(b.count)));
    (b.items || []).forEach(function (it) {
      el.appendChild(lib.h('div', 'hm-rt', '<span class="t">' + lib.esc(it.title) + '</span>' + (it.sub ? '<span class="s">' + lib.esc(it.sub) + '</span>' : '')));
    });
    return el;
  });

  /* HomeAskBar: a 60-high pill floating 12 above the foot, 16 in from the sides: the CAI mark (40), the muted
     "Ask CAI anything…", the 48 brand circle with audio-lines. It sits on the page, not in the scroll. */
  BB.block('homeAsk', function (b, lib, c) {
    var bar = btn(lib, 'hm-ask', '<img src="a/6cc77280ab2d1bd7b57b211fdf04bbd5.svg" alt=""><span class="p">' + lib.esc(b.placeholder || 'Ask CAI anything…') + '</span>', b.open || 'chat');
    var v = b.voice || {};
    bar.appendChild(btn(lib, 'hm-voice', lib.ic('audio-lines'), v.open || b.open || 'chat', v.label || 'Talk with CAI'));
    if (c && c.root && c.root.appendChild) c.root.appendChild(bar);
    return lib.h('div', 'hm-askroom', '');   // room under the last card, as the list's bottom padding
  });
})();

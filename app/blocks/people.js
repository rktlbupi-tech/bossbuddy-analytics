/* people blocks: BB.block('name', function (b, lib, c) {...}) — see screens/README.md
   The phone widgets of lib/features/calendar, team, team_chat, slack, hr, zoom, drawn the app's way.
   Every block guards the browser APIs it uses, so it also renders in smoke.js's fake DOM. */
(function () {
  if (!window.BB || !BB.block) return;
  var I = window.BB_ICONS = window.BB_ICONS || {};
  // lucide eye-off (roles_screen.dart _LevelTable key row); not in icons.js yet.
  if (!I['eye-off']) I['eye-off'] = '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>';

  function later(fn, ms) { try { setTimeout(fn, ms); } catch (e) {} }
  function up(el, sel) { return el && typeof el.closest === 'function' ? el.closest(sel) : null; }
  function rect(el) { return el && typeof el.getBoundingClientRect === 'function' ? el.getBoundingClientRect() : null; }
  function tap(lib, el, open, hold) {
    if (hold) lib.holdable(el, hold);
    if (open) el.addEventListener('click', function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); if (!lib.local(open, el)) lib.run(open); });
  }
  function mins(t) { var p = String(t || '0:0').split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function tone(t) { return /^chart[1-6]$/.test(t || '') ? t : 'chart1'; }
  // The rest of the page under this block, so a pane can fill it (the app's Expanded).
  function fill(el, target, least, after) {
    var go = function () {
      var sc = up(el, '.sc'), a = rect(target), s = rect(sc);
      if (!sc || !a || !s || !s.height) return;
      var hgt = Math.max(least, Math.floor(s.bottom - a.top - 1));
      target.style.height = hgt + 'px';
      if (after) after(hgt);
    };
    later(go, 40); later(go, 380);
  }

  /* ---------- Calendar (calendar_screen.dart, time_grid.dart, month_agenda.dart, event_chip.dart) ---------- */

  // _Toolbar on a phone: the month name (+ chevron, opens Month) and the "Day ▾" pill on one line,
  // then the week strip — or, in Month, Today and the two round arrows.
  BB.block('calToolbar', function (b, lib) {
    var el = lib.h('div', 'blk pp-bleed pp-caltb');
    var top = lib.h('div', 'pp-caltop');
    var mon = lib.h(b.monthOpen ? 'button' : 'div', 'pp-mon', '<span>' + lib.esc(b.month) + '</span>' + (b.monthOpen ? lib.ic('chevron-down') : ''));
    if (b.monthOpen) { mon.type = 'button'; tap(lib, mon, b.monthOpen); }
    var pill = lib.h('button', 'pp-viewpill', '<span>' + lib.esc(b.view || 'Day') + '</span>' + lib.ic('chevron-down'));
    pill.type = 'button'; pill.setAttribute('aria-label', 'View');
    tap(lib, pill, b.menu);
    top.appendChild(mon); top.appendChild(pill); el.appendChild(top);
    if (b.week) {
      var wk = lib.h('div', 'pp-week');
      (b.week.days || []).forEach(function (d, i) {
        var picked = i === b.week.sel, cell = lib.h('button', 'pp-wd' + (picked ? ' on' : '') + (i === b.week.today ? ' today' : ''),
          '<span class="pp-wn">' + lib.esc(d[0]) + '</span><span class="pp-wnum">' + lib.esc(d[1]) + '</span><i' + (d[2] ? ' class="has"' : '') + '></i>');
        cell.type = 'button';
        cell.addEventListener('click', function () {
          [].forEach.call(wk.children || [], function (x) { x.classList.remove('on'); });
          cell.classList.add('on');
          if (b.week.open) lib.run(b.week.open);
        });
        wk.appendChild(cell);
      });
      el.appendChild(wk);
    } else if (b.moves) {
      var mv = lib.h('div', 'pp-moves');
      mv.appendChild(lib.button({ label: 'Today', style: 'secondary', open: b.moves.today }));
      [['chevron-left', 'Back', b.moves.back], ['chevron-right', 'Forward', b.moves.forward]].forEach(function (a) {
        var r = lib.h('button', 'pp-round', lib.ic(a[0])); r.type = 'button'; r.setAttribute('aria-label', a[1]); tap(lib, r, a[2]); mv.appendChild(r);
      });
      el.appendChild(mv);
    }
    return el;
  });

  // A layer chip (CalendarLayerChip): what the business has on that day, not one of your events.
  function layerChip(lib, l, compact) {
    return lib.h('span', 'pp-layer' + (compact ? ' compact' : ''), lib.ic(l.icon || 'flag') + '<span>' + lib.esc(l.title) + '</span>');
  }

  // CalendarTimeGrid, one day: the hour rail, hour lines, event blocks washed in their colour,
  // Busy boxes, the red now line, the - / + zoom pill. 48 a hour, opened at seven.
  BB.block('calDay', function (b, lib) {
    var el = lib.h('div', 'blk pp-bleed pp-cal');
    var hh = 48, zoom = 1;
    if ((b.layers && b.layers.length) || (b.allDay && b.allDay.length)) {
      var hd = lib.h('div', 'pp-calhead', '<span class="pp-railw"></span>');
      var col = lib.h('div', 'pp-calhd', '<div class="pp-dn' + (b.isToday !== false ? ' today' : '') + '">' + lib.esc(b.heading || '') + '</div>');
      (b.allDay || []).forEach(function (e) {
        var p = lib.h('button', 'pp-pill ' + tone(e.tone), '<i></i><span>' + lib.esc(e.title) + '</span>'); p.type = 'button'; tap(lib, p, e.open, e.hold); col.appendChild(p);
      });
      (b.layers || []).forEach(function (l) { col.appendChild(layerChip(lib, l, true)); });
      hd.appendChild(col); el.appendChild(hd);
    }
    var wrap = lib.h('div', 'pp-calwrap');
    var scroll = lib.h('div', 'pp-calscroll');
    var grid = lib.h('div', 'pp-calgrid');
    var rail = lib.h('div', 'pp-rail'), day = lib.h('div', 'pp-daycol');
    var html = '';
    for (var hr = 1; hr < 24; hr++) html += '<span class="pp-hl" style="top:calc(var(--hh) * ' + hr + ')">' + (hr < 10 ? '0' : '') + hr + ':00</span>';
    if (b.now) html += '<span class="pp-hl now" style="top:calc(var(--hh) * ' + (mins(b.now) / 60).toFixed(4) + ')">' + lib.esc(b.now) + '</span>';
    rail.innerHTML = html;
    var place = function (node, from, to) {
      node.style.top = 'calc(var(--hh) * ' + (mins(from) / 60).toFixed(4) + ')';
      node.style.height = 'calc(var(--hh) * ' + ((mins(to) - mins(from)) / 60).toFixed(4) + ' - 2px)';
    };
    (b.busy || []).forEach(function (x) { var bz = lib.h('div', 'pp-busy', lib.esc(x.label || 'Busy')); place(bz, x.from, x.to); day.appendChild(bz); });
    (b.events || []).forEach(function (e) {
      var short = mins(e.to) - mins(e.from) < 45;
      var when = e.from + ' to ' + e.to, line = e.place && !short ? when + ' · ' + e.place : when;
      var marks = (e.video ? lib.ic('video', 'pp-mk') : '') + (e.repeat ? lib.ic('repeat', 'pp-mk') : '');
      var ev = lib.h('button', 'pp-ev ' + tone(e.tone) + (short ? ' short' : ''),
        '<span class="pp-evt"><i></i><b>' + lib.esc(e.title) + '</b>' + (short ? '<em>' + lib.esc(line) + '</em>' : '') + '<span class="pp-sp"></span>' + marks + '</span>' +
        (short ? '' : '<em class="pp-evw">' + lib.esc(line) + '</em>'));
      ev.type = 'button'; place(ev, e.from, e.to);
      tap(lib, ev, e.open, e.hold);
      day.appendChild(ev);
    });
    if (b.now) { var nl = lib.h('div', 'pp-now', '<i></i>'); nl.style.top = 'calc(var(--hh) * ' + (mins(b.now) / 60).toFixed(4) + ' - 3px)'; day.appendChild(nl); }
    if (b.add) day.addEventListener('click', function (ev) { if (ev && ev.target === day) lib.run(b.add); });
    grid.appendChild(rail); grid.appendChild(day); scroll.appendChild(grid); wrap.appendChild(scroll);
    var setH = function () { grid.style.setProperty ? grid.style.setProperty('--hh', (hh * zoom) + 'px') : (grid.style['--hh'] = (hh * zoom) + 'px'); grid.style.height = (hh * zoom * 24) + 'px'; };
    setH();
    // The zoom pill (_ZoomControl): half to two-and-a-half, the view stays on the same hour.
    var zc = lib.h('div', 'pp-zoom');
    [['minus', 'Zoom out', 1 / 1.25], ['plus', 'Zoom in', 1.25]].forEach(function (z) {
      var btn = lib.h('button', 'pp-round', lib.ic(z[0])); btn.type = 'button'; btn.setAttribute('aria-label', z[1]);
      btn.addEventListener('click', function () {
        var next = Math.max(0.5, Math.min(2.5, zoom * z[2])); if (next === zoom) return;
        var mid = (scroll.scrollTop + (scroll.clientHeight || 0) / 2) / (hh * zoom);
        zoom = next; setH(); scroll.scrollTop = mid * hh * zoom - (scroll.clientHeight || 0) / 2;
        var bs = zc.querySelectorAll('button'); if (bs.length === 2) { bs[0].disabled = zoom <= 0.5; bs[1].disabled = zoom >= 2.5; }
      });
      zc.appendChild(btn);
    });
    wrap.appendChild(zc);
    el.appendChild(wrap);
    var opened = false;
    fill(el, scroll, 280, function () { if (!opened) { opened = true; scroll.scrollTop = 7 * hh * zoom - 10; } });
    return el;
  });

  // CalendarMonthGrid on a phone: weekday line, six weeks of cells, a dot per thing on, "+n more".
  // The whole cell is the tap (it opens that day's sheet).
  BB.block('calMonth', function (b, lib) {
    var el = lib.h('div', 'blk pp-bleed pp-month');
    var wd = lib.h('div', 'pp-mwd');
    (b.weekdays || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']).forEach(function (w) { wd.appendChild(lib.h('span', '', lib.esc(w))); });
    el.appendChild(wd);
    var body = lib.h('div', 'pp-mbody');
    var cells = [];
    (b.lead || []).forEach(function (d) { cells.push({ d: d, out: true }); });
    for (var i = 1; i <= (b.days || 31); i++) cells.push({ d: String(i) });
    var n = 1; while (cells.length < 42) cells.push({ d: String(n++), out: true });
    var marks = b.marks || {}, opens = b.open || {};
    for (var w = 0; w < 6; w++) {
      var row = lib.h('div', 'pp-mrow');
      cells.slice(w * 7, w * 7 + 7).forEach(function (c) {
        var m = c.out ? null : marks[c.d], dots = '';
        if (m) {
          var list = m.dots || m, more = m.more || 0;
          list.slice(0, 3).forEach(function (t) { dots += '<i class="' + (t === 'muted' ? 'muted' : tone(t)) + '"></i>'; });
          if (list.length > 3) more += list.length - 3;
          if (more) dots += '<span class="pp-more">+' + more + ' more</span>';
        }
        var open = c.out ? null : (opens[c.d] || (m ? opens['*'] : opens.empty));
        var cell = lib.h(open ? 'button' : 'div', 'pp-mc' + (c.out ? ' out' : '') + (!c.out && String(b.today) === c.d ? ' today' : ''),
          '<span class="pp-mn">' + lib.esc(c.d) + '</span>' + (dots ? '<span class="pp-dots">' + dots + '</span>' : ''));
        if (open) { cell.type = 'button'; tap(lib, cell, open); }
        row.appendChild(cell);
      });
      body.appendChild(row);
    }
    el.appendChild(body);
    fill(el, body, 72 * 6, function (hgt) { var each = Math.max(72, Math.floor(hgt / 6)); [].forEach.call(body.children || [], function (r) { r.style.height = each + 'px'; }); });
    return el;
  });

  // One agenda event (_AgendaEvent): a soft card washed in the event's colour, dot, title, the time under it.
  function agendaEvent(lib, e) {
    var marks = (e.video ? lib.ic('video', 'pp-mk') : '') + (e.repeat ? lib.ic('repeat', 'pp-mk') : '');
    var when = e.when || (e.from ? e.from + ' to ' + e.to : '');
    var el = lib.h('button', 'pp-aev ' + tone(e.tone), '<i></i><span class="pp-aw"><b>' + lib.esc(e.title) + '</b>' + (when ? '<em>' + lib.esc(when + (e.place ? ' · ' + e.place : '')) + '</em>' : '') + '</span>' + marks);
    el.type = 'button'; tap(lib, el, e.open, e.hold);
    return el;
  }
  // Events then layer chips — the day sheet of the month and each agenda day.
  BB.block('calEvents', function (b, lib) {
    var el = lib.h('div', 'blk pp-calevs');
    if (!(b.events || []).length && !(b.layers || []).length && b.empty) el.appendChild(lib.h('p', 'pp-none', lib.esc(b.empty)));
    (b.events || []).forEach(function (e) { el.appendChild(agendaEvent(lib, e)); });
    (b.layers || []).forEach(function (l) { var w = lib.h('div', 'pp-lrow'); w.appendChild(layerChip(lib, l)); el.appendChild(w); });
    return el;
  });
  // CalendarAgenda: the days that have something on, a hairline between, then "Show the next weeks".
  BB.block('calAgenda', function (b, lib) {
    var el = lib.h('div', 'blk pp-bleed pp-agenda');
    (b.days || []).forEach(function (d) {
      var day = lib.h('div', 'pp-aday', '<div class="pp-adt' + (d.today ? ' today' : '') + '">' + lib.esc(d.title) + '</div>');
      (d.events || []).forEach(function (e) { day.appendChild(agendaEvent(lib, e)); });
      (d.layers || []).forEach(function (l) { var w = lib.h('div', 'pp-lrow'); w.appendChild(layerChip(lib, l)); day.appendChild(w); });
      el.appendChild(day);
    });
    if (b.more) { var m = lib.h('div', 'pp-amore'); m.appendChild(lib.button({ label: b.more.label, style: 'secondary', open: b.more.open, hero: true })); el.appendChild(m); }
    return el;
  });

  // The panel's _MiniMonth: the month with its arrows, narrow weekday letters, 48-tall day cells;
  // today filled in brand, the picked day in the soft brand. A pick moves the mark.
  BB.block('miniMonth', function (b, lib) {
    var el = lib.h('div', 'blk pp-mini');
    var hd = lib.h('div', 'pp-minih', '<span>' + lib.esc(b.month) + '</span>');
    [['chevron-left', 'Last month', b.back], ['chevron-right', 'Next month', b.forward]].forEach(function (a) {
      var r = lib.h('button', 'pp-round', lib.ic(a[0])); r.type = 'button'; r.setAttribute('aria-label', a[1]); tap(lib, r, a[2]); hd.appendChild(r);
    });
    el.appendChild(hd);
    var grid = lib.h('div', 'pp-minig');
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (w) { grid.appendChild(lib.h('span', 'pp-miniw', w)); });
    var cells = [];
    (b.lead || []).forEach(function (d) { cells.push({ d: d, out: true }); });
    for (var i = 1; i <= (b.days || 31); i++) cells.push({ d: String(i) });
    var n = 1; while (cells.length < 42) cells.push({ d: String(n++), out: true });
    cells.forEach(function (c) {
      var cell = lib.h('button', 'pp-minid' + (c.out ? ' out' : '') + (!c.out && String(b.today) === c.d ? ' today' : '') + (!c.out && String(b.sel) === c.d ? ' on' : ''), '<span>' + lib.esc(c.d) + '</span>');
      cell.type = 'button';
      cell.addEventListener('click', function () { [].forEach.call(grid.querySelectorAll('.pp-minid.on') || [], function (x) { x.classList.remove('on'); }); cell.classList.add('on'); if (b.open) lib.run(b.open); });
      grid.appendChild(cell);
    });
    el.appendChild(grid);
    return el;
  });
  // The panel's _Tick rows: a tick box, the calendar's colour dot, its name. A line before the last group.
  BB.block('calTicks', function (b, lib) {
    var el = lib.h('div', 'blk pp-ticks', b.title ? '<div class="pp-tickt">' + lib.esc(b.title) + '</div>' : '');
    (b.items || []).forEach(function (it) {
      if (it === '-') { el.appendChild(lib.h('div', 'pp-tickd')); return; }
      var r = lib.h('button', 'pp-evtell' + (it.on ? ' on' : ''), '<i>' + lib.ic('check') + '</i>' + (it.tone ? '<b class="pp-tickc ' + tone(it.tone) + '"></b>' : '') + '<span>' + lib.esc(it.label) + '</span>');
      r.type = 'button'; r.addEventListener('click', function () { r.classList.toggle('on'); if (it.open) lib.run(it.open); });
      el.appendChild(r);
    });
    return el;
  });

  /* ---------- An event opened (event_details.dart, on a phone a near-full sheet) ---------- */

  // _Actions: the calendar's colour square on the left; Edit, Delete and ⋯ as bare icons on the right.
  BB.block('evActions', function (b, lib) {
    var el = lib.h('div', 'blk pp-evact', '<i class="pp-evsq ' + tone(b.tone) + '"></i><span class="pp-sp"></span>');
    [['pencil', 'Edit event', b.edit], ['trash-2', 'Delete event', b.del], ['ellipsis', 'More options', b.more]].forEach(function (a) {
      if (!a[2]) return;
      var r = lib.h('button', 'pp-round pp-ghost', lib.ic(a[0])); r.type = 'button'; r.setAttribute('aria-label', a[1]); tap(lib, r, a[2]); el.appendChild(r);
    });
    return el;
  });
  // _When: the day (500), the hours, and the repeat with its muted icon.
  BB.block('evWhen', function (b, lib) {
    return lib.h('div', 'blk pp-evwhen', '<b>' + lib.esc(b.day) + '</b><span>' + lib.esc(b.time) + '</span>' + (b.repeat ? '<span class="pp-evrep">' + lib.ic('repeat') + lib.esc(b.repeat) + '</span>' : ''));
  });
  // _CopyRow: the label small and grey, the value, a copy icon that turns to a green tick.
  BB.block('evCopy', function (b, lib) {
    var el = lib.h('div', 'blk pp-evcopy');
    (b.items || []).forEach(function (it) {
      var r = lib.h('div', 'pp-evcr', '<span class="pp-evcl">' + lib.esc(it[0]) + '</span><span class="pp-evcv">' + lib.esc(it[1]) + '</span>');
      var cp = lib.h('button', 'pp-round pp-ghost', lib.ic('copy')); cp.type = 'button'; cp.setAttribute('aria-label', 'Copy ' + it[0]);
      cp.addEventListener('click', function () { cp.innerHTML = lib.ic('check'); cp.classList.add('done'); });
      r.appendChild(cp); el.appendChild(r);
    });
    return el;
  });
  // _Where: a muted pin and the place as a brand link.
  BB.block('evWhere', function (b, lib) {
    var el = lib.h('button', 'blk pp-evwhere', lib.ic('map-pin') + '<span>' + lib.esc(b.place) + '</span>');
    el.type = 'button'; tap(lib, el, b.open); return el;
  });
  // _Guests: the tally line, then each person: a grey letters circle with their answer as a small badge on it.
  BB.block('evGuests', function (b, lib) {
    var el = lib.h('div', 'blk pp-evguests', b.title ? '<div class="pp-evgt">' + lib.esc(b.title) + '</div>' : '');
    var mark = { yes: 'check', no: 'x', maybe: 'circle-help', wait: 'circle-help' };
    (b.items || []).forEach(function (g) {
      el.appendChild(lib.h('div', 'pp-evg', '<span class="pp-evga">' + lib.esc(g.avatar) + '<i class="' + lib.esc(g.answer || 'wait') + '">' + lib.ic(mark[g.answer] || 'circle-help') + '</i></span><span class="pp-evgw"><span>' + lib.esc(g.name) + '</span>' + (g.sub ? '<em>' + lib.esc(g.sub) + '</em>' : '') + '</span>'));
    });
    return el;
  });
  // _DetailsLine: the calendar's dot with "name · Busy", the bell and the reminder, small.
  BB.block('evDetails', function (b, lib) {
    return lib.h('div', 'blk pp-evdl', '<span><i class="' + tone(b.tone) + '"></i>' + lib.esc(b.text) + '</span>' + (b.reminder ? '<span>' + lib.ic('bell') + lib.esc(b.reminder) + '</span>' : '') + (b.lock ? '<span>' + lib.ic('lock') + lib.esc(b.lock) + '</span>' : ''));
  });
  // _Going: "Going?" then Yes / No / Maybe (the chosen one filled), then the Tell the organiser tick box.
  BB.block('evGoing', function (b, lib) {
    var el = lib.h('div', 'blk pp-evgoing');
    var line = lib.h('div', 'pp-evgl', '<b>Going?</b>');
    var sel = b.sel == null ? -1 : b.sel;
    var btns = ['Yes', 'No', 'Maybe'].map(function (w, i) {
      var x = lib.h('button', 'btn ' + (i === sel ? 'primary' : 'secondary'), '<span>' + w + '</span>'); x.type = 'button';
      x.addEventListener('click', function () { btns.forEach(function (y, j) { y.className = 'btn ' + (j === i ? 'primary' : 'secondary'); }); if (b.said) lib.toast(b.said); });
      line.appendChild(x); return x;
    });
    el.appendChild(line);
    var tell = lib.h('button', 'pp-evtell' + (b.tell !== false ? ' on' : ''), '<i>' + lib.ic('check') + '</i><span>Tell the organiser</span>');
    tell.type = 'button'; tell.addEventListener('click', function () { tell.classList.toggle('on'); });
    el.appendChild(tell);
    return el;
  });

  /* ---------- Team (team_screen.dart _Rows phone design A, _PhoneRow, _InviteLine; seats_card.dart _Glance) ---------- */

  // One white list edge to edge: small grey capitals over each group, rows split by a hairline,
  // the presence dot on the letters circle, the role badge right after the name, the invite as the last row.
  BB.block('teamList', function (b, lib) {
    var el = lib.h('div', 'blk pp-bleed pp-team');
    (b.groups || []).forEach(function (g) {
      el.appendChild(lib.h('div', 'pp-tgh', lib.esc(g.title)));
      (g.rows || []).forEach(function (r) {
        var row = lib.h(r.open ? 'button' : 'div', 'pp-trow' + (r.open ? ' tap' : ''),
          '<span class="pp-tav">' + lib.esc(r.avatar) + '<i class="' + lib.esc(r.status || 'success') + '"></i></span>' +
          '<span class="pp-tw"><span class="pp-tn"><b>' + lib.esc(r.name) + '</b>' + lib.badge(r.role) + '</span>' +
          (r.email ? '<span class="pp-tl">' + lib.esc(r.email) + '</span>' : '') + (r.line ? '<span class="pp-tl">' + lib.esc(r.line) + '</span>' : '') +
          (r.extra ? '<span class="pp-tl pp-tx">' + lib.esc(r.extra) + '</span>' : '') + '</span>' +
          (r.open ? lib.ic('chevron-right', 'pp-chev') : ''));
        if (r.open) { row.type = 'button'; tap(lib, row, r.open, r.hold); }
        el.appendChild(row);
      });
    });
    if (b.invite) {
      var inv = lib.h('button', 'pp-trow tap pp-inv', '<span class="pp-tplus">' + lib.ic('plus') + '</span><span>' + lib.esc(b.invite.label || 'Invite a teammate') + '</span>');
      inv.type = 'button'; tap(lib, inv, b.invite.open); el.appendChild(inv);
    }
    return el;
  });
  // The seats line on a phone: a slim bar, then "3 of 4 seats used · 1 free".
  BB.block('seatsLine', function (b, lib) {
    return lib.h('div', 'blk pp-seats', '<span class="pp-bar"><i style="width:' + Math.round(Math.max(0, Math.min(1, b.value || 0)) * 100) + '%"></i></span><span>' + lib.esc(b.text) + '</span>');
  });

  /* ---------- Slack (slack_message.dart) and the chat composer (design/composer.dart) ---------- */

  // The Slack page on a phone (slack_screen.dart _ConversationList): the workspace and you, then sections
  // that fold from their own heading (chevron + grey label), each conversation a slim card of its own:
  // # or lock (or a face), the name (500 when unread), the unread count as a brand pill. "Show more" reads more in place.
  BB.block('slackHead', function (b, lib) {
    var el = lib.h('div', 'blk pp-shd');
    if (b.workspace) el.appendChild(lib.h('div', 'pp-shw', '<span class="pp-sav">' + lib.esc(b.workspace.avatar) + '</span><b>' + lib.esc(b.workspace.name) + '</b>'));
    if (b.me) el.appendChild(lib.h('div', 'pp-shme', '<span class="pp-sav sm">' + lib.esc(b.me.avatar) + '</span><span>' + lib.esc(b.me.name + (b.me.status ? '  ' + b.me.status : '')) + '</span>'));
    return el;
  });
  function slackRow(lib, r) {
    var lead = r.avatar ? '<span class="pp-sav sm">' + lib.esc(r.avatar) + '</span>' : lib.ic(r.icon || 'tag');
    var el = lib.h('button', 'pp-scv' + (r.unread ? ' unread' : ''), '<span class="pp-scl">' + lead + '</span><span class="pp-scn">' + lib.esc(r.name) + '</span>' + (r.unread ? '<span class="pp-scb">' + lib.esc(r.unread) + '</span>' : ''));
    el.type = 'button'; tap(lib, el, r.open, r.hold); return el;
  }
  BB.block('slackList', function (b, lib) {
    var el = lib.h('div', 'blk pp-slist');
    (b.sections || []).forEach(function (sec) {
      var box = lib.h('div', 'pp-ssec' + (sec.shut ? ' shut' : ''));
      var hd = lib.h('button', 'pp-ssh', lib.ic('chevron-down') + '<span>' + lib.esc(sec.title) + '</span>'); hd.type = 'button';
      var rows = lib.h('div', 'pp-ssr');
      (sec.rows || []).forEach(function (r) { rows.appendChild(slackRow(lib, r)); });
      hd.addEventListener('click', function () { box.classList.toggle('shut'); });
      box.appendChild(hd); box.appendChild(rows); el.appendChild(box);
      sec._rows = rows;
    });
    if (b.more) {
      var mb = lib.h('button', 'pp-smore', lib.esc(b.more.label || 'Show more')); mb.type = 'button';
      mb.addEventListener('click', function () {
        var secs = b.sections || [], into = secs[b.more.section || 0] && secs[b.more.section || 0]._rows;
        (b.more.rows || []).forEach(function (r) { if (into) into.appendChild(slackRow(lib, r)); });
        if (mb.parentNode && mb.parentNode.removeChild) mb.parentNode.removeChild(mb);
      });
      el.appendChild(mb);
    }
    if (b.note) el.appendChild(lib.h('p', 'pp-snote', lib.esc(b.note)));
    return el;
  });

  // Slack's own list: no bubbles. A face and the name with the time on the first of a run, the words,
  // reactions as small pills, "2 replies" with who replied, day rules and the brand "New" line.
  BB.block('slackMsgs', function (b, lib) {
    var el = lib.h('div', 'blk pp-slack');
    (b.items || []).forEach(function (m) {
      if (m.day) { el.appendChild(lib.h('div', 'pp-sday', '<i></i><span>' + lib.esc(m.day) + '</span><i></i>')); return; }
      if (m.newLine) { el.appendChild(lib.h('div', 'pp-snew', '<i></i><span>' + lib.esc(m.newLine === true ? 'New' : m.newLine) + '</span>')); return; }
      el.appendChild(slackMsg(lib, m));
    });
    return el;
  });
  function slackMsg(lib, m) {
    var first = !m.cont, html = '<span class="pp-sface">' + (first ? '<span class="pp-sav">' + lib.esc(m.avatar || '') + '</span>' : '') + '</span><span class="pp-sbody">';
    if (first) html += '<span class="pp-shead"><b>' + lib.esc(m.name) + '</b>' + (m.time ? '<span>' + lib.esc(m.time) + '</span>' : '') + '</span>';
    html += '<span class="pp-stext">' + lib.para(m.text) + '</span>';
    if (m.edited) html += '<span class="pp-ssmall">(edited)</span>';
    if (m.reactions && m.reactions.length) html += '<span class="pp-sreacts">' + m.reactions.map(function (r) { return '<span class="pp-sreact' + (r.mine ? ' mine' : '') + '">' + lib.esc(r.label) + '</span>'; }).join('') + '</span>';
    html += '</span>';
    var el = lib.h('div', 'pp-smsg' + (first ? ' first' : ''), html);
    if (m.reactions) [].forEach.call(el.querySelectorAll('.pp-sreact') || [], function (rc) { rc.addEventListener('click', function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); rc.classList.toggle('mine'); }); });
    if (m.thread) {
      var t = lib.h('button', 'pp-sthread', (m.thread.faces || []).map(function (f) { return '<span class="pp-sav sm">' + lib.esc(f) + '</span>'; }).join('') + '<b>' + lib.esc(m.thread.replies) + '</b>' + (m.thread.last ? '<span>' + lib.esc(m.thread.last) + '</span>' : ''));
      t.type = 'button'; tap(lib, t, m.thread.open);
      var bd = el.querySelector('.pp-sbody'); if (bd && bd.appendChild) bd.appendChild(t);
    }
    if (m.hold) lib.holdable(el, m.hold);
    return el;
  }
  // The app's one composer: a round-ended box with + on the left, the words, then the mic (only while
  // the box is empty, team chat) and the round send, filled once there is something to send.
  BB.block('chatComposer', function (b, lib) {
    var el = lib.h('form', 'blk pp-cmp');
    var add = lib.h('button', 'pp-cadd', lib.ic('plus')); add.type = 'button'; add.setAttribute('aria-label', b.addLabel || 'Add');
    tap(lib, add, b.add);
    var inp = lib.h('input', ''); inp.type = 'text'; inp.placeholder = b.placeholder || ''; inp.setAttribute('aria-label', b.placeholder || 'Message');
    el.appendChild(add); el.appendChild(inp);
    var mic = null;
    if (b.mic) { mic = lib.h('button', 'pp-round pp-mic', lib.ic('mic')); mic.type = 'button'; mic.setAttribute('aria-label', 'Record a voice message'); tap(lib, mic, b.mic); el.appendChild(mic); }
    var send = lib.h('button', 'pp-send', lib.ic('send')); send.type = 'submit'; send.setAttribute('aria-label', 'Send'); send.disabled = true;
    el.appendChild(send);
    inp.addEventListener('input', function () { var has = !!inp.value.trim(); send.disabled = !has; send.classList.toggle('on', has); if (mic) mic.style.display = has ? 'none' : ''; });
    el.addEventListener('submit', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      var v = inp.value.trim(); if (!v) return;
      inp.value = ''; send.disabled = true; send.classList.remove('on'); if (mic) mic.style.display = '';
      var pg = up(el, '.pg'), sc = up(el, '.sc');
      var lists = pg ? [].slice.call(pg.querySelectorAll(b.kind === 'slack' ? '.pp-slack' : '.msgs')) : [];
      var list = lists.pop();
      if (!list) { lib.run(b.open || 'toast:Sent'); return; }
      if (b.kind === 'slack') list.appendChild(slackMsg(lib, { name: b.me || 'Rajesh Kumar', avatar: b.meAvatar || 'RK', time: 'now', text: v, hold: b.hold }));
      else list.appendChild(lib.h('div', 'msg me', lib.esc(v)));
      if (sc) sc.scrollTop = sc.scrollHeight;
    });
    return el;
  });

  /* ---------- HR (hr_employee_screen.dart _PhoneProfile, _FactTile; deel_return.dart _CountTile) ---------- */

  // No card: a 64 round initial on brandSubtle, the name as a title, the badge under it.
  BB.block('profileHead', function (b, lib) {
    return lib.h('div', 'blk pp-prof', '<span class="pp-pav">' + lib.esc(b.initial || String(b.name || '').charAt(0)) + '</span><span class="pp-pw"><span class="pp-pn">' + lib.esc(b.name) + '</span>' + lib.badge(b.badge) + '</span>');
  });
  // _PersonHead (team): letters circle, the email, when they were last here, then the role and state badges. No card.
  BB.block('personHead', function (b, lib) {
    return lib.h('div', 'blk pp-phead', '<span class="pp-tav lg">' + lib.esc(b.avatar) + '</span><span class="pp-pw"><span class="pp-phl">' + lib.esc(b.line) + '</span>' + (b.sub ? '<span class="pp-tl">' + lib.esc(b.sub) + '</span>' : '') + '<span class="pp-pbs">' + (b.badges || []).map(lib.badge).join('') + '</span></span>');
  });
  // Fact tiles: tinted icon box, the small label, the value under it. Two a row, then the wide one.
  function fact(lib, f, wide) {
    var val = f.value || f.empty || 'Not set yet';
    return lib.h('div', 'pp-fact' + (wide ? ' wide' : ''), '<span class="pp-fi ' + lib.esc(f.tone || 'brand') + '">' + lib.ic(f.icon) + '</span><span class="pp-fw"><span class="pp-fl">' + lib.esc(f.label) + '</span><span class="pp-fv' + (f.value ? '' : ' none') + '">' + lib.esc(val) + '</span></span>');
  }
  BB.block('facts', function (b, lib) {
    var el = lib.h('div', 'blk pp-facts');
    (b.items || []).forEach(function (f) { el.appendChild(fact(lib, f)); });
    if (b.wide) el.appendChild(fact(lib, b.wide, true));
    return el;
  });
  // Count tiles: the whole tile in a soft tint, the label over the figure, black words.
  BB.block('countTiles', function (b, lib) {
    var el = lib.h('div', 'blk pp-counts');
    (b.items || []).forEach(function (t) { el.appendChild(lib.h('div', 'pp-count ' + lib.esc(t.tone || 'brand'), '<span>' + lib.esc(t.label) + '</span><b>' + lib.esc(t.value) + '</b>')); });
    return el;
  });

  /* ---------- Roles (roles_screen.dart _LevelTable, _TableRow) ---------- */

  // The key line (eye-off None, eye View, pencil Manage), then one card: Part | None | View | Manage,
  // a radio ring in each row. A ring the part does not offer is a dash. Read-only rings do not move.
  BB.block('levelTable', function (b, lib) {
    var el = lib.h('div', 'blk pp-lvl');
    el.appendChild(lib.h('div', 'pp-lkey', '<span>' + lib.ic('eye-off') + 'None: hidden</span><span>' + lib.ic('eye') + 'View: look only</span><span>' + lib.ic('pencil') + 'Manage: change</span>'));
    var card = lib.h('div', 'pp-lcard', '<div class="pp-lrow head"><span>Part</span><span>None</span><span>View</span><span>Manage</span></div>');
    (b.rows || []).forEach(function (r) {
      var row = lib.h('div', 'pp-lrow', '<span>' + lib.esc(r[0]) + '</span>');
      var offered = r[2] || [0, 1, 2];
      [0, 1, 2].forEach(function (lv) {
        if (offered.indexOf(lv) < 0) { row.appendChild(lib.h('span', 'pp-lno', lib.ic('minus'))); return; }
        var dot = lib.h('button', 'pp-ldot' + (lv === r[1] ? ' on' : '') + (lv === 0 ? ' none' : ''), '<i></i>');
        dot.type = 'button'; dot.setAttribute('aria-label', r[0] + ': ' + ['None', 'View', 'Manage'][lv]);
        if (b.readOnly) dot.disabled = true;
        else dot.addEventListener('click', function () { [].forEach.call(row.querySelectorAll('.pp-ldot') || [], function (x) { x.classList.remove('on'); }); dot.classList.add('on'); });
        row.appendChild(dot);
      });
      card.appendChild(row);
    });
    el.appendChild(card);
    return el;
  });

  /* ---------- Zoom (zoom_screen.dart, phone): the Upcoming / Past switch with a small "Start now" beside it ---------- */
  BB.block('segAction', function (b, lib, c) {
    var holder = lib.h('div', '');
    lib.blocks(holder, [{ t: 'segmented', items: b.items, sel: b.sel || 0, bodies: b.bodies }], c);
    var first = holder.firstChild;
    if (!first) return holder;
    var w = b.bodies ? first : holder, seg = b.bodies ? first.firstChild : first;
    if (seg && b.button && w.insertBefore && w.removeChild) {
      var line = lib.h('div', 'blk pp-segline');
      w.insertBefore(line, seg);
      w.removeChild(seg);
      seg.className = (seg.className || '') + ' pp-segflex';
      line.appendChild(seg);
      var btn = lib.button(b.button); btn.className += ' pp-sm'; line.appendChild(btn);
    }
    return w;
  });
})();

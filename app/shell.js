/* BossBuddy app prototype shell: one page, a stack of screens like the phone app.
   Screens are data (app/screens/*.js, format in app/screens/README.md). Sections that have picked
   designs (sections.js) show the picked design page (app/s/*.html) inside the stack. */
(function () {
  'use strict';
  var S = window.BB_SECTIONS, ORDER = window.BB_ORDER;
  var SCREENS = {}, SHEETS = {}, DIALOGS = {};
  var q = new URLSearchParams(location.search);
  var EDIT = q.get('edit') === '1';

  /* ---------- data API used by screens/*.js ---------- */
  var BB = window.BB = {
    screen: function (id, d) { SCREENS[id] = d; },
    sheet: function (id, d) { SHEETS[id] = d; },
    dialog: function (id, d) { DIALOGS[id] = d; },
    alias: {}, SCREENS: SCREENS, SHEETS: SHEETS, DIALOGS: DIALOGS
  };

  /* ---------- design choice per section ---------- */
  var choice = {};
  ORDER.forEach(function (k) { choice[k] = S[k].def; });
  try { var saved = EDIT ? JSON.parse(localStorage.getItem('bbProtoChoice') || 'null') : null; if (saved) for (var k0 in saved) if (S[k0]) choice[k0] = saved[k0]; } catch (e) {}
  (q.get('d') || '').split(',').forEach(function (p) { var kv = p.split(':'); if (S[kv[0]] && kv[1]) choice[kv[0]] = kv[1]; });
  function optOf(k) { return S[k].opts.filter(function (o) { return o[0] === choice[k]; })[0] || S[k].opts[0]; }
  function dParam() { return ORDER.filter(function (k) { return choice[k] !== S[k].def; }).map(function (k) { return k + ':' + choice[k]; }).join(','); }
  /* native screen id -> section that has designs for it */
  var SECTION_OF = {};
  ORDER.forEach(function (k) { S[k].opts.forEach(function (o) { if (o[1].charAt(0) === '@') SECTION_OF[o[1].slice(1)] = k; }); if (S[k].app) SECTION_OF[S[k].app] = k; });

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function para(s) { return esc(s).replace(/\n/g, '<br>'); }
  function ic(name, cls) {
    var I = window.BB_ICONS || {}, n = I[name] || I[String(name || '').replace(/(\d)/g, '-$1')] || I.circle || '';
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + n + '</svg>';
  }
  function h(tag, cls, html) { var el = document.createElement(tag); if (cls) el.className = cls; if (html != null) el.innerHTML = html; return el; }
  var ph, stackEl, toastEl;
  var base = null;          // home layer
  var entries = [];         // things open above home: {type, el, ...}
  var busy = false;

  function toast(t) {
    toastEl.textContent = t; toastEl.className = 'on';
    clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.className = ''; }, 2000);
  }

  /* ---------- opening things ---------- */
  function run(open, from) {
    if (!open) return;
    if (typeof open === 'function') return open();
    open = String(open);
    if (open.indexOf('+') > 0 && /^(close|back)\+/.test(open)) {
      var rest = open.slice(open.indexOf('+') + 1);
      closeTop(function () { run(rest); });
      return;
    }
    var i = open.indexOf(':'), kind = i < 0 ? open : open.slice(0, i), arg = i < 0 ? '' : open.slice(i + 1);
    switch (kind) {
      case 'screen': return openScreen(arg);
      case 'sheet': return openSheet(arg);
      case 'dialog': return openDialog(arg);
      case 'toast': return toast(arg);
      case 'close': return closeTop();
      case 'back': return goBack();
      case 'home': return goHome();
      case 'menu': return openMenu();
      case 'chat': return openScreen('chat');
      case 'dates': case 'company': case 'settings': case 'notifications': return openScreen(kind);
      case 'search': return openSheet('search');
      case 'section': return openSection(arg);
      case 'url': return toast('Opens ' + arg + ' in the browser');
      default: return toast(open);
    }
  }

  function historyPush() { try { history.pushState({ n: entries.length }, ''); } catch (e) {} }
  function goBack() { if (entries.length) history.back(); }
  function goHome() {
    if (!entries.length) return;
    var n = entries.length;
    // close all, animate only the top one
    for (var i = 0; i < n - 1; i++) { var e = entries.shift(); remove(e); }
    skipPop += n - 1;
    history.go(-n);
  }
  var skipPop = 0;
  window.addEventListener('popstate', function (ev) {
    var want = ev.state && typeof ev.state.n === 'number' ? ev.state.n : 0;
    if (skipPop > 0) { skipPop = 0; }
    while (entries.length > want) closeEntry(entries[entries.length - 1], true);
  });
  function closeTop(then) {
    if (!entries.length) { if (then) then(); return; }
    if (then) afterPop = then;
    history.back();
  }
  var afterPop = null;

  function remove(e) { if (e.el && e.el.parentNode) e.el.parentNode.removeChild(e.el); if (e.scrim && e.scrim.parentNode) e.scrim.parentNode.removeChild(e.scrim); }

  function topLayer() { for (var i = entries.length - 1; i >= 0; i--) if (entries[i].type === 'page') return entries[i].el; return base; }

  function closeEntry(e, animate) {
    var idx = entries.indexOf(e); if (idx < 0) return;
    entries.splice(idx, 1);
    var done = function () { remove(e); var f = afterPop; afterPop = null; if (f) setTimeout(f, 30); };
    if (e.type === 'page') {
      var under = topLayer();
      if (under) { under.classList.remove('under'); under.style.transform = ''; under.style.filter = ''; }
      e.el.classList.remove('drag'); e.el.style.transform = '';
      e.el.classList.add(e.from === 'up' ? 'up' : 'in');
      setTimeout(done, 380);
    } else if (e.type === 'sheet' || e.type === 'drawer') {
      e.el.classList.remove('on', 'drag'); e.el.style.transform = '';
      e.scrim.classList.remove('on');
      setTimeout(done, 360);
    } else if (e.type === 'dialog') {
      e.el.classList.remove('on'); e.scrim.classList.remove('on');
      setTimeout(done, 260);
    }
  }

  function pushLayer(el, from) {
    var under = topLayer();
    el.classList.add('ly', from === 'up' ? 'up' : 'in', 'shadow');
    stackEl.appendChild(el);
    var e = { type: 'page', el: el, from: from };
    entries.push(e); historyPush();
    el.getBoundingClientRect();
    requestAnimationFrame(function () {
      el.classList.remove('in', 'up');
      if (under) under.classList.add('under');
    });
    edgeSwipe(el, e);
    return e;
  }

  /* Native screen or the picked design for it */
  /* A page opened from a sheet, dialog or the side menu: that closes first, as in the app. */
  function overlayFirst(fn) { var t = entries[entries.length - 1]; if (t && t.type !== 'page') { closeTop(fn); return true; } return false; }
  function openScreen(id) {
    id = BB.alias[id] || id;
    if (overlayFirst(function () { openScreen(id); })) return;
    var sec = SECTION_OF[id];
    if (sec && optOf(sec)[1].charAt(0) !== '@') return openSection(sec);
    if (id === 'homeApp' || id === 'home') return goHome();
    if (id === 'menuApp') return openMenu();
    var d = SCREENS[id];
    if (!d) { toast('This screen is not in the preview yet'); return; }
    pushLayer(renderScreen(id, d));
  }

  /* A section from sections.js: its picked design, or the app copy */
  function openSection(k) {
    if (k === 'community') {
      var seen = false; try { seen = sessionStorage.getItem('bbCommSeen') === '1'; } catch (e) {}
      if (!seen) { try { sessionStorage.setItem('bbCommSeen', '1'); } catch (e) {} k = 'welcome'; } else k = 'feed';
    }
    if (k === 'home') return goHome();
    if (k === 'menu') return openMenu();
    if (!S[k]) return openScreen(k);
    if (overlayFirst(function () { openSection(k); })) return;
    var o = optOf(k);
    if (o[1].charAt(0) === '@') { var d = SCREENS[o[1].slice(1)]; if (d) pushLayer(renderScreen(o[1].slice(1), d)); else toast('This screen is not in the preview yet'); return; }
    // already showing this section on top? do nothing
    var top = entries[entries.length - 1];
    if (top && top.section === k) return;
    var el = h('div', '');
    el.appendChild(frame(o[1]));
    var e = pushLayer(el); e.section = k;
  }
  function frame(file) {
    var f = document.createElement('iframe');
    var p = new URLSearchParams(); p.set('embed', '1'); var d = dParam(); if (d) p.set('d', d);
    f.src = 's/' + file + '.html?' + p.toString();
    f.title = 'BossBuddy';
    return f;
  }

  function openMenu() {
    var o = optOf('menu');
    var el = h('div', 'drawer'), scrim = h('div', 'scrim');
    if (o[1] === '@menuApp' && window.BB_DRAWER) { el.className = 'drawer app'; el.appendChild(window.BB_DRAWER({ ic: ic, run: run, esc: esc })); }
    else if (o[1].charAt(0) === '@') { var d = SCREENS[o[1].slice(1)]; el.appendChild(renderScreen(o[1].slice(1), d, true)); }
    else el.appendChild(frame(o[1]));
    ph.appendChild(scrim); ph.appendChild(el);
    var e = { type: 'drawer', el: el, scrim: scrim };
    entries.push(e); historyPush();
    scrim.addEventListener('click', function () { closeTop(); });
    el.getBoundingClientRect();
    requestAnimationFrame(function () { el.classList.add('on'); scrim.classList.add('on'); });
  }

  function openSheet(id, def) {
    var d = def || SHEETS[id];
    if (!d) { toast('This screen is not in the preview yet'); return; }
    var scrim = h('div', 'scrim'), el = h('div', 'sheet' + (d.full ? ' full' : ''));
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    var head = '<div class="hdl"><i></i></div>';
    if (d.title || d.text) head += '<div class="sh"><div class="st">' + (d.title ? '<h3>' + esc(d.title) + '</h3>' : '') + (d.text ? '<p>' + para(d.text) + '</p>' : '') + '</div><button class="ib" data-close aria-label="Close">' + ic('x') + '</button></div>';
    el.innerHTML = head;
    var body = h('div', 'sb'); blocks(body, d.body || [], ctx(el)); el.appendChild(body);
    if (d.actions && d.actions.length) {
      var a = h('div', 'sa');
      d.actions.forEach(function (b) { a.appendChild(button(b)); });
      el.appendChild(a);
    }
    if (!d.body || !d.body.length) body.style.display = 'none';
    ph.appendChild(scrim); ph.appendChild(el);
    var e = { type: 'sheet', el: el, scrim: scrim };
    entries.push(e); historyPush();
    scrim.addEventListener('click', function () { closeTop(); });
    el.querySelector('[data-close]') && el.querySelector('[data-close]').addEventListener('click', function () { closeTop(); });
    sheetDrag(el, e);
    el.getBoundingClientRect();
    requestAnimationFrame(function () { el.classList.add('on'); scrim.classList.add('on'); });
  }

  function openDialog(id) {
    var d = DIALOGS[id];
    if (!d) { toast('This screen is not in the preview yet'); return; }
    var scrim = h('div', 'scrim dl'), el = h('div', 'dlg');
    el.setAttribute('role', 'alertdialog');
    el.innerHTML = (d.title ? '<h3>' + esc(d.title) + '</h3>' : '') + (d.text ? '<p>' + para(d.text) + '</p>' : '');
    if (d.body) { var b = h('div', ''); blocks(b, d.body, ctx(el)); el.appendChild(b); }
    var a = h('div', 'da');
    (d.actions || [{ label: 'OK', open: 'close' }]).forEach(function (x) { var bt = button(x); if (!x.style) bt.className = 'btn link'; a.appendChild(bt); });
    el.appendChild(a);
    ph.appendChild(scrim); ph.appendChild(el);
    var e = { type: 'dialog', el: el, scrim: scrim };
    entries.push(e); historyPush();
    scrim.addEventListener('click', function () { closeTop(); });
    el.getBoundingClientRect();
    requestAnimationFrame(function () { el.classList.add('on'); scrim.classList.add('on'); });
  }

  /* ---------- gestures ---------- */
  function edgeSwipe(el, e) {
    var edge = h('div', 'edge'); el.appendChild(edge);
    var x0 = 0, t0 = 0, dx = 0, on = false, W = 1;
    edge.addEventListener('pointerdown', function (ev) { on = true; x0 = ev.clientX; t0 = Date.now(); dx = 0; W = el.offsetWidth; el.classList.add('drag'); var u = under(); if (u) u.classList.add('drag'); edge.setPointerCapture(ev.pointerId); });
    edge.addEventListener('pointermove', function (ev) {
      if (!on) return; dx = Math.max(0, ev.clientX - x0);
      el.style.transform = 'translateX(' + dx + 'px)';
      var u = under(); if (u) { var p = dx / W; u.style.transform = 'translateX(' + (-28 + 28 * p) + '%)'; u.style.filter = 'brightness(' + (0.92 + 0.08 * p) + ')'; }
    });
    function end() {
      if (!on) return; on = false;
      var u = under(); el.classList.remove('drag'); if (u) u.classList.remove('drag');
      var fast = dx / Math.max(1, Date.now() - t0) > 0.5;
      if (dx > W * 0.35 || (fast && dx > 40)) { el.style.transform = 'translateX(100%)'; if (u) { u.style.transform = ''; u.style.filter = ''; } goBack(); }
      else { el.style.transform = ''; if (u) { u.style.transform = ''; u.style.filter = ''; } }
    }
    edge.addEventListener('pointerup', end); edge.addEventListener('pointercancel', end);
    function under() { var i = entries.indexOf(e); for (var j = i - 1; j >= 0; j--) if (entries[j].type === 'page') return entries[j].el; return base; }
  }
  function sheetDrag(el, e) {
    var y0 = 0, dy = 0, on = false, t0 = 0;
    function down(ev) { if (ev.target.closest('button')) return; on = true; y0 = ev.clientY; dy = 0; t0 = Date.now(); el.classList.add('drag'); ev.currentTarget.setPointerCapture(ev.pointerId); }
    function move(ev) { if (!on) return; dy = Math.max(0, ev.clientY - y0); el.style.transform = 'translateY(' + dy + 'px)'; }
    function up() { if (!on) return; on = false; el.classList.remove('drag'); var fast = dy / Math.max(1, Date.now() - t0) > 0.5; if (dy > el.offsetHeight * 0.25 || (fast && dy > 30)) { el.style.transform = 'translateY(100%)'; goBack(); } else el.style.transform = ''; }
    ['.hdl', '.sh'].forEach(function (s) { var n = el.querySelector(s); if (!n) return; n.addEventListener('pointerdown', down); n.addEventListener('pointermove', move); n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up); });
  }

  /* ---------- rendering a screen ---------- */
  function ctx(root) { return { root: root }; }
  function renderScreen(id, d, inDrawer) {
    var el = h('div', 'pg'); el.dataset.id = id;
    var bar = h('div', 'bar');
    var back = h('button', 'ib', ic(inDrawer ? 'x' : 'chevron-left')); back.setAttribute('aria-label', inDrawer ? 'Close' : 'Back');
    back.addEventListener('click', function () { goBack(); });
    bar.appendChild(back);
    var bt = h('div', 'bt', (d.hub ? '<span class="hub">' + esc(d.hub) + '</span>' : '') + (d.large ? '' : '<span class="tt">' + esc(d.title || '') + '</span>'));
    bar.appendChild(bt);
    (d.actions || []).forEach(function (a) {
      var b = h('button', 'ib', ic(a.icon || 'ellipsis')); b.setAttribute('aria-label', a.label || '');
      b.addEventListener('click', function () { run(a.open); }); bar.appendChild(b);
    });
    el.appendChild(bar);
    if (d.search) { var sw = h('div', 'searchwrap'); sw.appendChild(searchBox(d.search)); el.appendChild(sw); }
    var sc = h('div', 'sc');
    if (d.tabs && d.tabs.length) {
      var tabs = h('div', 'tabs'), ink = h('i', 'ink');
      var bodyFor = function (i) { sc.innerHTML = ''; if (d.large) sc.appendChild(h('h1', 'lt', esc(d.title))); var tb = h('div', 'tbody'); blocks(tb, d.tabs[i].body || [], ctx(el)); sc.appendChild(tb); sc.scrollTop = 0; };
      d.tabs.forEach(function (t, i) {
        var b = h('button', 'tab' + (i === (d.tab || 0) ? ' on' : ''), esc(t.label));
        b.addEventListener('click', function () { tabs.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); place(); bodyFor(i); });
        tabs.appendChild(b);
      });
      tabs.appendChild(ink);
      var place = function () { var on = tabs.querySelector('.tab.on'); if (on) { ink.style.left = on.offsetLeft + 'px'; ink.style.width = on.offsetWidth + 'px'; } };
      el.appendChild(tabs);
      setTimeout(place, 50); setTimeout(place, 420);
      bodyFor(d.tab || 0);
    } else {
      if (d.large) sc.appendChild(h('h1', 'lt', esc(d.title)));
      blocks(sc, d.body || [], ctx(el));
    }
    el.appendChild(sc);
    sc.addEventListener('scroll', function () { bar.classList.toggle('lift', sc.scrollTop > 4); }, { passive: true });
    if (d.footer && d.footer.length) {
      sc.classList.add('hasfoot');
      var f = h('div', 'foot');
      d.footer.forEach(function (b) { if (b.t === 'composer') f.appendChild(composer(b, sc)); else f.appendChild(button(b)); });
      el.appendChild(f);
    }
    if (d.fab) {
      var fab = h('button', 'fab', ic(d.fab.icon || 'plus') + (d.fab.label ? '<span>' + esc(d.fab.label) + '</span>' : ''));
      if (!d.fab.label) { fab.style.padding = '0'; fab.style.width = '56px'; fab.style.justifyContent = 'center'; }
      fab.addEventListener('click', function () { run(d.fab.open); });
      el.appendChild(fab);
    }
    if (inDrawer) return el;
    var wrap = h('div', ''); wrap.appendChild(el); return wrap;
  }

  function searchBox(ph_) {
    var s = h('label', 'srch', ic('search') + '<input type="search" placeholder="' + esc(ph_) + '" aria-label="' + esc(ph_) + '">');
    return s;
  }
  function badge(b) { return b ? '<span class="bd ' + esc(b.tone || '') + '">' + esc(b.label) + '</span>' : ''; }
  function button(b) {
    var el = h('button', 'btn ' + (b.style || 'secondary'), (b.icon ? ic(b.icon) : '') + '<span>' + esc(b.label) + '</span>');
    el.type = 'button';
    el.addEventListener('click', function (ev) { ev.stopPropagation(); run(b.open); });
    return el;
  }
  function row(it) {
    var tap = !!(it.open) && !it.toggle;
    var el = h(tap ? 'button' : 'div', 'row' + (tap ? ' tap' : '') + (it.danger ? ' danger' : ''));
    var html = '';
    if (it.avatar) html += '<span class="av">' + esc(it.avatar) + '</span>';
    else if (it.icon) html += '<span class="ico ' + esc(it.tone || (it.danger ? 'danger' : '')) + '">' + ic(it.icon) + '</span>';
    html += '<span class="rt"><div class="r1">' + esc(it.title) + '</div>' + (it.sub ? '<div class="r2">' + para(it.sub) + '</div>' : '') + '</span>';
    if (it.value) html += '<span class="rv">' + esc(it.value) + '</span>';
    if (it.badge) html += badge(it.badge);
    if (it.toggle) html += '<span class="sw' + (it.on ? ' on' : '') + '" role="switch" aria-checked="' + (it.on ? 'true' : 'false') + '"></span>';
    else if (it.chevron || (tap && it.chevron !== false)) html += ic('chevron-right', 'chev');
    el.innerHTML = html;
    if (it.toggle) {
      el.style.cursor = 'pointer';
      el.addEventListener('click', function () { var s = el.querySelector('.sw'); s.classList.toggle('on'); s.setAttribute('aria-checked', s.classList.contains('on')); if (it.open) run(it.open); });
    } else if (tap) el.addEventListener('click', function () { run(it.open); });
    return el;
  }
  function composer(b, scroller) {
    var c = h('form', 'cmp', '<input type="text" placeholder="' + esc(b.placeholder || '') + '" aria-label="' + esc(b.placeholder || 'Message') + '"><button type="submit" aria-label="Send">' + ic('arrow-up') + '</button>');
    c.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var inp = c.querySelector('input'), v = inp.value.trim();
      var list = (scroller || document).querySelector('.msgs');
      if (v && list) {
        inp.value = '';
        list.appendChild(h('div', 'msg me', esc(v)));
        var ty = h('div', 'msg cai typing', '<i></i><i></i><i></i>'); list.appendChild(ty);
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
        setTimeout(function () { ty.className = 'msg cai'; ty.innerHTML = esc(b.reply || 'On it. I will show you before anything goes out.'); if (scroller) scroller.scrollTop = scroller.scrollHeight; }, 900);
        return;
      }
      run(b.open || (v ? 'toast:Sent' : null)); inp.value = '';
    });
    return c;
  }

  function blocks(into, list, c) {
    (list || []).forEach(function (b) {
      var el = block(b, c, into);
      if (el) into.appendChild(el);
    });
  }
  function block(b, c, into) {
    var el;
    switch (b.t) {
      case 'intro':
        el = h('div', 'blk intro', (b.title ? '<h2>' + esc(b.title) + '</h2>' : '') + (b.text ? '<p>' + para(b.text) + '</p>' : ''));
        return el;
      case 'section':
        el = h('div', 'sec', '<h3>' + esc(b.title) + '</h3>');
        if (b.action) { var l = h('button', 'lnk', esc(b.action.label)); l.addEventListener('click', function () { run(b.action.open); }); el.appendChild(l); }
        return el;
      case 'text': return h('p', 'blk txt' + (b.muted ? ' muted' : ''), para(b.text));
      case 'gap': return h('div', '', '<div style="height:12px"></div>');
      case 'note':
        el = h('div', 'blk note ' + (b.tone || ''), ic(b.icon || (b.tone === 'warning' || b.tone === 'danger' ? 'triangle-alert' : 'info')) + '<div>' + para(b.text) + '</div>');
        if (b.action) { var nl = h('button', 'lnk', esc(b.action.label)); nl.addEventListener('click', function () { run(b.action.open); }); el.lastChild.appendChild(nl); }
        return el;
      case 'card': {
        el = h('div', 'blk card' + (b.open ? ' tap' : ''));
        var hd = '';
        if (b.icon || b.title || b.text) {
          hd = '<div class="ch">' + (b.icon ? '<span class="ico ' + esc(b.tone || '') + '">' + ic(b.icon) + '</span>' : '') + '<div class="ct">' + (b.title ? '<div class="ctt">' + esc(b.title) + '</div>' : '') + (b.text ? '<div class="cx">' + para(b.text) + '</div>' : '') + (b.value ? '<div class="cv">' + esc(b.value) + '</div>' : '') + '</div></div>';
        }
        el.innerHTML = hd + badge(b.badge);
        if (b.badge && hd) el.querySelector('.ct').style.paddingRight = '64px';
        if (b.body) { var inner = h('div', ''); inner.style.marginTop = hd ? '12px' : '0'; blocks(inner, b.body, c); el.appendChild(inner); }
        if (b.rows && b.rows.length) { var rs = h('div', 'rows'); b.rows.forEach(function (r) { rs.appendChild(row(r)); }); el.appendChild(rs); }
        if (b.buttons && b.buttons.length) { var bs = h('div', 'btns'); b.buttons.forEach(function (x) { bs.appendChild(button(x)); }); el.appendChild(bs); }
        if (b.open) el.addEventListener('click', function () { run(b.open); });
        return el;
      }
      case 'rows': {
        var wrap = h('div', 'blk');
        if (b.title) wrap.appendChild(h('div', 'lbl', esc(b.title)));
        var ls = h('div', 'list');
        (b.items || []).forEach(function (r) { ls.appendChild(row(r)); });
        wrap.appendChild(ls);
        return wrap;
      }
      case 'stats':
        el = h('div', 'blk stats');
        (b.items || []).forEach(function (s) {
          var st = h(s.open ? 'button' : 'div', 'stat ' + (s.tone || ''), '<div class="sl">' + esc(s.label) + '</div><div class="sv">' + esc(s.value) + '</div>' + (s.sub ? '<div class="ss">' + esc(s.sub) + '</div>' : ''));
          if (s.open) { st.style.textAlign = 'left'; st.addEventListener('click', function () { run(s.open); }); }
          el.appendChild(st);
        });
        return el;
      case 'tiles':
        el = h('div', 'blk tiles'); el.style.gridTemplateColumns = 'repeat(' + (b.cols || 2) + ',1fr)';
        (b.items || []).forEach(function (t) {
          var tl = h('button', 'tile', (t.icon ? '<span class="ico ' + esc(t.tone || '') + '">' + ic(t.icon) + '</span>' : '') + '<span class="ttl">' + esc(t.title) + '</span>' + (t.text ? '<span class="ttx">' + esc(t.text) + '</span>' : '') + badge(t.badge));
          tl.addEventListener('click', function () { run(t.open); });
          el.appendChild(tl);
        });
        return el;
      case 'chips':
        el = h('div', 'blk chips');
        (b.items || []).forEach(function (t, i) {
          var lab = typeof t === 'string' ? t : t.label;
          var ch = h('button', 'chip' + (i === (b.sel || 0) && b.sel !== -1 ? ' on' : ''), esc(lab));
          ch.addEventListener('click', function () { if (t.open) { run(t.open); return; } el.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); }); ch.classList.add('on'); });
          el.appendChild(ch);
        });
        return el;
      case 'segmented':
        el = h('div', 'blk seg');
        (b.items || []).forEach(function (t, i) {
          var sb = h('button', i === (b.sel || 0) ? 'on' : '', esc(t));
          sb.addEventListener('click', function () { el.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); }); sb.classList.add('on'); });
          el.appendChild(sb);
        });
        return el;
      case 'search': el = h('div', 'blk'); el.appendChild(searchBox(b.placeholder || '')); return el;
      case 'field': {
        el = h('label', 'blk fld');
        var lab2 = b.label ? '<span class="fl">' + esc(b.label) + '</span>' : '';
        var kind = b.kind || 'text';
        if (kind === 'select' || kind === 'date' || b.open) {
          el = h('div', 'blk fld');
          el.innerHTML = lab2 + '<div class="fi" role="button" tabindex="0" style="cursor:pointer"><span class="fv' + (b.value ? '' : ' ph') + '">' + esc(b.value || b.placeholder || '') + '</span>' + ic(kind === 'date' ? 'calendar' : 'chevron-down') + '</div>' + (b.hint ? '<div class="fh">' + esc(b.hint) + '</div>' : '');
          el.querySelector('.fi').addEventListener('click', function () { run(b.open || 'toast:' + (b.label || 'Pick')); });
        } else if (kind === 'area') {
          el.innerHTML = lab2 + '<div class="fi"><textarea placeholder="' + esc(b.placeholder || '') + '">' + esc(b.value || '') + '</textarea></div>' + (b.hint ? '<div class="fh">' + esc(b.hint) + '</div>' : '');
        } else {
          var type = { email: 'email', phone: 'tel', password: 'password', money: 'text' }[kind] || 'text';
          el.innerHTML = lab2 + '<div class="fi">' + (kind === 'money' ? '<span>£</span>' : '') + '<input type="' + type + '" value="' + esc(b.value || '') + '" placeholder="' + esc(b.placeholder || '') + '">' + '</div>' + (b.hint ? '<div class="fh">' + esc(b.hint) + '</div>' : '');
        }
        return el;
      }
      case 'button': el = h('div', 'blk'); el.appendChild(button(b)); return el;
      case 'buttons': el = h('div', 'blk btnrow'); (b.items || []).forEach(function (x) { el.appendChild(button(x)); }); return el;
      case 'empty':
        el = h('div', 'blk empty', '<span class="ico plain">' + ic(b.icon || 'inbox') + '</span>' + (b.title ? '<h4>' + esc(b.title) + '</h4>' : '') + (b.text ? '<p>' + para(b.text) + '</p>' : ''));
        if (b.button) el.appendChild(button(Object.assign({ style: 'primary' }, b.button)));
        return el;
      case 'progress':
        el = h('div', 'blk prog', '<div class="pl"><span>' + esc(b.label || '') + '</span><span>' + Math.round((b.value || 0) * 100) + '%</span></div><div class="pb"><i style="width:0"></i></div>' + (b.text ? '<p class="txt muted" style="margin-top:6px">' + esc(b.text) + '</p>' : ''));
        setTimeout(function () { var i = el.querySelector('.pb i'); if (i) i.style.width = Math.round((b.value || 0) * 100) + '%'; }, 120);
        return el;
      case 'steps': {
        el = h('div', 'blk steps'); var sl = h('div', 'list');
        (b.items || []).forEach(function (s, i) {
          var r = row({ title: s.title, sub: s.sub, open: s.open, badge: s.badge });
          var n = h('span', 'num' + (s.done ? ' done' : ''), s.done ? ic('check') : String(i + 1));
          r.insertBefore(n, r.firstChild); sl.appendChild(r);
        });
        el.appendChild(sl); return el;
      }
      case 'checks': {
        el = h('div', 'blk chk'); var cl = h('div', 'list');
        (b.items || []).forEach(function (s) {
          var r = row({ title: s.title, sub: s.sub });
          var bx = h('span', 'bx' + (s.on ? ' on' : ''), ic('check'));
          r.insertBefore(bx, r.firstChild); r.style.cursor = 'pointer';
          r.addEventListener('click', function () { bx.classList.toggle('on'); });
          cl.appendChild(r);
        });
        el.appendChild(cl); return el;
      }
      case 'chart': {
        el = h('div', 'blk chart');
        var vals = b.values || [], max = Math.max.apply(null, vals.concat([1]));
        if (b.kind === 'line') {
          var pts = vals.map(function (v, i) { return (vals.length < 2 ? 0 : i * 300 / (vals.length - 1)) + ',' + (120 - v / max * 110); }).join(' ');
          el.innerHTML = '<svg viewBox="0 0 300 128" preserveAspectRatio="none"><polyline points="' + pts + '" fill="none" stroke="#1265DC" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><div style="display:flex;justify-content:space-between;font-size:11px;color:#797069;margin-top:6px">' + (b.labels || []).map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>';
        } else {
          el.innerHTML = '<div class="bars">' + vals.map(function (v, i) { return '<div><i style="height:0" data-h="' + Math.max(2, v / max * 100) + '%"></i><span>' + esc((b.labels || [])[i] || '') + '</span></div>'; }).join('') + '</div>';
          setTimeout(function () { el.querySelectorAll('i[data-h]').forEach(function (i) { i.style.height = i.getAttribute('data-h'); }); }, 120);
        }
        if (b.caption) el.appendChild(h('div', 'cap', esc(b.caption)));
        return el;
      }
      case 'kv':
        el = h('div', 'blk kv', (b.items || []).map(function (p) { return '<div><span>' + esc(p[0]) + '</span><span>' + esc(p[1]) + '</span></div>'; }).join(''));
        if (b.title) { var w = h('div', 'blk'); w.appendChild(h('div', 'lbl', esc(b.title))); el.classList.remove('blk'); w.appendChild(el); return w; }
        return el;
      case 'article':
        return h('div', 'blk article', (b.title ? '<h2>' + esc(b.title) + '</h2>' : '') + String(b.text || '').split(/\n\n+/).map(function (p) { return '<p>' + para(p) + '</p>'; }).join(''));
      case 'chat':
        el = h('div', 'blk msgs');
        (b.items || []).forEach(function (m) { el.appendChild(h('div', 'msg ' + (m.from || 'cai'), (m.name ? '<div class="mn">' + esc(m.name) + '</div>' : '') + para(m.text) + (m.time ? '<div class="mt">' + esc(m.time) + '</div>' : ''))); });
        return el;
      case 'composer': el = h('div', 'blk'); el.appendChild(composer(b, c && c.root && c.root.querySelector ? c.root.querySelector('.sc') : null)); return el;
      case 'html': return h('div', 'blk', b.html || '');
      default:
        if (b.title || b.text) return h('div', 'blk card', '<div class="ctt">' + esc(b.title || '') + '</div><div class="cx">' + para(b.text || '') + '</div>');
        return null;
    }
  }

  /* ---------- words from the design pages -> app screens ---------- */
  var INDEX = null;
  function norm(t) { return String(t || '').replace(/\u2026|\.\.\./g, '').replace(/^(opening|opens?|open)\s+(the\s+)?/i, '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function buildIndex() {
    INDEX = {};
    Object.keys(SCREENS).forEach(function (id) { var t = norm(SCREENS[id].title); if (t && !INDEX[t]) INDEX[t] = 'screen:' + id; });
    var A = window.BB_WORDS || {};
    for (var w in A) INDEX[norm(w)] = A[w];
  }
  function resolve(text) {
    if (!INDEX) buildIndex();
    var t = norm(text);
    if (!t) return null;
    if (INDEX[t]) return INDEX[t];
    var head = t.split(/[:·]/)[0].trim();
    if (INDEX[head]) return INDEX[head];
    return null;
  }

  /* ---------- API for design pages inside the stack (same origin) ---------- */
  window.BBS = {
    go: function (k) { if (k === 'home') { goHome(); return true; } if (S[k] || k === 'community') { openSection(k); return true; } if (SCREENS[k]) { openScreen(k); return true; } return false; },
    back: function () { if (entries.length) goBack(); return true; },
    say: function (text) { var r = resolve(text); if (r) { run(r); return true; } return false; },
    tap: function (text) { if (/^(post|reply|review|chase|paid|to be paid|meeting|chat|today|workspace)$/i.test(String(text).trim())) return false; var r = resolve(text); if (r && text.length <= 40) { run(r); return true; } return false; },
    toast: toast, run: run, choice: choice
  };

  /* ---------- design picker (?edit=1) ---------- */
  function picker() {
    var pill = document.createElement('button');
    pill.type = 'button'; pill.id = 'bbPick'; pill.textContent = 'Designs';
    var sheet = document.createElement('div'); sheet.id = 'bbSheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Pick the active design for each section');
    function draw() {
      var hh = '<div class="hd"><span class="tt">Active designs</span><button type="button" data-x="close" aria-label="Close">Close</button></div>' +
        '<p class="nt">Tap a letter to make it the active design for that section. "App" shows the screen as the app\'s code draws it. The customer link below carries your choices.</p>';
      ORDER.forEach(function (k) {
        if (S[k].opts.length < 2 && !S[k].show) return;
        hh += '<div class="sec"><div class="row"><span class="lb">' + S[k].label + '</span><button type="button" class="go" data-go="' + k + '">Open</button></div><div class="chips">';
        S[k].opts.forEach(function (o) { hh += '<button type="button" class="chip' + (choice[k] === o[0] ? ' on' : '') + '" data-k="' + k + '" data-o="' + o[0] + '" title="' + (o[2] || '') + '">' + o[0] + '</button>'; });
        hh += '</div></div>';
      });
      hh += '<div class="ft"><button type="button" data-x="copy" class="pri">Copy customer link</button><button type="button" data-x="cust">Open as customer</button><button type="button" data-x="reset">Reset</button></div>';
      sheet.innerHTML = hh;
    }
    function custUrl() { var d = dParam(); return location.href.split('?')[0].split('#')[0] + (d ? '?d=' + encodeURIComponent(d) : ''); }
    function save() { try { localStorage.setItem('bbProtoChoice', JSON.stringify(choice)); } catch (e) {} }
    function reload() { var p = new URLSearchParams(); var d = dParam(); if (d) p.set('d', d); p.set('edit', '1'); location.replace(location.pathname + '?' + p.toString()); }
    pill.addEventListener('click', function (e) { e.stopPropagation(); draw(); sheet.classList.toggle('on'); });
    sheet.addEventListener('click', function (e) {
      e.stopPropagation();
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.k) { choice[t.dataset.k] = t.dataset.o; save(); if (t.dataset.k === 'home') { reload(); return; } draw(); return; }
      if (t.dataset.go) { save(); sheet.classList.remove('on'); openSection(t.dataset.go); return; }
      var x = t.dataset.x;
      if (x === 'close') sheet.classList.remove('on');
      if (x === 'copy') { var u = custUrl(); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast('Customer link copied'); }, function () { prompt('Customer link', u); }); }
      if (x === 'cust') window.open(custUrl(), '_blank');
      if (x === 'reset') { ORDER.forEach(function (k) { choice[k] = S[k].def; }); save(); reload(); }
    });
    document.body.appendChild(pill); document.body.appendChild(sheet);
  }

  BB._render = renderScreen; BB._blocks = blocks;
  /* ---------- start ---------- */
  BB.start = function () {
    ph = document.getElementById('ph');
    stackEl = h('div', ''); stackEl.id = 'stack'; ph.appendChild(stackEl);
    toastEl = h('div', ''); toastEl.id = 'toast'; toastEl.setAttribute('role', 'status'); ph.appendChild(toastEl);
    var o = optOf('home');
    base = h('div', 'ly');
    if (o[1].charAt(0) === '@') base.appendChild(renderScreen(o[1].slice(1), SCREENS[o[1].slice(1)] || { title: 'Home', body: [] }, true));
    else base.appendChild(frame(o[1]));
    if (o[1].charAt(0) === '@') { var bk = base.querySelector('.bar .ib'); if (bk) bk.style.visibility = 'hidden'; }
    stackEl.appendChild(base);
    try { history.replaceState({ n: 0 }, ''); } catch (e) {}
    if (EDIT) picker();
    var start = location.hash.replace('#', '');
    if (start) setTimeout(function () { run(start.indexOf(':') > 0 ? start : 'screen:' + start); }, 300);
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
  };
})();

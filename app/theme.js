/* BossBuddy app prototype: light / dark, as the app does it.
   Palettes: Dawn (light) and Midnight (dark), lib/core/theme/themes.dart; the colours live in shell.css.
   Picker: _AppearancePicker in lib/features/more/more_screen_v2.dart (three CRoundIconButtons:
   contrast = follow your device, sun = light, moon = dark; the chosen one filled brand blue).
   Reveal: lib/design/theme_reveal.dart (the new theme opens out as a circle from the tapped button,
   CereberaMotion.themeSweep 1000 ms, easeInOut Cubic(0.37, 0, 0.63, 1)).
   The choice is kept in localStorage 'bbTheme' ('follow' | 'light' | 'dark'), on this phone only, like the app. */
(function () {
  'use strict';
  var KEY = 'bbTheme';
  var CHOICES = ['follow', 'light', 'dark'];
  var GLYPH = { follow: 'contrast', light: 'sun', dark: 'moon' };
  // app_en.arb: appearanceFollowDevice / appearanceLight / appearanceDark
  var WORD = { follow: 'Follow your device', light: 'Light', dark: 'Dark' };
  var doc = typeof document !== 'undefined' ? document : null;
  var root = doc && doc.documentElement;
  var mq = null;
  try { mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null; } catch (e) { mq = null; }

  function read() {
    try { var v = window.localStorage && localStorage.getItem(KEY); return CHOICES.indexOf(v) >= 0 ? v : 'follow'; } catch (e) { return 'follow'; }
  }
  function write(v) { try { if (window.localStorage && localStorage.setItem) localStorage.setItem(KEY, v); } catch (e) {} }

  var choice = read();
  function isDark(c) { return c === 'dark' || (c === 'follow' && !!(mq && mq.matches)); }

  function icon(name) {
    var I = window.BB_ICONS || {}, n = I[name] || I.circle || '';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + n + '</svg>';
  }

  /* Paint the page in the theme the choice comes to. */
  function paint() {
    if (!root || !root.setAttribute) return;
    var dark = isDark(choice);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (root.style) root.style.colorScheme = dark ? 'dark' : 'light';
    var meta = doc.querySelector && doc.querySelector('meta[name=theme-color]');
    if (meta && meta.setAttribute) meta.setAttribute('content', dark ? '#1F1F1F' : '#F8FAFC');
  }

  /* Keep every picker and every Appearance-page tick on the current choice. */
  function sync() {
    if (!doc || !doc.querySelectorAll) return;
    var bs = doc.querySelectorAll('.appr [data-theme-choice]');
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].getAttribute('data-theme-choice') === choice;
      bs[i].classList.toggle('on', on);
      bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    markRows();
    var rs = doc.querySelectorAll('.row[data-theme-row]');
    for (var j = 0; j < rs.length; j++) {
      var r = rs[j], c = r.getAttribute('data-theme-row');
      r.classList.toggle('chosen', c === choice);
      r.setAttribute('aria-checked', c === choice ? 'true' : 'false');
    }
  }

  /* The Appearance page's three rows (appearance_screen.dart): found by their words, all three in one list,
     then marked once with data-theme-row and given the tick space on the right. */
  function markRows() {
    var t1 = doc.querySelectorAll('.row .r1');
    for (var i = 0; i < t1.length; i++) {
      var txt = (t1[i].textContent || '').trim();
      if (txt !== WORD.follow) continue;
      var row = t1[i].closest && t1[i].closest('.row'), list = row && row.parentNode;
      if (!row || !list || row.hasAttribute('data-theme-row')) continue;
      var found = {};
      var kids = list.children || [];
      for (var k = 0; k < kids.length; k++) {
        var r1 = kids[k].querySelector && kids[k].querySelector('.r1');
        var w = r1 && (r1.textContent || '').trim();
        for (var c in WORD) if (WORD[c] === w) found[c] = kids[k];
      }
      if (!(found.follow && found.light && found.dark)) continue;
      CHOICES.forEach(function (c) {
        var el = found[c];
        el.setAttribute('data-theme-row', c);
        el.setAttribute('role', 'radio');
        if (!el.querySelector('.tk')) { var s = doc.createElement('span'); s.className = 'tk'; s.innerHTML = icon('check'); el.appendChild(s); }
      });
    }
  }

  /* The circle opens out from the centre of what was tapped (ThemeReveal.sweep). */
  function originOf(el) {
    var w = window.innerWidth || 390, h = window.innerHeight || 844;
    if (el && el.getBoundingClientRect) { var b = el.getBoundingClientRect(); if (b.width || b.height) return [b.left + b.width / 2, b.top + b.height / 2]; }
    return [w / 2, h / 2];
  }

  function set(c, el) {
    if (CHOICES.indexOf(c) < 0) c = 'follow';
    var was = isDark(choice);
    choice = c; write(c);
    var changes = isDark(c) !== was;
    var reduce = false;
    try { reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    if (!changes || reduce || !doc || typeof doc.startViewTransition !== 'function') { paint(); sync(); return; }
    var o = originOf(el), w = window.innerWidth || 390, h = window.innerHeight || 844;
    var reach = Math.ceil(Math.hypot(Math.max(o[0], w - o[0]), Math.max(o[1], h - o[1])));
    var tr;
    try { tr = doc.startViewTransition(function () { paint(); sync(); }); } catch (e) { paint(); sync(); return; }
    tr.ready.then(function () {
      root.animate({ clipPath: ['circle(0px at ' + o[0] + 'px ' + o[1] + 'px)', 'circle(' + reach + 'px at ' + o[0] + 'px ' + o[1] + 'px)'] },
        { duration: 1000, easing: 'cubic-bezier(.37,0,.63,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(function () {});
  }

  /* A rows item { appearance: true }: "Appearance" and the three round buttons, as in the "This app" card. */
  function picker(it) {
    var el = doc.createElement('div');
    el.className = 'row appr';
    var html = '<span class="rt"><div class="r1">' + ((it && it.title) || 'Appearance') + '</div></span><span class="rbs" role="group" aria-label="Appearance">';
    CHOICES.forEach(function (c) {
      html += '<button type="button" class="rib' + (c === choice ? ' on' : '') + '" data-theme-choice="' + c + '" aria-label="' + WORD[c] + '" title="' + WORD[c] + '" aria-pressed="' + (c === choice) + '">' + icon(GLYPH[c]) + '</button>';
    });
    el.innerHTML = html + '</span>';
    if (el.addEventListener) el.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('[data-theme-choice]');
      if (!b) return;
      e.stopPropagation();
      set(b.getAttribute('data-theme-choice'), b);
    });
    return el;
  }

  window.BB_THEME = { set: set, picker: picker, get: function () { return choice; }, dark: function () { return isDark(choice); } };

  paint();
  if (mq) {
    var onOS = function () { if (choice === 'follow') { paint(); sync(); } };
    if (mq.addEventListener) mq.addEventListener('change', onOS); else if (mq.addListener) mq.addListener(onOS);
  }
  // Another tab of the prototype changed it.
  if (window.addEventListener) window.addEventListener('storage', function (e) { if (e && e.key === KEY) { choice = read(); paint(); sync(); } });
  // Pages are drawn as they open: mark and tick any Appearance rows that arrive.
  if (doc && typeof MutationObserver !== 'undefined') {
    var queued = false;
    var start = function () {
      new MutationObserver(function () {
        if (queued) return; queued = true;
        (window.requestAnimationFrame || setTimeout)(function () { queued = false; sync(); });
      }).observe(doc.body, { childList: true, subtree: true });
      sync();
    };
    if (doc.body) start(); else if (doc.addEventListener) doc.addEventListener('DOMContentLoaded', start);
  }
})();

/* community blocks: BB.block('name', function (b, lib, c) {...}) — see screens/README.md
   Community mode (lib/features/community): the white top bar (community_mode.dart _TopBar), white edge-to-edge
   sections on the grey band (communityBand), PostCard (community_post.dart), _StartPost (community_feed.dart),
   MemberRow + ConnectPill (community_members.dart, community_connect.dart), _EventRow / _Featured / _PickPill /
   GoingButton (community_events.dart). Theme variables only. */
(function () {
  if (!window.BB || !BB.block) return;
  var TV = '<svg class="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2-5 5-5-5"/><rect width="20" height="15" x="2" y="7" rx="2"/></svg>';

  function stop(ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); }
  function tap(el, open, lib) { el.addEventListener('click', function (ev) { stop(ev); if (!lib.local(open, el)) lib.run(open); }); }
  function btn(lib, cls, html, open, label) {
    var b = lib.h('button', cls, html); b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    if (open) tap(b, open, lib);
    return b;
  }
  function initials(av) { return '<span class="cm-av">' + av + '</span>'; }
  function role(lib, r) { return r ? '<span class="cm-role ' + (r === 'Team' ? 'team' : 'mentor') + '">' + lib.esc(r) + '</span>' : ''; }
  /* A pill that changes in place (Follow / Following, I'm going / Going, Connect / Requested). */
  function flipPill(lib, cls, a, z, on, openOn, openOff) {
    var b = lib.h('button', ''); b.type = 'button';
    function paint() { var x = on ? z : a; b.className = cls + (on ? ' on' : ''); b.innerHTML = (x.icon ? lib.ic(x.icon) : '') + '<span>' + lib.esc(x.label) + '</span>'; }
    paint();
    b.addEventListener('click', function (ev) { stop(ev); on = !on; paint(); var o = on ? openOn : openOff; if (o) lib.run(o); });
    return b;
  }

  /* _TopBar: 56 tall, white, hairline under; back, the round brand mark, "Community" (heading 500), icon actions
     (22 glyph in fg, 44 tap) with the red count on Messages. Sticks to the top of the tab's scroll. */
  BB.block('commTop', function (b, lib) {
    var el = lib.h('div', 'cm-top');
    el.appendChild(btn(lib, 'cm-back', lib.ic('arrow-left'), b.back || 'back', 'Back'));
    el.appendChild(lib.h('span', 'cm-mark', '<i></i>'));
    el.appendChild(lib.h('span', 'cm-title', lib.esc(b.title || 'Community')));
    (b.actions || []).forEach(function (a) {
      el.appendChild(btn(lib, 'cm-act', lib.ic(a.icon) + (a.badge ? '<b>' + lib.esc(a.badge) + '</b>' : ''), a.open, a.label));
    });
    return el;
  });

  /* _StartPost: white strip, my avatar (38), the round-ended box with the muted prompt; it opens New post. */
  BB.block('commStart', function (b, lib) {
    var el = lib.h('div', 'cm-sec cm-start', initials(lib.esc(b.av || 'RK')));
    el.appendChild(btn(lib, 'cm-startbox', lib.esc(b.text || ''), b.open));
    return el;
  });

  /* The overlapping reaction dots: Like (brand), Celebrate (chart3) over 10, Insightful (warning) over 30. */
  function dots(lib, n) {
    var list = [['like', 'thumbs-up']];
    if (n > 10) list.push(['celebrate', 'party-popper']);
    if (n > 30) list.push(['insightful', 'lightbulb']);
    return '<span class="cm-rx">' + list.map(function (r) { return '<i class="' + r[0] + '">' + lib.ic(r[1]) + '</i>'; }).join('') + '</span>';
  }

  /* PostCard: an edge-to-edge white section. Author row (46 avatar, name 500 + role tag, headline caption fg,
     "when · space · topic" muted) with Follow and ⋯ at the right; title 500 + text (2 / 5 lines); media; the
     reactions line and the counts; a hairline; Like (tap flips, hold = reactions) · Comment · Repost · Share. */
  BB.block('commPost', function (b, lib, c) {
    var el = lib.h('div', 'cm-sec cm-post');
    var top = lib.h('div', 'cm-ph');
    var who = btn(lib, 'cm-who', initials(lib.esc(b.av)) + '<span class="cm-wt"><span class="n"><span>' + lib.esc(b.name) + '</span>' + role(lib, b.role) + '</span>' +
      '<span class="h">' + lib.esc(b.headline || '') + '</span><span class="m">' + lib.esc(b.meta || '') + '</span></span>', (b.author || {}).open, b.name);
    top.appendChild(who);
    var right = lib.h('span', 'cm-pr');
    if (b.follow) right.appendChild(flipPill(lib, 'cm-follow', { label: b.follow.label || 'Follow', icon: 'plus' }, { label: (b.follow.flip || {}).label || 'Following', icon: 'check' }, !!b.follow.on, b.follow.open, (b.follow.flip || {}).open));
    if (b.menu) right.appendChild(btn(lib, 'cm-more', lib.ic('ellipsis-vertical'), b.menu.open, b.menu.label || 'More for this post'));
    top.appendChild(right);
    el.appendChild(top);
    if (b.solved) el.appendChild(lib.h('div', 'cm-solved', lib.ic('circle-check') + '<span>' + lib.esc(b.solved) + '</span>'));
    if (b.title || b.text) {
      var open = (b.body || {}).open;
      var words = lib.h(open ? 'button' : 'div', 'cm-words' + (b.detail ? ' full' : ''), (b.title ? '<span class="t">' + lib.esc(b.title) + '</span>' : '') + (b.text ? '<span class="x">' + lib.para(b.text) + '</span>' : ''));
      if (open) { words.type = 'button'; tap(words, open, lib); }
      el.appendChild(words);
    }
    if (b.extra && b.extra.length) { var media = lib.h('div', 'cm-media'); lib.blocks(media, b.extra, c); el.appendChild(media); }
    var rx = lib.h('div', 'cm-rxl');
    var w = b.who || {}, m = /and ([\d,]+) others?/.exec(w.label || ''), n = m ? +m[1].replace(/,/g, '') + 1 : 1;
    rx.appendChild(btn(lib, 'cm-wholine', dots(lib, n) + '<span>' + lib.esc(w.label || '') + '</span>', w.open));
    if (b.counts) rx.appendChild(btn(lib, 'cm-counts', lib.esc(b.counts.label), b.counts.open));
    el.appendChild(rx);
    var acts = lib.h('div', 'cm-acts');
    (b.actions || []).forEach(function (a) {
      var ab;
      if (a.flip) {
        ab = flipPill(lib, 'cm-a', { label: a.label, icon: a.icon }, { label: a.flip.label || a.label, icon: a.flip.icon || a.icon }, !!a.on, a.open, a.flip.open);
      } else ab = btn(lib, 'cm-a', lib.ic(a.icon) + '<span>' + lib.esc(a.label) + '</span>', a.open);
      if (a.hold) lib.holdable(ab, a.hold);
      acts.appendChild(ab);
    });
    el.appendChild(acts);
    return el;
  });

  /* CommunityGallery: the photos edge to edge (grey stand-ins), a tap opens them. */
  BB.block('commGallery', function (b, lib) {
    var n = b.count || 3, el = btn(lib, 'cm-gal n' + Math.min(n, 3), '', b.open, b.label);
    for (var i = 0; i < Math.min(n, 3); i++) el.appendChild(lib.h('span', '', lib.ic('image')));
    return el;
  });

  /* MemberRow: white row (1 pt of band under it), 48 avatar with the green dot when active, name 500 + role tag,
     headline caption, "city · industry · followers" muted; Connect / Requested pill or the Message pill. */
  BB.block('commMember', function (b, lib) {
    var el = lib.h('div', 'cm-sec cm-mem');
    el.appendChild(btn(lib, 'cm-who', '<span class="cm-avw">' + initials(lib.esc(b.av)) + (b.active ? '<i></i>' : '') + '</span><span class="cm-wt"><span class="n"><span>' + lib.esc(b.name) + '</span>' + role(lib, b.role) + '</span>' +
      '<span class="h fg">' + lib.esc(b.headline || '') + '</span>' + (b.meta ? '<span class="m">' + lib.esc(b.meta) + '</span>' : '') + '</span>', b.open, b.name));
    var p = b.pill || {};
    if (p.kind === 'connect') el.appendChild(flipPill(lib, 'cm-conn', { label: 'Connect', icon: 'plus' }, { label: 'Requested', icon: 'clock' }, false, p.open, p.openOff));
    else if (p.kind === 'requested') el.appendChild(flipPill(lib, 'cm-conn', { label: 'Connect', icon: 'plus' }, { label: 'Requested', icon: 'clock' }, true, p.openOn, p.open));
    else if (p.label) el.appendChild(btn(lib, 'cm-conn ' + (p.style || 'filled'), (p.icon ? lib.ic(p.icon) : '') + '<span>' + lib.esc(p.label) + '</span>', p.open));
    return el;
  });

  /* The small grey heading between event groups ("In person in Bengaluru", "Online"). */
  BB.block('commHead', function (b, lib) { return lib.h('div', 'cm-head', lib.esc(b.text || '')); });

  /* _Featured: the 170 cover with the dark fade, "From BossBuddy · day", the title (title 500), who is going. */
  BB.block('commFeatured', function (b, lib) {
    var el = btn(lib, 'cm-sec cm-feat', '<span class="cv"></span><span class="tx"><span class="l">' + lib.esc(b.line || '') + '</span><span class="t">' + lib.esc(b.title || '') + '</span><span class="g">' + lib.esc(b.going || '') + '</span></span>', b.open, b.title);
    return el;
  });

  /* _EventRow: white row; the 96 cover with the date stamp (month in danger 9, day 500), "From …" footnote muted,
     the title (body 500, 2 lines), "Sat · 8:30 AM" caption fg, the place (pin / tv) muted, badges, then faces,
     "18 going · Free" and the I'm going pill (flips to Going). */
  BB.block('commEvent', function (b, lib) {
    var el = btn(lib, 'cm-sec cm-ev', '<span class="th"><span class="stamp"><span class="mo">' + lib.esc(b.month || 'DEC') + '</span><span class="d">' + lib.esc(b.day || '') + '</span></span></span>' +
      '<span class="eb"><span class="fr">' + lib.esc(b.from || '') + '</span><span class="t">' + lib.esc(b.title || '') + '</span><span class="w">' + lib.esc(b.when || '') + '</span>' +
      '<span class="pl">' + (b.online ? TV : lib.ic('map-pin')) + '<span>' + lib.esc(b.where || '') + '</span></span>' +
      (b.badge ? '<span class="bgs">' + lib.badge(b.badge) + '</span>' : '') + '</span>', b.open, b.title);
    var foot = lib.h('span', 'ft', (b.faces ? '<span class="fc">' + b.faces.map(function (f) { return '<i>' + lib.esc(String(f).charAt(0)) + '</i>'; }).join('') + '</span>' : '') +
      '<span class="gw">' + (b.going ? lib.esc(b.going) + ' · ' : '') + '<span class="' + (b.price === 'Free' ? 'free' : '') + '">' + lib.esc(b.price || 'Free') + '</span></span>');
    if (b.goingBtn !== false) foot.appendChild(flipPill(lib, 'cm-going', { label: 'I\'m going', icon: 'plus' }, { label: 'Going', icon: 'check' }, !!(b.goingBtn && b.goingBtn.on), b.goingBtn && b.goingBtn.open, null));
    var bd = el.querySelector ? el.querySelector('.eb') : null;
    (bd && bd.appendChild ? bd : el).appendChild(foot);
    return el;
  });

  /* Events top (design A, 22 Dec 2026): one white row of pick pills — the city (red pin), When, the kind — each
     opening a small choice sheet; the grey sources line under them. When and kind switch the list below in place:
     bodies[kind][when]. */
  BB.block('commPickers', function (b, lib, c) {
    var wrap = lib.h('div', ''), top = lib.h('div', 'cm-sec cm-picks'), row = lib.h('div', 'cm-pickrow'), holder = lib.h('div', 'switched');
    var sel = (b.pills || []).map(function (p) { return p.sel || 0; });
    if (b.city) row.appendChild(btn(lib, 'cm-pick city', lib.ic('map-pin') + '<span>' + lib.esc(b.city.label) + '</span>' + lib.ic('chevron-down'), b.city.open, b.city.label));
    (b.links || []).forEach(function (l) { row.appendChild(btn(lib, 'cm-pick', '<span>' + lib.esc(l.label) + '</span>' + lib.ic('chevron-down'), l.open, l.label)); });
    if (b.plain) top.className = 'cm-picks plain';
    var pills = [];
    function paint(i) { var p = b.pills[i], on = sel[i] !== 0; pills[i].className = 'cm-pick' + (on ? ' on' : ''); pills[i].innerHTML = '<span>' + lib.esc(p.items[sel[i]]) + '</span>' + lib.ic('chevron-down'); }
    function show() { holder.innerHTML = ''; var body = b.bodies || []; for (var k = sel.length - 1; k >= 0; k--) body = (body || [])[sel[k]]; var tb = lib.h('div', 'tbody'); lib.blocks(tb, body || [], c); holder.appendChild(tb); }
    (b.pills || []).forEach(function (p, i) {
      var pb = lib.h('button', ''); pb.type = 'button'; pills[i] = pb; paint(i);
      pb.addEventListener('click', function (ev) {
        stop(ev);
        var id = 'zzPick' + (p.id || i);
        BB.sheet(id, { title: p.title, body: [ { t: 'rows', items: p.items.map(function (label, j) {
          return { title: label, value: j === sel[i] ? '✓' : undefined, chevron: false, open: function () { lib.run('close'); sel[i] = j; paint(i); show(); } };
        }) } ] });
        lib.run('sheet:' + id);
      });
      row.appendChild(pb);
    });
    top.appendChild(row);
    if (b.line) top.appendChild(lib.h('p', 'cm-srcl', lib.esc(b.line)));
    wrap.appendChild(top);
    show();
    wrap.appendChild(holder);
    return wrap;
  });
})();

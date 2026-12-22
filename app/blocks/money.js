/* money blocks: BB.block('name', function (b, lib, c) {...}) — see screens/README.md
   The money-only phone widgets from cerebera-build-mobile lib/features (money, banking, accounting, scheduler, hr).
   Every trailing glyph is an `actions: [{ icon, label, open }]` item, so check.js sees each tap. */
(function () {
  if (!window.BB || !BB.block) return;

  /* A 48 tap slot with a 20 muted glyph (design/row_icon_action.dart CRowIconAction, and the ⋯ of CPopupMenuButton). */
  function iconAction(lib, a) {
    var el = lib.h('button', 'mb-ia', lib.ic(a.icon || 'ellipsis'));
    el.type = 'button';
    if (el.setAttribute) el.setAttribute('aria-label', a.label || 'More');
    el.addEventListener('click', function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); lib.run(a.open); });
    return el;
  }
  function actionsInto(lib, into, list) { (list || []).forEach(function (a) { into.appendChild(iconAction(lib, a)); }); }
  /* A whole-card tap that still lets 'remove' find its card. */
  function tapCard(lib, el, b) {
    if (b.open) {
      el.addEventListener('click', function () { if (!(lib.local && lib.local(b.open, el))) lib.run(b.open); });
      if (el.setAttribute) { el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); }
    }
    if (b.hold && lib.holdable) lib.holdable(el, b.hold);
  }

  /* InvoiceCard._phoneCard (money/invoices_tab.dart): the grey receipt mark; the name with the amount on the
     same line; "INV-0001 · what for"; then "Due …" with "9d late" in red, the badge and the ⋯ at the far end. */
  BB.block('invoiceCard', function (b, lib) {
    var esc = lib.esc;
    var el = lib.h('div', 'blk mb-card mb-inv' + (b.open ? ' tap' : ''));
    el.innerHTML =
      '<span class="mb-mark">' + lib.ic(b.mark || 'receipt') + '</span>' +
      '<div class="mb-col">' +
        '<div class="mb-top"><span class="mb-name">' + esc(b.who) + '</span>' + (b.value ? '<span class="mb-amt">' + esc(b.value) + '</span>' : '') + '</div>' +
        (b.meta ? '<div class="mb-cap">' + esc(b.meta) + '</div>' : '') +
        '<div class="mb-foot"><span class="mb-due"><span class="mb-cap">' + esc(b.due || '') + '</span>' +
          (b.late ? '<span class="mb-cap mb-late">' + esc(b.late) + '</span>' : '') + '</span>' +
          lib.badge(b.badge) + '<span class="mb-acts"></span></div>' +
      '</div>';
    var acts = el.querySelector('.mb-acts');
    if (acts) actionsInto(lib, acts, b.actions);
    tapCard(lib, el, b);
    return el;
  });

  /* The four-bar stage track (money/leads_tab.dart _Stage): New, In touch, Interested, Quote sent. A lead that is
     a customer, or archived, shows a badge instead. */
  function stage(lib, s) {
    if (!s) return '';
    if (s.step == null || s.step < 0) return lib.badge({ label: s.label, tone: s.tone || 'neutral' });
    var bars = '';
    for (var i = 0; i < 4; i++) bars += '<i' + (i <= s.step ? ' class="on"' : '') + '></i>';
    return '<span class="mb-stage"><span class="mb-bars">' + bars + '</span><span class="mb-cap">' + lib.esc(s.label) + '</span></span>';
  }
  function line(lib, icon, text) {
    return '<div class="mb-line">' + lib.ic(icon) + '<span class="mb-cap">' + lib.esc(text) + '</span></div>';
  }

  /* LeadRow._phoneCard (money/leads_tab.dart): initials, name over the person and the phone line, the stage
     track at the top right; the email line under it; a hairline; then the newest note (opens the notes) with
     Write them an email and the ⋯ at the end. */
  BB.block('leadCard', function (b, lib) {
    var esc = lib.esc;
    var el = lib.h('div', 'blk mb-card mb-lead' + (b.open ? ' tap' : ''));
    el.innerHTML =
      '<div class="mb-lhead">' +
        '<div class="mb-lrow"><span class="mb-av">' + esc(b.avatar) + '</span>' +
          '<div class="mb-col"><div class="mb-name">' + esc(b.title) + '</div>' +
            (b.person ? '<div class="mb-cap">' + esc(b.person) + '</div>' : '') +
            line(lib, 'phone', b.phone || 'No phone number') +
          '</div>' + stage(lib, b.stage) + '</div>' +
        '<div class="mb-indent">' + line(lib, 'mail', b.email || 'No email address') + '</div>' +
      '</div>' +
      '<div class="mb-lfoot"><span class="mb-noteslot"></span><span class="mb-acts"></span></div>';
    var slot = el.querySelector('.mb-noteslot');
    if (slot && b.note) {
      var n = lib.h('button', 'mb-note', esc(b.note.label));
      n.type = 'button';
      n.addEventListener('click', function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); lib.run(b.note.open); });
      slot.appendChild(n);
    }
    var acts = el.querySelector('.mb-acts');
    if (acts) actionsInto(lib, acts, b.actions);
    tapCard(lib, el, b);
    return el;
  });

  /* CustomerRow, phone (money/customers_tab.dart): one borderless card - initials, the name (with what is due
     beside it), one short line under it, and the row's ⋯ menu. The long-press opens the same menu. */
  BB.block('customerCard', function (b, lib) {
    var esc = lib.esc;
    var el = lib.h('div', 'blk mb-card mb-cust' + (b.open ? ' tap' : ''));
    el.innerHTML =
      '<span class="mb-av">' + esc(b.avatar) + '</span>' +
      '<div class="mb-col"><div class="mb-top"><span class="mb-name">' + esc(b.title) + '</span>' +
        (b.value ? '<span class="mb-amt' + (b.valueTone ? ' ' + esc(b.valueTone) : '') + '">' + esc(b.value) + '</span>' : '') + '</div>' +
        (b.sub ? '<div class="mb-cap">' + esc(b.sub) + '</div>' : '') + '</div>' +
      '<span class="mb-acts"></span>';
    var acts = el.querySelector('.mb-acts');
    if (acts) actionsInto(lib, acts, b.actions);
    tapCard(lib, el, b);
    return el;
  });

  /* The horizontal stepper (scheduler/schedule_flow.dart _Steps): numbered circles in one row joined by a line,
     the word under each. Done = a brand check, current = brand-solid with the number, later = muted.
     `words: [...]` instead draws use_template_screen's step words in a row (the current one in label style). */
  BB.block('moneySteps', function (b, lib) {
    var esc = lib.esc;
    if (b.words) {
      var w = lib.h('div', 'blk mb-words');
      w.innerHTML = b.words.map(function (x, i) { return '<span class="' + (i === b.at ? 'on' : '') + '">' + esc(x) + '</span>'; }).join('');
      return w;
    }
    var items = b.items || [], at = b.at;
    if (at == null) {
      at = -1;
      items.forEach(function (it, i) { if (at < 0 && /^Step /.test(it.sub || '')) at = i; });
      if (at < 0) { at = 0; while (at < items.length - 1 && items[at].done) at++; }
    }
    var el = lib.h('div', 'blk mb-steps' + (b.inline ? ' inline' : ''));
    el.innerHTML = items.map(function (it, i) {
      var state = i < at ? 'done' : i === at ? 'now' : 'later';
      return '<div class="mb-step ' + state + '">' + (i > 0 ? '<i class="mb-join' + (i <= at ? ' on' : '') + '"></i>' : '') +
        '<span class="mb-dot">' + (i < at ? lib.ic('check') : String(i + 1)) + '</span>' +
        '<span class="mb-sw">' + esc(it.title) + '</span></div>';
    }).join('');
    if (el.setAttribute) el.setAttribute('aria-label', 'Step ' + (at + 1) + ' of ' + items.length);
    return el;
  });

  /* Account cards. Xero (accounting/xero_bank_page.dart _PhoneAccountStrip + _AccountCard compact): cards 72%
     wide in a sideways row, the chosen one edged in brand; name, code, balance (heading), then the reconcile line
     in amber or green. Zoho (accounting/zoho_bank_tab.dart _AccountCards, `stack: true`): one card per line on a
     phone, brand-subtle and brand-edged when chosen; name and type with a brand landmark, In / Out this month,
     then "3 to match". Tapping a card switches the body below in place. */
  BB.block('accountCards', function (b, lib, c) {
    var esc = lib.esc, items = b.items || [], sel = b.sel || 0;
    var wrap = lib.h('div', 'blk mb-accw');
    var strip = lib.h('div', 'mb-accs' + (b.stack ? ' stack' : '') + (items.length === 1 ? ' one' : ''));
    var holder = b.bodies ? lib.h('div', 'switched') : null;
    var cards = [];
    function show(i) {
      if (!holder) return;
      holder.innerHTML = '';
      if (holder.children) holder.children.length = 0;
      var tb = lib.h('div', 'tbody'); lib.blocks(tb, b.bodies[i] || [], c); holder.appendChild(tb);
    }
    items.forEach(function (a, i) {
      var html = '';
      if (b.stack) {
        html = '<div class="mb-ahd"><div class="mb-col"><div class="mb-aname">' + esc(a.label) + '</div>' +
          (a.sub ? '<div class="mb-cap">' + esc(a.sub) + '</div>' : '') + '</div>' + lib.ic(a.icon || 'landmark', 'mb-aic') + '</div>';
        if (a.figures) html += '<div class="mb-figs">' + a.figures.map(function (f) { return '<div><div class="mb-cap">' + esc(f[0]) + '</div><div class="mb-fv">' + esc(f[1]) + '</div></div>'; }).join('') + '</div>';
        if (a.foot) html += '<div class="mb-afoot' + (a.footTone ? ' ' + esc(a.footTone) : '') + '">' + esc(a.foot) + '</div>';
      } else {
        html = '<div class="mb-aname">' + esc(a.label) + '</div>' + (a.code ? '<div class="mb-cap">' + esc(a.code) + '</div>' : '') +
          (a.value ? '<div class="mb-abal' + (a.valueTone ? ' ' + esc(a.valueTone) : '') + '">' + esc(a.value) + '</div>' : '') +
          '<div class="mb-sp"></div>' + (a.sub ? '<div class="mb-arec ' + esc(a.subTone || '') + '">' + esc(a.sub) + '</div>' : '');
      }
      var card = lib.h('button', 'mb-acc' + (i === sel ? ' on' : ''), html);
      card.type = 'button';
      if (card.setAttribute) card.setAttribute('aria-pressed', i === sel ? 'true' : 'false');
      card.addEventListener('click', function () {
        if (a.open) { lib.run(a.open); return; }
        cards.forEach(function (x, j) { x.classList.toggle('on', j === i); if (x.setAttribute) x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
        show(i);
      });
      cards.push(card); strip.appendChild(card);
    });
    wrap.appendChild(strip);
    if (b.note) wrap.appendChild(lib.h('div', 'mb-cap mb-accnote', esc(b.note)));
    if (holder) { wrap.appendChild(holder); show(sel); }
    return wrap;
  });

  /* The Zoho Books home's organisation line (accounting/zoho_books_home_screen.dart): the org name as a heading
     with the green "Connected to Zoho Books · host" badge beside it (wraps under on a narrow phone). */
  BB.block('orgHead', function (b, lib) {
    return lib.h('div', 'blk mb-org', '<span class="mb-orgn">' + lib.esc(b.title) + '</span>' + lib.badge(b.badge));
  });

  /* The contract paper on "Read it through" (hr/use_template_screen.dart _Read): one bordered surface (page
     colour, card radius, card padding) holding the paragraphs; the warning note and disclaimer stay outside. */
  BB.block('docBox', function (b, lib, c) {
    var el = lib.h('div', 'blk mb-doc');
    if (b.title) el.appendChild(lib.h('div', 'mb-doct', lib.esc(b.title)));
    lib.blocks(el, b.body || [], c);
    return el;
  });

  /* CUnderlineTabs (design): labels in label style, muted, the chosen one brand with a 2px brand underline,
     a count in a brand-subtle pill after each, a hairline under the row. Switches the body below in place. */
  BB.block('moneyTabs', function (b, lib, c) {
    var esc = lib.esc, items = b.items || [], sel = b.sel || 0;
    var wrap = lib.h('div', 'blk mb-tabw');
    var row = lib.h('div', 'mb-tabs');
    if (row.setAttribute) row.setAttribute('role', 'tablist');
    var holder = b.bodies ? lib.h('div', 'switched') : null;
    var tabs = [];
    function show(i) {
      if (!holder) return;
      holder.innerHTML = '';
      if (holder.children) holder.children.length = 0;
      var tb = lib.h('div', 'tbody'); lib.blocks(tb, b.bodies[i] || [], c); holder.appendChild(tb);
    }
    items.forEach(function (t, i) {
      var lab = typeof t === 'string' ? t : t.label, n = typeof t === 'string' ? '' : t.badge;
      var tab = lib.h('button', 'mb-tab' + (i === sel ? ' on' : ''), '<span>' + esc(lab) + '</span>' + (n != null && n !== '' ? '<span class="mb-tabn">' + esc(n) + '</span>' : ''));
      tab.type = 'button';
      if (tab.setAttribute) tab.setAttribute('role', 'tab');
      tab.addEventListener('click', function () {
        if (t.open) { lib.run(t.open); return; }
        tabs.forEach(function (x, j) { x.classList.toggle('on', j === i); });
        show(i);
      });
      tabs.push(tab); row.appendChild(tab);
    });
    wrap.appendChild(row);
    if (holder) { wrap.appendChild(holder); show(sel); }
    return wrap;
  });
})();

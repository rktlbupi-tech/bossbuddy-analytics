/* drawer: the side menu as the app draws it (cerebera-build-mobile lib/features/shell/company_drawer.dart →
   features/company/company_screen.dart, rows from features/shell/nav_spec.dart, words from app_en.arb), 22 Dec 2026.
   80% of the screen wide. _CompanyHeader: the BossBuddy lockup (1.5 x brandLockupWidth) with the bell at the right
   (tap opens Company details). Home row, "YOUR BUSINESS" hubs that fold open with a turning chevron (Company wears the
   amber pending count while shut, and folds open to its pages then "Pending items"), "··· Show all" (shut unless the
   page you stand on is behind it), Your workspace and Knowledge Hub folds, a line, then AI Activity ("Nothing used
   yet"), Subscription, Settings, the small print, Sign out (hairline above, red). Pinned at the foot with no line
   (the list fades into it): the Community row (red dot, next event line, two going faces, blue unread count) and the
   founder's own row. Visual pass 22 Dec 2026 against company_screen.dart. */
(function () {
  var OPEN = { 'nav:company': false, 'nav:marketing': false, 'nav:sales': false, 'nav:accounting': false, 'nav:hr': false, 'nav:legal': false, 'nav:apps': false, pending: false, showAll: false, workspace: false, knowledge: false };
  var BUSINESS = [
    { key: 'company', hub: 'Company Hub', icon: 'building-2', open: 'screen:companyRecord', kids: [
      ['Company details', 'screen:companyRecord'], ['Shareholding', 'screen:companyShares'], ['GST & Tax', 'screen:companyTax'],
      ['HMRC', 'screen:companyHmrc'], ['SEIS Advance Assurance', 'screen:companySeis'], ['Raise funds', 'screen:companyFunds']],
      pending: 1,
      kit: [['type', 'Name', 'sheet:stepName', 'done'], ['building-2', 'Registration', 'screen:stepCompany', 'done'], ['link', 'Web address', 'screen:stepDomain', 'done'],
        ['palette', 'Logo', 'screen:stepLogo', 'done'], ['chart-pie', 'Ownership', 'screen:stepShares', 'next']] },
    { key: 'marketing', hub: 'Marketing Hub', icon: 'megaphone', open: 'screen:marketing', kids: [
      ['Research', 'screen:research'], ['Social media', 'screen:marketing'], ['Build my app', 'screen:app'], ['Build my website', 'screen:website'], ['Launch my store', 'screen:store']] },
    { key: 'sales', hub: 'Customer & Sales Hub', icon: 'trending-up', open: 'screen:sales', kids: [
      ['Find customers', 'screen:sales'], ['Manage customers', 'screen:customers'], ['Contracts', 'screen:contracts']] }
  ];
  var HUBS = [
    { key: 'accounting', hub: 'Accounting Hub', icon: 'calculator', open: 'screen:invoicing', kids: [
      ['Invoicing', 'screen:invoicing'], ['Banking', 'screen:banking'], ['Xero', 'screen:accountingXero'], ['Zoho Books', 'screen:accountingZohoBooks']] },
    { key: 'hr', hub: 'HR Hub', icon: 'users', open: 'screen:hr', kids: [
      ['Hire and payroll', 'screen:hr'], ['Manage team & roles', 'screen:team'], ['Templates & contracts', 'screen:hrTemplates']] },
    { key: 'legal', hub: 'Legal Hub', icon: 'scale', open: 'screen:legalStructure', kids: [
      ['Business structure', 'screen:legalStructure'], ['Privacy policy', 'screen:legalPrivacy'], ['Data protection fee', 'screen:legalIco'],
      ['Licences and permits', 'screen:legalLicences'], ['Cyber Essentials', 'screen:legalCyber']] }
  ];
  var WORKSPACE = [
    { key: 'team-chat', label: 'Chat', icon: 'messages-square', open: 'screen:teamChat' },
    { key: 'email', label: 'Email', icon: 'mail', open: 'screen:email' },
    { key: 'slack', label: 'Slack', icon: 'tag', open: 'screen:slack' },
    { key: 'zoom', label: 'Video', icon: 'video', open: 'screen:zoom' },
    { key: 'calendar', label: 'Calendar', icon: 'calendar-days', open: 'screen:calendar' },
    { key: 'reports', label: 'Reports', icon: 'chart-column', open: 'screen:reports' },
    { key: 'automations', label: 'Scheduler', icon: 'calendar-clock', open: 'screen:automations' },
    { key: 'documents', label: 'Documents', icon: 'folder-open', open: 'screen:documents' },
    { key: 'apps', label: 'Apps', icon: 'power', open: 'screen:appsMine', kids: [['My apps', 'screen:appsMine'], ['Available apps', 'screen:integration']] }
  ];
  var KNOWLEDGE = [
    { label: 'FAQs', icon: 'circle-help', open: 'screen:knowledgeFaq' },
    { label: 'Tutorial videos', icon: 'square-play', soon: true },
    { label: 'Templates', icon: 'file-text', open: 'screen:knowledgeTemplates' },
    { label: 'Contracts', icon: 'file-signature', open: 'screen:knowledgeContracts' },
    { label: 'Insights & case studies', icon: 'lightbulb', open: 'screen:knowledgeInsights' },
    { label: 'Business playbooks', icon: 'book-open', open: 'screen:knowledgePlaybooks' },
    { label: 'Business calculators & tools', icon: 'hammer', open: 'screen:knowledgeTools' }
  ];

  window.BB_DRAWER = function (api) {
    var ic = api.ic, run = api.run, esc = api.esc;
    var root = document.createElement('div'); root.className = 'drw';
    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
    function fold(box, open) {
      // _SmoothExpand: height animates open and shut
      var h = box.scrollHeight;
      if (open) { box.style.height = '0px'; box.hidden = false; requestAnimationFrame(function () { box.style.height = box.scrollHeight + 'px'; }); setTimeout(function () { box.style.height = 'auto'; }, 220); }
      else { box.style.height = h + 'px'; requestAnimationFrame(function () { box.style.height = '0px'; }); setTimeout(function () { box.hidden = true; }, 220); }
    }
    function childRow(label, open, soon) {
      var r = el('button', 'dk' + (soon ? ' soon' : ''), '<span>' + esc(label) + '</span>' + (soon ? '<span class="bd">Soon</span>' : ''));
      r.type = 'button';
      if (open && !soon) r.addEventListener('click', function () { run(open); });
      return r;
    }
    function hubRow(row) {
      var wrap = el('div', 'dhw');
      var label = row.hub || row.label, has = !!(row.kids && row.kids.length), key = 'nav:' + row.key;
      var r = el('div', 'dh' + (row.soon ? ' soon' : ''), ic(row.icon, 'di') + '<span class="dl">' + esc(label) + '</span>' + (row.soon ? '<span class="bd">Soon</span>' : ''));
      r.setAttribute('role', 'button'); r.tabIndex = 0;
      var chev = null, kids = null;
      var count = null;
      if (row.pending) { count = el('span', 'bd warning', String(row.pending)); count.hidden = !!OPEN[key]; count.style.marginRight = '-4px'; r.appendChild(count); }
      if (has) {
        chev = el('button', 'dc' + (OPEN[key] ? ' on' : ''), ic('chevron-down'));
        chev.type = 'button'; chev.setAttribute('aria-label', (OPEN[key] ? 'Hide ' : 'Show ') + label + ' screens');
        r.appendChild(chev);
        kids = el('div', 'dkids'); kids.hidden = !OPEN[key];
        row.kids.forEach(function (k) { kids.appendChild(childRow(k[0], k[1])); });
        if (row.kit) kids.appendChild(pendingKit(row.kit, row.pending));
        var set = function (v) { OPEN[key] = v; if (count) count.hidden = v; chev.classList.toggle('on', v); chev.setAttribute('aria-label', (v ? 'Hide ' : 'Show ') + label + ' screens'); fold(kids, v); };
        chev.addEventListener('click', function (e) { e.stopPropagation(); set(!OPEN[key]); });
        r.addEventListener('click', function () { if (row.soon) return; if (!OPEN[key]) { set(true); return; } run(row.open); });
      } else if (!row.soon) r.addEventListener('click', function () { run(row.open); });
      wrap.appendChild(r); if (kids) wrap.appendChild(kids);
      return wrap;
    }
    // _PendingKit: "Pending items" (amber count, turning chevron) folds open to the kit steps, indented one step
    // further, grey words, a small icon; the next step wears "Up next", a done one a green tick dot.
    function pendingKit(kit, open) {
      var w = el('div', '');
      var hd = el('button', 'dk', '<span style="flex:1">Pending items</span>' + (open ? '<span class="bd warning">' + open + '</span>' : '') + '<span class="dc' + (OPEN.pending ? ' on' : '') + '" style="width:auto !important;padding:0">' + ic('chevron-down') + '</span>');
      hd.type = 'button'; hd.setAttribute('aria-label', (OPEN.pending ? 'Hide ' : 'Show ') + 'Pending items screens');
      var box = el('div', 'dkids'); box.hidden = !OPEN.pending;
      kit.forEach(function (k) {
        var mark = k[3] === 'next' ? '<span class="bd info">Up next</span>'
          : k[3] === 'done' ? '<span aria-label="Done" style="flex:none;width:16px;height:16px;border-radius:999px;display:grid;place-items:center;background:var(--successText);color:var(--onBrand)">' + ic('check', 'dtk') + '</span>' : '';
        var kr = el('button', 'dkit', ic(k[0], 'di') + '<span style="flex:1;color:var(--muted)">' + esc(k[1]) + '</span>' + mark);
        kr.type = 'button'; kr.style.paddingLeft = '62px'; kr.style.minHeight = '40px'; kr.style.padding = '8px 14px 8px 62px';
        var ki = kr.querySelector('.di'); if (ki) { ki.style.width = '16px'; ki.style.height = '16px'; }
        var tk = kr.querySelector('.dtk'); if (tk) { tk.style.width = '10px'; tk.style.height = '10px'; }
        kr.addEventListener('click', function () { run(k[2]); }); box.appendChild(kr);
      });
      hd.addEventListener('click', function () { OPEN.pending = !OPEN.pending; hd.querySelector('.dc').classList.toggle('on', OPEN.pending); hd.setAttribute('aria-label', (OPEN.pending ? 'Hide ' : 'Show ') + 'Pending items screens'); fold(box, OPEN.pending); });
      w.appendChild(hd); w.appendChild(box);
      return w;
    }
    function section(title, key, rows) {
      var s = el('div', 'dsec');
      var head = el('button', 'dsh' + (OPEN[key] ? ' on' : ''), '<span>' + esc(title.toUpperCase()) + '</span>' + ic('chevron-down'));
      head.type = 'button';
      var body = el('div', 'dkids'); body.hidden = !OPEN[key];
      rows.forEach(function (r) { body.appendChild(hubRow(r)); });
      head.addEventListener('click', function () { OPEN[key] = !OPEN[key]; head.classList.toggle('on', OPEN[key]); fold(body, OPEN[key]); });
      s.appendChild(head); s.appendChild(body);
      return s;
    }

    var list = el('div', 'dlist');
    // _CompanyHeader in the drawer: the BossBuddy lockup (CereberaBuildLockup, 168 wide, in the text colour) and the
    // bell at the far right of the same row (it closes the drawer and opens Notifications). The row opens Company details.
    var head = el('div', 'dhead', '');
    head.setAttribute('role', 'button'); head.tabIndex = 0; head.setAttribute('aria-label', 'Company details');
    head.style.cssText = 'flex-direction:row;align-items:center;padding:16px 4px 16px 16px;cursor:pointer';
    var lock = el('span', '', ''); lock.setAttribute('aria-label', 'BossBuddy');
    lock.style.cssText = 'display:block;width:168px;height:35px;background:var(--fg);-webkit-mask:url(a/3e326ed469d73a1d83b9c497e962664b.svg) no-repeat left center/contain;mask:url(a/3e326ed469d73a1d83b9c497e962664b.svg) no-repeat left center/contain';
    head.appendChild(lock);
    head.appendChild(el('span', '', '')).style.flex = '1';
    var bell = el('button', 'ib', ic('bell')); bell.type = 'button'; bell.setAttribute('aria-label', 'Notifications');
    bell.style.cssText = 'width:48px !important;height:48px;display:grid;place-items:center';
    bell.addEventListener('click', function (e) { e.stopPropagation(); run('screen:notifications'); });
    head.appendChild(bell);
    head.addEventListener('click', function () { run('screen:companyRecord'); });
    list.appendChild(head);
    // _HomeRow: the one "you are here" pill
    var home = el('button', 'dhome on', ic('house', 'di') + '<span>Home</span>');
    home.type = 'button'; home.addEventListener('click', function () { run('home'); });
    list.appendChild(home);
    list.appendChild(el('div', 'dcap', 'YOUR BUSINESS'));
    var biz = el('div', 'dgroup'); BUSINESS.forEach(function (r) { biz.appendChild(hubRow(r)); }); list.appendChild(biz);
    // _DrawerShowAll: the folded part sits ABOVE its own toggle, so opening it puts the hubs straight under Sales
    var more = el('div', 'dkids'); more.hidden = !OPEN.showAll;
    var hubs = el('div', 'dgroup'); HUBS.forEach(function (r) { hubs.appendChild(hubRow(r)); }); more.appendChild(hubs);
    more.appendChild(el('div', 'dgap'));
    more.appendChild(section('Your workspace', 'workspace', WORKSPACE));
    more.appendChild(section('Knowledge Hub', 'knowledge', KNOWLEDGE));
    list.appendChild(more);
    var tog = el('button', 'dall', ic(OPEN.showAll ? 'chevron-up' : 'ellipsis', 'di') + '<span>' + (OPEN.showAll ? 'Show less' : 'Show all') + '</span>');
    tog.type = 'button';
    tog.addEventListener('click', function () { OPEN.showAll = !OPEN.showAll; tog.innerHTML = ic(OPEN.showAll ? 'chevron-up' : 'ellipsis', 'di') + '<span>' + (OPEN.showAll ? 'Show less' : 'Show all') + '</span>'; fold(more, OPEN.showAll); });
    list.appendChild(tog);
    list.appendChild(el('div', 'ddiv'));
    var foot = el('div', 'dgroup');
    [['circle-gauge', 'AI Activity', 'screen:usage', 'Nothing used yet'], ['credit-card', 'Subscription', 'screen:plan'], ['settings', 'Settings', 'screen:settings'],
     ['shield-check', 'Privacy policy', 'toast:Opens the privacy policy in the browser'], ['file-text', 'Terms and conditions', 'toast:Opens the terms in the browser']].forEach(function (f) {
      // AI Activity wears the usage ring (UsageMark: an empty ring until the month is read), not an icon
      var mark = f[3] ? '<span class="di" style="display:grid;place-items:center"><i style="width:15px;height:15px;border-radius:999px;border:2px solid var(--edgeStrong)"></i></span>' : ic(f[0], 'di');
      var b = el('button', 'dh', mark + '<span class="dl">' + esc(f[1]) + (f[3] ? '<small style="color:var(--muted)">' + esc(f[3]) + '</small>' : '') + '</span>');
      b.type = 'button'; b.style.minHeight = '52px'; b.addEventListener('click', function () { run(f[2]); }); foot.appendChild(b);
    });
    var so = el('button', 'dh dout', ic('log-out', 'di') + '<span class="dl">Sign out</span>');
    so.type = 'button'; so.style.cssText = 'border-top:.5px solid var(--edge);border-radius:0;min-height:52px'; so.addEventListener('click', function () { run('sheet:settingsSignOut'); }); foot.appendChild(so);
    list.appendChild(foot);
    root.appendChild(list);
    // Pinned at the foot: Community row, then the founder's own card (opens Settings)
    var pin = el('div', 'dpin'); pin.style.borderTop = '0';
    // _CommunityRow: the icon with a red dot (new posts), the next event I'm going to as the line, two going faces,
    // and the blue unread-messages count. No chevron.
    var face = function (ini, i) { return '<span class="av" style="position:absolute;top:0;left:' + (i * 15) + 'px;width:22px;height:22px;font-size:9px;border:2px solid var(--surface)">' + ini + '</span>'; };
    var com = el('button', 'dcom', '<span class="di" style="position:relative">' + ic('users', 'di') + '<i aria-label="3 new posts in Community" style="position:absolute;right:-3px;top:-2px;width:8px;height:8px;border-radius:999px;background:var(--danger);border:1.5px solid var(--surface)"></i></span>' +
      '<span class="dl">Community<small style="color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">BossBuddy Founders Meetup, Bengaluru · Sat 4:00 PM</small></span>' +
      '<span aria-hidden="true" style="flex:none;position:relative;width:37px;height:22px">' + face('DL', 0) + face('MO', 1) + '</span>' +
      '<span aria-label="2 unread messages" style="flex:none;min-width:22px;height:22px;padding:0 7px;border-radius:999px;background:var(--brand);color:var(--onBrand);font-size:12px;display:grid;place-items:center">2</span>');
    com.type = 'button'; com.addEventListener('click', function () { run('screen:community'); });
    pin.appendChild(com);
    var me = el('button', 'dme', '<span class="av">RK</span><span class="dl"><span style="font-weight:500">Rajesh Kumar</span><small>rajesh@brightbakes.co.uk</small></span>' + ic('chevron-right', 'dcr'));
    me.type = 'button'; me.addEventListener('click', function () { run('screen:settings'); });
    pin.appendChild(me);
    root.appendChild(pin);
    return root;
  };
})();

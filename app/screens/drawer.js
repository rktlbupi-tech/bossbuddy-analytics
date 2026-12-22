/* drawer: the side menu as the app draws it (cerebera-build-mobile lib/features/shell/company_drawer.dart →
   features/company/company_screen.dart, rows from features/shell/nav_spec.dart, words from app_en.arb), 22 Dec 2026.
   80% of the screen wide, Home row, "YOUR BUSINESS" hubs that fold open with a turning chevron, "Show all",
   Your workspace and Knowledge Hub folds, then AI Activity, Subscription, Settings, the small print, Sign out,
   and Community + your profile pinned at the foot. */
(function () {
  var OPEN = { 'nav:company': false, 'nav:marketing': false, 'nav:sales': false, 'nav:accounting': false, 'nav:hr': false, 'nav:legal': false, 'nav:apps': false, showAll: true, workspace: false, knowledge: false };
  var BUSINESS = [
    { key: 'company', hub: 'Company Hub', icon: 'building-2', open: 'screen:companyRecord', kids: [
      ['Company details', 'screen:companyRecord'], ['Shareholding', 'screen:companyShares'], ['GST & Tax', 'screen:companyTax'],
      ['HMRC', 'screen:companyHmrc'], ['SEIS Advance Assurance', 'screen:companySeis'], ['Raise funds', 'screen:companyFunds']],
      kit: [['type', 'Name', 'sheet:stepName'], ['link', 'Web address', 'screen:stepDomain'], ['palette', 'Logo', 'screen:stepLogo'], ['chart-pie', 'Ownership', 'screen:stepShares']] },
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
      if (has) {
        chev = el('button', 'dc' + (OPEN[key] ? ' on' : ''), ic('chevron-down'));
        chev.type = 'button'; chev.setAttribute('aria-label', (OPEN[key] ? 'Hide ' : 'Show ') + label + ' screens');
        r.appendChild(chev);
        kids = el('div', 'dkids'); kids.hidden = !OPEN[key];
        row.kids.forEach(function (k) { kids.appendChild(childRow(k[0], k[1])); });
        if (row.kit) {
          kids.appendChild(el('div', 'dkh', 'COMPANY KIT'));
          row.kit.forEach(function (k) { var kr = el('button', 'dkit', ic(k[0], 'di') + '<span>' + esc(k[1]) + '</span>'); kr.type = 'button'; kr.addEventListener('click', function () { run(k[2]); }); kids.appendChild(kr); });
        }
        var set = function (v) { OPEN[key] = v; chev.classList.toggle('on', v); chev.setAttribute('aria-label', (v ? 'Hide ' : 'Show ') + label + ' screens'); fold(kids, v); };
        chev.addEventListener('click', function (e) { e.stopPropagation(); set(!OPEN[key]); });
        r.addEventListener('click', function () { if (row.soon) return; if (!OPEN[key]) { set(true); return; } run(row.open); });
      } else if (!row.soon) r.addEventListener('click', function () { run(row.open); });
      wrap.appendChild(r); if (kids) wrap.appendChild(kids);
      return wrap;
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
    // _CompanyHeader: company name (title) and the "YOUR COMPANY" overline; a tap opens Company details
    var head = el('button', 'dhead', '<span class="dov">YOUR COMPANY</span><span class="dnm">Bright Bakes Ltd</span>');
    head.type = 'button'; head.addEventListener('click', function () { run('screen:companyRecord'); });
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
    [['circle-gauge', 'AI Activity', 'screen:usage'], ['credit-card', 'Subscription', 'screen:plan'], ['settings', 'Settings', 'screen:settings'],
     ['shield-check', 'Privacy policy', 'toast:Opens the privacy policy in the browser'], ['file-text', 'Terms and conditions', 'toast:Opens the terms in the browser']].forEach(function (f) {
      var b = el('button', 'dh', ic(f[0], 'di') + '<span class="dl">' + esc(f[1]) + (f[3] ? '<small>' + esc(f[3]) + '</small>' : '') + '</span>');
      b.type = 'button'; b.addEventListener('click', function () { run(f[2]); }); foot.appendChild(b);
    });
    var so = el('button', 'dh dout', ic('log-out', 'di') + '<span class="dl">Sign out</span>');
    so.type = 'button'; so.addEventListener('click', function () { run('sheet:settingsSignOut'); }); foot.appendChild(so);
    list.appendChild(foot);
    root.appendChild(list);
    // Pinned at the foot: Community row, then the founder's own card (opens Settings)
    var pin = el('div', 'dpin');
    var com = el('button', 'dcom', ic('users', 'di') + '<span class="dl">Community<small>3 new posts</small></span>' + ic('chevron-right', 'dcr'));
    com.type = 'button'; com.addEventListener('click', function () { run('screen:community'); });
    pin.appendChild(com);
    var me = el('button', 'dme', '<span class="av">RK</span><span class="dl">Rajesh Kumar<small>rajesh@brightbakes.co.uk</small></span>' + ic('chevron-right', 'dcr'));
    me.type = 'button'; me.addEventListener('click', function () { run('screen:settings'); });
    pin.appendChild(me);
    root.appendChild(pin);
    return root;
  };
})();

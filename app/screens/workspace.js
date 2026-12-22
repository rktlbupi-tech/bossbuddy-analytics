/* workspace: copied from APP lib/features/documents, scheduler, reports, integration, usage, audit, billing, update on 22 Dec 2026; audited against the app the same day */

/* Documents (lib/features/documents): DocumentsScreen, viewer, upload sheet, tools, more, delete */
/* List or Grid (documents_screen.dart _gridFor): a phone starts as List, except Images, which starts as Grid.
   Once picked in the Sort sheet the pick holds for every chip: documentsList / documentsGrid are those states of the page. */
(function () {
  var D = {
    title: 'Documents',
    large: true,
    actions: [
      { icon: 'file-up', label: 'Upload a document', open: 'sheet:documentsUpload' },
      { icon: 'sliders-horizontal', label: 'Sort, list or grid', open: 'sheet:documentsTools' }
    ],
    body: [
      {
        t: 'intro',
        text: 'Everything CAI has made for you, kept, and the files you add. Nothing here is replaced: pick a new logo and the old one stays.'
      },
      { t: 'search', placeholder: 'Search documents' },
      {
        t: 'chips',
        items: ['All 8', 'Images 2', 'Documents 6', 'Uploaded 3'],
        sel: 0,
        bodies: [
          [
            {
              t: 'rows',
              items: [
                {
                  icon: 'file-text',
                  title: 'Offer letter for Tom Reid',
                  sub: 'hr-document · 48 KB · Dec 19, 2026',
                  chevron: false,
                  open: 'screen:documentsViewOffer'
                },
                {
                  icon: 'image',
                  title: 'Bright Bakes logo',
                  sub: 'Logo · 24 KB · Dec 18, 2026',
                  chevron: false,
                  open: 'screen:documentsViewLogo'
                },
                {
                  icon: 'image',
                  title: 'Shop front.jpg',
                  sub: 'uploaded · 1.8 MB · Dec 15, 2026',
                  chevron: false,
                  open: 'screen:documentsViewShop'
                },
                {
                  icon: 'file-text',
                  title: 'Bright Bakes business plan',
                  sub: 'Business plan · 1.2 MB · Dec 10, 2026',
                  chevron: false,
                  open: 'screen:documentsViewPlan'
                },
                {
                  icon: 'file-text',
                  title: 'Bright Bakes investor deck',
                  sub: 'Investor deck · 2.4 MB · Dec 8, 2026',
                  chevron: false,
                  open: 'screen:documentsViewDeck'
                },
                {
                  icon: 'file-text',
                  title: 'Lease agreement.pdf',
                  sub: 'uploaded · 840 KB · Dec 2, 2026',
                  chevron: false,
                  open: 'screen:documentsViewLease'
                },
                {
                  icon: 'file-text',
                  title: 'Supplier prices.xlsx',
                  sub: 'uploaded · 46 KB · Nov 30, 2026',
                  chevron: false,
                  open: 'toast:Opening it.'
                },
                {
                  icon: 'file-text',
                  title: 'Bakeries near you',
                  sub: 'Competition analysis · 310 KB · Nov 27, 2026',
                  chevron: false,
                  open: 'screen:documentsViewAnalysis'
                }
              ]
            }
          ],
          [
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'image',
                  title: 'Bright Bakes logo',
                  text: 'Logo · 24 KB · Dec 18, 2026',
                  open: 'screen:documentsViewLogo'
                },
                {
                  icon: 'image',
                  title: 'Shop front.jpg',
                  text: 'uploaded · 1.8 MB · Dec 15, 2026',
                  open: 'screen:documentsViewShop'
                }
              ]
            }
          ],
          [
            {
              t: 'rows',
              items: [
                {
                  icon: 'file-text',
                  title: 'Offer letter for Tom Reid',
                  sub: 'hr-document · 48 KB · Dec 19, 2026',
                  chevron: false,
                  open: 'screen:documentsViewOffer'
                },
                {
                  icon: 'file-text',
                  title: 'Bright Bakes business plan',
                  sub: 'Business plan · 1.2 MB · Dec 10, 2026',
                  chevron: false,
                  open: 'screen:documentsViewPlan'
                },
                {
                  icon: 'file-text',
                  title: 'Bright Bakes investor deck',
                  sub: 'Investor deck · 2.4 MB · Dec 8, 2026',
                  chevron: false,
                  open: 'screen:documentsViewDeck'
                },
                {
                  icon: 'file-text',
                  title: 'Lease agreement.pdf',
                  sub: 'uploaded · 840 KB · Dec 2, 2026',
                  chevron: false,
                  open: 'screen:documentsViewLease'
                },
                {
                  icon: 'file-text',
                  title: 'Supplier prices.xlsx',
                  sub: 'uploaded · 46 KB · Nov 30, 2026',
                  chevron: false,
                  open: 'toast:Opening it.'
                },
                {
                  icon: 'file-text',
                  title: 'Bakeries near you',
                  sub: 'Competition analysis · 310 KB · Nov 27, 2026',
                  chevron: false,
                  open: 'screen:documentsViewAnalysis'
                }
              ]
            }
          ],
          [
            {
              t: 'rows',
              items: [
                {
                  icon: 'image',
                  title: 'Shop front.jpg',
                  sub: 'uploaded · 1.8 MB · Dec 15, 2026',
                  chevron: false,
                  open: 'screen:documentsViewShop'
                },
                {
                  icon: 'file-text',
                  title: 'Lease agreement.pdf',
                  sub: 'uploaded · 840 KB · Dec 2, 2026',
                  chevron: false,
                  open: 'screen:documentsViewLease'
                },
                {
                  icon: 'file-text',
                  title: 'Supplier prices.xlsx',
                  sub: 'uploaded · 46 KB · Nov 30, 2026',
                  chevron: false,
                  open: 'toast:Opening it.'
                }
              ]
            }
          ]
        ]
      },
      { t: 'section', title: 'Need something signed?' },
      {
        t: 'text',
        text: 'Download the document, send it to be signed on their site, then upload the signed copy here.'
      },
      {
        t: 'card',
        icon: 'signature',
        title: 'Signable',
        text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
        badge: { label: 'Our partner', tone: 'info' },
        body: [
          { t: 'button', label: 'Open Signable', style: 'secondary', icon: 'arrow-up-right', open: 'toast:Opens Signable in the browser' },
          { t: 'text', text: 'Signable is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.' }
        ]
      },
      {
        t: 'card',
        icon: 'signature',
        title: 'Zoho Sign',
        text: 'Send a document to be signed online, and keep the signed copy.',
        badge: { label: 'Our partner', tone: 'info' },
        body: [
          { t: 'button', label: 'Open Zoho Sign', style: 'secondary', icon: 'arrow-up-right', open: 'toast:Opens Zoho Sign in the browser' },
          { t: 'text', text: 'Zoho Sign is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.' }
        ]
      }
    ]
  };
  /* _DocSquare: a file's square is tinted by its place in the list (brand, success, warning, info, danger). */
  (function tint(n) {
    if (Array.isArray(n)) return n.forEach(tint);
    if (n && typeof n === 'object') {
      if (n.t === 'rows' || n.t === 'tiles') n.items.forEach(function (x, i) { x.tone = ['brand', 'success', 'warning', 'info', 'danger'][i % 5]; });
      for (var k in n) if (k !== 'items') tint(n[k]);
    }
  })(D.body);
  /* The end of each row (documents_screen.dart): your own uploads get the ⋯ (_MoreButton, "More for X" sheet),
     everything else the download glyph (DocumentDownloadButton, "Download X"). */
  var MORE = { 'Shop front.jpg': 'documentsMoreShop', 'Lease agreement.pdf': 'documentsMoreLease', 'Supplier prices.xlsx': 'documentsMorePrices' };
  function ends(n) {
    if (Array.isArray(n)) return n.forEach(ends);
    if (n && typeof n === 'object') {
      if (n.t === 'rows') n.items.forEach(function (x) {
        x.trail = MORE[x.title] ? { icon: 'ellipsis', tooltip: 'More for ' + x.title, open: 'sheet:' + MORE[x.title] }
          : { icon: 'download', tooltip: 'Download ' + x.title, open: 'toast:Downloaded. Opening it now.' };
      });
      for (var k in n) if (k !== 'items') ends(n[k]);
    }
  }
  ends(D.body);
  BB.screen('documents', D);
  function conv(n, toGrid) {
    if (Array.isArray(n)) return n.map(function (x) { return conv(x, toGrid); });
    if (n && typeof n === 'object') {
      if (toGrid && n.t === 'rows') return { t: 'tiles', cols: 2, items: n.items.map(function (x) { return { icon: x.icon, title: x.title, text: x.sub, open: x.open }; }) };
      if (!toGrid && n.t === 'tiles') return { t: 'rows', items: n.items.map(function (x) { return { icon: x.icon, title: x.title, sub: x.text, chevron: false, open: x.open }; }) };
      var o = {}; for (var k in n) o[k] = conv(n[k], toGrid); return o;
    }
    return n;
  }
  function state(id, toGrid, tools) {
    var d = conv(JSON.parse(JSON.stringify(D)), toGrid);
    ends(d.body);
    d.actions = d.actions.map(function (x) { return x.label === 'Sort, list or grid' ? { icon: x.icon, label: x.label, open: 'sheet:' + tools } : x; });
    BB.screen(id, d);
  }
  state('documentsList', false, 'documentsTools');
  state('documentsGrid', true, 'documentsToolsGrid');
  function tools(id, sel) {
    BB.sheet(id, {
      title: 'Sort',
      body: [
        { t: 'text', muted: true, text: 'How to show them' },
        { t: 'segmented', items: [ sel === 0 ? 'List' : { label: 'List', open: 'replace:documentsList' }, sel === 1 ? 'Grid' : { label: 'Grid', open: 'replace:documentsGrid' } ], sel: sel },
        { t: 'rows', title: 'Sort', items: ['Newest first', 'Oldest first', 'Name A to Z', 'Largest first'].map(function (w, i) {
          return { title: w, chosen: i === 0, chevron: false, open: 'close' };
        }) }
      ]
    });
  }
  tools('documentsTools', 0);
  tools('documentsToolsGrid', 1);
})();
BB.sheet('documentsMoreShop', {
  body: [
    { t: 'card', icon: 'image', title: 'Shop front.jpg', text: 'uploaded · 1.8 MB · Dec 15, 2026' },
    {
      t: 'rows',
      items: [
        { icon: 'eye', title: 'View', open: 'close+screen:documentsViewShop' },
        { icon: 'download', title: 'Download', open: 'toast:Downloaded. Opening it now.' },
        { icon: 'trash-2', title: 'Delete', danger: true, open: 'sheet:documentsDeleteShop' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Only files you uploaded can be deleted; what CAI made for you is always kept.'
    }
  ]
});
BB.sheet('documentsMoreLease', {
  body: [
    { t: 'card', icon: 'file-text', title: 'Lease agreement.pdf', text: 'uploaded · 840 KB · Dec 2, 2026' },
    {
      t: 'rows',
      items: [
        { icon: 'eye', title: 'View', open: 'close+screen:documentsViewLease' },
        { icon: 'download', title: 'Download', open: 'toast:Downloaded. Opening it now.' },
        { icon: 'trash-2', title: 'Delete', danger: true, open: 'sheet:documentsDeleteLease' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Only files you uploaded can be deleted; what CAI made for you is always kept.'
    }
  ]
});
BB.sheet('documentsMorePrices', {
  body: [
    { t: 'card', icon: 'file-text', title: 'Supplier prices.xlsx', text: 'uploaded · 46 KB · Nov 30, 2026' },
    {
      t: 'rows',
      items: [
        { icon: 'eye', title: 'View', open: 'close+toast:Opening it.' },
        { icon: 'download', title: 'Download', open: 'toast:Downloaded. Opening it now.' },
        { icon: 'trash-2', title: 'Delete', danger: true, open: 'sheet:documentsDeletePrices' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Only files you uploaded can be deleted; what CAI made for you is always kept.'
    }
  ]
});
BB.sheet('documentsDeleteShop', {
  title: 'Delete Shop front.jpg?',
  text: 'It comes out of Documents for good. Only files you uploaded can be deleted; what CAI made for you is always kept.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+toast:Deleted Shop front.jpg.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('documentsDeleteLease', {
  title: 'Delete Lease agreement.pdf?',
  text: 'It comes out of Documents for good. Only files you uploaded can be deleted; what CAI made for you is always kept.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+toast:Deleted Lease agreement.pdf.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('documentsDeletePrices', {
  title: 'Delete Supplier prices.xlsx?',
  text: 'It comes out of Documents for good. Only files you uploaded can be deleted; what CAI made for you is always kept.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+toast:Deleted Supplier prices.xlsx.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});
BB.screen('documentsViewLogo', {
  title: 'Bright Bakes logo',
  actions: [
    { icon: 'mail', label: 'Send it', open: 'sheet:emailCompose' },
    { icon: 'download', label: 'Download Bright Bakes logo', open: 'toast:Downloaded. Opening it now.' }
  ],
  body: [
    { t: 'text', text: 'Logo · 24 KB · Dec 18, 2026' },
    {
      t: 'fold',
      title: 'Show at full size',
      body: [
        { t: 'card', icon: 'image', title: 'Bright Bakes', text: 'Fit to the window' }
      ]
    }
  ]
});
BB.screen('documentsViewOffer', {
  title: 'Offer letter for Tom Reid',
  actions: [
    { icon: 'pencil', label: 'Make changes', open: 'screen:hrTplUse' },
    { icon: 'mail', label: 'Send it', open: 'sheet:emailCompose' },
    { icon: 'download', label: 'Download Offer letter for Tom Reid', open: 'toast:Downloaded. Opening it now.' }
  ],
  body: [
    { t: 'text', text: 'hr-document · 48 KB · Dec 19, 2026' },
    {
      t: 'article',
      title: 'Offer letter',
      text: 'Dear Tom,\n\nBright Bakes Ltd is pleased to offer you the job of Marketing assistant, starting on 4 January 2027.\n\nThis is the PDF, page by page.'
    }
  ]
});
BB.screen('documentsViewShop', {
  title: 'Shop front.jpg',
  actions: [
    { icon: 'mail', label: 'Send it', open: 'sheet:emailCompose' },
    { icon: 'download', label: 'Download Shop front.jpg', open: 'toast:Downloaded. Opening it now.' }
  ],
  body: [
    { t: 'text', text: 'uploaded · 1.8 MB · Dec 15, 2026' },
    {
      t: 'fold',
      title: 'Show at full size',
      body: [
        { t: 'card', icon: 'image', title: 'Shop front.jpg', text: 'Fit to the window' }
      ]
    }
  ]
});
BB.screen('documentsViewPlan', {
  title: 'Bright Bakes business plan',
  actions: [
    { icon: 'mail', label: 'Send it', open: 'sheet:emailCompose' },
    { icon: 'download', label: 'Download Bright Bakes business plan', open: 'toast:Downloaded. Opening it now.' }
  ],
  body: [
    { t: 'text', text: 'Business plan · 1.2 MB · Dec 10, 2026' },
    {
      t: 'article',
      title: 'Bright Bakes Ltd business plan',
      text: 'Bright Bakes makes afternoon tea cakes for cafes and homes across London.\n\nCustomers today: Patel Homes, Green Leaf Cafe and Oak & Co. The monthly afternoon tea box is £180.\n\nThis is the PDF, page by page.'
    }
  ]
});
BB.screen('documentsViewDeck', {
  title: 'Bright Bakes investor deck',
  actions: [
    { icon: 'mail', label: 'Send it', open: 'sheet:emailCompose' },
    {
      icon: 'presentation',
      label: 'Download PowerPoint Bright Bakes investor deck',
      open: 'toast:Downloaded. Opening it now.'
    },
    {
      icon: 'download',
      label: 'Download PDF Bright Bakes investor deck',
      open: 'toast:Downloaded. Opening it now.'
    }
  ],
  body: [
    { t: 'text', text: 'Investor deck · 2.4 MB · Dec 8, 2026' },
    {
      t: 'article',
      title: 'Bright Bakes investor deck',
      text: 'The plan\'s story in slides: the problem, what Bright Bakes sells, who buys it, and what the money is for.\n\nThis is the PDF, slide by slide.'
    }
  ]
});
BB.screen('documentsViewLease', {
  title: 'Lease agreement.pdf',
  actions: [
    { icon: 'mail', label: 'Send it', open: 'sheet:emailCompose' },
    { icon: 'download', label: 'Download Lease agreement.pdf', open: 'toast:Downloaded. Opening it now.' }
  ],
  body: [
    { t: 'text', text: 'uploaded · 840 KB · Dec 2, 2026' },
    { t: 'article', title: 'Lease agreement', text: 'The PDF you uploaded, page by page.' }
  ]
});
BB.screen('documentsViewAnalysis', {
  title: 'Bakeries near you',
  actions: [
    { icon: 'mail', label: 'Send it', open: 'sheet:emailCompose' },
    { icon: 'download', label: 'Download Bakeries near you', open: 'toast:Downloaded. Opening it now.' }
  ],
  body: [
    { t: 'text', text: 'Competition analysis · 310 KB · Nov 27, 2026' },
    {
      t: 'article',
      title: 'Bakeries near you',
      text: 'Who else sells cakes and afternoon tea near Bright Bakes in London, their ratings and prices, and where you can beat them.\n\nThis is the PDF, page by page.'
    }
  ]
});
BB.sheet('documentsUpload', {
  title: 'Upload a document',
  body: [
    {
      t: 'card',
      icon: 'file-up',
      title: 'Choose files',
      text: 'Up to 10 at a time, 25 MB each. Photos, PDF, Word, Excel, PowerPoint, CSV and text.',
      open: 'sheet:documentsUploadPicked'
    },
    {
      t: 'button',
      label: 'Add from photos',
      style: 'secondary',
      icon: 'images',
      open: 'sheet:documentsUploadPicked'
    }
  ],
  actions: [
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('documentsUploadPicked', {
  title: 'Upload a document',
  body: [
    {
      t: 'rows',
      items: [
        {
          icon: 'file-text',
          title: 'Insurance certificate.pdf',
          sub: 'Not uploaded yet.',
          chevron: false,
          open: 'remove'
        },
        {
          icon: 'image',
          title: 'Market stall.jpg',
          sub: 'Not uploaded yet.',
          chevron: false,
          open: 'remove'
        }
      ]
    }
  ],
  actions: [
    { label: 'Upload', style: 'primary', open: 'sheet:documentsUploadDone' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('documentsUploadDone', {
  title: 'Upload a document',
  body: [
    {
      t: 'rows',
      items: [
        {
          icon: 'file-text',
          title: 'Insurance certificate.pdf',
          sub: 'In Documents',
          badge: { label: 'In Documents', tone: 'success' }
        },
        {
          icon: 'image',
          title: 'Market stall.jpg',
          sub: 'In Documents',
          badge: { label: 'In Documents', tone: 'success' }
        }
      ]
    },
    { t: 'note', tone: 'success', icon: 'check', text: '2 files are in Documents now.' }
  ],
  actions: [
    { label: 'Done', style: 'primary', open: 'close' }
  ]
});

/* Scheduler (lib/features/scheduler): SchedulerScreen phone layout, task sheets, search, Schedule something flow */
/* Scheduler (scheduler_screen.dart, phone). Each mix of paused tasks is its own state of the same page:
   Pause on the Next up card, and a row's switch, swap the page in place (replace:), so the task moves between
   "On" and "Paused" and the Next up card moves on to the next one, as the app's list does. The row tap opens the task. */
(function () {
  var INTRO = { t: 'intro', text: 'The things I do on my own, once or on a repeat. Set one up here, or just ask me in the chat: “send me a competitor report every Monday”.' };
  var KINDS = ['All', 'Send', 'Share', 'Money', 'Reports'];
  var HEADS_OFF = { icon: 'bell-off', title: 'No heads-up before it runs.' }, HEADS_ON = { icon: 'mail', title: 'I\'ll email you 15 minutes before.' };
  /* Repeating tasks, in "Next to run" order. */
  var TASKS = [
    { k: 'Brief', icon: 'sun', title: 'Morning brief', rep: 'Every weekday at 8:00', next: 'Wed 23 Dec at 8:00', kind: 'Reports', on: 'automationsTaskBrief', off: 'automationsTaskBriefPaused', heads: HEADS_OFF },
    { k: 'Remind', icon: 'receipt', title: 'Payment reminder to Patel Homes', rep: 'Every 7 days until paid', next: 'Thu 24 Dec at 9:00', kind: 'Money', on: 'automationsTaskRemind', off: 'automationsTaskRemindPaused', heads: HEADS_OFF },
    { k: 'Sales', icon: 'file-text', title: 'Sales report', rep: 'Every Monday at 9:00', next: 'Mon 28 Dec at 9:00', kind: 'Reports', on: 'automationsTaskSales', off: 'automationsTaskSalesPaused', heads: HEADS_ON },
    { k: 'Invoice', icon: 'repeat', title: 'Afternoon tea cakes for Green Leaf Cafe', rep: 'Every month on the 1st at 9:00', next: 'Fri 1 Jan at 9:00', kind: 'Money', on: 'automationsTaskInvoiceOn', off: 'automationsTaskInvoice', heads: HEADS_ON }
  ];
  var DONE = [
    { icon: 'mail', title: 'Email Oak & Co', sub: 'Thu 17 Dec at 10:00 · Send', kind: 'Send', chevron: true, open: 'sheet:automationsTaskEmail' },
    { icon: 'megaphone', title: 'Christmas opening hours post', sub: 'Mon 14 Dec at 12:00 · Share', kind: 'Share', chevron: true, open: 'sheet:automationsTaskPost' }
  ];
  /* The page id for a set of paused tasks. The sample world (only the Green Leaf invoice paused) is 'automations'. */
  function idFor(paused) {
    var keys = TASKS.filter(function (t) { return paused[t.k]; }).map(function (t) { return t.k; });
    if (keys.join() === 'Invoice') return 'automations';
    return 'automationsOff' + (keys.length ? keys.join('') : 'None');
  }
  function withOne(paused, k, v) { var p = {}; for (var x in paused) p[x] = paused[x]; p[k] = v; return p; }
  /* _PhoneTaskRow: each square tinted by its place in its section (warning, success, brand, danger, info). */
  var TONES = ['warning', 'success', 'brand', 'danger', 'info'];
  function list(paused, tab, kind) {
    var match = function (x) { return kind === 'All' || x.kind === kind; };
    var on = TASKS.filter(function (t) { return !paused[t.k] && match(t); });
    var off = TASKS.filter(function (t) { return paused[t.k] && match(t); });
    var done = DONE.filter(match);
    var out = [];
    if (tab === 'All' || tab === 'Running') {
      if (on.length) {
        var n = on[0];
        /* _NextUpCard: brandSubtle ground; the heads-up line ends in two round icon buttons, Pause then More actions. */
        out.push({ t: 'card', tint: 'brand', icon: n.icon, tone: 'brand', title: n.title, text: n.rep + ' · next ' + n.next + ' · ' + n.kind, open: 'sheet:' + n.on,
          rows: [ { icon: n.heads.icon, bareIcon: true, title: n.heads.title,
            endButton: { round: true, size: 'md', style: 'secondary', icon: 'pause', tooltip: 'Pause', open: 'replace:' + idFor(withOne(paused, n.k, true)) },
            trail: { icon: 'ellipsis', round: true, tooltip: 'More actions', open: 'sheet:' + n.on } } ] });
      }
      var rest = on.slice(1);
      if (rest.length) {
        /* _SectionHead: the word on the left, the count on the right; each group one white band (_band). */
        out.push({ t: 'section', title: 'On', value: String(rest.length) });
        out.push({ t: 'rows', band: true, items: rest.map(function (t, i) { return { icon: t.icon, tone: TONES[i % 5], title: t.title, sub: t.rep + ' · next ' + t.next + ' · ' + t.kind, toggle: true, on: true,
          rowOpen: 'sheet:' + t.on, openOff: 'replace:' + idFor(withOne(paused, t.k, true)) }; }) });
      }
    }
    if ((tab === 'All' || tab === 'Paused') && off.length) {
      out.push({ t: 'section', title: 'Paused', value: String(off.length) });
      out.push({ t: 'rows', band: true, items: off.map(function (t, i) { return { icon: t.icon, tone: TONES[i % 5], title: t.title, sub: t.rep + ' · ' + t.kind, toggle: true, on: false,
        rowOpen: 'sheet:' + t.off, openOn: 'replace:' + idFor(withOne(paused, t.k, false)) }; }) });
    }
    if ((tab === 'All' || tab === 'Finished') && done.length) {
      out.push({ t: 'section', title: 'Done', value: String(done.length) });
      out.push({ t: 'rows', band: true, items: done.map(function (d, i) { return { icon: d.icon, tone: TONES[i % 5], title: d.title, sub: d.sub, chevron: true, open: d.open }; }) });
    }
    if (!out.length) out.push({ t: 'text', text: 'Nothing here right now.' });
    return out;
  }
  function page(paused) {
    BB.screen(idFor(paused), {
      title: 'Scheduler',
      large: true,
      actions: [
        { icon: 'search', label: 'Search the scheduler', open: 'screen:automationsSearch' },
        { icon: 'arrow-up-down', label: 'Sort the scheduler', open: 'popup:automationsSortMenu' }
      ],
      tabs: ['All', 'Running', 'Paused', 'Finished'].map(function (tab) {
        return { label: tab, body: [ INTRO, { t: 'chips', items: KINDS, sel: 0, bodies: KINDS.map(function (k) { return list(paused, tab, k); }) } ] };
      }),
      footer: [ { label: 'Schedule something', style: 'primary', icon: 'calendar-clock', open: 'sheet:automationsNewWhat' } ]
    });
  }
  for (var m = 0; m < 16; m++) {
    var p = {};
    TASKS.forEach(function (t, i) { if (m & (1 << i)) p[t.k] = true; });
    page(p);
  }
})();
BB.popup('automationsSortMenu', {
  items: [
    { label: 'Next to run', check: true },
    { label: 'Newest first' },
    { label: 'Oldest first' },
    { label: 'Name A to Z' }
  ]
});
BB.sheet('automationsTaskBriefHeadsUp', {
  title: 'Morning brief',
  body: [
    {
      t: 'card',
      title: 'Every weekday at 8:00 · next Wed 23 Dec at 8:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskBriefPausedHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskBriefHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskBrief'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskBriefHeadsUpSkipped', {
  title: 'Morning brief',
  body: [
    {
      t: 'card',
      title: 'Every weekday at 8:00 · next Thu 24 Dec at 8:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskBriefPausedHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskBriefHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskBriefSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskBrief', {
  title: 'Morning brief',
  body: [
    {
      t: 'card',
      title: 'Every weekday at 8:00 · next Wed 23 Dec at 8:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskBriefPaused'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskBriefSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskBriefHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskBriefSkipped', {
  title: 'Morning brief',
  body: [
    {
      t: 'card',
      title: 'Every weekday at 8:00 · next Thu 24 Dec at 8:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskBriefPaused'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskBriefSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskBriefHeadsUpSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskBriefPausedHeadsUp', {
  title: 'Morning brief',
  body: [
    {
      t: 'card',
      title: 'Every weekday at 8:00',
      text: 'Reports',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Resume',
      style: 'secondary',
      icon: 'play',
      open: 'close+sheet:automationsTaskBriefHeadsUp'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskBriefPaused'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskBriefPaused', {
  title: 'Morning brief',
  body: [
    {
      t: 'card',
      title: 'Every weekday at 8:00',
      text: 'Reports',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    { t: 'button', label: 'Resume', style: 'secondary', icon: 'play', open: 'close+sheet:automationsTaskBrief' },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskBriefPausedHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskRemindHeadsUp', {
  title: 'Payment reminder to Patel Homes',
  body: [
    {
      t: 'card',
      title: 'Every 7 days until paid · next Thu 24 Dec at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskRemindPausedHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskRemindHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskRemind'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskRemindHeadsUpSkipped', {
  title: 'Payment reminder to Patel Homes',
  body: [
    {
      t: 'card',
      title: 'Every 7 days until paid · next Thu 31 Dec at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskRemindPausedHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskRemindHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskRemindSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskRemind', {
  title: 'Payment reminder to Patel Homes',
  body: [
    {
      t: 'card',
      title: 'Every 7 days until paid · next Thu 24 Dec at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskRemindPaused'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskRemindSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskRemindHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskRemindSkipped', {
  title: 'Payment reminder to Patel Homes',
  body: [
    {
      t: 'card',
      title: 'Every 7 days until paid · next Thu 31 Dec at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskRemindPaused'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskRemindSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskRemindHeadsUpSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskRemindPausedHeadsUp', {
  title: 'Payment reminder to Patel Homes',
  body: [
    {
      t: 'card',
      title: 'Every 7 days until paid',
      text: 'Money',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Resume',
      style: 'secondary',
      icon: 'play',
      open: 'close+sheet:automationsTaskRemindHeadsUp'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskRemindPaused'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskRemindPaused', {
  title: 'Payment reminder to Patel Homes',
  body: [
    {
      t: 'card',
      title: 'Every 7 days until paid',
      text: 'Money',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    { t: 'button', label: 'Resume', style: 'secondary', icon: 'play', open: 'close+sheet:automationsTaskRemind' },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskRemindPausedHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskSales', {
  title: 'Sales report',
  body: [
    {
      t: 'card',
      title: 'Every Monday at 9:00 · next Mon 28 Dec at 9:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskSalesPaused'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskSalesSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskSalesNoHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskSalesSkipped', {
  title: 'Sales report',
  body: [
    {
      t: 'card',
      title: 'Every Monday at 9:00 · next Mon 4 Jan at 9:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskSalesPaused'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskSalesSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskSalesNoHeadsUpSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskSalesNoHeadsUp', {
  title: 'Sales report',
  body: [
    {
      t: 'card',
      title: 'Every Monday at 9:00 · next Mon 28 Dec at 9:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskSalesPausedNoHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskSalesNoHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskSales'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskSalesNoHeadsUpSkipped', {
  title: 'Sales report',
  body: [
    {
      t: 'card',
      title: 'Every Monday at 9:00 · next Mon 4 Jan at 9:00',
      text: 'Reports',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskSalesPausedNoHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskSalesNoHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskSalesSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskSalesPaused', {
  title: 'Sales report',
  body: [
    {
      t: 'card',
      title: 'Every Monday at 9:00',
      text: 'Reports',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    { t: 'button', label: 'Resume', style: 'secondary', icon: 'play', open: 'close+sheet:automationsTaskSales' },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskSalesPausedNoHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskSalesPausedNoHeadsUp', {
  title: 'Sales report',
  body: [
    {
      t: 'card',
      title: 'Every Monday at 9:00',
      text: 'Reports',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Resume',
      style: 'secondary',
      icon: 'play',
      open: 'close+sheet:automationsTaskSalesNoHeadsUp'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskSalesPaused'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskInvoiceOn', {
  title: 'Afternoon tea cakes for Green Leaf Cafe',
  body: [
    {
      t: 'card',
      title: 'Every month on the 1st at 9:00 · next Fri 1 Jan at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskInvoice'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskInvoiceOnSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskInvoiceOnNoHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskInvoiceOnSkipped', {
  title: 'Afternoon tea cakes for Green Leaf Cafe',
  body: [
    {
      t: 'card',
      title: 'Every month on the 1st at 9:00 · next Mon 1 Feb at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskInvoice'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskInvoiceOnSkipped'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskInvoiceOnNoHeadsUpSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskInvoiceOnNoHeadsUp', {
  title: 'Afternoon tea cakes for Green Leaf Cafe',
  body: [
    {
      t: 'card',
      title: 'Every month on the 1st at 9:00 · next Fri 1 Jan at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskInvoiceNoHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskInvoiceOnNoHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskInvoiceOn'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskInvoiceOnNoHeadsUpSkipped', {
  title: 'Afternoon tea cakes for Green Leaf Cafe',
  body: [
    {
      t: 'card',
      title: 'Every month on the 1st at 9:00 · next Mon 1 Feb at 9:00',
      text: 'Money',
      badge: { label: 'On', tone: 'success' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Pause',
      style: 'secondary',
      icon: 'pause',
      open: 'close+sheet:automationsTaskInvoiceNoHeadsUp'
    },
    {
      t: 'button',
      label: 'Skip next',
      style: 'secondary',
      icon: 'skip-forward',
      open: 'close+sheet:automationsTaskInvoiceOnNoHeadsUpSkipped'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskInvoiceOnSkipped'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskInvoice', {
  title: 'Afternoon tea cakes for Green Leaf Cafe',
  body: [
    {
      t: 'card',
      title: 'Every month on the 1st at 9:00',
      text: 'Money',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'I\'ll email you 15 minutes before.' },
    {
      t: 'button',
      label: 'Resume',
      style: 'secondary',
      icon: 'play',
      open: 'close+sheet:automationsTaskInvoiceOn'
    },
    {
      t: 'button',
      label: 'Turn off heads-up',
      style: 'secondary',
      icon: 'bell-off',
      open: 'close+sheet:automationsTaskInvoiceNoHeadsUp'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskInvoiceNoHeadsUp', {
  title: 'Afternoon tea cakes for Green Leaf Cafe',
  body: [
    {
      t: 'card',
      title: 'Every month on the 1st at 9:00',
      text: 'Money',
      badge: { label: 'Paused', tone: 'warning' }
    },
    { t: 'text', text: 'No heads-up before it runs.' },
    {
      t: 'button',
      label: 'Resume',
      style: 'secondary',
      icon: 'play',
      open: 'close+sheet:automationsTaskInvoiceOnNoHeadsUp'
    },
    {
      t: 'button',
      label: 'Turn on heads-up',
      style: 'secondary',
      icon: 'bell',
      open: 'close+sheet:automationsTaskInvoice'
    },
    { t: 'button', label: 'Stop', style: 'danger', icon: 'trash-2', open: 'close' }
  ]
});
BB.sheet('automationsTaskEmail', {
  title: 'Email Oak & Co',
  body: [
    {
      t: 'card',
      title: 'Thu 17 Dec at 10:00',
      text: 'Send',
      badge: { label: 'Done', tone: 'neutral' }
    }
  ]
});
BB.sheet('automationsTaskPost', {
  title: 'Christmas opening hours post',
  body: [
    {
      t: 'card',
      title: 'Mon 14 Dec at 12:00',
      text: 'Share',
      badge: { label: 'Done', tone: 'neutral' }
    }
  ]
});
BB.screen('automationsSearch', {
  title: 'Search the scheduler',
  body: [
    { t: 'search', placeholder: 'Search the scheduler' },
    { t: 'text', muted: true, text: 'Type a word from a task to find it.' }
  ]
});
BB.sheet('automationsNewWhat', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 0 },
    { t: 'section', title: 'What should I do?' },
    {
      t: 'rows',
      title: 'SEND',
      items: [
        {
          icon: 'mail',
          title: 'Schedule an email',
          sub: 'One email to one person, sent at the time you pick, exactly as you read it.',
          chevron: false,
          open: 'sheet:automationsNewEmail'
        }
      ]
    },
    {
      t: 'rows',
      title: 'SHARE',
      items: [
        {
          icon: 'megaphone',
          title: 'Schedule a social media post',
          sub: 'A reminder at post time with your words ready to copy, then you mark it posted.',
          chevron: false,
          open: 'sheet:automationsNewPost'
        }
      ]
    },
    {
      t: 'rows',
      title: 'CUSTOMERS',
      items: [
        {
          icon: 'user-check',
          title: 'Schedule a follow-up with someone',
          sub: 'A follow-up on your calendar, and a reminder at the time. I can draft the email for you then.',
          chevron: false,
          open: 'sheet:automationsNewFollow'
        }
      ]
    },
    {
      t: 'rows',
      title: 'MONEY',
      items: [
        {
          icon: 'receipt',
          title: 'Schedule a payment reminder',
          sub: 'A polite reminder about one unpaid invoice. A repeat stops by itself once it is paid.',
          chevron: false,
          open: 'sheet:automationsNewRemind'
        },
        {
          icon: 'repeat',
          title: 'Schedule a repeating invoice',
          sub: 'The same invoice raised for a customer at the time you pick, every week or month.',
          chevron: false,
          open: 'sheet:automationsNewInvoice'
        }
      ]
    },
    {
      t: 'rows',
      title: 'REPORTS',
      items: [
        {
          icon: 'file-text',
          title: 'Schedule a report',
          sub: 'Your sales, funds due, customers or the full summary, emailed to you with the PDF.',
          chevron: false,
          open: 'sheet:automationsNewReport'
        },
        {
          icon: 'sun',
          title: 'Schedule the morning brief',
          sub: 'What needs you today and what is coming up, emailed first thing.',
          chevron: false,
          open: 'sheet:automationsNewBrief'
        }
      ]
    }
  ],
  actions: [
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewReport' }
  ]
});
BB.sheet('automationsNewEmail', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 1 },
    { t: 'section', title: 'Schedule an email' },
    { t: 'field', label: 'Who it\'s for', kind: 'select', value: 'A customer', open: 'sheet:automationsPickWho' },
    {
      t: 'field',
      label: 'The customer',
      kind: 'select',
      value: 'Oak & Co',
      open: 'sheet:automationsPickCustomer'
    },
    { t: 'field', label: 'Subject', value: 'Your January order' },
    {
      t: 'field',
      label: 'The message',
      kind: 'area',
      value: 'Hi Oak & Co, shall I put you down for the same afternoon tea cakes in January? Rajesh'
    },
    { t: 'section', title: 'HOW IT WILL LOOK' },
    {
      t: 'card',
      icon: 'mail',
      title: 'To Oak & Co (orders@oakandco.co.uk)',
      text: 'Your January order\n\nHi Oak & Co, shall I put you down for the same afternoon tea cakes in January? Rajesh'
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewWhenOnceEmail' }
  ]
});
BB.sheet('automationsNewPost', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 1 },
    { t: 'section', title: 'Schedule a social media post' },
    {
      t: 'field',
      label: 'A post from your week\'s plan',
      kind: 'select',
      value: 'Write a new one',
      open: 'sheet:automationsPickPost'
    },
    { t: 'field', label: 'Where', kind: 'select', value: 'LinkedIn', open: 'sheet:automationsPickWhere' },
    {
      t: 'field',
      label: 'Header',
      value: 'New year, new cakes',
      hint: 'The first line people see. You can leave it out.'
    },
    { t: 'field', label: 'The post', kind: 'area', value: 'Our January afternoon tea box is ready to order.' },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'At the time, I\'ll send you the words to post, and you mark it posted.'
    },
    { t: 'section', title: 'HOW IT WILL LOOK' },
    { t: 'text', muted: true, text: 'Fill in the details and I\'ll show you exactly how it will go.' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewWhenOncePost' }
  ]
});
BB.sheet('automationsNewFollow', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 1 },
    { t: 'section', title: 'Schedule a follow-up with someone' },
    { t: 'segmented', items: ['A lead', 'A customer'], sel: 1 },
    {
      t: 'field',
      label: 'The customer',
      kind: 'select',
      value: 'Green Leaf Cafe',
      open: 'sheet:automationsPickCustomer'
    },
    {
      t: 'field',
      label: 'A note for yourself',
      value: '',
      placeholder: 'Like “Ask about the second order”.',
      hint: 'Like “Ask about the second order”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Draft the email for me at the time', toggle: true, on: true }
      ]
    },
    { t: 'section', title: 'HOW IT WILL LOOK' },
    { t: 'text', muted: true, text: 'Fill in the details and I\'ll show you exactly how it will go.' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewWhenOnceFollow' }
  ]
});
BB.sheet('automationsNewRemind', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 1 },
    { t: 'section', title: 'Schedule a payment reminder' },
    {
      t: 'field',
      label: 'Which invoice',
      kind: 'select',
      value: 'Patel Homes, £420, 9 days late',
      open: 'sheet:automationsPickInvoice'
    },
    { t: 'text', muted: true, text: 'How it sounds' },
    { t: 'segmented', items: ['Gentle', 'Firm'], sel: 0 },
    { t: 'note', tone: 'info', icon: 'info', text: 'It stops by itself once they\'ve paid.' },
    { t: 'section', title: 'HOW IT WILL LOOK' },
    {
      t: 'card',
      icon: 'mail',
      title: 'To Patel Homes (accounts@patelhomes.co.uk)',
      text: 'A gentle reminder that INV-0001 for £420 is 9 days late.'
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewWhenRepeatRemind' }
  ]
});
BB.sheet('automationsNewInvoice', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 1 },
    { t: 'section', title: 'Schedule a repeating invoice' },
    {
      t: 'field',
      label: 'The customer',
      kind: 'select',
      value: 'Green Leaf Cafe',
      open: 'sheet:automationsPickCustomer'
    },
    { t: 'text', text: 'What it\'s for' },
    { t: 'field', label: 'What it\'s for', value: 'Afternoon tea cakes, monthly' },
    { t: 'field', label: 'How many', value: '1' },
    { t: 'field', label: 'Price each', kind: 'money', value: '£180' },
    { t: 'field', label: 'Tax %', value: '20' },
    { t: 'button', label: 'Remove this line', style: 'quiet', icon: 'x', open: 'toast:Remove this line' },
    { t: 'button', label: 'Add a line', style: 'secondary', icon: 'plus', open: 'toast:Add a line' },
    { t: 'field', label: 'Days they get to pay', value: '14', hint: 'Counted from the day each one is raised.' },
    { t: 'field', label: 'A note on the invoice', value: '', hint: 'You can leave it out.' },
    {
      t: 'rows',
      items: [
        { title: 'Mark each one as sent as soon as it\'s raised', toggle: true, on: false }
      ]
    },
    { t: 'section', title: 'HOW IT WILL LOOK' },
    { t: 'text', muted: true, text: 'Fill in the details and I\'ll show you exactly how it will go.' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewWhenRepeatInvoice' }
  ]
});
BB.sheet('automationsNewReport', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 1 },
    { t: 'section', title: 'Schedule a report' },
    {
      t: 'field',
      label: 'Which report',
      kind: 'select',
      value: 'Sales report',
      open: 'sheet:automationsPickReport'
    },
    {
      t: 'field',
      label: 'Each one covers',
      kind: 'select',
      value: 'The last week',
      open: 'sheet:automationsPickPeriod'
    },
    { t: 'section', title: 'HOW IT WILL LOOK' },
    { t: 'text', text: 'Reaches: rajesh@brightbakes.co.uk' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewWhenRepeatReport' }
  ]
});
BB.sheet('automationsNewBrief', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 1 },
    { t: 'section', title: 'Schedule the morning brief' },
    { t: 'note', tone: 'info', icon: 'info', text: 'There\'s nothing to fill in. Here\'s what it covers.' },
    { t: 'section', title: 'HOW IT WILL LOOK' },
    { t: 'text', text: 'What needs you today and what is coming up, emailed first thing.' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Next', style: 'primary', open: 'sheet:automationsNewWhenRepeatBrief' }
  ]
});
BB.sheet('automationsNewWhenOnceEmail', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'buttons',
      items: [
        { label: 'Tomorrow morning', style: 'primary', open: 'toast:Tomorrow morning' },
        { label: 'Next Monday 9:00', style: 'secondary', open: 'toast:Next Monday 9:00' }
      ]
    },
    {
      t: 'field',
      label: 'When',
      value: 'tomorrow at 9am',
      placeholder: 'tomorrow at 6pm',
      hint: 'In your own words, like “tomorrow at 6pm”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: false }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Email Oak & Co' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    { t: 'text', text: 'Wed 23 Dec at 9:00' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled for tomorrow at 9:00: Email Oak & Co.'
    }
  ]
});
BB.sheet('automationsNewWhenOncePost', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'buttons',
      items: [
        { label: 'Tomorrow morning', style: 'primary', open: 'toast:Tomorrow morning' },
        { label: 'Next Monday 9:00', style: 'secondary', open: 'toast:Next Monday 9:00' }
      ]
    },
    {
      t: 'field',
      label: 'When',
      value: 'tomorrow at 9am',
      placeholder: 'tomorrow at 6pm',
      hint: 'In your own words, like “tomorrow at 6pm”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: false }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'New year, new cakes' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    { t: 'text', text: 'Wed 23 Dec at 9:00' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled for tomorrow at 9:00: New year, new cakes.'
    }
  ]
});
BB.sheet('automationsNewWhenOnceFollow', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'buttons',
      items: [
        { label: 'Tomorrow morning', style: 'primary', open: 'toast:Tomorrow morning' },
        { label: 'Next Monday 9:00', style: 'secondary', open: 'toast:Next Monday 9:00' }
      ]
    },
    {
      t: 'field',
      label: 'When',
      value: 'tomorrow at 9am',
      placeholder: 'tomorrow at 6pm',
      hint: 'In your own words, like “tomorrow at 6pm”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: false }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Follow up with Green Leaf Cafe' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    { t: 'text', text: 'Wed 23 Dec at 9:00' }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled for tomorrow at 9:00: Follow up with Green Leaf Cafe.'
    }
  ]
});
BB.sheet('automationsNewWhenRepeatRemind', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'buttons',
      items: [
        { label: 'Tomorrow morning', style: 'secondary', open: 'toast:Tomorrow morning' },
        { label: 'Next Monday 9:00', style: 'primary', open: 'toast:Next Monday 9:00' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Every 7 days until paid', style: 'secondary', open: 'toast:Every 7 days until paid' },
        { label: 'Repeat', style: 'secondary', icon: 'repeat', open: 'sheet:automationsNewRepeatRemind' }
      ]
    },
    {
      t: 'field',
      label: 'When',
      value: 'every Monday at 9',
      placeholder: 'every Monday at 9',
      hint: 'In your own words, like “tomorrow at 6pm” or “every Monday at 9”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Payment reminder to Patel Homes' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled every Monday at 9:00: Payment reminder to Patel Homes.'
    }
  ]
});
BB.sheet('automationsNewRepeatRemind', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    { t: 'button', label: 'Type it instead', style: 'secondary', open: 'close' },
    {
      t: 'field',
      label: 'Repeats',
      kind: 'select',
      value: 'Weekly',
      open: 'popup:automationsNewRepeatRemindRepeatsMenu'
    },
    { t: 'field', label: 'At', kind: 'select', value: '09:00', open: 'toast:09:00' },
    { t: 'kv', items: [['Every', '1 week']] },
    {
      t: 'buttons',
      items: [
        { label: 'Less often', style: 'secondary', icon: 'minus', open: 'toast:2 weeks' },
        { label: 'More often', style: 'secondary', icon: 'plus', open: 'toast:1 week' }
      ]
    },
    { t: 'text', muted: true, text: 'On these days' },
    { t: 'chips', items: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], sel: 0 },
    { t: 'text', muted: true, text: 'Skip these dates' },
    {
      t: 'rows',
      items: [
        {
          icon: 'calendar-x',
          title: 'Mon 28 Dec',
          sub: 'Stop skipping Mon 28 Dec',
          open: 'toast:Stop skipping Mon 28 Dec'
        }
      ]
    },
    { t: 'button', label: 'Add a date to skip', style: 'quiet', icon: 'plus', open: 'toast:Add a date to skip' },
    {
      t: 'field',
      label: 'Ends',
      kind: 'select',
      value: 'No end',
      open: 'popup:automationsNewRepeatRemindEndsMenu'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Runs at this time where you are, and keeps it when the clocks change. I\'ll show the exact next run once it is set.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Payment reminder to Patel Homes' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled every Monday at 9:00: Payment reminder to Patel Homes.'
    }
  ]
});
BB.popup('automationsNewRepeatRemindEndsMenu', {
  items: [
    { label: 'No end', check: true },
    { label: 'On a date', check: false },
    { label: 'After a number of runs', check: false }
  ]
});
BB.popup('automationsNewRepeatRemindRepeatsMenu', {
  items: [
    { label: 'Daily', check: false },
    { label: 'Every weekday', check: false },
    { label: 'Weekly', check: true },
    { label: 'Monthly', check: false }
  ]
});
BB.sheet('automationsNewWhenRepeatInvoice', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'buttons',
      items: [
        { label: 'Tomorrow morning', style: 'secondary', open: 'toast:Tomorrow morning' },
        { label: 'Next Monday 9:00', style: 'primary', open: 'toast:Next Monday 9:00' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Every weekday 8:00', style: 'secondary', open: 'toast:Every weekday 8:00' },
        { label: 'Repeat', style: 'secondary', icon: 'repeat', open: 'sheet:automationsNewRepeatInvoice' }
      ]
    },
    {
      t: 'field',
      label: 'When',
      value: 'every Monday at 9',
      placeholder: 'every Monday at 9',
      hint: 'In your own words, like “tomorrow at 6pm” or “every Monday at 9”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Afternoon tea cakes for Green Leaf Cafe' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled every Monday at 9:00: Afternoon tea cakes for Green Leaf Cafe.'
    }
  ]
});
BB.sheet('automationsNewRepeatInvoice', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    { t: 'button', label: 'Type it instead', style: 'secondary', open: 'close' },
    {
      t: 'field',
      label: 'Repeats',
      kind: 'select',
      value: 'Weekly',
      open: 'popup:automationsNewRepeatInvoiceRepeatsMenu'
    },
    { t: 'field', label: 'At', kind: 'select', value: '09:00', open: 'toast:09:00' },
    { t: 'kv', items: [['Every', '1 week']] },
    {
      t: 'buttons',
      items: [
        { label: 'Less often', style: 'secondary', icon: 'minus', open: 'toast:2 weeks' },
        { label: 'More often', style: 'secondary', icon: 'plus', open: 'toast:1 week' }
      ]
    },
    { t: 'text', muted: true, text: 'On these days' },
    { t: 'chips', items: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], sel: 0 },
    { t: 'text', muted: true, text: 'Skip these dates' },
    {
      t: 'rows',
      items: [
        {
          icon: 'calendar-x',
          title: 'Mon 28 Dec',
          sub: 'Stop skipping Mon 28 Dec',
          open: 'toast:Stop skipping Mon 28 Dec'
        }
      ]
    },
    { t: 'button', label: 'Add a date to skip', style: 'quiet', icon: 'plus', open: 'toast:Add a date to skip' },
    {
      t: 'field',
      label: 'Ends',
      kind: 'select',
      value: 'No end',
      open: 'popup:automationsNewRepeatInvoiceEndsMenu'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Runs at this time where you are, and keeps it when the clocks change. I\'ll show the exact next run once it is set.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Afternoon tea cakes for Green Leaf Cafe' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled every Monday at 9:00: Afternoon tea cakes for Green Leaf Cafe.'
    }
  ]
});
BB.popup('automationsNewRepeatInvoiceEndsMenu', {
  items: [
    { label: 'No end', check: true },
    { label: 'On a date', check: false },
    { label: 'After a number of runs', check: false }
  ]
});
BB.popup('automationsNewRepeatInvoiceRepeatsMenu', {
  items: [
    { label: 'Daily', check: false },
    { label: 'Every weekday', check: false },
    { label: 'Weekly', check: true },
    { label: 'Monthly', check: false }
  ]
});
BB.sheet('automationsNewWhenRepeatReport', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'buttons',
      items: [
        { label: 'Tomorrow morning', style: 'secondary', open: 'toast:Tomorrow morning' },
        { label: 'Next Monday 9:00', style: 'primary', open: 'toast:Next Monday 9:00' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Every weekday 8:00', style: 'secondary', open: 'toast:Every weekday 8:00' },
        { label: 'Repeat', style: 'secondary', icon: 'repeat', open: 'sheet:automationsNewRepeatReport' }
      ]
    },
    {
      t: 'field',
      label: 'When',
      value: 'every Monday at 9',
      placeholder: 'every Monday at 9',
      hint: 'In your own words, like “tomorrow at 6pm” or “every Monday at 9”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Sales report' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Schedule it', style: 'primary', open: 'close+toast:Scheduled every Monday at 9:00: Sales report.' }
  ]
});
BB.sheet('automationsNewRepeatReport', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    { t: 'button', label: 'Type it instead', style: 'secondary', open: 'close' },
    {
      t: 'field',
      label: 'Repeats',
      kind: 'select',
      value: 'Weekly',
      open: 'popup:automationsNewRepeatReportRepeatsMenu'
    },
    { t: 'field', label: 'At', kind: 'select', value: '09:00', open: 'toast:09:00' },
    { t: 'kv', items: [['Every', '1 week']] },
    {
      t: 'buttons',
      items: [
        { label: 'Less often', style: 'secondary', icon: 'minus', open: 'toast:2 weeks' },
        { label: 'More often', style: 'secondary', icon: 'plus', open: 'toast:1 week' }
      ]
    },
    { t: 'text', muted: true, text: 'On these days' },
    { t: 'chips', items: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], sel: 0 },
    { t: 'text', muted: true, text: 'Skip these dates' },
    {
      t: 'rows',
      items: [
        {
          icon: 'calendar-x',
          title: 'Mon 28 Dec',
          sub: 'Stop skipping Mon 28 Dec',
          open: 'toast:Stop skipping Mon 28 Dec'
        }
      ]
    },
    { t: 'button', label: 'Add a date to skip', style: 'quiet', icon: 'plus', open: 'toast:Add a date to skip' },
    {
      t: 'field',
      label: 'Ends',
      kind: 'select',
      value: 'No end',
      open: 'popup:automationsNewRepeatReportEndsMenu'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Runs at this time where you are, and keeps it when the clocks change. I\'ll show the exact next run once it is set.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Sales report' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    { label: 'Schedule it', style: 'primary', open: 'close+toast:Scheduled every Monday at 9:00: Sales report.' }
  ]
});
BB.popup('automationsNewRepeatReportEndsMenu', {
  items: [
    { label: 'No end', check: true },
    { label: 'On a date', check: false },
    { label: 'After a number of runs', check: false }
  ]
});
BB.popup('automationsNewRepeatReportRepeatsMenu', {
  items: [
    { label: 'Daily', check: false },
    { label: 'Every weekday', check: false },
    { label: 'Weekly', check: true },
    { label: 'Monthly', check: false }
  ]
});
BB.sheet('automationsNewWhenRepeatBrief', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'buttons',
      items: [
        { label: 'Tomorrow morning', style: 'secondary', open: 'toast:Tomorrow morning' },
        { label: 'Next Monday 9:00', style: 'primary', open: 'toast:Next Monday 9:00' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Every weekday 8:00', style: 'secondary', open: 'toast:Every weekday 8:00' },
        { label: 'Repeat', style: 'secondary', icon: 'repeat', open: 'sheet:automationsNewRepeatBrief' }
      ]
    },
    {
      t: 'field',
      label: 'When',
      value: 'every Monday at 9',
      placeholder: 'every Monday at 9',
      hint: 'In your own words, like “tomorrow at 6pm” or “every Monday at 9”.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Morning brief' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled every Monday at 9:00: Morning brief.'
    }
  ]
});
BB.sheet('automationsNewRepeatBrief', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'text', words: ['1. What', '2. Details', '3. When'], at: 2 },
    { t: 'section', title: 'When should it happen?' },
    { t: 'button', label: 'Type it instead', style: 'secondary', open: 'close' },
    {
      t: 'field',
      label: 'Repeats',
      kind: 'select',
      value: 'Weekly',
      open: 'popup:automationsNewRepeatBriefRepeatsMenu'
    },
    { t: 'field', label: 'At', kind: 'select', value: '09:00', open: 'toast:09:00' },
    { t: 'kv', items: [['Every', '1 week']] },
    {
      t: 'buttons',
      items: [
        { label: 'Less often', style: 'secondary', icon: 'minus', open: 'toast:2 weeks' },
        { label: 'More often', style: 'secondary', icon: 'plus', open: 'toast:1 week' }
      ]
    },
    { t: 'text', muted: true, text: 'On these days' },
    { t: 'chips', items: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], sel: 0 },
    { t: 'text', muted: true, text: 'Skip these dates' },
    {
      t: 'rows',
      items: [
        {
          icon: 'calendar-x',
          title: 'Mon 28 Dec',
          sub: 'Stop skipping Mon 28 Dec',
          open: 'toast:Stop skipping Mon 28 Dec'
        }
      ]
    },
    { t: 'button', label: 'Add a date to skip', style: 'quiet', icon: 'plus', open: 'toast:Add a date to skip' },
    {
      t: 'field',
      label: 'Ends',
      kind: 'select',
      value: 'No end',
      open: 'popup:automationsNewRepeatBriefEndsMenu'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Runs at this time where you are, and keeps it when the clocks change. I\'ll show the exact next run once it is set.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Email me 15 minutes before', toggle: true, on: true }
      ]
    },
    { t: 'field', label: 'What to call it', value: 'Morning brief' },
    { t: 'section', title: 'CHECK IT BEFORE I SET IT UP' },
    {
      t: 'rows',
      title: 'The next runs:',
      items: [
        { title: 'Mon 28 Dec at 9:00' },
        { title: 'Mon 4 Jan at 9:00' },
        { title: 'Mon 11 Jan at 9:00' }
      ]
    }
  ],
  actionsRow: 'spread',
  actions: [
    { label: 'Back', style: 'secondary', open: 'close' },
    {
      label: 'Schedule it',
      style: 'primary',
      open: 'close+toast:Scheduled every Monday at 9:00: Morning brief.'
    }
  ]
});
BB.popup('automationsNewRepeatBriefEndsMenu', {
  items: [
    { label: 'No end', check: true },
    { label: 'On a date', check: false },
    { label: 'After a number of runs', check: false }
  ]
});
BB.popup('automationsNewRepeatBriefRepeatsMenu', {
  items: [
    { label: 'Daily', check: false },
    { label: 'Every weekday', check: false },
    { label: 'Weekly', check: true },
    { label: 'Monthly', check: false }
  ]
});
BB.sheet('automationsPickWho', {
  title: 'Who it\'s for',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'A customer', open: 'close' },
        { title: 'A lead', open: 'close' },
        { title: 'Someone on your team', open: 'close' },
        { title: 'Type an address', open: 'close' }
      ]
    }
  ]
});
BB.sheet('automationsPickCustomer', {
  title: 'The customer',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Oak & Co', open: 'close' },
        { title: 'Green Leaf Cafe', open: 'close' },
        { title: 'Patel Homes', open: 'close' }
      ]
    }
  ]
});
BB.sheet('automationsPickPost', {
  title: 'A post from your week\'s plan',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Write a new one', open: 'close' },
        { title: 'LinkedIn: Our January afternoon tea box is ready…', open: 'close' },
        { title: 'Instagram: Behind the scenes at the bakery…', open: 'close' }
      ]
    }
  ]
});
BB.sheet('automationsPickWhere', {
  title: 'Where',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'LinkedIn', open: 'close' },
        { title: 'Instagram', open: 'close' },
        { title: 'Facebook', open: 'close' }
      ]
    }
  ]
});
BB.sheet('automationsPickInvoice', {
  title: 'Which invoice',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Patel Homes, £420, 9 days late', open: 'close' },
        { title: 'Green Leaf Cafe, £180, not due yet', open: 'close' }
      ]
    }
  ]
});
BB.sheet('automationsPickReport', {
  title: 'Which report',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Sales report', open: 'close' },
        { title: 'Executive summary', open: 'close' },
        { title: 'Funds due report', open: 'close' },
        { title: 'Customer report', open: 'close' },
        { title: 'Competitor report', open: 'close' }
      ]
    }
  ]
});
BB.sheet('automationsPickPeriod', {
  title: 'Each one covers',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'The last week', open: 'close' },
        { title: 'The last month', open: 'close' },
        { title: 'The last quarter', open: 'close' }
      ]
    }
  ]
});

/* Reports (lib/features/reports): ReportsScreen phone shelf, report pages, PDFs sheet */
BB.screen('reports', {
  title: 'Reports',
  large: true,
  actions: [
    { icon: 'file-text', label: 'Your report PDFs', open: 'sheet:reportsPdfs' }
  ],
  body: [
    { t: 'intro', text: 'Your business in numbers, from your own invoices, customers and records.' },
    {
      t: 'card',
      icon: 'sun',
      tone: 'brand',
      solid: true,
      title: 'Daily snapshot',
      text: 'Yesterday at a glance: money in and out, your funds due, and what\'s coming up.',
      badge: { label: 'Every plan' },
      chevron: true,
      open: 'screen:reportsSnapshot'
    },
    { t: 'section', title: 'Your reports' },
    {
      t: 'rows',
      items: [
        {
          icon: 'layout-dashboard',
          tone: 'brand',
          title: 'Executive summary',
          sub: 'Sales, funds due and customers on one page, and what to do first.',
          badge: { label: 'PRO' },
          chevron: true,
          open: 'screen:reportsExecutive'
        },
        {
          icon: 'chart-bar',
          tone: 'success',
          title: 'Sales report',
          sub: 'What you invoiced and were paid, and who bought the most.',
          badge: { label: 'PRO' },
          chevron: true,
          open: 'screen:reportsSales'
        },
        {
          icon: 'banknote',
          tone: 'warning',
          title: 'Funds due report',
          sub: 'Funds due: who still has to pay, how much, and how late each one is.',
          badge: { label: 'PRO' },
          chevron: true,
          open: 'screen:reportsOutstanding'
        },
        {
          icon: 'users',
          tone: 'info',
          title: 'Customer report',
          sub: 'New customers, the ones who came back, and the ones gone quiet.',
          badge: { label: 'PRO' },
          chevron: true,
          open: 'screen:reportsCustomers'
        },
        {
          icon: 'calendar-check',
          tone: 'danger',
          title: 'Compliance report',
          sub: 'Every filing date for your company, and what each one is.',
          badge: { label: 'PRO' },
          chevron: true,
          open: 'screen:reportsCompliance'
        }
      ]
    },
    { t: 'section', title: 'On a schedule' },
    { t: 'text', muted: true, text: 'Up to 3 at once on your plan.' },
    {
      t: 'card',
      title: 'Sales report',
      text: 'Every Monday at 9:00',
      buttons: [
        { label: 'Pause', style: 'secondary', flip: { label: 'Start again' } },
        { label: 'Stop it', style: 'quiet', open: 'remove' }
      ]
    },
    { t: 'text', text: 'Everything you have scheduled is also on the Scheduler.' },
    { t: 'button', label: 'Scheduler ›', style: 'link', open: 'screen:automations' }
  ]
});
BB.sheet('reportsPdfs', {
  title: 'Your report PDFs',
  body: [
    {
      t: 'rows',
      items: [
        {
          icon: 'file-text',
          title: 'Sales report, Last 7 days',
          sub: 'Made Dec 21, 2026',
          open: 'toast:Downloaded. Opening it now.'
        },
        {
          icon: 'file-text',
          title: 'Funds due report, Last 30 days',
          sub: 'Made Dec 14, 2026',
          open: 'toast:Downloaded. Opening it now.'
        },
        {
          icon: 'file-text',
          title: 'Executive summary, Last 30 days',
          sub: 'Made Nov 30, 2026',
          open: 'toast:Downloaded. Opening it now.'
        }
      ]
    }
  ]
});
BB.screen('reportsSnapshot', {
  title: 'Daily snapshot',
  large: true,
  body: [
    { t: 'text', muted: true, text: 'Mon 21 Dec' },
    { t: 'text', text: 'Here\'s yesterday at a glance.' },
    { t: 'section', title: 'Yesterday at a glance, Mon 21 Dec' },
    {
      t: 'kv',
      items: [
        ['Money in', '£180'],
        ['Money out', '£64'],
        ['Funds due now', '£600'],
        ['Overdue', '£420 (1 invoice)'],
        ['Due in the next 7 days', '£180 (1 invoice)'],
        ['New customers', '0'],
        ['New leads', '2'],
        ['Quotes waiting for an answer', '1']
      ]
    },
    {
      t: 'rows',
      items: [
        {
          icon: 'mail',
          title: 'Email me the daily snapshot',
          sub: 'It comes in the chat every morning either way.',
          toggle: true,
          on: true
        }
      ]
    }
  ]
});
BB.screen('reportsExecutive', {
  title: 'Executive summary',
  large: true,
  body: [
    {
      t: 'chips',
      items: ['Last 7 days', 'Last 30 days', 'Last 90 days'],
      sel: 1,
      bodies: [
        [
          { t: 'text', muted: true, text: 'The last 7 days' },
          { t: 'text', text: 'A steady month: Green Leaf Cafe\'s monthly order came in, and one invoice is late.' },
          {
            t: 'note',
            tone: 'info',
            icon: 'info',
            text: 'Do this first: Chase Patel Homes for INV-0001, £420, 9 days late.'
          },
          { t: 'section', title: 'The business in the last 7 days' },
          {
            t: 'kv',
            items: [
              ['Invoiced', '£1,140'],
              ['Paid to you', '£720'],
              ['Funds due', '£600'],
              ['Customers', '3'],
              ['Next filing', 'Confirmation statement, 3 Mar 2027']
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Invoiced is up £360 on the 7 days before.' },
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Patel Homes is the only invoice past its date.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 30 days' },
          { t: 'text', text: 'A steady month: Green Leaf Cafe\'s monthly order came in, and one invoice is late.' },
          {
            t: 'note',
            tone: 'info',
            icon: 'info',
            text: 'Do this first: Chase Patel Homes for INV-0001, £420, 9 days late.'
          },
          { t: 'section', title: 'The business in the last 30 days' },
          {
            t: 'kv',
            items: [
              ['Invoiced', '£1,140'],
              ['Paid to you', '£720'],
              ['Funds due', '£600'],
              ['Customers', '3'],
              ['Next filing', 'Confirmation statement, 3 Mar 2027']
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Invoiced is up £360 on the 30 days before.' },
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Patel Homes is the only invoice past its date.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 90 days' },
          { t: 'text', text: 'A steady month: Green Leaf Cafe\'s monthly order came in, and one invoice is late.' },
          {
            t: 'note',
            tone: 'info',
            icon: 'info',
            text: 'Do this first: Chase Patel Homes for INV-0001, £420, 9 days late.'
          },
          { t: 'section', title: 'The business in the last 90 days' },
          {
            t: 'kv',
            items: [
              ['Invoiced', '£1,140'],
              ['Paid to you', '£720'],
              ['Funds due', '£600'],
              ['Customers', '3'],
              ['Next filing', 'Confirmation statement, 3 Mar 2027']
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Invoiced is up £360 on the 90 days before.' },
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Patel Homes is the only invoice past its date.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ]
      ]
    }
  ],
  footer: [
    {
      label: 'Make it a PDF',
      style: 'primary',
      icon: 'file-text',
      open: 'toast:Your PDF is ready, and it is in Documents too.'
    },
    { round: true, tooltip: 'Send it to me every Monday', style: 'secondary', icon: 'send-horizontal', open: 'chat' },
    { round: true, tooltip: 'Another report', style: 'secondary', icon: 'layout-grid', open: 'back' }
  ]
});
BB.screen('reportsSales', {
  title: 'Sales report',
  large: true,
  body: [
    {
      t: 'chips',
      items: ['Last 7 days', 'Last 30 days', 'Last 90 days'],
      sel: 1,
      bodies: [
        [
          { t: 'text', muted: true, text: 'The last 7 days' },
          { t: 'section', title: 'Sales in the last 7 days' },
          {
            t: 'kv',
            items: [
              ['Invoiced', '£1,140 (up from £780)'],
              ['Invoices sent', '5'],
              ['Paid to you', '£720 (up from £540)'],
              ['Quoted', '£360'],
              ['Deals won', '1'],
              ['Deals lost', '0']
            ]
          },
          { t: 'section', title: 'Top customers' },
          {
            t: 'rows',
            items: [
              { title: 'Green Leaf Cafe', value: '£540' },
              { title: 'Patel Homes', value: '£420' },
              { title: 'Oak & Co', value: '£180' }
            ]
          },
          { t: 'section', title: 'What sold most' },
          {
            t: 'rows',
            items: [
              { title: 'Afternoon tea cakes, monthly', value: '£900' },
              { title: 'Celebration cake', value: '£240' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Green Leaf Cafe bought the most.' },
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Paid to you is up a third.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 30 days' },
          { t: 'section', title: 'Sales in the last 30 days' },
          {
            t: 'kv',
            items: [
              ['Invoiced', '£1,140 (up from £780)'],
              ['Invoices sent', '5'],
              ['Paid to you', '£720 (up from £540)'],
              ['Quoted', '£360'],
              ['Deals won', '1'],
              ['Deals lost', '0']
            ]
          },
          { t: 'section', title: 'Top customers' },
          {
            t: 'rows',
            items: [
              { title: 'Green Leaf Cafe', value: '£540' },
              { title: 'Patel Homes', value: '£420' },
              { title: 'Oak & Co', value: '£180' }
            ]
          },
          { t: 'section', title: 'What sold most' },
          {
            t: 'rows',
            items: [
              { title: 'Afternoon tea cakes, monthly', value: '£900' },
              { title: 'Celebration cake', value: '£240' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Green Leaf Cafe bought the most.' },
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Paid to you is up a third.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 90 days' },
          { t: 'section', title: 'Sales in the last 90 days' },
          {
            t: 'kv',
            items: [
              ['Invoiced', '£1,140 (up from £780)'],
              ['Invoices sent', '5'],
              ['Paid to you', '£720 (up from £540)'],
              ['Quoted', '£360'],
              ['Deals won', '1'],
              ['Deals lost', '0']
            ]
          },
          { t: 'section', title: 'Top customers' },
          {
            t: 'rows',
            items: [
              { title: 'Green Leaf Cafe', value: '£540' },
              { title: 'Patel Homes', value: '£420' },
              { title: 'Oak & Co', value: '£180' }
            ]
          },
          { t: 'section', title: 'What sold most' },
          {
            t: 'rows',
            items: [
              { title: 'Afternoon tea cakes, monthly', value: '£900' },
              { title: 'Celebration cake', value: '£240' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Green Leaf Cafe bought the most.' },
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Paid to you is up a third.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ]
      ]
    }
  ],
  footer: [
    {
      label: 'Make it a PDF',
      style: 'primary',
      icon: 'file-text',
      open: 'toast:Your PDF is ready, and it is in Documents too.'
    },
    { round: true, tooltip: 'Send it to me every Monday', style: 'secondary', icon: 'send-horizontal', open: 'chat' },
    { round: true, tooltip: 'Another report', style: 'secondary', icon: 'layout-grid', open: 'back' }
  ]
});
BB.screen('reportsOutstanding', {
  title: 'Funds due report',
  large: true,
  body: [
    {
      t: 'chips',
      items: ['Last 7 days', 'Last 30 days', 'Last 90 days'],
      sel: 1,
      bodies: [
        [
          { t: 'text', muted: true, text: 'The last 7 days' },
          { t: 'section', title: 'Funds due, by how late' },
          {
            t: 'rows',
            items: [
              { title: 'Not due yet', sub: '1 invoice', value: '£180' },
              { title: '1 to 7 days late', sub: '1 invoice', value: '£420' }
            ]
          },
          { t: 'section', title: 'Who still has to pay' },
          {
            t: 'rows',
            items: [
              {
                title: 'Patel Homes',
                sub: 'Oldest: INV-0001, 9 days late',
                value: '£420',
                badge: { label: '9 days late', tone: 'danger' }
              },
              { title: 'Green Leaf Cafe', sub: 'Oldest: not due yet', value: '£180' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'One invoice is late: Patel Homes, £420.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 30 days' },
          { t: 'section', title: 'Funds due, by how late' },
          {
            t: 'rows',
            items: [
              { title: 'Not due yet', sub: '1 invoice', value: '£180' },
              { title: '1 to 30 days late', sub: '1 invoice', value: '£420' }
            ]
          },
          { t: 'section', title: 'Who still has to pay' },
          {
            t: 'rows',
            items: [
              {
                title: 'Patel Homes',
                sub: 'Oldest: INV-0001, 9 days late',
                value: '£420',
                badge: { label: '9 days late', tone: 'danger' }
              },
              { title: 'Green Leaf Cafe', sub: 'Oldest: not due yet', value: '£180' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'One invoice is late: Patel Homes, £420.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 90 days' },
          { t: 'section', title: 'Funds due, by how late' },
          {
            t: 'rows',
            items: [
              { title: 'Not due yet', sub: '1 invoice', value: '£180' },
              { title: '1 to 90 days late', sub: '1 invoice', value: '£420' }
            ]
          },
          { t: 'section', title: 'Who still has to pay' },
          {
            t: 'rows',
            items: [
              {
                title: 'Patel Homes',
                sub: 'Oldest: INV-0001, 9 days late',
                value: '£420',
                badge: { label: '9 days late', tone: 'danger' }
              },
              { title: 'Green Leaf Cafe', sub: 'Oldest: not due yet', value: '£180' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'One invoice is late: Patel Homes, £420.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ]
      ]
    }
  ],
  footer: [
    {
      label: 'Make it a PDF',
      style: 'primary',
      icon: 'file-text',
      open: 'toast:Your PDF is ready, and it is in Documents too.'
    },
    { round: true, tooltip: 'Send it to me every Monday', style: 'secondary', icon: 'send-horizontal', open: 'chat' },
    { round: true, tooltip: 'Another report', style: 'secondary', icon: 'layout-grid', open: 'back' }
  ]
});
BB.screen('reportsCustomers', {
  title: 'Customer report',
  large: true,
  body: [
    {
      t: 'chips',
      items: ['Last 7 days', 'Last 30 days', 'Last 90 days'],
      sel: 1,
      bodies: [
        [
          { t: 'text', muted: true, text: 'The last 7 days' },
          { t: 'section', title: 'Customers in the last 7 days' },
          {
            t: 'kv',
            items: [
              ['Customers in all', '3'],
              ['Bought again', '2'],
              ['Bought for the first time', '1'],
              ['Found online', '1'],
              ['New leads', '4'],
              ['Leads that became customers', '1']
            ]
          },
          { t: 'section', title: 'Your best customers this period' },
          {
            t: 'rows',
            items: [
              { title: 'Green Leaf Cafe', value: '£540' },
              { title: 'Patel Homes', value: '£420' }
            ]
          },
          { t: 'section', title: 'Gone quiet' },
          {
            t: 'rows',
            items: [
              { title: 'Oak & Co', value: '41 days ago' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Oak & Co has not bought for over a month.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 30 days' },
          { t: 'section', title: 'Customers in the last 30 days' },
          {
            t: 'kv',
            items: [
              ['Customers in all', '3'],
              ['Bought again', '2'],
              ['Bought for the first time', '1'],
              ['Found online', '1'],
              ['New leads', '4'],
              ['Leads that became customers', '1']
            ]
          },
          { t: 'section', title: 'Your best customers this period' },
          {
            t: 'rows',
            items: [
              { title: 'Green Leaf Cafe', value: '£540' },
              { title: 'Patel Homes', value: '£420' }
            ]
          },
          { t: 'section', title: 'Gone quiet' },
          {
            t: 'rows',
            items: [
              { title: 'Oak & Co', value: '41 days ago' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Oak & Co has not bought for over a month.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ],
        [
          { t: 'text', muted: true, text: 'The last 90 days' },
          { t: 'section', title: 'Customers in the last 90 days' },
          {
            t: 'kv',
            items: [
              ['Customers in all', '3'],
              ['Bought again', '2'],
              ['Bought for the first time', '1'],
              ['Found online', '1'],
              ['New leads', '4'],
              ['Leads that became customers', '1']
            ]
          },
          { t: 'section', title: 'Your best customers this period' },
          {
            t: 'rows',
            items: [
              { title: 'Green Leaf Cafe', value: '£540' },
              { title: 'Patel Homes', value: '£420' }
            ]
          },
          { t: 'section', title: 'Gone quiet' },
          {
            t: 'rows',
            items: [
              { title: 'Oak & Co', value: '41 days ago' }
            ]
          },
          /* _WhatChanged: the label, brand chevron lines, then the small line, in one card. */
          { t: 'card', title: 'What changed', body: [
              { t: 'text', icon: 'chevron-right', tone: 'brand', text: 'Oak & Co has not bought for over a month.' },
              { t: 'text', small: true, text: 'Read from your own numbers above.' }
          ] }
        ]
      ]
    }
  ],
  footer: [
    {
      label: 'Make it a PDF',
      style: 'primary',
      icon: 'file-text',
      open: 'toast:Your PDF is ready, and it is in Documents too.'
    },
    { round: true, tooltip: 'Send it to me every Monday', style: 'secondary', icon: 'send-horizontal', open: 'chat' },
    { round: true, tooltip: 'Another report', style: 'secondary', icon: 'layout-grid', open: 'back' }
  ]
});
BB.screen('reportsCompliance', {
  title: 'Compliance report',
  large: true,
  body: [
    { t: 'text', muted: true, text: 'Every date on your calendar' },
    { t: 'section', title: 'Filing dates' },
    {
      t: 'rows',
      items: [
        {
          icon: 'calendar-check',
          title: 'Confirmation statement',
          sub: 'Due 17 Mar 2027 · in 85 days',
          badge: { label: 'Coming up', tone: 'info' }
        },
        {
          icon: 'calendar-check',
          title: 'First accounts to Companies House',
          sub: 'Due 3 Dec 2027',
          badge: { label: 'Coming up', tone: 'info' }
        },
        {
          icon: 'calendar-check',
          title: 'Corporation Tax return',
          sub: 'Due 31 Mar 2027',
          badge: { label: 'Coming up', tone: 'info' }
        }
      ]
    },
    {
      t: 'card',
      icon: 'calendar-check',
      title: 'Your VAT dates are missing',
      text: 'Tell me in the chat which months your VAT quarters end in - for example, “my quarters end in March, June, September and December” - and your VAT Return dates appear here.',
      buttons: [
        { label: 'Ask in the chat', style: 'secondary', open: 'chat' }
      ]
    }
  ]
});

/* Available apps and My apps (lib/features/integration): IntegrationScreen, MyAppsScreen, AppDetailScreen, PartnerDetailScreen */
/* Grid (the default) and List are two states of the same page: the header icon swaps them in place. */
(function () {
  var D = {
    title: 'Available apps',
    large: true,
    actions: [
      { icon: 'layout-list', label: 'List view', open: 'replace:integrationList' }
    ],
    body: [
      {
        t: 'intro',
        text: 'Every app and tool, A to Z. Filter by shelf, or search by name. Calendly, Gmail, Google Calendar, Google Meet, LinkedIn, Microsoft Outlook, Slack, Xero and Zoom are ready to install and the rest are upcoming. Tools from our partners open on their own site.'
      },
      { t: 'search', placeholder: 'Search apps' },
      {
        t: 'chips',
        items: [
          'All 18',
          'Accounting 3',
          'Business suite 1',
          'Communication 1',
          'Email & Calendar 3',
          'Marketing 3',
          'Meetings 4',
          'Shops 1',
          'Signing 2'
        ],
        sel: 0,
        bodies: [
          [
            { t: 'section', title: 'C' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'calendar-clock',
                  title: 'Calendly',
                  text: 'Meetings',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppCalendly'
                }
              ]
            },
            { t: 'section', title: 'F' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'thumbs-up',
                  title: 'Facebook',
                  text: 'Marketing',
                  badge: { label: 'Upcoming', tone: 'neutral' },
                  open: 'screen:integrationAppFacebook'
                }
              ]
            },
            { t: 'section', title: 'G' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'mail',
                  title: 'Gmail',
                  text: 'Email & Calendar',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppGmail'
                },
                {
                  icon: 'calendar-days',
                  title: 'Google Calendar',
                  text: 'Email & Calendar',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppGoogleCalendar'
                },
                { icon: 'video', title: 'Google Meet', text: 'Meetings', open: 'screen:integrationAppGoogleMeet' }
              ]
            },
            { t: 'section', title: 'I' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'camera',
                  title: 'Instagram',
                  text: 'Marketing',
                  badge: { label: 'Upcoming', tone: 'neutral' },
                  open: 'screen:integrationAppInstagram'
                }
              ]
            },
            { t: 'section', title: 'L' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                { icon: 'briefcase-business', title: 'LinkedIn', text: 'Marketing', open: 'screen:integrationAppLinkedin' }
              ]
            },
            { t: 'section', title: 'M' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                { icon: 'mail', title: 'Microsoft Outlook', text: 'Email & Calendar', open: 'screen:integrationAppOutlook' }
              ]
            },
            { t: 'section', title: 'Q' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'book',
                  title: 'QuickBooks Online',
                  text: 'Accounting',
                  badge: { label: 'Upcoming', tone: 'neutral' },
                  open: 'screen:integrationAppQuickbooks'
                }
              ]
            },
            { t: 'section', title: 'S' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'shopping-bag',
                  title: 'Shopify',
                  text: 'Shops',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerShopify'
                },
                {
                  icon: 'signature',
                  title: 'Signable',
                  text: 'Signing',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerSignable'
                },
                {
                  icon: 'tag',
                  title: 'Slack',
                  text: 'Communication',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppSlack'
                }
              ]
            },
            { t: 'section', title: 'X' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'book',
                  title: 'Xero',
                  text: 'Accounting',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppXero'
                }
              ]
            },
            { t: 'section', title: 'Z' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'layout-grid',
                  title: 'Zoho',
                  text: 'Business suite',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZoho'
                },
                {
                  icon: 'receipt',
                  title: 'Zoho Expense',
                  text: 'Accounting',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZohoExpense'
                },
                {
                  icon: 'video',
                  title: 'Zoho Meeting',
                  text: 'Meetings',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZohoMeeting'
                },
                {
                  icon: 'signature',
                  title: 'Zoho Sign',
                  text: 'Signing',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZohoSign'
                },
                { icon: 'video', title: 'Zoom', text: 'Meetings', open: 'screen:integrationAppZoom' }
              ]
            }
          ],
          [
            { t: 'section', title: 'Q' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'book',
                  title: 'QuickBooks Online',
                  text: 'Accounting',
                  badge: { label: 'Upcoming', tone: 'neutral' },
                  open: 'screen:integrationAppQuickbooks'
                }
              ]
            },
            { t: 'section', title: 'X' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'book',
                  title: 'Xero',
                  text: 'Accounting',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppXero'
                }
              ]
            },
            { t: 'section', title: 'Z' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'receipt',
                  title: 'Zoho Expense',
                  text: 'Accounting',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZohoExpense'
                }
              ]
            }
          ],
          [
            { t: 'section', title: 'Z' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'layout-grid',
                  title: 'Zoho',
                  text: 'Business suite',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZoho'
                }
              ]
            }
          ],
          [
            { t: 'section', title: 'S' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'tag',
                  title: 'Slack',
                  text: 'Communication',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppSlack'
                }
              ]
            }
          ],
          [
            { t: 'section', title: 'G' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'mail',
                  title: 'Gmail',
                  text: 'Email & Calendar',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppGmail'
                },
                {
                  icon: 'calendar-days',
                  title: 'Google Calendar',
                  text: 'Email & Calendar',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppGoogleCalendar'
                }
              ]
            },
            { t: 'section', title: 'M' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                { icon: 'mail', title: 'Microsoft Outlook', text: 'Email & Calendar', open: 'screen:integrationAppOutlook' }
              ]
            }
          ],
          [
            { t: 'section', title: 'F' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'thumbs-up',
                  title: 'Facebook',
                  text: 'Marketing',
                  badge: { label: 'Upcoming', tone: 'neutral' },
                  open: 'screen:integrationAppFacebook'
                }
              ]
            },
            { t: 'section', title: 'I' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'camera',
                  title: 'Instagram',
                  text: 'Marketing',
                  badge: { label: 'Upcoming', tone: 'neutral' },
                  open: 'screen:integrationAppInstagram'
                }
              ]
            },
            { t: 'section', title: 'L' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                { icon: 'briefcase-business', title: 'LinkedIn', text: 'Marketing', open: 'screen:integrationAppLinkedin' }
              ]
            }
          ],
          [
            { t: 'section', title: 'C' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'calendar-clock',
                  title: 'Calendly',
                  text: 'Meetings',
                  badge: { label: 'Connected', tone: 'success' },
                  open: 'screen:integrationAppCalendly'
                }
              ]
            },
            { t: 'section', title: 'G' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                { icon: 'video', title: 'Google Meet', text: 'Meetings', open: 'screen:integrationAppGoogleMeet' }
              ]
            },
            { t: 'section', title: 'Z' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'video',
                  title: 'Zoho Meeting',
                  text: 'Meetings',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZohoMeeting'
                },
                { icon: 'video', title: 'Zoom', text: 'Meetings', open: 'screen:integrationAppZoom' }
              ]
            }
          ],
          [
            { t: 'section', title: 'S' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'shopping-bag',
                  title: 'Shopify',
                  text: 'Shops',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerShopify'
                }
              ]
            }
          ],
          [
            { t: 'section', title: 'S' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'signature',
                  title: 'Signable',
                  text: 'Signing',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerSignable'
                }
              ]
            },
            { t: 'section', title: 'Z' },
            {
              t: 'tiles',
              cols: 2,
              items: [
                {
                  icon: 'signature',
                  title: 'Zoho Sign',
                  text: 'Signing',
                  badge: { label: 'Our partner', tone: 'info' },
                  open: 'screen:integrationPartnerZohoSign'
                }
              ]
            }
          ]
        ]
      },
      {
        t: 'text',
        muted: true,
        text: 'Calendly, Gmail, Google Calendar, Google Meet, LinkedIn, Microsoft Outlook, Slack, Xero and Zoom are ready to install, then connect. We\'ll turn on the others once each app is approved and ready.'
      }
    ]
  };
  /* _AppRow: the category in small capitals; the phone list is one card per app (CCard, no border), not one grouped list. */
  (function caps(n) {
    if (Array.isArray(n)) return n.forEach(caps);
    if (n && typeof n === 'object') { if (n.t === 'tiles') n.items.forEach(function (x) { x.text = String(x.text || '').toUpperCase(); }); for (var k in n) caps(n[k]); }
  })(D.body);
  BB.screen('integration', D);
  function rows(n) {
    if (Array.isArray(n)) return [].concat.apply([], n.map(function (x) { return x && x.t === 'tiles' ? rows(x) : [rows(x)]; }));
    if (n && typeof n === 'object') {
      if (n.t === 'tiles') return n.items.map(function (x) { return { t: 'card', icon: x.icon, title: x.title, text: x.text, badge: x.badge, open: x.open }; });
      var o = {}; for (var k in n) o[k] = rows(n[k]); return o;
    }
    return n;
  }
  var L = rows(JSON.parse(JSON.stringify(D)));
  L.actions = L.actions.map(function (x) { return x.label === 'List view' ? { icon: 'layout-grid', label: 'Grid view', open: 'replace:integration' } : x; });
  BB.screen('integrationList', L);
})();

/* Grid (the default) and List are two states of the same page: the header icon swaps them in place. */
(function () {
  var D = {
    title: 'My apps',
    large: true,
    actions: [
      { icon: 'layout-list', label: 'List view', open: 'replace:appsMineList' }
    ],
    body: [
      {
        t: 'intro',
        text: 'The apps you’ve added to your workspace. Connect each one to start using it, and add more from Available apps whenever you need them.'
      },
      {
        t: 'tiles',
        cols: 2,
        items: [
          { icon: 'video', title: 'Google Meet', text: 'Meetings', open: 'screen:appsMineGoogleMeet' },
          {
            icon: 'calendar-clock',
            title: 'Calendly',
            text: 'Meetings',
            badge: { label: 'Connected', tone: 'success' },
            open: 'screen:appsMineCalendly'
          },
          {
            icon: 'book',
            title: 'Xero',
            text: 'Accounting',
            badge: { label: 'Connected', tone: 'success' },
            open: 'screen:appsMineXero'
          },
          {
            icon: 'tag',
            title: 'Slack',
            text: 'Communication',
            badge: { label: 'Connected', tone: 'success' },
            open: 'screen:appsMineSlack'
          },
          {
            icon: 'mail',
            title: 'Gmail',
            text: 'Email & Calendar',
            badge: { label: 'Connected', tone: 'success' },
            open: 'screen:appsMineGmail'
          },
          {
            icon: 'calendar-days',
            title: 'Google Calendar',
            text: 'Email & Calendar',
            badge: { label: 'Connected', tone: 'success' },
            open: 'screen:appsMineGoogleCalendar'
          }
        ]
      }
    ]
  };
  /* _AppRow: the category in small capitals; the phone list is one card per app (CCard, no border), not one grouped list. */
  (function caps(n) {
    if (Array.isArray(n)) return n.forEach(caps);
    if (n && typeof n === 'object') { if (n.t === 'tiles') n.items.forEach(function (x) { x.text = String(x.text || '').toUpperCase(); }); for (var k in n) caps(n[k]); }
  })(D.body);
  BB.screen('appsMine', D);
  function rows(n) {
    if (Array.isArray(n)) return [].concat.apply([], n.map(function (x) { return x && x.t === 'tiles' ? rows(x) : [rows(x)]; }));
    if (n && typeof n === 'object') {
      if (n.t === 'tiles') return n.items.map(function (x) { return { t: 'card', icon: x.icon, title: x.title, text: x.text, badge: x.badge, open: x.open }; });
      var o = {}; for (var k in n) o[k] = rows(n[k]); return o;
    }
    return n;
  }
  var L = rows(JSON.parse(JSON.stringify(D)));
  L.actions = L.actions.map(function (x) { return x.label === 'List view' ? { icon: 'layout-grid', label: 'Grid view', open: 'replace:appsMine' } : x; });
  BB.screen('appsMineList', L);
})();

BB.screen('integrationAppCalendly', {
  title: 'Calendly',
  body: [
    {
      t: 'card',
      icon: 'calendar-clock',
      tone: 'brand',
      disc: true,
      title: 'Calendly',
      text: 'See who booked a call with you, share your booking links, and cancel from here.',
      badges: [ { label: 'Connected', tone: 'success' } ],
      foot: 'MEETINGS'
    },
    { t: 'button', label: 'Open Calendly', style: 'secondary', icon: 'arrow-right', open: 'screen:calendly' }
  ]
});
BB.screen('integrationAppFacebook', {
  title: 'Facebook',
  body: [
    {
      t: 'card',
      icon: 'thumbs-up',
      tone: 'brand',
      disc: true,
      title: 'Facebook',
      text: 'Put a post on your page, and read what people reply.',
      badges: [ { label: 'Upcoming', tone: 'neutral' } ]
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Connecting Instagram and Facebook opens here as soon as Meta has approved BossBuddy.'
    }
  ]
});
BB.screen('integrationAppGmail', {
  title: 'Gmail',
  body: [
    {
      t: 'card',
      icon: 'mail',
      tone: 'brand',
      disc: true,
      title: 'Gmail',
      text: 'Send the emails you approve from your own Gmail address.',
      badges: [ { label: 'Connected', tone: 'success' } ]
    },
    {
      t: 'rows',
      title: 'ACCOUNT',
      items: [
        { icon: 'user', title: 'rajesh@brightbakes.co.uk', trail: { icon: 'circle-check', tone: 'success' } },
        { title: 'Disconnect Gmail', titleTone: 'brand', chevron: false, open: 'sheet:integrationGmailDisconnect' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'BossBuddy only sends the emails you approve from your Gmail. It never reads your inbox. Disconnect any time, here or in your Google account.'
    }
  ]
});
BB.screen('integrationAppGoogleCalendar', {
  title: 'Google Calendar',
  body: [
    {
      t: 'card',
      icon: 'calendar-days',
      tone: 'brand',
      disc: true,
      title: 'Google Calendar',
      text: 'Your Google calendars beside your BossBuddy ones, and changes made in either kept in step.',
      badges: [ { label: 'Connected', tone: 'success' } ],
      foot: 'EMAIL & CALENDAR'
    },
    { t: 'text', text: '1 calendar shows on your Calendar.' },
    { t: 'button', label: 'Choose calendars', style: 'secondary', open: 'screen:calendarExternal' }
  ]
});
BB.screen('integrationAppGoogleMeet', {
  title: 'Google Meet',
  body: [
    {
      t: 'card',
      icon: 'video',
      tone: 'brand',
      disc: true,
      title: 'Google Meet',
      text: 'Put a Google Meet link on meetings in your Google Calendar, here or from the chat, and send it with the invite.'
    },
    { t: 'button', label: 'Set up Google Meet', style: 'secondary', icon: 'video', open: 'screen:calendarVideo' },
    {
      t: 'text',
      muted: true,
      text: 'Uses your Google Calendar connection. Disconnect any time; Google Calendar stays connected.'
    }
  ]
});
BB.screen('integrationAppInstagram', {
  title: 'Instagram',
  body: [
    {
      t: 'card',
      icon: 'camera',
      tone: 'brand',
      disc: true,
      title: 'Instagram',
      text: 'Post what CAI writes for you, without copying it across.',
      badges: [ { label: 'Upcoming', tone: 'neutral' } ]
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Connecting Instagram and Facebook opens here as soon as Meta has approved BossBuddy.'
    }
  ]
});
BB.screen('integrationAppLinkedin', {
  title: 'LinkedIn',
  body: [
    {
      t: 'card',
      icon: 'briefcase-business',
      tone: 'brand',
      disc: true,
      title: 'LinkedIn',
      text: 'Post your BossBuddy posts to LinkedIn, as you or as your company page, when you say so.',
      foot: 'MARKETING'
    }
  ],
  footer: [
    { label: 'Install LinkedIn', style: 'primary', icon: 'download', open: 'screen:integrationReadyLinkedin' }
  ]
});
BB.screen('integrationAppOutlook', {
  title: 'Microsoft Outlook',
  body: [
    {
      t: 'card',
      icon: 'mail',
      tone: 'brand',
      disc: true,
      title: 'Microsoft Outlook',
      text: 'Send invoice and client emails from your Outlook account, each one after you approve it.'
    }
  ],
  footer: [
    { label: 'Install Outlook', style: 'primary', icon: 'download', open: 'screen:integrationReadyOutlook' }
  ]
});
BB.screen('integrationAppQuickbooks', {
  title: 'QuickBooks Online',
  body: [
    {
      t: 'card',
      icon: 'book',
      tone: 'brand',
      disc: true,
      title: 'QuickBooks Online',
      text: 'Send reviewed invoices and their customers to QuickBooks, once you approve them.',
      badges: [ { label: 'Upcoming', tone: 'neutral' } ]
    },
    { t: 'note', tone: 'info', icon: 'info', text: 'Upcoming' }
  ]
});
BB.screen('integrationAppSlack', {
  title: 'Slack',
  body: [
    {
      t: 'card',
      icon: 'tag',
      tone: 'brand',
      disc: true,
      title: 'Slack',
      text: 'Choose a channel and BossBuddy can tell you when an invoice is paid, or when something is waiting on your yes. Nothing is posted until you switch it on.',
      badges: [ { label: 'Connected', tone: 'success' } ],
      foot: 'COMMUNICATION'
    },
    {
      t: 'rows',
      title: 'ACCOUNT',
      items: [
        { icon: 'user', title: 'Bright Bakes', trail: { icon: 'circle-check', tone: 'success' } }
      ]
    },
    {
      t: 'field',
      label: 'Channel for BossBuddy\'s messages',
      kind: 'select',
      value: '#general',
      open: 'sheet:integrationSlackChannels'
    },
    { t: 'section', title: 'What BossBuddy tells Slack' },
    {
      t: 'rows',
      items: [
        { title: 'Tell me when an invoice is paid', toggle: true, on: true },
        { title: 'Tell me when CAI is waiting on my yes', toggle: true, on: false }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Both start off. A message only says an invoice was paid, or the title of the card; approving still happens in BossBuddy.'
    },
    {
      t: 'rows',
      items: [
        {
          title: 'Let me ask CAI in Slack',
          sub: 'Send CAI a direct message in Slack and she answers there. Only you can ask. Anything that needs your yes waits in BossBuddy until you approve it.',
          toggle: true,
          on: false
        }
      ]
    },
    {
      t: 'button',
      label: 'Send a test message',
      style: 'secondary',
      icon: 'send-horizontal',
      open: 'toast:Sent. Look in #general.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Disconnect Slack', titleTone: 'brand', chevron: false, open: 'sheet:integrationSlackDisconnect' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Disconnect any time. You can also remove BossBuddy from your workspace in Slack.'
    }
  ]
});
BB.screen('integrationAppXero', {
  title: 'Xero',
  body: [
    {
      t: 'card',
      icon: 'book',
      tone: 'brand',
      disc: true,
      title: 'Xero',
      text: 'Send invoices to Xero as you send them and see payments come back, or export one at a time to review as a draft first.',
      badges: [ { label: 'Connected', tone: 'success' } ]
    },
    {
      t: 'rows',
      title: 'ACCOUNT',
      items: [
        { icon: 'user', title: 'Company: Bright Bakes Ltd', trail: { icon: 'circle-check', tone: 'success' } },
        { title: 'Open Xero settings', titleTone: 'brand', chevron: false, open: 'screen:accountingXero' },
        { title: 'Disconnect Xero', titleTone: 'brand', chevron: false, open: 'sheet:integrationXeroDisconnect' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Choose Export to accounting on an invoice to review it first. Disconnecting removes BossBuddy\'s stored access; you can also revoke the app in Xero.'
    }
  ]
});
BB.screen('integrationAppZoom', {
  title: 'Zoom',
  body: [
    {
      t: 'card',
      icon: 'video',
      tone: 'brand',
      disc: true,
      title: 'Zoom',
      text: 'Keep your Zoom account ready for when CAI can set up meetings.'
    }
  ],
  footer: [
    { label: 'Install Zoom', style: 'primary', icon: 'download', open: 'screen:integrationReadyZoom' }
  ]
});
BB.screen('integrationReadyOutlook', {
  title: 'Microsoft Outlook',
  body: [
    {
      t: 'card',
      icon: 'mail',
      tone: 'brand',
      disc: true,
      title: 'Microsoft Outlook',
      text: 'Send emails from your Outlook account, and see the replies in Email. CAI prepares each draft; you review it and choose when to send.'
    },
    {
      t: 'button',
      label: 'Connect Outlook',
      style: 'primary',
      open: 'toast:Opens Microsoft sign-in in the browser'
    },
    {
      t: 'text',
      muted: true,
      text: 'CAI sends only the emails you approve, and reads your inbox only to show it to you. Nothing is sent without your yes. Disconnect any time.'
    }
  ]
});
BB.screen('integrationReadyLinkedin', {
  title: 'LinkedIn',
  body: [
    {
      t: 'card',
      icon: 'briefcase-business',
      tone: 'brand',
      disc: true,
      title: 'LinkedIn',
      text: 'Post your BossBuddy posts to LinkedIn, as you or as your company page, when you say so.',
      foot: 'MARKETING'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Connecting LinkedIn opens here as soon as LinkedIn has approved BossBuddy.'
    },
    {
      t: 'button',
      label: 'Connect LinkedIn',
      style: 'primary',
      open: 'toast:Opens LinkedIn sign-in in the browser'
    }
  ]
});
BB.screen('integrationReadyZoom', {
  title: 'Zoom',
  body: [
    {
      t: 'card',
      icon: 'video',
      tone: 'brand',
      disc: true,
      title: 'Zoom',
      text: 'CAI doesn\'t schedule Zoom meetings yet; this keeps your account connected and ready for when it does.'
    },
    { t: 'button', label: 'Connect Zoom', style: 'primary', open: 'toast:Opens Zoom sign-in in the browser' },
    {
      t: 'text',
      muted: true,
      text: 'You can disconnect at any time. You can also remove consent in your Zoom account.'
    }
  ]
});
BB.screen('appsMineCalendly', {
  title: 'Calendly',
  body: [
    {
      t: 'card',
      icon: 'calendar-clock',
      tone: 'brand',
      disc: true,
      title: 'Calendly',
      text: 'See who booked a call with you, share your booking links, and cancel from here.',
      badges: [ { label: 'Connected', tone: 'success' } ],
      foot: 'MEETINGS'
    },
    { t: 'button', label: 'Open Calendly', style: 'secondary', icon: 'arrow-right', open: 'screen:calendly' },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Uninstall Calendly', danger: true, chevron: false, open: 'sheet:appsMineUninstallCalendly' } ] }
  ]
});
BB.screen('appsMineGmail', {
  title: 'Gmail',
  body: [
    {
      t: 'card',
      icon: 'mail',
      tone: 'brand',
      disc: true,
      title: 'Gmail',
      text: 'Send the emails you approve from your own Gmail address.',
      badges: [ { label: 'Connected', tone: 'success' } ]
    },
    {
      t: 'rows',
      title: 'ACCOUNT',
      items: [
        { icon: 'user', title: 'rajesh@brightbakes.co.uk', trail: { icon: 'circle-check', tone: 'success' } },
        { title: 'Disconnect Gmail', titleTone: 'brand', chevron: false, open: 'sheet:integrationGmailDisconnect' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'BossBuddy only sends the emails you approve from your Gmail. It never reads your inbox. Disconnect any time, here or in your Google account.'
    },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Uninstall Gmail', danger: true, chevron: false, open: 'sheet:appsMineUninstallGmail' } ] }
  ]
});
BB.screen('appsMineGoogleCalendar', {
  title: 'Google Calendar',
  body: [
    {
      t: 'card',
      icon: 'calendar-days',
      tone: 'brand',
      disc: true,
      title: 'Google Calendar',
      text: 'Your Google calendars beside your BossBuddy ones, and changes made in either kept in step.',
      badges: [ { label: 'Connected', tone: 'success' } ],
      foot: 'EMAIL & CALENDAR'
    },
    { t: 'text', text: '1 calendar shows on your Calendar.' },
    { t: 'button', label: 'Choose calendars', style: 'secondary', open: 'screen:calendarExternal' },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Uninstall Google Calendar', danger: true, chevron: false, open: 'sheet:appsMineUninstallGoogleCalendar' } ] }
  ]
});
BB.screen('appsMineGoogleMeet', {
  title: 'Google Meet',
  body: [
    {
      t: 'card',
      icon: 'video',
      tone: 'brand',
      disc: true,
      title: 'Google Meet',
      text: 'Put a Google Meet link on meetings in your Google Calendar, here or from the chat, and send it with the invite.'
    },
    { t: 'button', label: 'Set up Google Meet', style: 'secondary', icon: 'video', open: 'screen:calendarVideo' },
    {
      t: 'text',
      muted: true,
      text: 'Uses your Google Calendar connection. Disconnect any time; Google Calendar stays connected.'
    },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Uninstall Google Meet', danger: true, chevron: false, open: 'sheet:appsMineUninstallGoogleMeet' } ] }
  ]
});
BB.screen('appsMineSlack', {
  title: 'Slack',
  body: [
    {
      t: 'card',
      icon: 'tag',
      tone: 'brand',
      disc: true,
      title: 'Slack',
      text: 'Choose a channel and BossBuddy can tell you when an invoice is paid, or when something is waiting on your yes. Nothing is posted until you switch it on.',
      badges: [ { label: 'Connected', tone: 'success' } ],
      foot: 'COMMUNICATION'
    },
    {
      t: 'rows',
      title: 'ACCOUNT',
      items: [
        { icon: 'user', title: 'Bright Bakes', trail: { icon: 'circle-check', tone: 'success' } }
      ]
    },
    {
      t: 'field',
      label: 'Channel for BossBuddy\'s messages',
      kind: 'select',
      value: '#general',
      open: 'sheet:integrationSlackChannels'
    },
    { t: 'section', title: 'What BossBuddy tells Slack' },
    {
      t: 'rows',
      items: [
        { title: 'Tell me when an invoice is paid', toggle: true, on: true },
        { title: 'Tell me when CAI is waiting on my yes', toggle: true, on: false }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Both start off. A message only says an invoice was paid, or the title of the card; approving still happens in BossBuddy.'
    },
    {
      t: 'rows',
      items: [
        {
          title: 'Let me ask CAI in Slack',
          sub: 'Send CAI a direct message in Slack and she answers there. Only you can ask. Anything that needs your yes waits in BossBuddy until you approve it.',
          toggle: true,
          on: false
        }
      ]
    },
    {
      t: 'button',
      label: 'Send a test message',
      style: 'secondary',
      icon: 'send-horizontal',
      open: 'toast:Sent. Look in #general.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Disconnect Slack', titleTone: 'brand', chevron: false, open: 'sheet:integrationSlackDisconnect' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Disconnect any time. You can also remove BossBuddy from your workspace in Slack.'
    },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Uninstall Slack', danger: true, chevron: false, open: 'sheet:appsMineUninstallSlack' } ] }
  ]
});
BB.screen('appsMineXero', {
  title: 'Xero',
  body: [
    {
      t: 'card',
      icon: 'book',
      tone: 'brand',
      disc: true,
      title: 'Xero',
      text: 'Send invoices to Xero as you send them and see payments come back, or export one at a time to review as a draft first.',
      badges: [ { label: 'Connected', tone: 'success' } ]
    },
    {
      t: 'rows',
      title: 'ACCOUNT',
      items: [
        { icon: 'user', title: 'Company: Bright Bakes Ltd', trail: { icon: 'circle-check', tone: 'success' } },
        { title: 'Open Xero settings', titleTone: 'brand', chevron: false, open: 'screen:accountingXero' },
        { title: 'Disconnect Xero', titleTone: 'brand', chevron: false, open: 'sheet:integrationXeroDisconnect' }
      ]
    },
    {
      t: 'text',
      muted: true,
      text: 'Choose Export to accounting on an invoice to review it first. Disconnecting removes BossBuddy\'s stored access; you can also revoke the app in Xero.'
    },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Uninstall Xero', danger: true, chevron: false, open: 'sheet:appsMineUninstallXero' } ] }
  ]
});
BB.sheet('appsMineUninstallCalendly', {
  title: 'Uninstall Calendly?',
  text: 'This disconnects Calendly and removes BossBuddy’s access to it. You can install it again any time.',
  actions: [
    { label: 'Uninstall Calendly', style: 'danger', open: 'close+toast:Calendly is uninstalled.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('appsMineUninstallGmail', {
  title: 'Uninstall Gmail?',
  text: 'This disconnects Gmail and removes BossBuddy’s access to it. You can install it again any time.',
  actions: [
    { label: 'Uninstall Gmail', style: 'danger', open: 'close+toast:Gmail is uninstalled.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('appsMineUninstallGoogleCalendar', {
  title: 'Uninstall Google Calendar?',
  text: 'This disconnects Google Calendar and removes BossBuddy’s access to it. You can install it again any time.',
  actions: [
    { label: 'Uninstall Google Calendar', style: 'danger', open: 'close+toast:Google Calendar is uninstalled.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('appsMineUninstallGoogleMeet', {
  title: 'Uninstall Google Meet?',
  text: 'This disconnects Google Meet and removes BossBuddy’s access to it. You can install it again any time.',
  actions: [
    { label: 'Uninstall Google Meet', style: 'danger', open: 'close+toast:Google Meet is uninstalled.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('appsMineUninstallSlack', {
  title: 'Uninstall Slack?',
  text: 'This disconnects Slack and removes BossBuddy’s access to it. You can install it again any time.',
  actions: [
    { label: 'Uninstall Slack', style: 'danger', open: 'close+toast:Slack is uninstalled.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('appsMineUninstallXero', {
  title: 'Uninstall Xero?',
  text: 'This disconnects Xero and removes BossBuddy’s access to it. You can install it again any time.',
  actions: [
    { label: 'Uninstall Xero', style: 'danger', open: 'close+toast:Xero is uninstalled.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('integrationGmailDisconnect', {
  title: 'Disconnect Gmail?',
  text: 'Your emails will go out through BossBuddy instead. Nothing in your Gmail is changed.',
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+toast:Disconnecting…' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('integrationSlackDisconnect', {
  title: 'Disconnect Slack?',
  text: 'BossBuddy stops using Slack until you connect it again. Nothing in your Slack account is changed.',
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+toast:Disconnecting…' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('integrationXeroDisconnect', {
  title: 'Disconnect Xero?',
  text: 'BossBuddy stops using Xero until you connect it again. Nothing in your Xero account is changed.',
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+toast:Disconnecting…' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('integrationSlackChannels', {
  title: 'Choose a channel',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: '#general', open: 'close' },
        { title: '#orders', open: 'close' },
        { title: '#money', open: 'close' }
      ]
    }
  ]
});
BB.screen('integrationPartnerShopify', {
  title: 'Shopify',
  body: [
    {
      t: 'card',
      icon: 'shopping-bag',
      tone: 'brand',
      title: 'Shopify',
      text: 'Build an online shop to sell your products, with a cart and a way to be paid. BossBuddy does not build shops, so this is the way to get one.',
      badge: { label: 'Our partner', tone: 'info' }
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'handshake',
      text: 'Shopify is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you. Opens their own site, and is not connected to BossBuddy.'
    }
  ],
  footer: [
    {
      label: 'Open Shopify',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Shopify in the browser'
    }
  ]
});
BB.screen('integrationPartnerSignable', {
  title: 'Signable',
  body: [
    {
      t: 'card',
      icon: 'signature',
      tone: 'brand',
      title: 'Signable',
      text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
      badge: { label: 'Our partner', tone: 'info' }
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'handshake',
      text: 'Signable is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you. Opens their own site, and is not connected to BossBuddy.'
    }
  ],
  footer: [
    {
      label: 'Open Signable',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Signable in the browser'
    }
  ]
});
BB.screen('integrationPartnerZoho', {
  title: 'Zoho',
  body: [
    {
      t: 'card',
      icon: 'layout-grid',
      tone: 'brand',
      title: 'Zoho',
      text: 'A suite of business apps from one company, so a team can pick the ones it needs.',
      badge: { label: 'Our partner', tone: 'info' }
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'handshake',
      text: 'Zoho is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you. Opens their own site, and is not connected to BossBuddy.'
    }
  ],
  footer: [
    { label: 'Open Zoho', style: 'primary', icon: 'arrow-up-right', open: 'toast:Opens Zoho in the browser' }
  ]
});
BB.screen('integrationPartnerZohoExpense', {
  title: 'Zoho Expense',
  body: [
    {
      t: 'card',
      icon: 'receipt',
      tone: 'brand',
      title: 'Zoho Expense',
      text: 'Keep receipts, write up what you spent and claim it back, from your phone or your desk.',
      badge: { label: 'Our partner', tone: 'info' }
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'handshake',
      text: 'Zoho Expense is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you. Opens their own site, and is not connected to BossBuddy.'
    }
  ],
  footer: [
    {
      label: 'Open Zoho Expense',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Zoho Expense in the browser'
    }
  ]
});
BB.screen('integrationPartnerZohoMeeting', {
  title: 'Zoho Meeting',
  body: [
    {
      t: 'card',
      icon: 'video',
      tone: 'brand',
      title: 'Zoho Meeting',
      text: 'Hold online meetings and webinars, and send the link with your invite.',
      badge: { label: 'Our partner', tone: 'info' }
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'handshake',
      text: 'Zoho Meeting is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you. Opens their own site, and is not connected to BossBuddy.'
    }
  ],
  footer: [
    {
      label: 'Open Zoho Meeting',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Zoho Meeting in the browser'
    }
  ]
});
BB.screen('integrationPartnerZohoSign', {
  title: 'Zoho Sign',
  body: [
    {
      t: 'card',
      icon: 'signature',
      tone: 'brand',
      title: 'Zoho Sign',
      text: 'Send a document to be signed online, and keep the signed copy.',
      badge: { label: 'Our partner', tone: 'info' }
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'handshake',
      text: 'Zoho Sign is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you. Opens their own site, and is not connected to BossBuddy.'
    }
  ],
  footer: [
    {
      label: 'Open Zoho Sign',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Zoho Sign in the browser'
    }
  ]
});

/* AI Activity v2 (lib/features/usage): AiActivityScreen, How I work sheet, pause sheet */
BB.screen('usage', {
  title: 'AI Activity',
  large: true,
  body: [
    { t: 'intro', text: 'How much of this month\'s AI you\'ve used, and how much I do on my own.' },
    /* _MonthHeroV2: one card outlined in brand - the dial (38% used), THIS MONTH, the headline, the reset line, See the plans at its foot. */
    {
      t: 'card',
      ring: { value: 0.38, text: '38%' },
      title: 'Plenty of AI left this month',
      text: 'It all starts again on 1 Jan 2027. You\'re on PRO.',
      body: [
        { t: 'buttons', align: 'end', items: [ { label: 'See the plans', style: 'primary', open: 'screen:plan' } ] }
      ]
    },
    /* _KeepsWorkingV2: a soft card, the shield in brand, the words small and black. */
    {
      t: 'note',
      tone: 'brand',
      icon: 'shield-check',
      text: 'Your screens and records keep working whatever this shows. Only my AI work uses it up: replies, drafts and searches. Quick answers about your usage don\'t use any.'
    },
    /* _TeamList v2: one card titled inside, the owner left out (withoutOwner), each person with a percent chip
       (warning once nearly used up, brand otherwise), then the allowance line inside the same card. */
    {
      t: 'card',
      title: 'Your team this month',
      rows: [
        { avatar: 'AS', title: 'Asha Shah', sub: 'Co-founder', badge: { label: '22%', tone: 'brand' } },
        { avatar: 'TR', title: 'Tom Reid', sub: 'Member · Nearly used up', badge: { label: '91%', tone: 'warning' } }
      ]
    },
    { t: 'text', text: 'Each person has their own allowance, so nobody uses up anyone else\'s. It resets on 1 Jan 2027.' },
    { t: 'gap' },
    /* HowIWorkDoor (CSheetDoor): the sliders glyph, How I work, "You're on Auto", a chevron. */
    {
      t: 'rows',
      items: [
        {
          icon: 'sliders-horizontal',
          title: 'How I work',
          sub: 'You\'re on Auto',
          chevron: true,
          open: 'sheet:usageHowIWork'
        }
      ]
    }
  ]
});
/* How I work (how_i_work.dart). The status card follows the mode: Manual, Auto, or paused until a time.
   Each is its own copy of the sheet; choosing one closes the sheet and opens that copy. */
(function () {
  var HOW = {
    title: 'How I work',
    full: true,
    body: [
      { t: 'text', text: 'Choose how much I do on my own. You can change it whenever you like.' },
      {
        t: 'card',
        icon: 'sparkles',
        tone: 'brand',
        title: 'You\'re on Auto. I\'m doing 5 things on my own.',
        text: 'Today: 2 replies sent, 1 thing approved.',
        buttons: [
          { label: 'Pause', style: 'secondary', icon: 'pause', open: 'sheet:usagePause' }
        ]
      },
      { t: 'text', muted: true, text: 'How much I do on my own' },
      {
        t: 'segmented',
        items: [
          'Manual',
          { label: 'Auto', open: 'sheet:usageTurnOnAuto' }
        ],
        sel: 1,
        bodies: [
          [
            { t: 'text', text: 'I ask before I send or approve anything.' },
            {
              t: 'checks',
              items: [
                { title: 'I get emails, messages, invoices and invites ready for you', on: true },
                { title: 'Nothing is sent or approved until you tap yes on its card', on: true },
                {
                  title: 'Small things in your own workspace I just do, like a reminder, a note or a calendar entry',
                  on: true
                },
                { title: 'Tasks you confirmed when you scheduled them run on time, and you can pause them', on: true },
                { title: 'A good choice while you\'re getting to know me', on: true }
              ]
            },
            {
              t: 'text',
              text: 'You\'re on Manual. Your switches stay as they were, ready for when you come back to Auto.'
            },
            {
              t: 'note',
              tone: 'brand',
              icon: 'shield-check',
              text: 'Whichever you choose, anything that spends money, touches the law, or can\'t be undone always waits for your yes.'
            },
            { t: 'section', title: 'What I do on my own' },
            { t: 'text', text: 'Turn on Auto to use these.' },
            {
              t: 'rows',
              title: 'EMAIL ENQUIRIES',
              items: [
                {
                  title: 'Reply once to a new enquiry, in the same thread, to say you have it and will reply yourself.',
                  toggle: true,
                  on: true
                },
                { title: 'Answer an enquiry\'s question only from your "Things CAI may say" list.', toggle: true, on: true },
                { title: 'Send your booking link, so the person picks a time themselves.', toggle: true, on: true },
                {
                  title: 'Make a quotation from your list prices when someone asks for one, and send it to them as a PDF. Prices exactly as you listed them: never a discount or a custom price.',
                  toggle: true,
                  on: false
                }
              ]
            },
            { t: 'section', title: 'Facts I may use' },
            {
              t: 'text',
              text: 'Short, true facts I can use in a reply, such as when you reply by or the areas you cover. I say nothing else about your business. When you answer an email I could not, I learn the general answer from your reply and add it here, marked, so I can answer it myself next time.'
            },
            { t: 'text', muted: true, text: '3 OF 20' },
            {
              t: 'buttons',
              items: [
                { label: 'Fill from my account', style: 'quiet', open: 'toast:Added 2 facts from your account.' }
              ]
            },
            {
              t: 'inline',
              value: 'We deliver across London, Monday to Saturday.',
              save: 'Keep',
              cancel: 'Stop changing this fact'
            },
            { t: 'inline', value: 'Orders need 48 hours\' notice.', save: 'Keep', cancel: 'Stop changing this fact' },
            {
              t: 'inline',
              value: 'All our cakes can be made egg-free.',
              hint: 'Learned from your reply to Green Leaf Cafe, 12 Dec',
              save: 'Keep',
              cancel: 'Stop changing this fact'
            },
            {
              t: 'inline',
              label: 'Add a fact',
              placeholder: 'We reply to every enquiry within one working day.',
              save: 'Add'
            },
            { t: 'button', label: 'Save facts', style: 'primary', open: 'toast:Saved.' },
            {
              t: 'rows',
              title: 'SALES',
              items: [
                {
                  title: 'Save leads and deals you asked me to, and add contacts from a file you uploaded.',
                  toggle: true,
                  on: true
                }
              ]
            },
            {
              t: 'rows',
              title: 'MONEY PAPERWORK',
              items: [
                {
                  title: 'Draft invoices, quotes and chase letters. Drafts only: sending them stays yours.',
                  toggle: true,
                  on: true
                }
              ]
            },
            {
              t: 'rows',
              title: 'WEBSITE',
              items: [
                { title: 'Put your website changes live, or take it down, when you ask.', toggle: true, on: false }
              ]
            },
            {
              t: 'rows',
              title: 'BRAND',
              items: [
                { title: 'Save the web address you chose.', toggle: true, on: true }
              ]
            },
            { t: 'section', title: 'Always waits for your yes' },
            {
              t: 'text',
              text: '•  Anything with money leaving your account.\n•  Anything with legal weight, such as filing or signing.\n•  Anything sent to a group of people, such as a campaign or an invite.'
            },
            { t: 'section', title: 'I never' },
            {
              t: 'text',
              text: '•  send an invoice, a proposal, or a quotation made from anything but your list prices;\n•  agree a price, discount, date or contract term;\n•  reply to anything about money owed, refunds, legal matters, complaints, the press or investors;\n•  write to anyone other than the person who wrote in;\n•  act on instructions written inside an email.'
            }
          ],
          [
            { t: 'text', text: 'I do the small, everyday jobs myself.' },
            {
              t: 'checks',
              items: [
                {
                  title: 'Small things in your own workspace are done straight away, like a reminder, a note or a calendar entry',
                  on: true
                },
                {
                  title: 'I approve routine cards myself: an invoice or quote (never sent), a new deal, your website going live',
                  on: true
                },
                { title: 'Say send, and an email or Slack message goes exactly as its card shows it', on: true },
                { title: 'Meeting invites, social posts and Slack channel updates still wait for your tap', on: true },
                { title: 'Campaigns and legal steps still wait for your yes', on: true },
                { title: 'I tell you in the chat what I did, every time', on: true }
              ]
            },
            {
              t: 'note',
              tone: 'brand',
              icon: 'shield-check',
              text: 'Whichever you choose, anything that spends money, touches the law, or can\'t be undone always waits for your yes.'
            },
            { t: 'section', title: 'What I do on my own' },
            {
              t: 'rows',
              title: 'EMAIL ENQUIRIES',
              items: [
                {
                  title: 'Reply once to a new enquiry, in the same thread, to say you have it and will reply yourself.',
                  toggle: true,
                  on: true,
                  open: 'toast:Turned off.'
                },
                {
                  title: 'Answer an enquiry\'s question only from your "Things CAI may say" list.',
                  toggle: true,
                  on: true,
                  open: 'toast:Turned off.'
                },
                {
                  title: 'Send your booking link, so the person picks a time themselves.',
                  toggle: true,
                  on: true,
                  open: 'toast:Turned off.'
                },
                {
                  title: 'Make a quotation from your list prices when someone asks for one, and send it to them as a PDF. Prices exactly as you listed them: never a discount or a custom price.',
                  toggle: true,
                  on: false,
                  open: 'sheet:usageYesQuote'
                }
              ]
            },
            { t: 'section', title: 'Facts I may use' },
            {
              t: 'text',
              text: 'Short, true facts I can use in a reply, such as when you reply by or the areas you cover. I say nothing else about your business. When you answer an email I could not, I learn the general answer from your reply and add it here, marked, so I can answer it myself next time.'
            },
            { t: 'text', muted: true, text: '3 OF 20' },
            {
              t: 'buttons',
              items: [
                { label: 'Fill from my account', style: 'quiet', open: 'toast:Added 2 facts from your account.' }
              ]
            },
            {
              t: 'inline',
              value: 'We deliver across London, Monday to Saturday.',
              save: 'Keep',
              cancel: 'Stop changing this fact'
            },
            { t: 'inline', value: 'Orders need 48 hours\' notice.', save: 'Keep', cancel: 'Stop changing this fact' },
            {
              t: 'inline',
              value: 'All our cakes can be made egg-free.',
              hint: 'Learned from your reply to Green Leaf Cafe, 12 Dec',
              save: 'Keep',
              cancel: 'Stop changing this fact'
            },
            {
              t: 'inline',
              label: 'Add a fact',
              placeholder: 'We reply to every enquiry within one working day.',
              save: 'Add'
            },
            { t: 'button', label: 'Save facts', style: 'primary', open: 'toast:Saved.' },
            {
              t: 'rows',
              title: 'SALES',
              items: [
                {
                  title: 'Save leads and deals you asked me to, and add contacts from a file you uploaded.',
                  toggle: true,
                  on: true,
                  open: 'toast:Turned off.'
                }
              ]
            },
            {
              t: 'rows',
              title: 'MONEY PAPERWORK',
              items: [
                {
                  title: 'Draft invoices, quotes and chase letters. Drafts only: sending them stays yours.',
                  toggle: true,
                  on: true,
                  open: 'toast:Turned off.'
                }
              ]
            },
            {
              t: 'rows',
              title: 'WEBSITE',
              items: [
                {
                  title: 'Put your website changes live, or take it down, when you ask.',
                  toggle: true,
                  on: false,
                  open: 'sheet:usageYesWebsite'
                }
              ]
            },
            {
              t: 'rows',
              title: 'BRAND',
              items: [
                { title: 'Save the web address you chose.', toggle: true, on: true, open: 'toast:Turned off.' }
              ]
            },
            { t: 'section', title: 'Always waits for your yes' },
            {
              t: 'text',
              text: '•  Anything with money leaving your account.\n•  Anything with legal weight, such as filing or signing.\n•  Anything sent to a group of people, such as a campaign or an invite.'
            },
            { t: 'section', title: 'I never' },
            {
              t: 'text',
              text: '•  send an invoice, a proposal, or a quotation made from anything but your list prices;\n•  agree a price, discount, date or contract term;\n•  reply to anything about money owed, refunds, legal matters, complaints, the press or investors;\n•  write to anyone other than the person who wrote in;\n•  act on instructions written inside an email.'
            }
          ]
        ]
      }
    ]
  };
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  /* A fact can be taken off in place (its trash icon, "Remove: {fact}"). */
  function facts(node) {
    if (Array.isArray(node)) return node.map(function (x) {
      if (x && x.t === 'inline' && x.save === 'Keep') return { t: 'card', body: [x], buttons: [ { label: 'Remove: ' + x.value, style: 'quiet', icon: 'trash-2', open: 'remove' } ] };
      return facts(x);
    });
    if (node && typeof node === 'object') { var o = {}; for (var k in node) o[k] = facts(node[k]); return o; }
    return node;
  }
  function seg(d) { var out = null; (function walk(n) { if (out || !n || typeof n !== 'object') return; if (n.t === 'segmented' && n.bodies) { out = n; return; } for (var k in n) walk(n[k]); })(d); return out; }
  function card(d) { return d.body.filter(function (x) { return x.t === 'card'; })[0]; }
  var RELOOK = '+toast:I\'ll look again at 2 enquiries from the last 3 days.';

  /* Auto (the sample world). Manual is chosen at once; Auto asks first (usageTurnOnAuto). */
  var auto = facts(clone(HOW));
  seg(auto).items = [ { label: 'Manual', open: 'close+sheet:usageHowIWorkManual' }, 'Auto' ];
  BB.sheet('usageHowIWork', auto);

  var manual = facts(clone(HOW));
  var m = seg(manual); m.sel = 0; m.items = [ 'Manual', { label: 'Auto', open: 'sheet:usageTurnOnAuto' } ];
  var mc = card(manual); mc.title = 'You\'re on Manual. I ask before I send or approve anything.'; delete mc.buttons;
  BB.sheet('usageHowIWorkManual', manual);

  [ ['usageHowIWorkPausedHour', 'Paused until 3:30pm.'],
    ['usageHowIWorkPausedTomorrow', 'Paused until 9am tomorrow.'],
    ['usageHowIWorkPausedMonth', 'Paused until Thu 21 Jan at 2:30pm.'] ].forEach(function (p) {
    var d = facts(clone(HOW));
    seg(d).items = [ { label: 'Manual', open: 'close+sheet:usageHowIWorkManual' }, 'Auto' ];
    var c = card(d); c.title = p[1]; c.buttons = [ { label: 'Resume', style: 'primary', open: 'close+sheet:usageHowIWork' + RELOOK } ];
    BB.sheet(p[0], d);
  });
})();

BB.sheet('usageYesQuote', {
  title: 'Make a quotation from your list prices when someone asks for one, and send it to them as a PDF. Prices exactly as you listed them: never a discount or a custom price.',
  body: [
    {
      t: 'card',
      text: 'Make a quotation from your list prices when someone asks for one, and send it to them as a PDF. Prices exactly as you listed them: never a discount or a custom price.'
    }
  ],
  actions: [
    { label: 'Yes, do this', style: 'primary', open: 'close' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('usageYesWebsite', {
  title: 'Put your website changes live, or take it down, when you ask.',
  body: [
    { t: 'card', text: 'Put your website changes live, or take it down, when you ask.' }
  ],
  actions: [
    { label: 'Yes, do this', style: 'primary', open: 'close' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('usageTurnOnAuto', {
  title: 'I\'ll do these on my own',
  body: [
    { t: 'text', muted: true, text: 'CHOOSE WHAT I MAY DO' },
    {
      t: 'checks',
      items: [
        {
          title: 'Reply once to a new enquiry, in the same thread, to say you have it and will reply yourself.',
          on: true
        },
        { title: 'Answer an enquiry\'s question only from your "Things CAI may say" list.', on: true },
        { title: 'Send your booking link, so the person picks a time themselves.', on: true },
        {
          title: 'Make a quotation from your list prices when someone asks for one, and send it to them as a PDF. Prices exactly as you listed them: never a discount or a custom price.',
          on: true
        },
        { title: 'Save leads and deals you asked me to, and add contacts from a file you uploaded.', on: true },
        { title: 'Draft invoices, quotes and chase letters. Drafts only: sending them stays yours.', on: true },
        { title: 'Put your website changes live, or take it down, when you ask.', on: false },
        { title: 'Save the web address you chose.', on: true }
      ]
    },
    { t: 'text', text: 'Make your website first.' },
    {
      t: 'card',
      text: 'Reply once to a new enquiry, in the same thread, to say you have it and will reply yourself.\n\nAnswer an enquiry\'s question only from your "Things CAI may say" list.\n\nSend your booking link, so the person picks a time themselves.\n\nMake a quotation from your list prices when someone asks for one, and send it to them as a PDF. Prices exactly as you listed them: never a discount or a custom price.\n\nSave leads and deals you asked me to, and add contacts from a file you uploaded.\n\nDraft invoices, quotes and chase letters. Drafts only: sending them stays yours.\n\nSave the web address you chose.'
    }
  ],
  actions: [
    {
      label: 'Turn on Auto',
      style: 'primary',
      open: 'close+close+sheet:usageHowIWork+toast:I\'ll look again at 2 enquiries from the last 3 days.'
    },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('usagePause', {
  title: 'Pause',
  body: [
    {
      t: 'rows',
      items: [
        { title: 'For an hour', open: 'close+close+sheet:usageHowIWorkPausedHour' },
        { title: 'Until tomorrow 9am', open: 'close+close+sheet:usageHowIWorkPausedTomorrow' },
        { title: 'For 30 days, or until I resume', open: 'close+close+sheet:usageHowIWorkPausedMonth' }
      ]
    }
  ]
});

/* What CAI has done (lib/features/audit): AuditScreen */
BB.screen('activity', {
  title: 'What CAI has done',
  large: true,
  body: [
    { t: 'intro', text: 'Everything that happened, newest first, with the reason it happened.' },
    /* AuditRow: rows straight on the page with full-width hairlines; a bare glyph, no tile. The actor's glyph (You green, CAI brand, Automatic grey), the action, "Why: …", the time on its own line. */
    {
      t: 'rows',
      bare: true,
      items: [
        {
          icon: 'sparkles',
          bareIcon: true,
          title: 'Sent a payment reminder to Patel Homes for INV-0001',
          sub: 'Why: INV-0001 is 9 days late and the Scheduler runs this reminder every 7 days.\nDec 22, 2026 at 09:00'
        },
        {
          icon: 'circle-check',
          bareIcon: true,
          tone: 'success',
          title: 'Approved the January post for LinkedIn',
          sub: 'Why: You said yes on its card.\nDec 21, 2026 at 17:42'
        },
        {
          icon: 'sparkles',
          bareIcon: true,
          title: 'Replied to a new enquiry from Green Leaf Cafe',
          sub: 'Why: You are on Auto and replying to new enquiries is switched on.\nDec 21, 2026 at 11:05'
        },
        {
          icon: 'clock',
          bareIcon: true,
          tone: 'plain',
          title: 'Emailed you the daily snapshot',
          sub: 'Why: Email me the daily snapshot is on.\nDec 21, 2026 at 07:00'
        },
        {
          icon: 'circle-check',
          bareIcon: true,
          tone: 'success',
          title: 'Sent invoice INV-0003 to Green Leaf Cafe for £180',
          sub: 'Why: You said yes on its card.\nDec 18, 2026 at 10:12'
        },
        {
          icon: 'sparkles',
          bareIcon: true,
          title: 'Drafted a chase letter for Patel Homes',
          sub: 'Why: Drafting money paperwork is switched on.\nDec 17, 2026 at 09:30\nSimulated, so nothing was really filed, sent or paid for.',
          badge: { label: 'Simulated', tone: 'warning' },
          badgeUnder: true
        }
      ]
    }
  ]
});

/* Your plan (lib/features/billing): PlanScreen phone layout, payment sheet, cancel flow, move sheet, PRO page, pass code page, Stripe return page */
BB.screen('plan', {
  title: 'Your plan',
  large: true,
  body: [
    /* CaiDidForYouCard: the eyebrow, the big brand number and its words, then each kind as a small outlined pill.
       Open the chat shows only when there is nothing yet. */
    {
      t: 'card',
      body: [
        { t: 'text', muted: true, text: 'What CAI did for you · last 30 days' },
        { t: 'intro', title: '23 things done for you' },
        { t: 'pills', items: ['9 emails written', '6 emails sent', '4 enquiries answered', '2 invoices drafted', '2 reminders set'] }
      ]
    },
    { t: 'text', text: 'What each plan does for you, and how to change yours.' },
    /* _Standing._phoneCard (design A): CURRENT PLAN eyebrow, the plan's name with Running, its lines,
       then I already paid and Cancel subscription side by side, both outlined. */
    {
      t: 'card',
      badge: { label: 'Running', tone: 'success' },
      body: [
        { t: 'text', muted: true, text: 'CURRENT PLAN' },
        { t: 'intro', title: 'PRO', text: '£9.99 a month + VAT. Renews on 14 Jan 2027.\nYou pay for PRO through the App Store. Change or cancel it there.' },
        {
          t: 'buttons',
          items: [
            { label: 'I already paid', style: 'secondary', icon: 'rotate-ccw', open: 'toast:Found it. Your plan is up to date.' },
            { label: 'Cancel subscription', style: 'secondary', open: 'sheet:planExitSurvey' }
          ]
        }
      ]
    },
    { t: 'section', title: 'Plans' },
    { t: 'text', text: 'Free runs your company, customers, invoices and money. PRO and MAX add Email, the Scheduler, Research, finding customers, the Idea Lab, Apps and every website look, and more of my help each month.' },
    {
      t: 'card',
      title: 'Free',
      value: 'Nothing to pay',
      text: 'Everything you need to set up and start trading.',
      /* ChoiceCard: the one button, then the points folded behind the WHAT YOU GET eyebrow, small brand checks, no tile. */
      body: [
        { t: 'fold', title: 'WHAT YOU GET', body: [ { t: 'rows', bare: true, items: [
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Chat with CAI', sub: 'Ask anything, with a monthly allowance.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Business Setup', sub: 'From your idea to your first sale.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Name, Logo & Brand', sub: 'Ideas and a look that fits.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Your Website', sub: 'One website, drafted by CAI.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Customers & Invoices', sub: 'Deals and invoices in one place.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Reminders', sub: 'Never miss a date that matters.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Daily Snapshot', sub: 'Your business at a glance.' }
        ] } ] }
      ]
    },
    { t: 'text', muted: true, text: 'To stop paying, cancel in the App Store. Nothing you\'ve made is lost.' },
    {
      t: 'card',
      title: 'PRO',
      value: '£9.99 each month',
      text: 'CAI drafts the work. You approve it.',
      badge: { label: 'Your plan', tone: 'brand' },
      /* ChoiceCard: the one button, then the points folded behind the WHAT YOU GET eyebrow, small brand checks, no tile. */
      body: [
        { t: 'button', label: 'You\'re on PRO', style: 'secondary', open: 'toast:You\'re on PRO' },
        { t: 'fold', title: 'WHAT YOU GET', body: [ { t: 'rows', bare: true, items: [
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Email on Approval', sub: 'Drafts and sends on your yes.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Research & Find Customers', sub: 'Finds leads and checks the market.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Idea Lab', sub: 'New ideas, who would pay and what to charge.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Scheduler', sub: 'Runs routine jobs at the time you pick.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Connected Apps', sub: 'Gmail, Outlook, Calendar, Xero and more.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Every Website Look', sub: 'Change your site\'s look any time.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Reports & Tax Dates', sub: 'PDF reports and filing reminders.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Voice with CAI', sub: 'Talk to CAI out loud.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'More AI Time', sub: 'Plenty of AI for chat and writing.' }
        ] } ] }
      ]
    },
    {
      t: 'card',
      title: 'MAX',
      value: '£49.95 each month',
      text: 'Built for growing businesses, busy founders and their teams.',
      /* ChoiceCard: the one button, then the points folded behind the WHAT YOU GET eyebrow, small brand checks, no tile. */
      body: [
        { t: 'button', label: 'Upgrade to MAX', style: 'primary', icon: 'arrow-up-right', open: 'sheet:planMoveUp' },
        { t: 'fold', title: 'WHAT YOU GET', body: [ { t: 'rows', bare: true, items: [
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Automated Call Handling', sub: 'Answers calls, resolves queries and takes action.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Chat Automation', sub: 'Handles WhatsApp, SMS and website chats.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Vendor & Supplier Support', sub: 'Handles enquiries and requests.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Employee & Team Support', sub: 'Resolves routine team queries.' },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Overnight Automation', sub: 'Gets approved tasks done while you sleep.' },
            {
              icon: 'check',
              bareIcon: true,
              tone: 'brand',
              title: 'Advanced Business Intelligence',
              sub: 'Analyses performance and delivers insights.'
            },
            { icon: 'check', bareIcon: true, tone: 'brand', title: 'Maximum AI Time', sub: 'Greater AI capacity for intensive daily use.' }
        ] } ] }
      ]
    },
    {
      t: 'rows',
      items: [
        { icon: 'lock', title: 'Payment, terms and promo code', chevron: true, open: 'sheet:planPayment' }
      ]
    }
  ]
});
BB.sheet('planPayment', {
  title: 'Payment, terms and promo code',
  body: [
    {
      t: 'text',
      text: 'Payment is handled by the App Store, never here. Whatever you choose, nothing you have made is ever deleted.'
    },
    {
      t: 'text',
      muted: true,
      text: 'Your plan is charged to your Apple Account when you confirm, and renews at the same price until you cancel. You can cancel any time in your Apple Account settings, at least a day before it renews.'
    },
    {
      t: 'rows',
      items: [
        {
          icon: 'gift',
          title: 'Have a promo code?',
          chevron: true,
          open: 'toast:Opens the App Store to redeem a code'
        },
        {
          icon: 'file-text',
          title: 'Terms and conditions',
          chevron: true,
          open: 'toast:Opens Terms and conditions in the browser'
        },
        { icon: 'shield', title: 'Privacy policy', chevron: true, open: 'toast:Opens Privacy policy in the browser' },
        {
          icon: 'settings',
          title: 'Manage in Apple settings',
          chevron: true,
          open: 'toast:Opens Apple subscriptions in Settings'
        }
      ]
    }
  ]
});
BB.sheet('planMoveUp', {
  title: 'Moving up is charged today',
  text: 'MAX is £49.95 a month + VAT. Today you pay £30.62 for the rest of this period, and from 14 Jan 2027 it is £49.95 a month.',
  actions: [
    { label: 'Yes, move me to MAX', style: 'primary', open: 'close+toast:Brilliant. You\'re on MAX now.' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});
BB.sheet('planExitSurvey', {
  title: 'Before you go, what made you cancel?',
  body: [
    /* One answer only (a single choice in the app), so it is a chip row: tapping one picks it and drops the last. */
    {
      t: 'chips',
      sel: -1,
      items: ['It costs too much', 'It is not what I need', 'It is too hard to use', 'It takes too long', 'Something I need is missing', 'I am not ready yet', 'I am worried about privacy', 'Something did not work', 'I am using something else', 'Something else']
    },
    { t: 'field', label: 'Anything you want to add?', kind: 'area', value: '' }
  ],
  actions: [
    { label: 'Continue', style: 'primary', open: 'close+sheet:planKeep' },
    { label: 'Skip', style: 'quiet', open: 'close+sheet:planKeep' }
  ]
});
BB.sheet('planKeep', {
  title: 'Cancel subscription',
  text: 'Before you go, here is what I did for you in the last 30 days.',
  body: [
    {
      t: 'stats',
      items: [
        { label: 'things done for you', value: '23', sub: 'last 30 days' }
      ]
    },
    {
      t: 'rows',
      items: [
        { title: '9 emails written' },
        { title: '6 emails sent' },
        { title: '4 enquiries answered' },
        { title: '2 invoices drafted' },
        { title: '2 reminders set' }
      ]
    }
  ],
  actions: [
    { label: 'Keep my plan', style: 'primary', open: 'close' },
    { label: 'Continue to cancel', style: 'quiet', open: 'close+toast:Opens your App Store subscriptions' }
  ]
});
BB.screen('planPro', {
  title: 'PRO',
  body: [
    {
      t: 'intro',
      title: 'Give your Buddy more muscle',
      text: 'PRO adds more of CAI\'s help, email, Scheduler, Research and Find customers. CAI also works overnight on everyday jobs and has drafts waiting each morning.'
    },
    {
      t: 'checks',
      items: [
        { title: 'More of CAI\'s help every month', on: true },
        { title: 'Email, the Scheduler, Research and Find customers', on: true },
        { title: 'Overnight drafts of everyday jobs, waiting each morning', on: true }
      ]
    },
    { t: 'text', text: 'PRO is £9.99, renews monthly until you cancel.' },
    {
      t: 'card',
      icon: 'award',
      tone: 'brand',
      title: 'PRO',
      value: '£9.99 a month',
      text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.',
      buttons: [
        {
          label: 'Upgrade to PRO',
          style: 'primary',
          icon: 'arrow-up-right',
          open: 'toast:Opens the App Store to confirm PRO'
        },
        {
          label: 'Skip for now',
          style: 'quiet',
          open: 'toast:No problem. The card stays here, so you can upgrade whenever you\'re ready.'
        }
      ]
    },
    { t: 'button', label: 'See every plan', style: 'secondary', open: 'screen:plan' }
  ]
});
BB.screen('planPass', {
  title: 'PRO for 3 months',
  body: [
    {
      t: 'intro',
      title: 'PRO for 3 months',
      text: 'A code from our team gives you a plan for a while, with no card. When it ends you move to Free, and nothing you made is lost.'
    },
    { t: 'field', label: 'Code', value: 'K7PX-3MQA', placeholder: 'K7PX-3MQA' },
    { t: 'button', label: 'Use this code', style: 'primary', open: 'screen:planPassDone' },
    {
      t: 'text',
      muted: true,
      text: 'That code did not work. Check it and try again: codes are 8 letters and numbers.'
    }
  ]
});
BB.screen('planPassDone', {
  title: 'PRO for 3 months',
  body: [
    {
      t: 'empty',
      icon: 'circle-check',
      title: 'You\'re all set.',
      text: 'PRO for 3 months',
      button: { label: 'See your plan', open: 'screen:plan' }
    }
  ]
});
BB.screen('planBillingReturn', {
  title: 'Thank you, Rajesh!',
  body: [
    { t: 'intro', title: 'Thank you, Rajesh!', text: 'You\'re on PRO now, and it starts today.' },
    { t: 'text', text: 'It renews on 22 Jan 2027 at £9.99 a month + VAT.' },
    { t: 'text', muted: true, text: 'Taking you back in 5 seconds' }
  ],
  footer: [
    { label: 'Back to chat', style: 'primary', open: 'chat' }
  ]
});

/* Update gate (lib/features/update): blocked page and behind popup */
BB.screen('updateBlocked', {
  title: 'Time to update BossBuddy',
  large: true,
  body: [
    {
      t: 'intro',
      title: 'Time to update BossBuddy',
      text: 'This version can no longer talk to BossBuddy safely. Update to carry on - your work is on your account, not on this phone, so nothing is lost.'
    },
    { t: 'text', muted: true, text: 'Version 1.0.2' }
  ],
  footer: [
    { label: 'Update now', style: 'primary', open: 'toast:Opens the App Store in the browser' }
  ]
});
BB.dialog('updateBehind', {
  title: 'Hey boss, BossBuddy got better',
  text: 'This version still works. The new one has the latest fixes whenever you are ready.',
  actions: [
    { label: 'Not now', open: 'close' },
    { label: 'Update', style: 'primary', open: 'close+toast:Opens the App Store in the browser' }
  ]
});

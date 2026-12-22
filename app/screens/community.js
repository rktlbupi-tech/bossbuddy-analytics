/* community: copied from APP lib/features/community, home (home_v3_screen.dart, home_v3_setup.dart, home_chrome.dart) and shell/company_drawer.dart (+ company/company_screen.dart, shell/nav_spec.dart) on 22 Dec 2026 */

/* ============================== HOME v3 ============================== */
/* home_v3_screen.dart + home_chrome.dart, drawn by the blocks in app/blocks/home.js: the chat's header (menu → the
   drawer, the BossBuddy lockup, the search pill; the bell lives in the drawer header, as in the app), the white hero
   with the 6/8 ring, the numbers card, the approval pills and rows, This week, Getting set up, Routines, and the ask
   bar floating at the foot. Every tap as before: approvals/Your yes/ask → chat, Show me → shares, Calendar, Invoicing,
   Journey, Automations. */
BB.screen('homeApp', {
  title: 'BossBuddy',
  bar: false,
  body: [
    { t: 'homeTop', menu: { label: 'Company', open: 'menu' }, search: { label: 'Search anything', open: 'sheet:search' } },
    { t: 'homeHero', date: 'Tuesday, December 22', hello: 'Morning, Rajesh',
      ring: { done: 6, total: 8, label: '6/8' }, over: 'Your one next step', title: 'Split the ownership', sub: 'About 1 minutes',
      button: { label: 'Show me', open: 'screen:companyShares' } },
    { t: 'homeNumbers', items: [
      { label: 'Your yes', value: '3', open: 'chat' },
      { label: 'Meetings', value: '4', open: 'screen:calendar' },
      { label: 'Paid', value: '£1,235', open: 'screen:invoicing' },
      { label: 'To be paid', value: '£420', tone: 'danger', open: 'screen:invoicing' }
    ] },
    { t: 'homeApprovals', empty: 'Nothing here is waiting for your yes.',
      chips: [ { label: 'All 3' }, { label: 'Money 1', kind: 'money' }, { label: 'Messages 1', kind: 'messages' }, { label: 'Posts 1', kind: 'posts' } ],
      items: [
        { kind: 'money', title: 'Chase INV-0001 from Patel Homes', sub: '£420, 9 days late. CAI drafted a polite reminder.', pill: 'Review', open: 'chat' },
        { kind: 'messages', title: 'Reply to Green Leaf Cafe', sub: 'They asked for the afternoon tea cakes price list.', pill: 'Reply', open: 'chat' },
        { kind: 'posts', title: 'Post about Afternoon tea cakes', sub: 'A short post for Instagram, ready to go.', pill: 'Post', open: 'chat' }
      ] },
    { t: 'homeWeek', head: { title: 'This week', link: { label: 'Calendar', open: 'screen:calendar' } }, items: [
      { day: 'Tue', time: '10:00 AM', title: 'Tasting with Oak & Co', open: 'screen:calendar' },
      { day: 'Wed', time: '2:30 PM', title: 'Call with Asha Shah about the shares', open: 'screen:calendar' },
      { day: 'Thu', time: 'All day', title: 'Green Leaf Cafe delivery', open: 'screen:calendar' }
    ] },
    { t: 'homeSetup', head: { title: 'Getting set up', link: { label: '6 of 8', open: 'screen:journey' } },
      more: 'See all 8 steps', less: 'Show only what is left', doneWord: 'Done', nextWord: 'Next', steps: [
        { title: 'Find your idea', done: true }, { title: 'Name it', done: true }, { title: 'Make it official', done: true },
        { title: 'Get the web address', done: true }, { title: 'Get a logo', done: true }, { title: 'See your brand', done: true },
        { title: 'Split the ownership', open: 'screen:companyShares' },
        { title: 'Complete setup', open: 'screen:marketing' }
      ] },
    { t: 'homeRoutines', head: { title: 'Routines', link: { label: 'Manage', open: 'screen:automations' } }, count: '2 routines running', items: [
      { title: 'Chase late invoices', sub: 'Every Monday at 9:00 AM' },
      { title: 'Weekly money summary', sub: 'Every Friday at 5:00 PM' }
    ] },
    /* HomeAskBar: floats at the foot over the page; the bar and the blue voice button both open the chat */
    { t: 'homeAsk', placeholder: 'Ask CAI anything…', open: 'chat', voice: { label: 'Talk with CAI', open: 'chat' } }
  ]
});


/* ============================ SIDE MENU ============================== */

BB.screen('menuApp', {
  title: 'Bright Bakes Ltd',
  hub: 'YOUR COMPANY',
  actions: [ { icon: 'bell', label: 'Notifications', open: 'screen:notifications' } ],
  body: [
    { t: 'rows', items: [
      { icon: 'building-2', title: 'Bright Bakes Ltd', sub: 'YOUR COMPANY', chevron: true, open: 'screen:companyRecord' },
      { icon: 'house', title: 'Home', open: 'home' }
    ] },
    { t: 'rows', title: 'YOUR BUSINESS', items: [
      { icon: 'building-2', title: 'Company', badge: { label: '1', tone: 'brand' }, chevron: true, open: 'sheet:menuAppCompany' },
      { icon: 'megaphone', title: 'Marketing', chevron: true, open: 'sheet:menuAppMarketing' },
      { icon: 'trending-up', title: 'Sales', chevron: true, open: 'sheet:menuAppSales' }
    ] },
    { t: 'text', text: 'Show all', muted: true },
    { t: 'rows', items: [
      { icon: 'calculator', title: 'Accounting', chevron: true, open: 'sheet:menuAppAccounting' },
      { icon: 'users', title: 'HR', chevron: true, open: 'sheet:menuAppHr' },
      { icon: 'scale', title: 'Legal Hub', chevron: true, open: 'sheet:menuAppLegal' }
    ] },
    { t: 'rows', title: 'Your workspace', items: [
      { icon: 'messages-square', title: 'Chat', open: 'screen:teamChat' },
      { icon: 'mail', title: 'Email', open: 'screen:email' },
      { icon: 'tag', title: 'Slack', open: 'screen:slack' },
      { icon: 'video', title: 'Video', open: 'screen:zoom' },
      { icon: 'calendar-days', title: 'Calendar', open: 'screen:calendar' },
      { icon: 'chart-column', title: 'Reports', open: 'screen:reports' },
      { icon: 'calendar-clock', title: 'Scheduler', open: 'screen:automations' },
      { icon: 'folder-open', title: 'Documents', open: 'screen:documents' },
      { icon: 'power', title: 'Apps', chevron: true, open: 'sheet:menuAppApps' }
    ] },
    { t: 'rows', title: 'Knowledge Hub', items: [
      { icon: 'circle-help', title: 'FAQs', open: 'screen:knowledgeFaq' },
      { icon: 'square-play', title: 'Tutorial videos', badge: { label: 'Soon', tone: 'neutral' } },
      { icon: 'file-text', title: 'Templates', open: 'screen:knowledgeTemplates' },
      { icon: 'file-signature', title: 'Contracts', open: 'screen:knowledgeContracts' },
      { icon: 'lightbulb', title: 'Insights & case studies', open: 'screen:knowledgeInsights' },
      { icon: 'book-open', title: 'Business playbooks', open: 'screen:knowledgePlaybooks' },
      { icon: 'hammer', title: 'Business calculators & tools', open: 'screen:knowledgeTools' }
    ] },
    { t: 'rows', items: [
      { icon: 'activity', title: 'AI Activity', open: 'screen:usage' },
      { icon: 'credit-card', title: 'Subscription', open: 'screen:plan' },
      { icon: 'settings', title: 'Settings', open: 'screen:settings' },
      { icon: 'shield-check', title: 'Privacy policy', open: 'toast:Opens Privacy policy in the browser' },
      { icon: 'file-text', title: 'Terms and conditions', open: 'toast:Opens Terms and conditions in the browser' },
      { icon: 'log-out', title: 'Sign out', danger: true, open: 'sheet:menuAppSignOut' }
    ] },
    { t: 'rows', items: [
      { icon: 'users', title: 'Community', sub: 'BossBuddy Founders Meetup, Bengaluru · Sat 20 Dec', value: '2', chevron: true, open: 'screen:community' }
    ] },
    { t: 'rows', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'rajesh@brightbakes.co.uk', chevron: true, open: 'screen:settings' }
    ] }
  ]
});

BB.sheet('menuAppCompany', {
  title: 'Company Hub',
  body: [
    { t: 'rows', items: [
      { title: 'Company details', chevron: true, open: 'close+screen:companyRecord' },
      { title: 'Shareholding', chevron: true, open: 'close+screen:companyShares' },
      { title: 'GST & Tax', chevron: true, open: 'close+screen:companyTax' },
      { title: 'HMRC', chevron: true, open: 'close+screen:companyHmrc' },
      { title: 'SEIS Advance Assurance', chevron: true, open: 'close+screen:companySeis' },
      { title: 'Raise funds', chevron: true, open: 'close+screen:companyFunds' }
    ] },
    { t: 'rows', title: 'Pending items', items: [
      { icon: 'type', title: 'Name', sub: 'Done', open: 'chat' },
      { icon: 'building-2', title: 'Registration', sub: 'Done', open: 'close+screen:companyRecord' },
      { icon: 'link', title: 'Web address', sub: 'Done', open: 'close+screen:website' },
      { icon: 'palette', title: 'Logo', sub: 'Done', open: 'chat' },
      { icon: 'chart-pie', title: 'Ownership', badge: { label: 'Up next', tone: 'brand' }, open: 'close+screen:companyShares' }
    ] }
  ]
});

BB.sheet('menuAppMarketing', {
  title: 'Marketing Hub',
  body: [ { t: 'rows', items: [
    { title: 'Research', chevron: true, open: 'close+screen:research' },
    { title: 'Social media', chevron: true, open: 'close+screen:marketing' },
    { title: 'Build my app', chevron: true, open: 'close+screen:app' },
    { title: 'Build my website', chevron: true, open: 'close+screen:website' },
    { title: 'Launch my store', chevron: true, open: 'close+screen:store' }
  ] } ]
});

BB.sheet('menuAppSales', {
  title: 'Customer & Sales Hub',
  body: [ { t: 'rows', items: [
    { title: 'Find customers', chevron: true, open: 'close+screen:sales' },
    { title: 'Manage customers', chevron: true, open: 'close+screen:customers' },
    { title: 'Contracts', chevron: true, open: 'close+screen:contracts' }
  ] } ]
});

BB.sheet('menuAppAccounting', {
  title: 'Accounting Hub',
  body: [ { t: 'rows', items: [
    { title: 'Invoicing', chevron: true, open: 'close+screen:invoicing' },
    { title: 'Banking', chevron: true, open: 'close+screen:banking' },
    { title: 'Xero', chevron: true, open: 'close+screen:accountingXero' },
    { title: 'Zoho Books', chevron: true, open: 'close+screen:accountingZohoBooks' }
  ] } ]
});

BB.sheet('menuAppHr', {
  title: 'HR Hub',
  body: [ { t: 'rows', items: [
    { title: 'Hire and payroll', chevron: true, open: 'close+screen:hr' },
    { title: 'Manage team & roles', chevron: true, open: 'close+screen:team' },
    { title: 'Templates & contracts', chevron: true, open: 'close+screen:hrTemplates' }
  ] } ]
});

BB.sheet('menuAppLegal', {
  title: 'Legal Hub',
  body: [ { t: 'rows', items: [
    { title: 'Business structure', chevron: true, open: 'close+screen:legalStructure' },
    { title: 'Privacy policy', chevron: true, open: 'close+screen:legalPrivacy' },
    { title: 'Data protection fee', chevron: true, open: 'close+screen:legalIco' },
    { title: 'Licences and permits', chevron: true, open: 'close+screen:legalLicences' },
    { title: 'Cyber Essentials', chevron: true, open: 'close+screen:legalCyber' }
  ] } ]
});

BB.sheet('menuAppApps', {
  title: 'Apps',
  body: [ { t: 'rows', items: [
    { title: 'My apps', chevron: true, open: 'close+screen:appsMine' },
    { title: 'Available apps', chevron: true, open: 'close+screen:integration' }
  ] } ]
});

BB.sheet('menuAppSignOut', {
  title: 'Sign out of BossBuddy?',
  text: 'Everything is saved. You can sign back in with a six-digit code whenever you like.',
  actions: [
    { label: 'Yes, sign me out', style: 'danger', open: 'close+toast:Signed out' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

/* ============================= COMMUNITY ============================= */
/* Community mode (community_mode.dart): white top bar (search, messages, My settings),
   the app's own bottom bar Feed · Ranks · Post · Events · Members. */

(function () {
  var POST = 'screen:communityPost', MEMBER = 'screen:communityMember';

  /* The app's top bar (community_mode.dart _TopBar), drawn by blocks/community.js and stuck to the top of each tab:
     back, the round mark, "Community", Search, (Events only) the calendar-plus host menu, Messages with the red
     unread count, My settings. */
  function TOP(events) {
    var acts = [ { icon: 'search', label: 'Search the community', open: 'screen:communitySearch' } ];
    if (events) acts.push({ icon: 'calendar-plus', label: 'Host an event, Hosting and My calendars', open: 'sheet:communityHostMenu' });
    acts.push({ icon: 'message-circle', label: 'Messages', badge: '2', open: 'screen:communityMessages' });
    acts.push({ icon: 'user-cog', label: 'My settings', open: 'screen:communitySettings' });
    return { t: 'commTop', title: 'Community', back: 'back', actions: acts };
  }

  /* The four actions under every post card (community_post.dart). Like: tap likes (turns blue);
     press and hold opens the reaction picker over the button (the pop-up). */
  function actions(comment) {
    return [
      { label: 'Like', icon: 'thumbs-up', flip: { label: 'Like' }, hold: 'popup:communityReact' },
      { label: 'Comment', icon: 'message-circle', open: comment || POST },
      { label: 'Repost', icon: 'repeat', open: 'sheet:communityRepost' },
      { label: 'Share', icon: 'send', open: 'sheet:communitySend' }
    ];
  }

  /* One PostCard (blocks/community.js commPost): author (opens their page), Follow + ⋯, the words (open the post),
     media / poll / event poster, who reacted (sheet) and the counts, then the four actions. */
  function post(p) {
    return { t: 'commPost', av: p.av, name: p.name, role: p.role, headline: p.headline, meta: p.meta, detail: !!p.detail,
      author: { open: p.mine ? 'screen:communitySettings' : (p.member || MEMBER) },
      follow: p.follow ? { label: 'Follow', on: p.follow === 'Following', flip: { label: 'Following' } } : null,
      menu: { label: 'More for this post', open: p.mine ? 'sheet:communityPostMenuMine' : 'sheet:communityPostMenu' },
      solved: p.solved ? 'Solved' : null,
      title: p.title, text: p.text, body: { open: p.detail ? null : POST },
      extra: p.extra || [],
      who: { label: p.likes, open: 'sheet:communityReactions' },
      counts: { label: p.counts, open: p.detail ? 'toast:Add a comment…' : POST },
      actions: actions(p.detail ? 'toast:Add a comment…' : null) };
  }

  var P = {
    priya: post({ av: 'PS', name: 'Priya Sharma', headline: 'Founder, Saffron & Co · Seed', meta: '2h · Wins this Week · Sales', follow: 'Follow',
      title: 'Our first retail chain', text: 'We just signed our first retail chain: 20 stores across Jaipur. Six months ago I was packing every order myself. Thank you to everyone here who answered my pricing questions.',
      extra: [ { t: 'stats', items: [ { label: 'across Jaipur', value: '20 stores', tone: 'success' } ] } ],
      likes: 'Meera Oberoi and 23 others', counts: '8 comments · 2 reposts' }),
    dev: post({ av: 'DL', name: 'Dev Lal', role: 'Team', headline: 'Community lead, BossBuddy', meta: '3h', follow: 'Following',
      text: 'Our biggest meetup of the year is on. 156 founders going already. Short talks, open tables by industry, and the whole BossBuddy team.',
      extra: [ { t: 'card', icon: 'calendar', tone: 'brand', title: 'BossBuddy Founders Meetup, Bengaluru', text: 'BOSSBUDDY EVENT\nSat 20 Dec · Bangalore International Centre', open: 'screen:communityEvent',
        buttons: [ { label: 'See event', icon: 'arrow-right', style: 'secondary', open: 'screen:communityEvent' } ] } ],
      likes: 'Priya Sharma and 58 others', counts: '21 comments · 9 reposts' }),
    meera: post({ av: 'MO', name: 'Meera Oberoi', role: 'Mentor', headline: 'Founder, Ledgerly · Mentor', meta: '4h · Tips & How-tos · Sales', follow: 'Following',
      text: 'Tip for anyone pricing for a chain: quote per store per month, not per unit. It keeps your margin safe when volumes swing.',
      likes: 'Sahil Bhatt and 41 others', counts: '12 comments · 6 reposts' }),
    yusuf: post({ av: 'YO', name: 'Yusuf Omar', headline: 'Founder, Kiln Coffee Roasters', meta: '6h', follow: 'Follow',
      text: 'A quick tour of our new roastery. Built on a tight budget, happy to share the supplier list with anyone opening a café.',
      extra: [ { t: 'video', title: 'A quick tour of our new roastery', length: '0:10' } ],
      likes: 'Priya Sharma and 46 others', counts: '9 comments · 4 reposts' }),
    arjun: post({ av: 'AK', name: 'Arjun Kapoor', headline: 'Founder, Northbeam Studio · Pre-seed', meta: 'Yesterday', follow: 'Follow',
      text: 'Moved Northbeam into our first real studio this week. Three desks, one big wall for sketches, and coffee that is finally good.',
      extra: [ { t: 'commGallery', count: 3, label: 'Open 3 photos', open: 'screen:communityPhotos' } ],
      likes: 'Jaya Thomas and 37 others', counts: '7 comments · 1 repost' }),
    jaya: post({ av: 'JT', name: 'Jaya Thomas', headline: 'Founder, Kindred Labs', meta: 'Yesterday · Ask the Community', follow: 'Follow',
      title: 'Which do you use to send invoices?', text: 'Moving off spreadsheets this month. What do the rest of you use?',
      extra: [ { t: 'poll', options: [ { label: 'Xero', votes: 14 }, { label: 'Zoho Books', votes: 6 }, { label: 'BossBuddy Invoicing', votes: 19 }, { label: 'Still a spreadsheet', votes: 4 } ], voted: -1, foot: '43 votes', change: true } ],
      likes: 'Sahil Bhatt and 12 others', counts: '6 comments · 0 reposts' }),
    rajesh: post({ av: 'RK', name: 'Rajesh Kumar', headline: 'Founder, Bright Bakes Ltd', meta: 'Yesterday · Ask the Community · Sales', mine: true,
      title: 'How do you price afternoon tea boxes for cafés?', text: 'Green Leaf Cafe wants Afternoon tea cakes every month. I charge £180 a month now. Per box or per month?',
      likes: 'Asha Shah and 5 others', counts: '4 comments · 0 reposts' }),
    sahil: post({ av: 'SB', name: 'Sahil Bhatt', headline: 'Founder, Invoicely · Bootstrapped', meta: 'Yesterday · Ask the Community', follow: 'Follow', solved: true,
      title: 'How did you find your first accountant?', text: 'I am at 30 invoices a month and doing it all myself on Sundays.',
      likes: 'Jaya Thomas and 10 others', counts: '17 comments · 0 reposts' }),
    jayaWin: post({ av: 'JT', name: 'Jaya Thomas', headline: 'Founder, Kindred Labs', meta: '2d · Wins this Week', follow: 'Follow',
      text: 'Kindred Labs is now VAT registered and our first enterprise invoice was paid on time. Small wins count.',
      likes: 'Dev Lal and 32 others', counts: '5 comments · 1 repost' })
  };

  /* _StartPost: my photo, then a round-ended box with the grey prompt (it opens New post) */
  var START = { t: 'commStart', av: 'RK', text: 'Share a win, a tip or a question', open: 'screen:communityCompose' };
  var TRENDING = { t: 'card', icon: 'trending-up', title: 'Trending posts', rows: [
    { avatar: 'MO', title: 'Tip for anyone pricing for a chain', sub: 'Meera Oberoi · 42 reactions', chevron: true, open: POST },
    { avatar: 'SB', title: 'How did you find your first accountant?', sub: 'Sahil Bhatt · 17 comments', chevron: true, open: POST },
    { avatar: 'DL', title: 'Highlights from last month\'s Founders Meetup', sub: 'Dev Lal · 88 reactions', chevron: true, open: POST }
  ] };
  var NO_POSTS = { t: 'empty', icon: 'newspaper', title: 'No posts here yet.' };
  var SPACE_EMPTY = { t: 'empty', icon: 'inbox', title: 'Nothing in this space yet', text: 'Start it off: post here and others will join in.' };

  /* A space chip filters the feed in place: the space's header, its topic chips, its posts. */
  function space(icon, name, count, topics) {
    return [
      { t: 'card', icon: icon, tone: 'brand', title: name, text: count },
      { t: 'text', text: 'Topics in ' + name, muted: true },
      { t: 'chips', quiet: true, items: ['All', 'Sales', 'Marketing', 'Hiring', 'Funding'], sel: 0, bodies: [
        [ START ].concat(topics.all),
        [ START ].concat(topics.sales.length ? topics.sales : [ SPACE_EMPTY ]),
        [ START, SPACE_EMPTY ], [ START, SPACE_EMPTY ], [ START, SPACE_EMPTY ]
      ] }
    ];
  }

  /* _Chips: the white strip of round filter pills (chosen = sunken grey), then _StartPost, then the posts */
  var FEED = [
    TOP(false),
    { t: 'chips', quiet: true, items: ['For you', 'Following', 'Wins', 'Ask', 'Tips', 'Videos', 'Wins this Week · 4 new', 'Tips & How-tos · 2 new', 'Ask the Community · 5 new'], sel: 0, bodies: [
      [ START, P.priya, P.dev, TRENDING, P.meera, P.yusuf, P.jaya, P.arjun, P.rajesh, P.sahil ],
      [ START, P.dev, P.meera ],
      [ START, P.priya, P.arjun ],
      [ START, P.jaya, P.rajesh, P.sahil ],
      [ START, P.meera ],
      [ START, P.yusuf ],
      space('trophy', 'Wins this Week', '42 posts', { all: [ P.priya, P.jayaWin ], sales: [ P.priya ] }),
      space('lightbulb', 'Tips & How-tos', '18 posts', { all: [ P.meera ], sales: [ P.meera ] }),
      space('circle-help', 'Ask the Community', '63 posts', { all: [ P.jaya, P.rajesh, P.sahil ], sales: [ P.rajesh ] })
    ] }
  ];

  /* ------------------------------ Ranks ------------------------------ */
  function board(top, rows, time) {
    return [
      { t: 'tiles', cols: 3, items: top.map(function (r, i) { return { icon: 'trophy', title: r[0], text: '#' + (i + 1) + ' · ' + r[1] + ' pts', open: MEMBER }; }) },
      { t: 'text', text: 'Updated ' + time, muted: true },
      { t: 'rows', items: rows.map(function (r, i) { return { avatar: String(i + 4), title: r[0], sub: r[1], value: r[2], badge: r[3], open: MEMBER }; }) },
      { t: 'rows', title: 'How to earn points', items: [
        { icon: 'notebook-pen', title: 'Write a post', value: '+10' },
        { icon: 'messages-square', title: 'Answer a question', value: '+15' },
        { icon: 'trophy', title: 'Share a win', value: '+20' },
        { icon: 'thumbs-up', title: 'Get a like', value: '+1' }
      ] }
    ];
  }
  var RANKS = [
    TOP(false),
    { t: 'gap' },
    { t: 'text', text: 'The founders helping most, by points from posts, answers and wins.', muted: true },
    { t: 'chips', items: ['This week', 'This month', 'All time'], sel: 0, bodies: [
      board([ ['Sahil Bhatt', 340], ['Priya Sharma', 295], ['Meera Oberoi', 260] ], [
        ['Jaya Thomas', 'Founder, Kindred Labs', '185 points', { label: 'up 3', tone: 'success' }],
        ['Arjun Kapoor', 'Founder, Northbeam Studio · Pre-seed', '140 points', { label: 'down 1', tone: 'danger' }],
        ['Yusuf Omar', 'Founder, Kiln Coffee Roasters', '95 points', { label: 'no change', tone: 'neutral' }]
      ], '9:00 AM'),
      board([ ['Priya Sharma', 1240], ['Meera Oberoi', 1105], ['Sahil Bhatt', 980] ], [
        ['Dev Lal', 'Community lead, BossBuddy', '760 points', { label: 'up 2', tone: 'success' }],
        ['Jaya Thomas', 'Founder, Kindred Labs', '610 points', { label: 'no change', tone: 'neutral' }],
        ['Arjun Kapoor', 'Founder, Northbeam Studio · Pre-seed', '455 points', { label: 'New', tone: 'info' }]
      ], '9:00 AM'),
      board([ ['Meera Oberoi', 8420], ['Dev Lal', 7310], ['Priya Sharma', 5980] ], [
        ['Sahil Bhatt', 'Founder, Invoicely · Bootstrapped', '4,120 points', { label: 'no change', tone: 'neutral' }],
        ['Jaya Thomas', 'Founder, Kindred Labs', '2,860 points', { label: 'up 1', tone: 'success' }],
        ['Yusuf Omar', 'Founder, Kiln Coffee Roasters', '1,940 points', { label: 'down 1', tone: 'danger' }]
      ], '9:00 AM')
    ] },
    { t: 'card', icon: 'user', title: 'Your place', value: '#18 · 40 points', text: 'Share a win or answer a question to move up.' }
  ];

  /* ------------------------------ Events ------------------------------ */
  /* _EventRow (blocks/community.js commEvent): cover with the date stamp, From…, title, day line, place, going + price,
     the I'm going pill. The rows open as before. */
  var EV = {
    featured: { t: 'commFeatured', line: 'From BossBuddy · Sat 20 Dec', title: 'BossBuddy Founders Meetup, Bengaluru',
      going: 'Dev Lal, Meera Oberoi and 154 others going', open: 'screen:communityEvent' },
    breakfast: { t: 'commEvent', day: '6', month: 'DEC', from: 'From Luma', title: 'Founders\' breakfast: Koramangala', when: 'Sat · 8:30 – 10:30 AM', where: 'Third Wave Coffee, Koramangala', going: '18 going', faces: ['PS', 'AK'], price: 'Free', open: 'screen:communityEventLuma' },
    pitch: { t: 'commEvent', day: '12', month: 'DEC', from: 'From Meetup', title: 'Pitch night: 10 startups, 4 angels', when: 'Fri · 7:00 – 9:30 PM', where: '91springboard, HSR Layout', going: '27 going', faces: ['SB', 'MO', 'JT'], price: 'Free', open: 'screen:communityEventLuma' },
    leeds: { t: 'commEvent', day: '27', month: 'DEC', from: 'Hosted by Rajesh Kumar', title: 'Founders breakfast, Leeds', when: 'Sun · 9:00 AM', where: 'Leeds', going: '4 going', faces: ['RK'], price: 'Free', badge: { label: '16 spots left', tone: 'info' }, goingBtn: false, open: 'screen:communityEventHosted' },
    ai: { t: 'commEvent', day: '9', month: 'DEC', from: 'From Luma', title: 'AI tools for two-person teams', when: 'Tue · 7:30 – 8:30 PM IST', where: 'Online', online: true, going: '88 going', faces: ['DL', 'YO'], price: 'Free', open: 'screen:communityEventLuma' },
    live: { t: 'commEvent', day: '15', month: 'DEC', from: 'From BossBuddy', title: 'Live: how to win your first 100 customers', when: 'Mon · 6:30 – 7:30 PM IST', where: 'Online', online: true, going: '214 going', faces: ['MO', 'PS', 'DL'], price: 'Free', open: 'screen:communityEvent' }
  };
  /* _YourEvents: the events I am going to or host */
  var YOURS = [
    { t: 'section', title: 'Your events', action: { label: 'See all', open: 'screen:communityYourEvents' } },
    { t: 'rows', items: [ { icon: 'calendar', title: 'BossBuddy Founders Meetup, Bengaluru', sub: 'Sat · 4:00 – 7:00 PM', chevron: true, open: 'screen:communityEvent' } ] }
  ];
  function evList(featured, near, online, hint) {
    var out = YOURS.slice();
    if (!featured && !near.length && !online.length) return out.concat([ { t: 'empty', icon: 'calendar-days', title: 'No events coming up here', text: hint } ]);
    if (featured) out.push(EV.featured);
    if (near.length) out.push.apply(out, [ { t: 'commHead', text: 'In person in Bengaluru' } ].concat(near));
    if (online.length) out.push.apply(out, [ { t: 'commHead', text: 'Online' } ].concat(online));
    out.push({ t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Reading events' });
    return out;
  }
  function whenEmpty(title) { return YOURS.concat([ { t: 'empty', icon: 'calendar-days', title: title, text: 'Try Any time to see everything coming up.' } ]); }
  /* For one kind: the five When choices (Any time, Today, This week, This weekend, This month). */
  function byWhen(all, week) { return [ all, whenEmpty('No events today'), week, whenEmpty('No events this weekend'), all ]; }
  /* Events top (design A): City ▾ (the city sheet), When ▾ and the kind ▾ open choice sheets and switch the list. */
  var EVENTS = [
    TOP(true),
    { t: 'commPickers', city: { label: 'Bengaluru', open: 'sheet:communityEventsCity' },
      line: 'From Luma, Eventbrite and Meetup, and events BossBuddy found on the web: you book on their site. Events members host or share, and BossBuddy\'s own, you join here.',
      pills: [
        { id: 'When', title: 'When', items: ['Any time', 'Today', 'This week', 'This weekend', 'This month'] },
        { id: 'Kind', title: 'Events', items: ['All events', 'Online · free', 'In person', 'By BossBuddy'] }
      ],
      bodies: [
        byWhen(evList(true, [EV.breakfast, EV.pitch, EV.leeds], [EV.ai, EV.live], ''), evList(false, [EV.pitch], [EV.ai, EV.live], '')),
        byWhen(evList(false, [], [EV.ai, EV.live], ''), evList(false, [], [EV.ai, EV.live], '')),
        byWhen(evList(true, [EV.breakfast, EV.pitch, EV.leeds], [], ''), evList(false, [EV.pitch], [], '')),
        byWhen(evList(true, [EV.leeds], [EV.live], ''), evList(false, [], [EV.live], ''))
      ] }
  ];

  /* ------------------------------ Members ------------------------------ */
  /* Members has its own tabs (Members · Requests · Sent · Connected), switched in place. */
  /* MemberRow (blocks/community.js commMember): avatar, name + role tag, headline, city · industry · followers, and
     the Connect / Requested pill (flips in place) or the blue Message pill. */
  function person(av, name, role, headline, meta, pill, open, active) {
    var p = pill === 'Connect' ? { kind: 'connect', open: 'sheet:communityConnectAsk', openOff: 'toast:Request taken back' }
      : pill === 'Requested' ? { kind: 'requested', open: 'toast:Request taken back', openOn: 'sheet:communityConnectAsk' }
      : { label: 'Message', icon: 'message-circle', style: 'filled', open: 'screen:communityChatPriya' };
    return { t: 'commMember', av: av, name: name, role: role, headline: headline, meta: meta, active: !!active, open: open || MEMBER, pill: p };
  }
  var M = {
    meera: person('MO', 'Meera Oberoi', 'Mentor', 'Founder, Ledgerly · Active now', 'Delhi · Fintech · 5,200 followers', 'Connect', null, true),
    priya: person('PS', 'Priya Sharma', '', 'Founder, Saffron & Co · Seed', 'Jaipur · D2C food · 1,800 followers', 'Requested'),
    dev: person('DL', 'Dev Lal', 'Team', 'Community lead, BossBuddy', 'Bengaluru · Community · 9,100 followers', 'Message', 'screen:communityMemberConnected'),
    arjun: person('AK', 'Arjun Kapoor', '', 'Founder, Northbeam Studio · Pre-seed', 'Mumbai · Design services · 356 followers', 'Connect'),
    jaya: person('JT', 'Jaya Thomas', '', 'Founder, Kindred Labs', 'Kochi · B2B SaaS · 640 followers', 'Connect'),
    sahil: person('SB', 'Sahil Bhatt', '', 'Founder, Invoicely · Bootstrapped · Active now', 'Ahmedabad · SaaS · 780 followers', 'Message', 'screen:communityMemberConnected', true),
    yusuf: person('YO', 'Yusuf Omar', '', 'Founder, Kiln Coffee Roasters', 'Hyderabad · Coffee · 290 followers', 'Connect')
  };
  function showing(n, list) {
    return [ { t: 'text', text: 'Showing ' + n + ' of 1,284', muted: true } ].concat(list, [ { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Loading…' } ]);
  }
  var MEMBERS_LIST = [
    { t: 'text', text: 'Connect with founders you\'d like to know. When they accept, you can message each other and see their updates first.' },
    { t: 'chips', items: ['All', 'Founders', 'Mentors', 'Team', 'Following', 'Near me'], sel: 0, bodies: [
      [ PICKERS() ].concat(showing(7, [ M.meera, M.priya, M.dev, M.arjun, M.jaya, M.sahil, M.yusuf ])),
      [ PICKERS() ].concat(showing(5, [ M.priya, M.arjun, M.jaya, M.sahil, M.yusuf ])),
      [ PICKERS() ].concat(showing(1, [ M.meera ])),
      [ PICKERS() ].concat(showing(1, [ M.dev ])),
      [ PICKERS(), { t: 'text', text: 'Showing 2 of 2', muted: true }, M.meera, M.dev ],
      [ PICKERS(true), { t: 'empty', icon: 'map-pin', title: 'Add your city to see founders near you',
        text: 'Near me shows founders who give the same city as you. Your city is on your profile in My settings.',
        button: { label: 'Add my city', open: 'screen:communitySettings' } } ]
    ] }
  ];
  function PICKERS(nearMe) {
    /* _PickPill row (City ▾ Industry ▾ Stage ▾), each opening its choice sheet */
    var items = [];
    if (!nearMe) items.push({ label: 'City', open: 'sheet:communityMembersCity' });
    items.push({ label: 'Industry', open: 'sheet:communityMembersIndustry' });
    items.push({ label: 'Stage', open: 'sheet:communityMembersStage' });
    return { t: 'commPickers', plain: true, links: items };
  }
  var REQUESTS = [
    { t: 'card', icon: 'user', title: 'Jaya Thomas wants to connect', text: 'Founder, Kindred Labs\n2 mutual connections · 3h\n\n"Hi Rajesh, we both sell to small teams. Happy to swap notes."', open: MEMBER,
      buttons: [
        { label: 'Accept', style: 'primary', open: 'toast:You and Jaya Thomas are connected' },
        { label: 'Not now', style: 'secondary', open: 'toast:Hidden. Jaya Thomas is not told.' }
      ] },
    { t: 'card', icon: 'user', title: 'Yusuf Omar wants to connect', text: 'Founder, Kiln Coffee Roasters\n1 mutual connection · 1d', open: MEMBER,
      buttons: [
        { label: 'Accept', style: 'primary', open: 'toast:You and Yusuf Omar are connected' },
        { label: 'Not now', style: 'secondary', open: 'toast:Hidden. Yusuf Omar is not told.' }
      ] },
    { t: 'empty', icon: 'user-check', title: 'You\'re all caught up', text: 'New requests show here and in the bell. (Shown when no one is waiting.)' }
  ];
  var SENT = [
    { t: 'commMember', av: 'PS', name: 'Priya Sharma', headline: 'Founder, Saffron & Co · Seed', meta: 'Jaipur · D2C food', open: MEMBER,
      pill: { label: 'Withdraw', style: 'plain', open: 'toast:Request taken back' } },
    { t: 'empty', icon: 'clock', title: 'No requests waiting', text: 'Ask members to connect from their page or the Members tab.' }
  ];
  function friend(av, name, headline, meta) {
    return { t: 'commMember', av: av, name: name, headline: headline, meta: meta, open: 'screen:communityMemberConnected',
      pill: { label: 'Message', icon: 'message-circle', style: 'filled', open: 'screen:communityChatPriya' } };
  }
  var CONNECTED = [
    friend('DL', 'Dev Lal', 'Community lead, BossBuddy', 'Bengaluru · Community'),
    friend('SB', 'Sahil Bhatt', 'Founder, Invoicely · Bootstrapped', 'Ahmedabad · SaaS'),
    friend('AS', 'Asha Shah', 'Co-founder, Bright Bakes Ltd', 'London · Food & drink'),
    friend('TR', 'Tom Reid', 'Bright Bakes Ltd', 'London · Food & drink'),
    { t: 'empty', icon: 'users', title: 'No connections yet', text: 'Connect with founders you\'d like to talk to. Once they accept, you can message each other.' }
  ];
  function membersTabs(sel) {
    return [ { t: 'segmented', items: ['Members', 'Requests (2)', 'Sent (1)', 'Connected (4)'], sel: sel || 0, bodies: [ MEMBERS_LIST, REQUESTS, SENT, CONNECTED ] } ];
  }

  /* community_mode.dart: the app draws its own top bar (bar: false here, the commTop block on each tab) and its own
     bottom bar Feed · Ranks · Post · Events · Members. */
  BB.screen('community', {
    title: 'Community',
    bar: false,
    tabs: [
      { label: 'Feed', body: FEED },
      { label: 'Ranks', body: RANKS },
      { label: 'Events', body: EVENTS },
      { label: 'Members', body: [ TOP(false), { t: 'gap' } ].concat(membersTabs(0)) }
    ],
    bottomBar: [
      { icon: 'newspaper', label: 'Feed', tab: 0 },
      { icon: 'chart-column', label: 'Ranks', tab: 1 },
      { icon: 'plus', label: 'Post', primary: true, open: 'screen:communityCompose' },
      { icon: 'calendar', label: 'Events', tab: 2 },
      { icon: 'users', label: 'Members', tab: 3 }
    ]
  });

  /* Events you host (openEventsHostMenu): the sheet behind the calendar-plus icon on the Events tab. */
  BB.sheet('communityHostMenu', {
    title: 'Events you host',
    body: [ { t: 'rows', items: [
      { icon: 'calendar-plus', title: 'Host an event', chevron: false, open: 'close+screen:communityHostEvent' },
      { icon: 'calendar-check', title: 'Hosting', chevron: false, open: 'close+screen:communityHosting' },
      { icon: 'calendar-sync', title: 'My calendars', chevron: false, open: 'close+screen:communityCalendars' }
    ] } ]
  });

  /* The connect lists on their own (sections.js points here): the Members tab's own tabs, Requests first. */
  BB.screen('communityConnect', {
    title: 'Members',
    body: membersTabs(1)
  });

  /* ---------------------------- post page ----------------------------- */
  var DETAIL = post({ av: 'PS', name: 'Priya Sharma', headline: 'Founder, Saffron & Co · Seed', meta: '2h · Wins this Week · Sales', follow: 'Follow', detail: true,
    title: 'Our first retail chain', text: 'We just signed our first retail chain: 20 stores across Jaipur. Six months ago I was packing every order myself. Thank you to everyone here who answered my pricing questions.',
    extra: [ { t: 'stats', items: [ { label: 'across Jaipur', value: '20 stores', tone: 'success' } ] } ],
    likes: 'Meera Oberoi and 23 others', counts: '8 comments · 2 reposts' });

  function comment(c) {
    return { t: 'card', icon: 'user', title: c.name, text: c.text + '\n' + c.when + (c.helped ? ' · ' + c.helped : ''), badge: c.solved ? { label: 'Solved it', tone: 'success' } : undefined,
      open: c.mine ? 'screen:communitySettings' : MEMBER,
      buttons: [
        { label: c.likes ? 'Like ' + c.likes : 'Like', icon: 'thumbs-up', style: 'quiet', flip: { label: 'Like ' + ((c.likes || 0) + 1), style: 'primary' } },
        { label: 'Reply', style: 'quiet', open: 'toast:Replying to ' + c.name.split(' · ')[0] },
        { label: '', icon: 'ellipsis-vertical', style: 'quiet', open: c.mine ? 'sheet:communityCommentMenuMine' : 'sheet:communityCommentMenu' }
      ] };
  }
  var C = {
    meera: comment({ name: 'Meera Oberoi · Mentor', text: 'Huge, Priya! Per-store pricing worked then?', when: '1h', likes: 6, solved: true }),
    priya: comment({ name: 'Priya Sharma', text: 'It did. Thank you for that tip, it saved the deal.', when: '58m', likes: 3, helped: 'Helped 4 founders' }),
    sahil: comment({ name: 'Sahil Bhatt', text: 'Congratulations! How long did the chain take to say yes?', when: '45m', likes: 2 }),
    me: comment({ name: 'Rajesh Kumar', text: 'Brilliant news. Saving this for when I pitch to cafés.', when: '20m', mine: true })
  };
  var MORE_REPLIES = { t: 'fold', title: 'More replies (3)', body: [
    comment({ name: 'Jaya Thomas', text: 'Three months for ours, and two tastings.', when: '40m', likes: 1 }),
    comment({ name: 'Arjun Kapoor', text: 'Well done Priya.', when: '30m' }),
    comment({ name: 'Dev Lal', text: 'Share this at the meetup on Saturday!', when: '25m', likes: 4 })
  ] };

  BB.screen('communityPost', {
    title: 'Priya Sharma\'s post',
    body: [
      DETAIL,
      { t: 'fold', title: 'Ask CAI to sum up this thread', body: [
        { t: 'note', tone: 'brand', icon: 'sparkles', text: 'CAI\'s summary of 8 comments\n\nMembers congratulate Priya on the Jaipur retail chain. Meera asks whether per-store pricing worked and Priya says it saved the deal. Sahil and Rajesh ask how long the chain took to agree.' },
        { t: 'text', text: 'Used one credit.', muted: true },
        { t: 'text', text: 'A summary can miss things, so read the comments too.', muted: true },
        { t: 'button', label: 'Sum it up again', icon: 'sparkles', style: 'secondary', open: 'toast:CAI is reading the thread...' }
      ] },
      { t: 'section', title: '8 comments' },
      { t: 'segmented', items: ['Most relevant', 'Oldest first'], sel: 0, bodies: [
        [ C.meera, C.priya, C.sahil, C.me, MORE_REPLIES ],
        [ C.meera, C.sahil, C.priya, C.me, MORE_REPLIES ]
      ] },
      { t: 'empty', icon: 'message-circle', title: 'No comments yet. Start the conversation.', text: 'Shown on a post with no comments.' }
    ],
    footer: [ { t: 'composer', placeholder: 'Add a comment…', open: 'toast:Posted to the community' } ]
  });
})();

/* ---------- first visit: intro (shown once) and the join form ---------- */

BB.screen('communityIntro', {
  title: 'Founders Community',
  actions: [ { icon: 'x', label: 'Skip', open: 'screen:community' } ],
  body: [
    { t: 'progress', label: 'Step 1 of 3', value: 0.33 },
    { t: 'rows', items: [
      { avatar: 'MO', title: 'Meera Oak', sub: 'Ledgerly · Pune', value: 'Follow' },
      { avatar: 'DS', title: 'Dev Shah', sub: 'Kulfi Co · Delhi', value: 'Follow' }
    ] },
    { t: 'intro', title: 'Meet founders like you', text: 'Follow people building in your city and your industry.' }
  ],
  footer: [ { label: 'Next', style: 'primary', open: 'screen:communityIntro2' } ]
});

BB.screen('communityIntro2', {
  title: 'Founders Community',
  actions: [ { icon: 'x', label: 'Skip', open: 'screen:community' } ],
  body: [
    { t: 'progress', label: 'Step 2 of 3', value: 0.66 },
    { t: 'card', avatar: 'AR', title: 'Asha Rao', text: 'asked · 2h\n\nHow did you price your first B2B plan?\n12 answers · 24 helpful' },
    { t: 'card', avatar: 'MO', title: 'Meera Oak', text: 'Start high, then give your first 5 customers a founding price.' },
    { t: 'intro', title: 'Ask, get real answers', text: 'From founders who have done it. No ads, no sellers.' }
  ],
  footer: [ { label: 'Next', style: 'primary', open: 'screen:communityIntro3' } ]
});

BB.screen('communityIntro3', {
  title: 'Founders Community',
  actions: [ { icon: 'x', label: 'Skip', open: 'screen:community' } ],
  body: [
    { t: 'progress', label: 'Step 3 of 3', value: 1 },
    { t: 'card', icon: 'calendar', title: 'Founders breakfast', text: 'DEC 13\nSat 9:00 am · Bengaluru\n14 going', value: 'Join' },
    { t: 'intro', title: 'Meet up in person', text: 'Breakfasts and demo days near you, run by members.' }
  ],
  footer: [ { label: 'Enter the Community', style: 'primary', open: 'screen:community' } ]
});

BB.screen('communityJoin', {
  title: 'Community',
  body: [
    { t: 'steps', items: [
      { title: 'Rules', sub: 'Step 1 of 2', done: false },
      { title: 'Your profile', done: false }
    ] },
    { t: 'intro', title: 'The community rules', text: 'Read them first. Joining means you agree to them.' },
    { t: 'rows', items: [
      { avatar: '1', title: 'Be kind. Disagree with ideas, never attack people.' },
      { avatar: '2', title: 'Share what helps: wins, questions, tips and honest lessons.' },
      { avatar: '3', title: 'No spam, no selling in every post, and no chain messages.' },
      { avatar: '4', title: 'No scams, fake offers or requests for money.' },
      { avatar: '5', title: 'Keep other founders\' private details private.' },
      { avatar: '6', title: 'Your name, photo, headline and posts are seen by every member.' },
      { avatar: '7', title: 'Report anything that breaks these rules. Our staff read every report and may hide posts or suspend members.' }
    ] }
  ],
  footer: [ { label: 'Agree and continue', style: 'primary', open: 'screen:communityJoinProfile' } ]
});

BB.screen('communityJoinProfile', {
  title: 'Community',
  body: [
    { t: 'steps', items: [
      { title: 'Rules', sub: 'Done', done: true, open: 'back' },
      { title: 'Your profile', sub: 'Step 2 of 2' }
    ] },
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', text: 'Founder, Bright Bakes Ltd\nLondon · Food & drink' },
    { t: 'section', title: 'How members will see you' },
    { t: 'field', label: 'Your name', placeholder: 'Leave empty to use your account\'s name' },
    { t: 'field', label: 'Headline', value: 'Founder, Bright Bakes Ltd', placeholder: 'Founder, Greenleaf Foods' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'Industry', value: 'Food & drink' },
    { t: 'field', label: 'About you', kind: 'area', value: 'Cakes and afternoon tea for cafés across London.' }
  ],
  footer: [
    { label: 'Back to the rules', style: 'quiet', open: 'back' },
    { label: 'Join the community', style: 'primary', open: 'screen:community+toast:You\'re in. Opening the feed…' }
  ]
});

/* ---------------------------- post bits ----------------------------- */

BB.screen('communityPhotos', {
  title: '3 photos',
  body: [
    { t: 'card', icon: 'image', title: 'Photo 1 of 3', text: 'The new studio.' },
    { t: 'card', icon: 'image', title: 'Photo 2 of 3', text: 'The team at the sketch wall.' },
    { t: 'card', icon: 'image', title: 'Photo 3 of 3', text: 'Coffee that is finally good.' }
  ]
});

/* The reaction picker: press and hold Like, a row of six floats over the button (ReactButton). */
BB.popup('communityReact', { items: [
  { icon: 'thumbs-up', label: 'Like' },
  { icon: 'party-popper', label: 'Celebrate' },
  { icon: 'hand-heart', label: 'Support' },
  { icon: 'heart', label: 'Love' },
  { icon: 'lightbulb', label: 'Insightful' },
  { icon: 'laugh', label: 'Funny' }
] });

(function () {
  function who(list) {
    return [ { t: 'rows', items: list.map(function (r) { return { avatar: r[0], title: r[1], sub: r[2], icon: r[3], open: 'close+screen:communityMember' }; }) },
      { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Loading…' } ];
  }
  var MO = ['MO', 'Meera Oberoi', 'Founder, Ledgerly · Mentor', 'party-popper'], SB = ['SB', 'Sahil Bhatt', 'Founder, Invoicely · Bootstrapped', 'thumbs-up'],
    JT = ['JT', 'Jaya Thomas', 'Founder, Kindred Labs', 'thumbs-up'], DL = ['DL', 'Dev Lal', 'Community lead, BossBuddy', 'hand-heart'];
  BB.sheet('communityReactions', {
    title: 'Who reacted',
    body: [ { t: 'chips', items: ['All', 'Like 18', 'Celebrate 4', 'Support 2'], sel: 0, bodies: [ who([MO, SB, JT, DL]), who([SB, JT]), who([MO]), who([DL]) ] } ]
  });
})();

BB.sheet('communityRepost', {
  title: 'Repost',
  body: [
    { t: 'rows', items: [
      { icon: 'notebook-pen', title: 'Repost with your thoughts', sub: 'Write a few words above it', chevron: true, open: 'close+screen:communityComposeQuote' },
      { icon: 'repeat', title: 'Repost', sub: 'Share it with your followers straight away', open: 'close+toast:Reposted' }
    ] }
  ]
});

BB.sheet('communitySend', {
  title: 'Share',
  full: true,
  body: [
    { t: 'section', title: 'Share outside the Community' },
    { t: 'tiles', cols: 3, items: [
      { icon: 'message-square', title: 'WhatsApp', open: 'toast:Opens WhatsApp in the browser' },
      { icon: 'camera', title: 'Instagram', open: 'toast:Opens Instagram in the browser' },
      { icon: 'briefcase', title: 'LinkedIn', open: 'toast:Opens LinkedIn in the browser' },
      { icon: 'link', title: 'Copy link', open: 'toast:Link copied' },
      { icon: 'share', title: 'More', open: 'toast:Opens the phone\'s share sheet' }
    ] },
    { t: 'text', text: 'Or send it to members', muted: true },
    { t: 'rows', title: 'Sending to', items: [
      { avatar: 'AS', title: 'Asha Shah', value: 'Remove Asha Shah' }
    ] },
    { t: 'text', text: 'You can send a post to ten members at once.', muted: true },
    { t: 'field', label: 'Find a member to send it to', placeholder: 'Type a name', hint: 'Type two letters or more.' },
    { t: 'rows', items: [
      { avatar: 'TR', title: 'Tom Reid', sub: 'Founder, Bright Bakes Ltd', open: 'toast:Tom Reid' }
    ] },
    { t: 'field', label: 'A note (optional)', kind: 'area', placeholder: '' }
  ],
  actions: [
    { label: 'Send', style: 'primary', open: 'close+toast:Sent to 1 member.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* ----------------------- menus, report, block ----------------------- */
/* showPostMenu / showCommentMenu / showMemberMenu / showMessageMenu: plain sheets of words, no title. */

BB.sheet('communityPostMenu', {
  body: [ { t: 'rows', items: [
    { title: 'Report this post', open: 'close+sheet:communityReport' },
    { title: 'Block Priya Sharma', danger: true, open: 'close+dialog:communityBlock' }
  ] } ]
});

BB.sheet('communityPostMenuMine', {
  body: [ { t: 'rows', items: [
    { title: 'Edit', open: 'close+screen:communityComposeEdit' },
    { title: 'Delete', danger: true, open: 'close+dialog:communityPostDelete' }
  ] } ]
});

BB.dialog('communityPostDelete', {
  title: 'Delete this post?',
  text: 'It goes from the feed for everyone, with its comments and reactions. This can\'t be undone.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Delete the post', style: 'danger', open: 'close+toast:Your post is deleted.' }
  ]
});

BB.sheet('communityCommentMenu', {
  body: [ { t: 'rows', items: [
    { title: 'Report this comment', open: 'close+sheet:communityReportComment' }
  ] } ]
});

BB.sheet('communityCommentMenuMine', {
  body: [ { t: 'rows', items: [
    { title: 'Delete', danger: true, open: 'close+dialog:communityCommentDelete' }
  ] } ]
});

BB.dialog('communityCommentDelete', {
  title: 'Delete this comment?',
  text: 'It goes for everyone. This can\'t be undone.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Delete the comment', style: 'danger', open: 'close+toast:The comment is deleted.' }
  ]
});

(function () {
  function report(id, title) {
    BB.sheet(id, {
      title: title,
      body: [
        { t: 'text', text: 'What is wrong with it?' },
        { t: 'checks', items: [ { title: 'Spam', on: true }, { title: 'Abuse or bullying' }, { title: 'A scam' }, { title: 'Something else' } ] },
        { t: 'field', label: 'Anything to add (optional)', kind: 'area' }
      ],
      actions: [
        { label: 'Send the report', style: 'primary', open: 'close+toast:Thank you. Our team will look at it.' },
        { label: 'Cancel', style: 'quiet', open: 'close' }
      ]
    });
  }
  report('communityReport', 'Report this post');
  report('communityReportComment', 'Report this comment');
  report('communityReportMember', 'Report Meera Oberoi');
  report('communityReportMessage', 'Report this message');
})();

BB.dialog('communityBlock', {
  title: 'Block Priya Sharma?',
  text: 'You won\'t see each other\'s posts, comments or messages. They aren\'t told. You can unblock them from your community settings.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Block Priya Sharma', style: 'danger', open: 'close+toast:You\'ve blocked Priya Sharma. You won\'t see each other here.' }
  ]
});

/* ------------------------------ compose ------------------------------ */
/* ComposePage: Post in the top bar (closes the page, then "Posted to the community");
   the kind chips change the fields in place; the bar at the foot adds a photo, an event, a poll. */

(function () {
  function fields(kind) {
    var title = { Post: 'Title (optional)', Wins: 'What did you achieve?', Ask: 'Your question in a line (optional)', Tips: 'Your tip in a line (optional)' }[kind];
    var space = { Post: 'General Posts', Wins: 'Wins this Week', Ask: 'Ask the Community', Tips: 'Tips & How-tos' }[kind];
    var out = [
      { t: 'field', label: 'Post in', value: space, kind: 'select', open: 'sheet:communityPostIn' },
      { t: 'field', label: 'Topic', value: 'Sales', kind: 'select', open: 'sheet:communityTopic' },
      { t: 'field', label: title, placeholder: title },
      { t: 'field', label: 'Post', kind: 'area', placeholder: 'What do you want to share? A win, a question, a tip…' }
    ];
    if (kind === 'Wins') out.push(
      { t: 'text', text: 'Number to show (optional)', muted: true },
      { t: 'field', label: '', placeholder: '₹10,00,000' },
      { t: 'field', label: '', placeholder: 'What it is, like Revenue in November' });
    out.push({ t: 'fold', title: 'Add a poll', body: [
      { t: 'field', label: '', placeholder: 'Option 1' },
      { t: 'field', label: '', placeholder: 'Option 2' },
      { t: 'button', label: 'Add an option', icon: 'plus', style: 'quiet', open: 'toast:Option 3' },
      { t: 'segmented', items: ['Open 1 day', 'Open 3 days', 'Open 7 days'], sel: 1 },
      { t: 'button', label: 'Remove the poll', icon: 'x', style: 'quiet', open: 'toast:Remove the poll' }
    ] });
    return out;
  }
  BB.screen('communityCompose', {
    title: 'New post',
    actions: [ { icon: 'send', label: 'Post', open: 'back+toast:Posted to the community' } ],
    body: [
      { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', icon: 'globe', text: 'Anyone in the community' },
      { t: 'chips', items: ['Post', 'Wins', 'Ask', 'Tips'], sel: 0, bodies: [ fields('Post'), fields('Wins'), fields('Ask'), fields('Tips') ] }
    ],
    footer: [
      { label: 'Add a photo', icon: 'image', style: 'quiet', open: 'toast:Choose a photo' },
      { label: 'Add an event', icon: 'calendar', style: 'quiet', open: 'sheet:communitySoon' }
    ]
  });
})();

BB.screen('communityComposeEdit', {
  title: 'Edit your post',
  actions: [ { icon: 'check', label: 'Save', open: 'back+toast:Saved' } ],
  body: [
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', icon: 'globe', text: 'Anyone in the community' },
    { t: 'field', label: 'Post in', value: 'Ask the Community', kind: 'select', open: 'sheet:communityPostIn' },
    { t: 'field', label: 'Topic', value: 'Sales', kind: 'select', open: 'sheet:communityTopic' },
    { t: 'field', label: 'Your question in a line (optional)', value: 'How do you price afternoon tea boxes for cafés?' },
    { t: 'field', label: 'Post', kind: 'area', value: 'Green Leaf Cafe wants Afternoon tea cakes every month. I charge £180 a month now. Per box or per month?' }
  ]
});

BB.screen('communityComposeQuote', {
  title: 'Repost',
  actions: [ { icon: 'send', label: 'Post', open: 'back+toast:Reposted' } ],
  body: [
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', icon: 'globe', text: 'Anyone in the community' },
    { t: 'field', label: 'Post', kind: 'area', placeholder: 'Add your thoughts…' },
    { t: 'card', avatar: 'PS', title: 'Priya Sharma', text: 'Our first retail chain\nWe just signed our first retail chain: 20 stores across Jaipur.' }
  ],
  footer: [
    { label: 'Add a photo', icon: 'image', style: 'quiet', open: 'toast:Choose a photo' },
    { label: 'Add an event', icon: 'calendar', style: 'quiet', open: 'sheet:communitySoon' }
  ]
});

BB.sheet('communityPostIn', {
  title: 'Post in',
  body: [ { t: 'rows', items: [
    { icon: 'messages-square', title: 'Community Chat', open: 'close' },
    { icon: 'newspaper', title: 'General Posts', open: 'close' },
    { icon: 'hand', title: 'Introductions', open: 'close' },
    { icon: 'trophy', title: 'Wins this Week', value: '✓', open: 'close' },
    { icon: 'lightbulb', title: 'Tips & How-tos', open: 'close' },
    { icon: 'circle-help', title: 'Ask the Community', open: 'close' },
    { icon: 'heart', title: 'Share the Love', open: 'close' }
  ] } ]
});

BB.sheet('communityTopic', {
  title: 'Topic',
  body: [ { t: 'rows', items: [
    { title: 'No topic', open: 'close' },
    { title: 'Sales', value: '✓', open: 'close' },
    { title: 'Marketing', open: 'close' },
    { title: 'Hiring', open: 'close' },
    { title: 'Funding', open: 'close' }
  ] } ]
});

/* communitySoon(context, title): the sheet carries the button's name as its title. */
BB.sheet('communitySoon', {
  title: 'Add an event',
  text: 'Coming next. We are building this part of the community now.'
});

/* -------------------------- member profile -------------------------- */

(function () {
  var POSTS = [
    { t: 'card', icon: 'user', title: 'Meera Oberoi · Mentor',
      text: '4h · Tips & How-tos · Sales\n\nTip for anyone pricing for a chain: quote per store per month, not per unit. It keeps your margin safe when volumes swing.\n\nSahil Bhatt and 41 others · 12 comments · 6 reposts',
      open: 'screen:communityPost',
      buttons: [
        { label: 'Like', icon: 'thumbs-up', style: 'quiet', flip: { label: 'Like', style: 'primary' }, hold: 'popup:communityReact' },
        { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
        { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
        { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
      ] },
    { t: 'card', icon: 'user', title: 'Meera Oberoi · Mentor',
      text: '3d\n\nOur Saturday founders\' breakfast in Delhi turned into a pricing clinic. Same time next month, bring your price list.\n\nArjun Kapoor and 28 others · 6 comments · 0 reposts',
      open: 'screen:communityPost',
      buttons: [
        { label: 'Like', icon: 'thumbs-up', style: 'quiet', flip: { label: 'Like', style: 'primary' }, hold: 'popup:communityReact' },
        { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
        { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
        { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
      ] },
    { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Loading…' }
  ];
  var FOLLOWERS = [
    { t: 'rows', items: [
      { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed', chevron: true, open: 'screen:communityMember' },
      { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Founder, Invoicely · Bootstrapped', chevron: true, open: 'screen:communityMemberConnected' },
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Founder, Bright Bakes Ltd', chevron: true, open: 'screen:communitySettings' }
    ] },
    { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Loading…' }
  ];
  var FOLLOWING = [
    { t: 'rows', items: [
      { avatar: 'DL', title: 'Dev Lal', sub: 'Community lead, BossBuddy', chevron: true, open: 'screen:communityMemberConnected' },
      { avatar: 'JT', title: 'Jaya Thomas', sub: 'Founder, Kindred Labs', chevron: true, open: 'screen:communityMember' }
    ] },
    { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Loading…' }
  ];
  var HEAD = [
    { t: 'card', icon: 'user', title: 'Meera Oberoi', badge: { label: 'Mentor', tone: 'brand' },
      text: 'Active now\nFounder, Ledgerly · Mentor\nDelhi · Fintech · Growing\n\n12 connections · 5,200 followers · 310 following · 48 posts · Follows you\nHelped 23 founders with an answer' },
    { t: 'buttons', items: [
      { label: 'ledgerly.in', icon: 'globe', style: 'link', open: 'toast:Opens ledgerly.in in the browser' },
      { label: 'LinkedIn', icon: 'external-link', style: 'link', open: 'toast:Opens LinkedIn in the browser' }
    ] },
    { t: 'progress', label: 'Level 6 · Guide', value: 0.7, text: '8,420 points · 580 to Level 7 · 9 week streak' },
    { t: 'text', text: 'Built Ledgerly to 40 people. Happy to help with pricing and first sales hires.' }
  ];
  var COMPANY = [
    { t: 'card', icon: 'building', title: 'Company', rows: [
      { title: 'Ledgerly', sub: 'Accounting for small shops' },
      { title: 'Stage', value: 'Growing' },
      { title: 'Team', value: '40 people' }
    ], text: 'From the company record' },
    { t: 'card', icon: 'trophy', title: 'Latest win', text: 'Ledgerly passed 10,000 shops this month.',
      buttons: [ { label: 'Read the post', style: 'link', open: 'screen:communityPost' } ] }
  ];
  function tabs(name) {
    return { t: 'chips', items: ['Posts · 48', 'Followers · 5,200', 'Following · 310'], sel: 0, bodies: [ POSTS, FOLLOWERS, FOLLOWING ] };
  }

  BB.screen('communityMember', {
    title: 'Meera Oberoi',
    actions: [ { icon: 'ellipsis-vertical', label: 'More for Meera Oberoi', open: 'sheet:communityMemberMenu' } ],
    body: HEAD.concat([
      { t: 'buttons', items: [
        { label: 'Connect', icon: 'plus', style: 'secondary', open: 'sheet:communityConnectAsk' },
        { label: 'Follow', icon: 'plus', style: 'secondary', on: true, flip: { label: 'Following', icon: 'check', style: 'quiet' } },
        { label: 'Message Meera Oberoi', icon: 'message-circle', style: 'quiet', open: 'screen:communityChat' }
      ] }
    ], COMPANY, [ tabs() ])
  });

  /* A member I'm connected with (Dev Lal): Message, and "Remove connection" under the buttons. */
  BB.screen('communityMemberConnected', {
    title: 'Dev Lal',
    actions: [ { icon: 'ellipsis-vertical', label: 'More for Dev Lal', open: 'sheet:communityMemberMenu' } ],
    body: [
      { t: 'card', icon: 'user', title: 'Dev Lal', badge: { label: 'Team', tone: 'neutral' },
        text: 'Community lead, BossBuddy\nBengaluru · Community\n\n86 connections · 9,100 followers · 420 following · 132 posts · Follows you' },
      { t: 'progress', label: 'Level 7 · Leader', value: 0.4, text: '7,310 points · 2,690 to Level 8 · 21 week streak' },
      { t: 'text', text: 'I run the Founders Meetups. Say hello if you are coming on Saturday.' },
      { t: 'buttons', items: [
        { label: 'Message', icon: 'message-circle', style: 'primary', open: 'screen:communityChatPriya' },
        { label: 'Follow', icon: 'plus', style: 'secondary', on: true, flip: { label: 'Following', icon: 'check', style: 'quiet' } }
      ] },
      { t: 'button', label: 'Remove connection', style: 'link', open: 'sheet:communityConnectRemove' },
      { t: 'chips', items: ['Posts · 132', 'Followers · 9,100', 'Following · 420'], sel: 0, bodies: [
        [ { t: 'card', icon: 'user', title: 'Dev Lal · Team', text: '3h\n\nOur biggest meetup of the year is on. 156 founders going already.\n\nPriya Sharma and 58 others · 21 comments · 9 reposts', open: 'screen:communityPost',
            buttons: [ { label: 'See event', icon: 'arrow-right', style: 'secondary', open: 'screen:communityEvent' } ] } ],
        FOLLOWERS, FOLLOWING
      ] }
    ]
  });
})();

BB.sheet('communityMemberMenu', {
  body: [ { t: 'rows', items: [
    { title: 'Report Meera Oberoi', open: 'close+sheet:communityReportMember' },
    { title: 'Block Meera Oberoi', danger: true, open: 'close+dialog:communityBlockMember' }
  ] } ]
});

BB.dialog('communityBlockMember', {
  title: 'Block Meera Oberoi?',
  text: 'You won\'t see each other\'s posts, comments or messages. They aren\'t told. You can unblock them from your community settings.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Block Meera Oberoi', style: 'danger', open: 'close+toast:You\'ve blocked Meera Oberoi. You won\'t see each other here.' }
  ]
});

BB.sheet('communityConnectAsk', {
  title: 'Connect with Meera Oberoi',
  text: 'Add a short note so they know why. They can accept or say not now.',
  body: [
    { t: 'field', label: 'A note to them', kind: 'area', value: 'Hi Meera, I run Bright Bakes in London. Would love your view on pricing for café chains.', hint: '86 / 200' }
  ],
  actions: [
    { label: 'Send request', style: 'primary', open: 'close+toast:Request sent to Meera Oberoi' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('communityConnectRemove', {
  title: 'Remove your connection with Dev Lal?',
  text: 'Neither of you can message the other until you connect again.',
  actions: [
    { label: 'Remove connection', style: 'danger', open: 'close+toast:Connection removed' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* Members' City / Industry / Stage pickers (MemberPickers → showCereberaSheet). */
BB.sheet('communityMembersCity', {
  title: 'City',
  body: [ { t: 'rows', items: [
    { title: 'Any city', value: '✓', open: 'close' },
    { title: 'Bengaluru', open: 'close' },
    { title: 'Delhi', open: 'close' },
    { title: 'Mumbai', open: 'close' },
    { title: 'Jaipur', open: 'close' },
    { title: 'London', open: 'close' }
  ] } ],
  actions: [ { label: 'Clear', style: 'quiet', open: 'close' } ]
});

BB.sheet('communityMembersIndustry', {
  title: 'Industry',
  body: [ { t: 'rows', items: [
    { title: 'Any industry', value: '✓', open: 'close' },
    { title: 'Fintech', open: 'close' },
    { title: 'D2C food', open: 'close' },
    { title: 'SaaS', open: 'close' },
    { title: 'Coffee', open: 'close' },
    { title: 'Design services', open: 'close' }
  ] } ],
  actions: [ { label: 'Clear', style: 'quiet', open: 'close' } ]
});

BB.sheet('communityMembersStage', {
  title: 'Stage',
  body: [ { t: 'rows', items: [
    { title: 'Any stage', value: '✓', open: 'close' },
    { title: 'Idea', open: 'close' },
    { title: 'Building', open: 'close' },
    { title: 'Launched', open: 'close' },
    { title: 'Making money', open: 'close' },
    { title: 'Growing', open: 'close' }
  ] } ],
  actions: [ { label: 'Clear', style: 'quiet', open: 'close' } ]
});

/* ----------------------------- messages ----------------------------- */
/* InboxPage: All · Unread · Requests chips switch the list in place. */

(function () {
  var MEERA = { avatar: 'MO', title: 'Meera Oberoi', sub: 'Got it. Two quick thoughts on the pricing page…', value: '10:46 AM', badge: { label: '2 unread', tone: 'brand' }, open: 'screen:communityChat' };
  var ALL = [
    { t: 'rows', items: [
      { icon: 'mail-warning', title: '1 message request', chevron: true, open: 'replace:communityMessageRequests' }
    ] },
    { t: 'rows', items: [
      MEERA,
      { avatar: 'PS', title: 'Priya Sharma', sub: 'See you Saturday at the breakfast!', value: '9:12 AM', open: 'screen:communityChatPriya' },
      { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Happy to share how we priced Invoicely.', value: 'Yesterday', open: 'screen:communityChatPriya' },
      { avatar: 'AK', title: 'Arjun Kapoor', sub: 'You: Sent the deck, thanks for the intro', value: 'Yesterday', open: 'screen:communityChatPriya' }
    ] },
    { t: 'empty', icon: 'message-circle', title: 'No messages yet. Message a member from their page.', text: 'Shown before the first message.' }
  ];
  var UNREAD = [ { t: 'rows', items: [ MEERA ] }, { t: 'empty', icon: 'check', title: 'Nothing unread.', text: 'Shown when everything is read.' } ];
  var REQS = [
    { t: 'text', text: 'Messages from people you don\'t follow. They won\'t know you\'ve seen it until you reply.', muted: true },
    { t: 'rows', items: [
      { avatar: 'YO', title: 'Yusuf Omar', sub: 'Would love to stock your salads in our cafés', value: 'Sun', badge: { label: 'Request', tone: 'warning' }, open: 'screen:communityChatRequest' }
    ] },
    { t: 'empty', icon: 'mail', title: 'No message requests.', text: 'Shown when no one is waiting.' }
  ];
  function inbox(sel) { return [ { t: 'chips', items: ['All', 'Unread', 'Requests · 1'], sel: sel, bodies: [ ALL, UNREAD, REQS ] } ]; }
  BB.screen('communityMessages', { title: 'Messages', body: inbox(0) });
  /* "1 message request" switches the inbox to Requests in place in the app. */
  BB.screen('communityMessageRequests', { title: 'Messages', body: inbox(2) });
})();

BB.screen('communityChat', {
  title: 'Meera Oberoi',
  hub: 'Active now',
  actions: [ { icon: 'user', label: 'Meera Oberoi', open: 'screen:communityMember' } ],
  body: [
    { t: 'button', label: 'Show older messages', style: 'link', open: 'toast:Loading…' },
    { t: 'chat', items: [
      { from: 'other', name: 'Meera Oberoi', text: 'Hi Rajesh! Saw your post in Ask the Community. Congratulations on Green Leaf Cafe.', time: 'Yesterday' },
      { from: 'me', text: 'Thank you Meera! Could I ask you about pricing for the next café chain? They want 20 stores.', time: 'Yesterday 6:14 PM' },
      { from: 'other', name: 'Meera Oberoi', text: 'Of course. Send me your pricing page and I\'ll look at it tonight.' },
      { from: 'me', text: 'Bright Bakes pricing page.pdf' },
      { from: 'me', text: 'Here it is. The per-unit price is the part I am unsure about.', time: '10:40 AM · Read' },
      { from: 'other', name: 'Meera Oberoi', text: 'Got it. Two quick thoughts on the pricing page…', time: '10:46 AM' }
    ] },
    { t: 'button', label: 'More for this message', icon: 'ellipsis-vertical', style: 'quiet', open: 'sheet:communityMessageMenu' },
    { t: 'text', text: 'Meera is typing…', muted: true }
  ],
  footer: [
    { label: 'Send a photo or a PDF', icon: 'paperclip', style: 'quiet', open: 'sheet:communityChatAttach' },
    { t: 'composer', placeholder: 'Write a message', open: 'toast:Send' }
  ]
});

BB.screen('communityChatPriya', {
  title: 'Priya Sharma',
  hub: 'Founder, Saffron & Co · Seed',
  actions: [ { icon: 'user', label: 'Priya Sharma', open: 'screen:communityMember' } ],
  body: [
    { t: 'card', icon: 'hand', title: 'Say hello to Priya', text: 'Not sure what to say?\nCAI can write a first message from their profile and yours. You can change it before it goes.',
      buttons: [ { label: 'Write it for me', icon: 'sparkles', style: 'secondary', open: 'toast:Hi Priya, I\'m Rajesh. I came across your profile here and would love to swap notes on running a small business. Could I ask you a couple of questions?' } ] },
    { t: 'text', text: 'Or start with:', muted: true },
    { t: 'rows', items: [
      { title: 'Hi Priya, nice to meet you here.', open: 'toast:Hi Priya, nice to meet you here.' },
      { title: 'I saw your post. Can I ask you about it?', open: 'toast:I saw your post. Can I ask you about it?' },
      { title: 'Would you like to have a quick call this week?', open: 'toast:Would you like to have a quick call this week?' }
    ] }
  ],
  footer: [
    { label: 'Send a photo or a PDF', icon: 'paperclip', style: 'quiet', open: 'sheet:communityChatAttach' },
    { t: 'composer', placeholder: 'Write a message', open: 'toast:Send' }
  ]
});

BB.screen('communityChatRequest', {
  title: 'Yusuf Omar',
  hub: 'Founder, Kiln Coffee Roasters',
  actions: [ { icon: 'user', label: 'Yusuf Omar', open: 'screen:communityMember' } ],
  body: [
    { t: 'note', tone: 'warning', icon: 'mail-warning', text: 'You don\'t follow Yusuf Omar. They won\'t know you\'ve seen this until you reply or accept.' },
    { t: 'buttons', items: [
      { label: 'Accept', style: 'primary', open: 'replace:communityChatRequestOpen' },
      { label: 'Ignore', style: 'secondary', open: 'back' }
    ] },
    { t: 'chat', items: [
      { from: 'other', name: 'Yusuf Omar', text: 'Would love to stock your salads in our cafés', time: 'Sun' }
    ] },
    { t: 'button', label: 'More for this message', icon: 'ellipsis-vertical', style: 'quiet', open: 'sheet:communityMessageMenu' }
  ],
  footer: [ { t: 'composer', placeholder: 'Write a message', open: 'toast:Send' } ]
});

/* After Accept the same chat stays, without the request banner (replace, not a new page). */
BB.screen('communityChatRequestOpen', {
  title: 'Yusuf Omar',
  hub: 'Founder, Kiln Coffee Roasters',
  actions: [ { icon: 'user', label: 'Yusuf Omar', open: 'screen:communityMember' } ],
  body: [
    { t: 'chat', items: [
      { from: 'other', name: 'Yusuf Omar', text: 'Would love to stock your salads in our cafés', time: 'Sun', hold: 'sheet:communityMessageMenu' }
    ] },
    { t: 'button', label: 'More for this message', icon: 'ellipsis-vertical', style: 'quiet', open: 'sheet:communityMessageMenu' }
  ],
  footer: [
    { label: 'Send a photo or a PDF', icon: 'paperclip', style: 'quiet', open: 'sheet:communityChatAttach' },
    { t: 'composer', placeholder: 'Write a message', open: 'toast:Send' }
  ]
});

BB.sheet('communityChatAttach', {
  title: 'Send a photo or a PDF',
  body: [ { t: 'rows', items: [
    { icon: 'image', title: 'A photo', open: 'close' },
    { icon: 'file-text', title: 'A PDF', open: 'close' }
  ] },
    { t: 'text', text: 'Send a JPG or PNG photo, or a PDF.', muted: true } ]
});

BB.sheet('communityMessageMenu', {
  body: [ { t: 'rows', items: [
    { title: 'Report this message', open: 'close+sheet:communityReportMessage' }
  ] } ]
});

/* ------------------------------ search ------------------------------ */

BB.screen('communitySearch', {
  title: 'Search the community',
  search: 'People, posts and events',
  body: [
    { t: 'text', text: 'Search by a name, a company, a city or any words in a post or event.', muted: true },
    { t: 'section', title: 'People', action: { label: 'See all', open: 'screen:communitySearchPeople' } },
    { t: 'rows', items: [
      { avatar: 'MO', title: 'Meera Oberoi', sub: 'Founder, Ledgerly · Mentor', chevron: true, open: 'screen:communityMember' },
      { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed', chevron: true, open: 'screen:communityMember' }
    ] },
    { t: 'section', title: 'Posts' },
    { t: 'rows', items: [
      { avatar: 'MO', title: 'Tip for anyone pricing for a chain: quote per store per month, not per unit.', sub: 'Meera Oberoi · 4h', chevron: true, open: 'screen:communityPost' }
    ] },
    { t: 'section', title: 'Events' },
    { t: 'rows', items: [
      { icon: 'calendar', title: 'Pitch night: 10 startups, 4 angels', sub: 'Fri 12 Dec · 91springboard, HSR Layout', chevron: true, open: 'screen:communityEventLuma' }
    ] },
    { t: 'text', text: 'No events match.', muted: true },
    { t: 'empty', icon: 'search', title: 'Nothing found. Try another word.', text: 'Type two letters or more to search.' }
  ]
});

BB.screen('communitySearchPeople', {
  title: 'Members matching “pric”',
  body: [
    { t: 'text', text: 'Showing 2 of 2', muted: true },
    { t: 'rows', items: [
      { avatar: 'MO', title: 'Meera Oberoi', sub: 'Founder, Ledgerly · Mentor\nDelhi · Fintech · 5,200 followers', chevron: true, open: 'screen:communityMember' },
      { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed\nJaipur · D2C food · 1,800 followers', chevron: true, open: 'screen:communityMember' }
    ] },
    { t: 'empty', icon: 'search', title: 'No one matches that', text: 'Try another word, or a city or an industry.' }
  ]
});

/* ------------------------------ events ------------------------------ */

BB.sheet('communityEventsCity', {
  title: 'Choose a city',
  full: true,
  body: [
    { t: 'search', placeholder: 'Search cities' },
    { t: 'rows', items: [
      { icon: 'globe', title: 'No city', open: 'close' },
      { icon: 'building-2', title: 'Bengaluru', sub: '14 events', value: '✓', open: 'close' },
      { icon: 'building-2', title: 'Mumbai', sub: '22 events', open: 'close' },
      { icon: 'building-2', title: 'Delhi NCR', sub: '19 events', open: 'close' },
      { icon: 'building-2', title: 'Hyderabad', sub: '9 events', open: 'close' },
      { icon: 'building-2', title: 'Pune', sub: '11 events', open: 'close' },
      { icon: 'building-2', title: 'Chennai', sub: '7 events', open: 'close' },
      { icon: 'building-2', title: 'Ahmedabad', sub: '5 events', open: 'close' },
      { icon: 'building-2', title: 'Kochi', sub: '3 events', open: 'close' }
    ] }
  ]
});

BB.screen('communityEvent', {
  title: 'Event',
  actions: [ { icon: 'link', label: 'Share', open: 'toast:The link is copied.' } ],
  body: [
    { t: 'card', icon: 'calendar', tone: 'brand', title: 'BossBuddy Founders Meetup, Bengaluru', text: 'From BossBuddy\nSAT 20 DEC · IN PERSON · FREE', badge: { label: 'You\'re going', tone: 'success' } },
    { t: 'kv', items: [
      ['Time', 'Sat 20 Dec, 4:00 – 7:00 PM'],
      ['Where', 'Bangalore International Centre, Bengaluru'],
      ['Price', 'Free'],
      ['Source', 'On BossBuddy']
    ] },
    { t: 'button', label: 'On your calendar', icon: 'calendar-check', style: 'secondary', open: 'toast:Already on your calendar.' },
    { t: 'text', text: 'Tickets and registration are on BossBuddy. "I\'m going" only tells members you\'ll be there.', muted: true },
    { t: 'section', title: 'Where' },
    { t: 'card', icon: 'map-pin', title: 'Map of Bangalore International Centre', text: 'Map from OpenStreetMap. The pin shows roughly where it is; check the address with the organiser.',
      buttons: [ { label: 'Open in Maps', icon: 'navigation', style: 'secondary', open: 'toast:Opens Maps in the browser' } ] },
    { t: 'section', title: 'About' },
    { t: 'text', text: 'Our biggest meetup of the year: short talks from founders who grew in 2026, open tables by industry, and time to meet the BossBuddy team.' },
    { t: 'section', title: 'Members going' },
    { t: 'rows', items: [
      { avatar: 'DL', title: 'Dev Lal', sub: 'Community lead, BossBuddy', chevron: true, open: 'screen:communityMember' },
      { avatar: 'MO', title: 'Meera Oberoi', sub: 'Founder, Ledgerly · Mentor', chevron: true, open: 'screen:communityMember' },
      { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Founder, Invoicely · Bootstrapped', chevron: true, open: 'screen:communityMember' }
    ] },
    { t: 'text', text: 'Dev Lal, Meera Oberoi, Sahil Bhatt and 153 others going', muted: true }
  ],
  footer: [
    { label: 'I\'m going', icon: 'plus', style: 'secondary', on: true, flip: { label: 'Going', icon: 'check', style: 'primary' } },
    { label: 'On your calendar', style: 'primary', open: 'toast:Already on your calendar.' }
  ]
});

BB.screen('communityEventLuma', {
  title: 'Event',
  actions: [ { icon: 'link', label: 'Share', open: 'toast:The link is copied.' } ],
  body: [
    { t: 'card', icon: 'calendar', title: 'Founders\' breakfast: Koramangala', text: 'From Luma\nSAT 6 DEC · IN PERSON · FREE' },
    { t: 'kv', items: [
      ['Time', 'Sat 6 Dec, 8:30 – 10:30 AM'],
      ['Where', 'Third Wave Coffee, Koramangala, Bengaluru'],
      ['Price', 'Free'],
      ['Source', 'On Luma']
    ] },
    { t: 'button', label: 'Add to my calendar', icon: 'calendar-plus', style: 'secondary', open: 'toast:Added to your calendar.' },
    { t: 'text', text: 'Tickets and registration are on Luma. "I\'m going" only tells members you\'ll be there.', muted: true },
    { t: 'section', title: 'Where' },
    { t: 'card', icon: 'map-pin', title: 'Third Wave Coffee, Koramangala', text: 'Map from OpenStreetMap. The pin shows roughly where it is; check the address with the organiser.',
      buttons: [ { label: 'Open in Maps', icon: 'navigation', style: 'secondary', open: 'toast:Opens Maps in the browser' } ] },
    { t: 'section', title: 'About' },
    { t: 'text', text: 'An easy Saturday breakfast for early-stage founders. Bring one question you are stuck on.' },
    { t: 'section', title: 'Members going' },
    { t: 'rows', items: [
      { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed', chevron: true, open: 'screen:communityMember' },
      { avatar: 'AK', title: 'Arjun Kapoor', sub: 'Founder, Northbeam Studio · Pre-seed', chevron: true, open: 'screen:communityMember' },
      { avatar: 'JT', title: 'Jaya Thomas', sub: 'Founder, Kindred Labs', chevron: true, open: 'screen:communityMember' }
    ] }
  ],
  footer: [
    { label: 'I\'m going', icon: 'plus', style: 'secondary', flip: { label: 'Going', icon: 'check', style: 'primary' } },
    { label: 'Register on Luma', style: 'primary', open: 'toast:Opens Luma in the browser' }
  ]
});

BB.screen('communityEventHosted', {
  title: 'Event',
  actions: [ { icon: 'link', label: 'Share', open: 'toast:The link is copied.' } ],
  body: [
    { t: 'card', icon: 'calendar', tone: 'brand', title: 'Founders breakfast, Leeds', text: 'From BossBuddy\nSUN 27 DEC · IN PERSON · FREE', badge: { label: '16 spots left', tone: 'info' } },
    { t: 'card', icon: 'calendar-check', title: 'You\'re hosting.', text: '4 people are going.',
      buttons: [
        { label: 'Edit', icon: 'pencil', style: 'secondary', open: 'screen:communityHostEventEdit' },
        { label: 'Change picture', icon: 'image-plus', style: 'secondary', open: 'toast:Picture saved.' },
        { label: 'Guest list', icon: 'users', style: 'secondary', open: 'screen:communityEventGuests' },
        { label: 'Cancel event', icon: 'calendar-x', style: 'danger', open: 'sheet:communityEventCancel' }
      ] },
    { t: 'rows', title: 'Hosted by', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Founder, Bright Bakes Ltd', chevron: true, open: 'screen:communitySettings' }
    ] },
    { t: 'kv', items: [
      ['Time', 'Sun 27 Dec, 9:00 AM (Europe/London)'],
      ['Where', 'The Mill, 12 Park Row, Leeds'],
      ['Price', 'Free'],
      ['Places', '16 of 20 places left']
    ] },
    { t: 'text', text: '"I\'m going" tells the host and members you\'ll be there.', muted: true },
    { t: 'section', title: 'About' },
    { t: 'text', text: 'Bring your price list. Coffee and pastries from Bright Bakes.' },
    { t: 'section', title: 'Members going' },
    { t: 'rows', items: [
      { avatar: 'AS', title: 'Asha Shah', sub: 'Co-founder, Bright Bakes Ltd', chevron: true, open: 'screen:communityMember' },
      { avatar: 'TR', title: 'Tom Reid', sub: 'Bright Bakes Ltd', chevron: true, open: 'screen:communityMember' }
    ] }
  ]
});

BB.sheet('communityEventCancel', {
  title: 'Cancel this event?',
  text: 'Everyone going is told in the app and by email. It can\'t be brought back.',
  body: [
    { t: 'field', label: 'A note to everyone going (optional)', kind: 'area', placeholder: 'Sorry, the venue fell through. We\'ll set a new date soon.' }
  ],
  actions: [
    { label: 'Cancel event', style: 'danger', open: 'close+toast:Your event is cancelled. Everyone going has been told.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.screen('communityEventGuests', {
  title: 'Guest list',
  body: [
    { t: 'rows', items: [
      { avatar: 'AS', title: 'Asha Shah', sub: 'Co-founder, Bright Bakes Ltd', chevron: true, open: 'screen:communityMember' },
      { avatar: 'TR', title: 'Tom Reid', sub: 'Bright Bakes Ltd', chevron: true, open: 'screen:communityMember' },
      { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed', chevron: true, open: 'screen:communityMember' },
      { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Founder, Invoicely · Bootstrapped', chevron: true, open: 'screen:communityMember' }
    ] },
    { t: 'empty', icon: 'users', title: 'Guest list', text: 'No one has said they\'re going yet. Share the event to get the word out.' }
  ]
});

BB.screen('communityYourEvents', {
  title: 'Your events',
  body: [
    { t: 'rows', items: [
      { icon: 'calendar', title: 'BossBuddy Founders Meetup, Bengaluru', sub: 'Sat · 4:00 – 7:00 PM', chevron: true, open: 'screen:communityEvent' },
      { icon: 'calendar', title: 'Founders breakfast, Leeds', sub: 'Sun · 9:00 AM', chevron: true, open: 'screen:communityEventHosted' }
    ] },
    { t: 'empty', icon: 'calendar-days', title: 'Your events', text: 'Press I\'m going on an event and it shows here.' }
  ]
});

BB.screen('communityHosting', {
  title: 'Hosting',
  actions: [ { icon: 'calendar-plus', label: 'Host an event', open: 'screen:communityHostEvent' } ],
  body: [
    { t: 'rows', items: [
      { icon: 'calendar', title: 'Founders breakfast, Leeds', sub: 'Sun · 9:00 AM · 4 going', chevron: true, open: 'screen:communityEventHosted' },
      { icon: 'calendar-x', title: 'Bakery owners meetup', sub: 'Cancelled', badge: { label: 'Cancelled', tone: 'danger' }, chevron: true, open: 'screen:communityEventHosted' }
    ] },
    { t: 'empty', icon: 'calendar-plus', title: 'Hosting', text: 'You aren\'t hosting anything yet.', button: { label: 'Host an event', open: 'screen:communityHostEvent' } }
  ]
});

BB.screen('communityHostEvent', {
  title: 'Host an event',
  body: [
    { t: 'intro', text: 'Members near you and online see it in Events. You can edit or cancel it any time before it starts.' },
    { t: 'section', title: 'What it is' },
    { t: 'field', label: 'Event name', placeholder: 'Founders breakfast, Leeds' },
    { t: 'field', label: 'About it (optional)', kind: 'area', placeholder: 'Who it\'s for, what happens, what to bring.' },
    { t: 'section', title: 'When' },
    { t: 'field', label: 'Day', kind: 'date', placeholder: 'Choose a day' },
    { t: 'field', label: 'Starts', placeholder: '9:00 AM' },
    { t: 'field', label: 'Ends on', kind: 'date', placeholder: 'Choose a day' },
    { t: 'field', label: 'Ends', placeholder: '11:00 AM' },
    { t: 'field', label: 'Time zone', value: 'Europe/London', kind: 'select', open: 'popup:communityHostZone', hint: 'Members elsewhere see the time in their own zone.' },
    { t: 'section', title: 'Where' },
    { t: 'segmented', items: ['In person', 'Online'], sel: 0, bodies: [
      [ { t: 'field', label: 'City', placeholder: 'Leeds' },
        { t: 'field', label: 'Venue or address (optional)', placeholder: 'The Mill, 12 Park Row' } ],
      [ { t: 'field', label: 'Join link', placeholder: 'https://' },
        { t: 'text', text: 'Only people going see it.', muted: true } ]
    ] },
    { t: 'section', title: 'Places and price' },
    { t: 'field', label: 'How many people can come (optional)', placeholder: 'No limit' },
    { t: 'segmented', items: ['Free', 'Paid'], sel: 0, bodies: [ [],
      [ { t: 'field', label: 'Price', placeholder: '₹499' },
        { t: 'field', label: 'Ticket link', placeholder: 'https://' } ]
    ] },
    { t: 'text', text: 'For a paid event, link to your own ticket page. We never take payment.', muted: true },
    { t: 'section', title: 'Cover picture (optional)' },
    { t: 'text', text: 'A JPG or PNG, up to 5 MB.', muted: true },
    { t: 'button', label: 'Choose a picture', icon: 'image-plus', style: 'secondary', open: 'toast:Choose a picture' }
  ],
  footer: [ { label: 'Publish event', style: 'primary', open: 'back+toast:Your event is live in Events.' } ]
});

BB.screen('communityHostEventEdit', {
  title: 'Edit your event',
  body: [
    { t: 'intro', text: 'Everyone going hears about a new time or place.' },
    { t: 'section', title: 'What it is' },
    { t: 'field', label: 'Event name', value: 'Founders breakfast, Leeds' },
    { t: 'field', label: 'About it (optional)', kind: 'area', value: 'Bring your price list. Coffee and pastries from Bright Bakes.' },
    { t: 'section', title: 'When' },
    { t: 'field', label: 'Day', kind: 'date', value: 'Sun 27 Dec 2026' },
    { t: 'field', label: 'Starts', value: '9:00 AM' },
    { t: 'field', label: 'Time zone', value: 'Europe/London', kind: 'select', open: 'popup:communityHostZone', hint: 'Members elsewhere see the time in their own zone.' },
    { t: 'section', title: 'Where' },
    { t: 'segmented', items: ['In person', 'Online'], sel: 0, bodies: [
      [ { t: 'field', label: 'City', value: 'Leeds' },
        { t: 'field', label: 'Venue or address (optional)', value: 'The Mill, 12 Park Row' } ],
      [ { t: 'field', label: 'Join link', placeholder: 'https://' },
        { t: 'text', text: 'Only people going see it.', muted: true } ]
    ] },
    { t: 'section', title: 'Places and price' },
    { t: 'field', label: 'How many people can come (optional)', value: '20' },
    { t: 'segmented', items: ['Free', 'Paid'], sel: 0, bodies: [ [],
      [ { t: 'field', label: 'Price', placeholder: '₹499' },
        { t: 'field', label: 'Ticket link', placeholder: 'https://' } ]
    ] },
    { t: 'section', title: 'Cover picture (optional)' },
    { t: 'buttons', items: [
      { label: 'Change picture', icon: 'image-plus', style: 'secondary', open: 'toast:Picture saved.' },
      { label: 'Remove picture', icon: 'trash-2', style: 'quiet', open: 'toast:Picture removed.' }
    ] }
  ],
  footer: [ { label: 'Save changes', style: 'primary', open: 'back+toast:Your event is updated.' } ]
});

BB.screen('communityCalendars', {
  title: 'My calendars',
  body: [
    { t: 'intro', text: 'Link a calendar you run on Luma, Meetup or Google, and its coming events show in Events. We read them again every few hours.' },
    { t: 'section', title: 'Calendar links' },
    { t: 'card', icon: 'calendar-sync', title: 'Leeds Bakers Meetup', text: 'meetup.com/leeds-bakers/events/ical/\n3 coming events · Read 2 hours ago', badge: { label: 'Working', tone: 'success' },
      buttons: [
        { label: 'Read now', icon: 'refresh-cw', style: 'secondary', open: 'toast:Read again: 3 coming events.' },
        { label: 'Unlink', icon: 'unlink', style: 'danger', open: 'dialog:communityCalendarUnlink' }
      ] },
    { t: 'section', title: 'Link a calendar' },
    { t: 'text', text: 'Paste the public iCal link of a calendar you run on Luma, Meetup or Google Calendar.' },
    { t: 'field', label: 'Calendar link', placeholder: 'https://api.lu.ma/ics/get?entity=calendar&id=...' },
    { t: 'button', label: 'Link calendar', icon: 'link', style: 'primary', open: 'toast:Bright Bakes events is linked: 2 coming events.' },
    { t: 'text', text: 'Only link a calendar you run. Its events show as shared by you, and members can report them.', muted: true },
    { t: 'section', title: 'Where to find the link' },
    { t: 'rows', items: [
      { title: 'Luma: your calendar page, then Subscribe, then copy the iCal link.' },
      { title: 'Meetup: your group\'s address with /events/ical/ on the end, like meetup.com/your-group/events/ical/' },
      { title: 'Google Calendar: settings for the calendar, make it public, then copy the public address in iCal format.' }
    ] },
    { t: 'empty', icon: 'calendar-sync', title: 'No calendars linked yet', text: 'Add the link below. Events you host here in BossBuddy don\'t need one.' }
  ]
});

BB.dialog('communityCalendarUnlink', {
  title: 'Unlink Leeds Bakers Meetup?',
  text: 'Its coming events leave Events. You can link it again any time.',
  actions: [
    { label: 'Keep it', open: 'close' },
    { label: 'Unlink', style: 'danger', open: 'close+toast:Unlinked. Its events have left Events.' }
  ]
});

/* ----------------------------- settings ----------------------------- */

BB.screen('communitySettings', {
  title: 'My community settings',
  /* Each part is its own white section on the grey band (CSection), its heading and lead inside it (_Heading). */
  body: [
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', text: 'HOW MEMBERS SEE YOU\nFounder, Bright Bakes Ltd\nLondon · Food & drink\n\nChanges show here as you type.',
      buttons: [ { label: 'Choose a photo', icon: 'camera', style: 'secondary', open: 'toast:Your photo is up.' } ] },
    { t: 'text', text: 'A JPG or PNG, up to 5 MB.', muted: true },
    { t: 'card', title: 'Your profile', text: 'What every member sees about you.', body: [
      { t: 'field', label: 'Your name', value: 'Rajesh Kumar' },
      { t: 'field', label: 'Headline', value: 'Founder, Bright Bakes Ltd' },
      { t: 'field', label: 'City', value: 'London' },
      { t: 'field', label: 'Industry', value: 'Food & drink' },
      { t: 'field', label: 'Where your business is', value: 'Making money', kind: 'select', open: 'popup:communityStage' },
      { t: 'field', label: 'Website', value: 'brightbakes.co.uk', placeholder: 'yourbusiness.com' },
      { t: 'field', label: 'LinkedIn', placeholder: 'linkedin.com/in/your-name' },
      { t: 'field', label: 'About you', kind: 'area', value: 'Cakes and afternoon tea for cafés across London.', hint: '48 / 300' },
    ] },
    /* the three switches share one section (CSwitchRow: words, note, switch) */
    { t: 'rows', items: [
        { title: 'Show when I\'m active', sub: 'Members see "Active now" while you\'re here. Never a last-seen time.', toggle: true, on: true },
        { title: 'Show my company', sub: 'Your company\'s name, what it does and team size, from your company record. Never its number or address.', toggle: true, on: true },
        { title: 'Hide me from leaderboards', sub: 'You still earn points and your Rank. Your name is left off every board.', toggle: true, on: false }
    ] },
    { t: 'card', title: 'Your cover', text: 'The wide picture at the top of your page.', buttons: [
      { label: 'Choose a cover picture', style: 'secondary', open: 'toast:Your cover is up.' },
      { label: 'Take my cover off', style: 'quiet', open: 'toast:Your cover is off.' }
    ] },
    /* _HearSection: the whole section is one tap, heading + lead and a chevron */
    { t: 'card', title: 'What you hear about', text: 'In the bell and on your phone. Messages and mentions always reach the bell; turning them off only stops the phone. Nothing but messages reaches your phone between 10pm and 7am.', open: 'screen:communityNotify' },
    { t: 'card', title: 'People you blocked', text: 'You don\'t see each other anywhere in the community.', body: [
      { t: 'rows', items: [
        { avatar: 'XX', title: 'Spam Seller', value: 'Unblock Spam Seller', open: 'toast:Unblock Spam Seller' }
      ] },
      { t: 'text', text: 'You haven\'t blocked anyone.', muted: true }
    ] },
    { t: 'card', title: 'Leave the community', text: 'Your profile and posts are hidden from everyone at once. Join again any time and they come back.',
      buttons: [ { label: 'Leave the community', style: 'danger', open: 'dialog:communityLeave' } ] }
  ],
  footer: [
    { label: 'Undo', style: 'secondary', open: 'toast:Undo' },
    { label: 'Save my profile', style: 'primary', open: 'toast:Your profile is saved.' }
  ]
});

BB.popup('communityStage', { items: [
  { label: 'Not saying' },
  { label: 'Idea' },
  { label: 'Building' },
  { label: 'Launched' },
  { label: 'Making money', check: true },
  { label: 'Growing' }
] });

BB.dialog('communityLeave', {
  title: 'Leave the Founders Community?',
  text: 'Your profile and posts are hidden from every member straight away. You can join again later.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Leave the community', style: 'danger', open: 'close+screen:communityJoin+toast:You\'ve left the community.' }
  ]
});

BB.screen('communityNotify', {
  title: 'What you hear about',
  body: [
    { t: 'intro', text: 'In the bell and on your phone. Messages and mentions always reach the bell; turning them off only stops the phone. Nothing but messages reaches your phone between 10pm and 7am.' },
    { t: 'rows', items: [
      { title: 'Comments on my posts', toggle: true, on: true },
      { title: 'Replies to my comments', toggle: true, on: true },
      { title: 'Reactions to my posts', toggle: true, on: false },
      { title: 'New followers', toggle: true, on: true },
      { title: 'Messages', sub: 'Off stops the phone only.', toggle: true, on: true },
      { title: 'My message requests accepted', toggle: true, on: true },
      { title: 'When someone mentions me', sub: 'Off stops the phone only.', toggle: true, on: true }
    ] },
    { t: 'section', title: 'Your time zone, for quiet hours' },
    { t: 'field', label: 'Your time zone, for quiet hours', value: 'Europe/London', kind: 'select', open: 'sheet:communityNotifyZone' }
  ]
});

BB.sheet('communityNotifyZone', {
  title: 'Your time zone, for quiet hours',
  body: [ { t: 'rows', items: [
    { icon: 'clock', title: 'Europe/London', value: '✓', open: 'close' },
    { icon: 'clock', title: 'Asia/Kolkata', open: 'close' },
    { icon: 'clock', title: 'Europe/Dublin', open: 'close' },
    { icon: 'clock', title: 'America/New York', open: 'close' },
    { icon: 'clock', title: 'Australia/Sydney', open: 'close' }
  ] } ]
});

/* Host an event's Time zone is a drop-down (CSelect), not a sheet. */
BB.popup('communityHostZone', { items: [
  { label: 'Europe/London', check: true },
  { label: 'Asia/Kolkata' },
  { label: 'Europe/Dublin' },
  { label: 'America/New York' },
  { label: 'Australia/Sydney' }
] });

/* community: copied from APP lib/features/community, home (home_v3_screen.dart, home_v3_setup.dart, home_chrome.dart) and shell/company_drawer.dart (+ company/company_screen.dart, shell/nav_spec.dart) on 22 Dec 2026 */

/* ============================== HOME v3 ============================== */

BB.screen('homeApp', {
  title: 'BossBuddy',
  actions: [
    { icon: 'menu', label: 'Company', open: 'menu' },
    { icon: 'search', label: 'Search anything', open: 'sheet:search' }
  ],
  body: [
    { t: 'text', text: 'Tuesday, December 22', muted: true },
    { t: 'intro', title: 'Morning, Rajesh' },
    { t: 'card', icon: 'circle-check', tone: 'brand', title: 'Split the ownership',
      text: 'Your one next step\nAbout 1 minutes', value: '6/8',
      buttons: [ { label: 'Show me', style: 'primary', open: 'screen:companyShares' } ] },
    { t: 'stats', items: [
      { label: 'Your yes', value: '3' },
      { label: 'Meetings', value: '4' },
      { label: 'Paid', value: '£1,235' },
      { label: 'To be paid', value: '£420', tone: 'danger' }
    ] },
    { t: 'buttons', items: [
      { label: 'Your yes', style: 'quiet', open: 'chat' },
      { label: 'Meetings', style: 'quiet', open: 'screen:calendar' },
      { label: 'Paid', style: 'quiet', open: 'screen:invoicing' },
      { label: 'To be paid', style: 'quiet', open: 'screen:invoicing' }
    ] },
    { t: 'chips', items: ['All 3', 'Money 1', 'Messages 1', 'Posts 1'], sel: 0 },
    { t: 'rows', items: [
      { icon: 'circle-dollar-sign', title: 'Chase INV-0001 from Patel Homes', sub: '£420, 9 days late. CAI drafted a polite reminder.', value: 'Review', open: 'chat' },
      { icon: 'mail', title: 'Reply to Green Leaf Cafe', sub: 'They asked for the afternoon tea cakes price list.', value: 'Reply', open: 'chat' },
      { icon: 'megaphone', title: 'Post about Afternoon tea cakes', sub: 'A short post for Instagram, ready to go.', value: 'Post', open: 'chat' }
    ] },
    { t: 'section', title: 'This week', action: { label: 'Calendar', open: 'screen:calendar' } },
    { t: 'rows', items: [
      { title: 'Tasting with Oak & Co', sub: 'Tue · 10:00 AM', open: 'screen:calendar' },
      { title: 'Call with Asha Shah about the shares', sub: 'Wed · 2:30 PM', open: 'screen:calendar' },
      { title: 'Green Leaf Cafe delivery', sub: 'Thu · All day', open: 'screen:calendar' }
    ] },
    { t: 'section', title: 'Getting set up', action: { label: '6 of 8', open: 'screen:journey' } },
    { t: 'progress', label: '6 of 8', value: 0.75 },
    { t: 'text', text: 'Next: Split the ownership, then Complete setup' },
    { t: 'rows', items: [
      { avatar: '7', title: 'Split the ownership', value: 'Next', open: 'screen:companyShares' },
      { avatar: '8', title: 'Complete setup', open: 'screen:marketing' }
    ] },
    { t: 'button', label: 'See all 8 steps', style: 'link', open: 'sheet:homeAppAllSteps' },
    { t: 'section', title: 'Routines', action: { label: 'Manage', open: 'screen:automations' } },
    { t: 'text', text: '2 routines running' },
    { t: 'rows', items: [
      { title: 'Chase late invoices', sub: 'Every Monday at 9:00 AM' },
      { title: 'Weekly money summary', sub: 'Every Friday at 5:00 PM' }
    ] },
    { t: 'composer', placeholder: 'Ask CAI anything…', open: 'chat' }
  ]
});

BB.sheet('homeAppAllSteps', {
  title: 'Getting set up',
  text: '6 of 8',
  body: [
    { t: 'rows', items: [
      { icon: 'check', title: 'Find your idea', value: 'Done' },
      { icon: 'check', title: 'Name it', value: 'Done' },
      { icon: 'check', title: 'Make it official', value: 'Done' },
      { icon: 'check', title: 'Get the web address', value: 'Done' },
      { icon: 'check', title: 'Get a logo', value: 'Done' },
      { icon: 'check', title: 'See your brand', value: 'Done' },
      { avatar: '7', title: 'Split the ownership', value: 'Next', open: 'close+screen:companyShares' },
      { avatar: '8', title: 'Complete setup', open: 'close+screen:marketing' }
    ] }
  ],
  actions: [ { label: 'Show only what is left', style: 'quiet', open: 'close' } ]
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

BB.screen('community', {
  title: 'Community',
  actions: [
    { icon: 'search', label: 'Search the community', open: 'screen:communitySearch' },
    { icon: 'message-circle', label: 'Messages', open: 'screen:communityMessages' },
    { icon: 'user-cog', label: 'My settings', open: 'screen:communitySettings' }
  ],
  fab: { icon: 'plus', label: 'Post', open: 'screen:communityCompose' },
  tabs: [
    { label: 'Feed', body: [
      { t: 'chips', items: ['For you', 'Following', 'Wins', 'Ask', 'Tips', 'Videos'], sel: 0 },
      { t: 'tiles', cols: 3, items: [
        { icon: 'trophy', title: 'Wins this Week', text: '4 new', open: 'screen:communitySpace' },
        { icon: 'lightbulb', title: 'Tips & How-tos', text: '2 new', open: 'screen:communitySpace' },
        { icon: 'circle-help', title: 'Ask the Community', text: '5 new', open: 'screen:communitySpace' }
      ] },
      { t: 'card', icon: 'pencil', title: 'Share a win, a tip or a question', open: 'screen:communityCompose' },
      { t: 'card', avatar: 'PS', title: 'Priya Sharma', badge: { label: 'Wins', tone: 'success' },
        text: 'Founder, Saffron & Co · Seed\n2h · Wins this Week · Sales\n\nOur first retail chain\n20 stores · across Jaipur\n\nWe just signed our first retail chain: 20 stores across Jaipur. Six months ago I was packing every order myself. Thank you to everyone here who answered my pricing questions.\n\nMeera Oberoi and 23 others · 8 comments · 2 reposts',
        open: 'screen:communityPost',
        buttons: [
          { label: 'Follow', icon: 'plus', style: 'secondary', open: 'toast:Following' },
          { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
          { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
          { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
          { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' },
          { label: 'More for this post', icon: 'ellipsis-vertical', style: 'quiet', open: 'sheet:communityPostMenu' }
        ] },
      { t: 'card', avatar: 'DL', title: 'Dev Lal', badge: { label: 'Team', tone: 'neutral' },
        text: 'Community lead, BossBuddy\n3h\n\nOur biggest meetup of the year is on. 156 founders going already. Short talks, open tables by industry, and the whole BossBuddy team.\n\nBOSSBUDDY EVENT\nBossBuddy Founders Meetup, Bengaluru\nSat 20 Dec · Bangalore International Centre\n\nPriya Sharma and 58 others · 21 comments · 9 reposts',
        open: 'screen:communityPost',
        buttons: [
          { label: 'See event', icon: 'arrow-right', style: 'secondary', open: 'screen:communityEvent' },
          { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
          { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
          { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
          { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
        ] },
      { t: 'card', icon: 'trending-up', title: 'Trending posts', rows: [
        { avatar: 'MO', title: 'Tip for anyone pricing for a chain', sub: 'Meera Oberoi · 42 reactions', chevron: true, open: 'screen:communityPost' },
        { avatar: 'SB', title: 'How did you find your first accountant?', sub: 'Sahil Bhatt · 17 comments', chevron: true, open: 'screen:communityPost' },
        { avatar: 'DL', title: 'Highlights from last month\'s Founders Meetup', sub: 'Dev Lal · 88 reactions', chevron: true, open: 'screen:communityPost' }
      ] },
      { t: 'card', avatar: 'MO', title: 'Meera Oberoi', badge: { label: 'Mentor', tone: 'brand' },
        text: 'Founder, Ledgerly · Mentor\n4h · Tips & How-tos · Sales\n\nTip for anyone pricing for a chain: quote per store per month, not per unit. It keeps your margin safe when volumes swing.\n\nSahil Bhatt and 41 others · 12 comments · 6 reposts',
        open: 'screen:communityPost',
        buttons: [
          { label: 'Following', icon: 'check', style: 'secondary', open: 'toast:Follow' },
          { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
          { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
          { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
          { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
        ] },
      { t: 'card', avatar: 'YO', title: 'Yusuf Omar',
        text: 'Founder, Kiln Coffee Roasters\n6h\n\nA quick tour of our new roastery. Built on a tight budget, happy to share the supplier list with anyone opening a café.\n\nPlay video, 0:10\n\nPriya Sharma and 46 others · 9 comments · 4 reposts',
        open: 'screen:communityPost',
        buttons: [
          { label: 'Follow', icon: 'plus', style: 'secondary', open: 'toast:Following' },
          { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
          { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
          { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
          { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
        ] },
      { t: 'card', avatar: 'AK', title: 'Arjun Kapoor', badge: { label: 'Wins', tone: 'success' },
        text: 'Founder, Northbeam Studio · Pre-seed\nYesterday\n\nMoved Northbeam into our first real studio this week. Three desks, one big wall for sketches, and coffee that is finally good.\n\nOpen 3 photos\n\nJaya Thomas and 37 others · 7 comments · 1 repost',
        open: 'screen:communityPost',
        buttons: [
          { label: '3 photos', icon: 'image', style: 'secondary', open: 'screen:communityPhotos' },
          { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
          { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
          { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
          { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
        ] },
      { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', badge: { label: 'Ask', tone: 'info' },
        text: 'Founder, Bright Bakes Ltd\nYesterday · Ask the Community · Sales\n\nHow do you price afternoon tea boxes for cafés?\nGreen Leaf Cafe wants Afternoon tea cakes every month. I charge £180 a month now. Per box or per month?\n\nAsha Shah and 5 others · 4 comments · 0 reposts',
        open: 'screen:communityPost',
        buttons: [
          { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
          { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
          { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
          { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' },
          { label: 'More for this post', icon: 'ellipsis-vertical', style: 'quiet', open: 'sheet:communityPostMenuMine' }
        ] },
      { t: 'card', avatar: 'SB', title: 'Sahil Bhatt', badge: { label: 'Ask', tone: 'info' },
        text: 'Founder, Invoicely · Bootstrapped\nYesterday · Ask the Community\n\nHow did you find your first accountant?\nI am at 30 invoices a month and doing it all myself on Sundays.\n\nJaya Thomas and 10 others · 17 comments · 0 reposts',
        open: 'screen:communityPost',
        buttons: [
          { label: 'Follow', icon: 'plus', style: 'secondary', open: 'toast:Following' },
          { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
          { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
          { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
          { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
        ] },
      { t: 'empty', icon: 'newspaper', title: 'No posts here yet.', text: 'Shown when a chip has no posts.' }
    ] },
    { label: 'Ranks', body: [
      { t: 'intro', title: 'Leaderboard', text: 'The founders helping most, by points from posts, answers and wins.' },
      { t: 'segmented', items: ['This week', 'This month', 'All time'], sel: 0 },
      { t: 'tiles', cols: 3, items: [
        { icon: 'trophy', title: 'Sahil Bhatt', text: '#1 · 340 pts', open: 'screen:communityMember' },
        { icon: 'trophy', title: 'Priya Sharma', text: '#2 · 295 pts', open: 'screen:communityMember' },
        { icon: 'trophy', title: 'Meera Oberoi', text: '#3 · 260 pts', open: 'screen:communityMember' }
      ] },
      { t: 'text', text: 'Points: post 10 · answer 15 · win 20 · like 1 · Updated 9:00 AM', muted: true },
      { t: 'rows', items: [
        { avatar: '4', title: 'Jaya Thomas', sub: 'Founder, Kindred Labs', value: '185 points', badge: { label: 'up 3', tone: 'success' }, open: 'screen:communityMember' },
        { avatar: '5', title: 'Arjun Kapoor', sub: 'Founder, Northbeam Studio · Pre-seed', value: '140 points', badge: { label: 'down 1', tone: 'danger' }, open: 'screen:communityMember' },
        { avatar: '6', title: 'Yusuf Omar', sub: 'Founder, Kiln Coffee Roasters', value: '95 points', badge: { label: 'no change', tone: 'neutral' }, open: 'screen:communityMember' }
      ] },
      { t: 'rows', title: 'How to earn points', items: [
        { icon: 'notebook-pen', title: 'Write a post', value: '+10' },
        { icon: 'messages-square', title: 'Answer a question', value: '+15' },
        { icon: 'trophy', title: 'Share a win', value: '+20' },
        { icon: 'thumbs-up', title: 'Get a like', value: '+1' }
      ] },
      { t: 'card', icon: 'trending-up', tone: 'brand', title: 'Your place', value: '#18 · 40 points',
        text: 'Share a win or answer a question to move up.', open: 'screen:communitySettings' },
      { t: 'empty', icon: 'trophy', title: 'No standings yet', text: 'Points arrive as members share and answer.' }
    ] },
    { label: 'Events', body: [
      { t: 'chips', items: ['All events', 'Online · free', 'In person', 'By BossBuddy'], sel: 0 },
      { t: 'field', label: 'City: Bengaluru. Tap to change', value: 'Bengaluru', kind: 'select', open: 'sheet:communityEventsCity' },
      { t: 'chips', items: ['Any time', 'Today', 'This week', 'This weekend', 'This month'], sel: 0 },
      { t: 'buttons', items: [
        { label: 'Host an event', icon: 'calendar-plus', style: 'primary', open: 'screen:communityHostEvent' },
        { label: 'Hosting', icon: 'calendar-check', style: 'secondary', open: 'screen:communityHosting' },
        { label: 'My calendars', icon: 'calendar-sync', style: 'secondary', open: 'screen:communityCalendars' }
      ] },
      { t: 'section', title: 'Your events', action: { label: 'See all', open: 'screen:communityYourEvents' } },
      { t: 'rows', items: [
        { icon: 'calendar', title: 'BossBuddy Founders Meetup, Bengaluru', sub: 'Sat · 4:00 – 7:00 PM', chevron: true, open: 'screen:communityEvent' }
      ] },
      { t: 'card', icon: 'star', tone: 'brand', title: 'BossBuddy Founders Meetup, Bengaluru', badge: { label: 'Featured', tone: 'brand' },
        text: 'BossBuddy event · Sat 20 Dec\nBangalore International Centre\nDev Lal, Meera Oberoi and 154 others going',
        open: 'screen:communityEvent',
        buttons: [ { label: 'Going', icon: 'check', style: 'secondary', open: 'toast:I\'m going' } ] },
      { t: 'section', title: 'In person in Bengaluru' },
      { t: 'rows', items: [
        { avatar: '6', title: 'Founders\' breakfast: Koramangala', sub: 'From Luma · Sat · 8:30 – 10:30 AM · Third Wave Coffee, Koramangala', value: '18 going', chevron: true, open: 'screen:communityEventLuma' },
        { avatar: '12', title: 'Pitch night: 10 startups, 4 angels', sub: 'From Meetup · Fri · 7:00 – 9:30 PM · 91springboard, HSR Layout', value: '27 going', chevron: true, open: 'screen:communityEventLuma' },
        { avatar: '27', title: 'Founders breakfast, Leeds', sub: 'From BossBuddy · Sun · 9:00 AM · Hosted by Rajesh Kumar', value: '4 going', badge: { label: '16 spots left', tone: 'info' }, chevron: true, open: 'screen:communityEventHosted' }
      ] },
      { t: 'section', title: 'Online' },
      { t: 'rows', items: [
        { avatar: '9', title: 'AI tools for two-person teams', sub: 'From Luma · Tue · 7:30 – 8:30 PM IST', value: '88 going', chevron: true, open: 'screen:communityEventLuma' },
        { avatar: '15', title: 'Live: how to win your first 100 customers', sub: 'From BossBuddy · Mon · 6:30 – 7:30 PM IST', value: '214 going', chevron: true, open: 'screen:communityEvent' }
      ] },
      { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Reading events' },
      { t: 'empty', icon: 'calendar-days', title: 'No events this weekend', text: 'Try Any time to see everything coming up.' }
    ] },
    { label: 'Members', body: [
      { t: 'rows', items: [
        { icon: 'user-plus', title: 'Requests (2)', chevron: true, open: 'screen:communityConnect' },
        { icon: 'clock', title: 'Sent (1)', chevron: true, open: 'screen:communityConnect' },
        { icon: 'users', title: 'Connected (4)', chevron: true, open: 'screen:communityConnect' }
      ] },
      { t: 'text', text: 'Connect with founders you\'d like to know. When they accept, you can message each other and see their updates first.' },
      { t: 'search', placeholder: 'Search by name, company, industry or city' },
      { t: 'chips', items: ['All', 'Founders', 'Mentors', 'Team', 'Following', 'Near me'], sel: 0 },
      { t: 'buttons', items: [
        { label: 'City', icon: 'chevron-down', style: 'secondary', open: 'sheet:communityMembersCity' },
        { label: 'Industry', icon: 'chevron-down', style: 'secondary', open: 'sheet:communityMembersIndustry' },
        { label: 'Stage', icon: 'chevron-down', style: 'secondary', open: 'sheet:communityMembersStage' }
      ] },
      { t: 'text', text: 'Showing 7 of 1,284', muted: true },
      { t: 'rows', items: [
        { avatar: 'MO', title: 'Meera Oberoi', sub: 'Founder, Ledgerly · Mentor · Active now\nDelhi · Fintech · 5,200 followers', badge: { label: 'Connect', tone: 'brand' }, chevron: true, open: 'screen:communityMember' },
        { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed\nJaipur · D2C food · 1,800 followers', badge: { label: 'Requested', tone: 'neutral' }, chevron: true, open: 'screen:communityMember' },
        { avatar: 'DL', title: 'Dev Lal', sub: 'Community lead, BossBuddy\nBengaluru · Community · 9,100 followers', badge: { label: 'Message', tone: 'success' }, chevron: true, open: 'screen:communityMember' },
        { avatar: 'AK', title: 'Arjun Kapoor', sub: 'Founder, Northbeam Studio · Pre-seed\nMumbai · Design services · 356 followers', badge: { label: 'Connect', tone: 'brand' }, chevron: true, open: 'screen:communityMember' },
        { avatar: 'JT', title: 'Jaya Thomas', sub: 'Founder, Kindred Labs\nKochi · B2B SaaS · 640 followers', badge: { label: 'Connect', tone: 'brand' }, chevron: true, open: 'screen:communityMember' },
        { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Founder, Invoicely · Bootstrapped · Active now\nAhmedabad · SaaS · 780 followers', badge: { label: 'Message', tone: 'success' }, chevron: true, open: 'screen:communityMember' },
        { avatar: 'YO', title: 'Yusuf Omar', sub: 'Founder, Kiln Coffee Roasters\nHyderabad · Coffee · 290 followers', badge: { label: 'Connect', tone: 'brand' }, chevron: true, open: 'screen:communityMember' }
      ] },
      { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Show more' },
      { t: 'empty', icon: 'map-pin', title: 'Add your city to see founders near you',
        text: 'Near me shows founders who give the same city as you. Your city is on your profile in My settings.',
        button: { label: 'Add my city', open: 'screen:communitySettings' } }
    ] }
  ]
});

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
    { label: 'Join the community', style: 'primary', open: 'screen:community' }
  ]
});

/* ------------------------------ spaces ------------------------------ */

BB.screen('communitySpace', {
  title: 'Community',
  body: [
    { t: 'chips', items: ['For you', 'Following', 'Wins', 'Ask', 'Tips', 'Videos'], sel: 0 },
    { t: 'card', icon: 'trophy', tone: 'brand', title: 'Wins this Week', text: '42 posts' },
    { t: 'text', text: 'Topics in Wins this Week', muted: true },
    { t: 'chips', items: ['All', 'Sales', 'Marketing', 'Hiring', 'Funding'], sel: 0 },
    { t: 'card', icon: 'pencil', title: 'Share a win, a tip or a question', open: 'screen:communityCompose' },
    { t: 'card', avatar: 'PS', title: 'Priya Sharma', badge: { label: 'Wins', tone: 'success' },
      text: 'Founder, Saffron & Co · Seed\n2h · Wins this Week · Sales\n\nOur first retail chain\n20 stores · across Jaipur\n\nWe just signed our first retail chain: 20 stores across Jaipur.\n\nMeera Oberoi and 23 others · 8 comments · 2 reposts',
      open: 'screen:communityPost',
      buttons: [
        { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
        { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
        { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
        { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
      ] },
    { t: 'card', avatar: 'JT', title: 'Jaya Thomas', badge: { label: 'Wins', tone: 'success' },
      text: 'Founder, Kindred Labs\n2d · Wins this Week\n\nKindred Labs is now VAT registered and our first enterprise invoice was paid on time. Small wins count.\n\nDev Lal and 32 others · 5 comments · 1 repost',
      open: 'screen:communityPost',
      buttons: [
        { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
        { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'screen:communityPost' },
        { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
        { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
      ] },
    { t: 'empty', icon: 'inbox', title: 'Nothing in this space yet', text: 'Start it off: post here and others will join in.' }
  ]
});

/* ---------------------------- post page ----------------------------- */

BB.screen('communityPost', {
  title: 'Priya Sharma\'s post',
  body: [
    { t: 'card', avatar: 'PS', title: 'Priya Sharma', badge: { label: 'Wins', tone: 'success' },
      text: 'Founder, Saffron & Co · Seed\n2h · Wins this Week · Sales\n\nOur first retail chain\n20 stores · across Jaipur\n\nWe just signed our first retail chain: 20 stores across Jaipur. Six months ago I was packing every order myself. Thank you to everyone here who answered my pricing questions.',
      buttons: [
        { label: 'Follow', icon: 'plus', style: 'secondary', open: 'toast:Following' },
        { label: 'Open photo', icon: 'image', style: 'quiet', open: 'screen:communityPhotos' },
        { label: 'More for this post', icon: 'ellipsis-vertical', style: 'quiet', open: 'sheet:communityPostMenu' }
      ] },
    { t: 'rows', items: [
      { icon: 'thumbs-up', title: 'Meera Oberoi and 23 others', sub: '8 comments · 2 reposts', chevron: true, open: 'sheet:communityReactions' }
    ] },
    { t: 'buttons', items: [
      { label: 'Like', icon: 'thumbs-up', style: 'quiet', open: 'sheet:communityReact' },
      { label: 'Comment', icon: 'message-circle', style: 'quiet', open: 'toast:Add a comment…' },
      { label: 'Repost', icon: 'repeat', style: 'quiet', open: 'sheet:communityRepost' },
      { label: 'Share', icon: 'send', style: 'quiet', open: 'sheet:communitySend' }
    ] },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'Ask CAI to sum up this thread', open: 'sheet:communityThreadSummary',
      buttons: [ { label: 'Ask CAI to sum up this thread', icon: 'sparkles', style: 'secondary', open: 'sheet:communityThreadSummary' } ] },
    { t: 'section', title: '8 comments' },
    { t: 'segmented', items: ['Most relevant', 'Oldest first'], sel: 0 },
    { t: 'rows', items: [
      { avatar: 'MO', title: 'Meera Oberoi · Mentor', sub: 'Huge, Priya! Per-store pricing worked then?\n1h · Like 6 · Reply', badge: { label: 'Solved it', tone: 'success' }, open: 'sheet:communityCommentMenu' },
      { avatar: 'PS', title: 'Priya Sharma', sub: 'It did. Thank you for that tip, it saved the deal.\n58m · Like 3 · Reply · Helped 4 founders', open: 'sheet:communityCommentMenu' },
      { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Congratulations! How long did the chain take to say yes?\n45m · Like 2 · Reply', open: 'sheet:communityCommentMenu' },
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Brilliant news. Saving this for when I pitch to cafés.\n20m · Like · Reply', open: 'sheet:communityCommentMenuMine' }
    ] },
    { t: 'button', label: 'More replies (3)', style: 'link', open: 'toast:Loading…' },
    { t: 'empty', icon: 'message-circle', title: 'No comments yet. Start the conversation.', text: 'Shown on a post with no comments.' },
    { t: 'composer', placeholder: 'Add a comment…', open: 'toast:Posted to the community' }
  ]
});

BB.screen('communityPhotos', {
  title: '3 photos',
  body: [
    { t: 'card', icon: 'image', title: 'Photo 1 of 3', text: 'The new studio.' },
    { t: 'card', icon: 'image', title: 'Photo 2 of 3', text: 'The team at the sketch wall.' },
    { t: 'card', icon: 'image', title: 'Photo 3 of 3', text: 'Coffee that is finally good.' }
  ]
});

BB.sheet('communityReact', {
  title: 'Like',
  text: 'Hold for more reactions',
  body: [
    { t: 'tiles', cols: 3, items: [
      { icon: 'thumbs-up', title: 'Like', open: 'close' },
      { icon: 'party-popper', title: 'Celebrate', open: 'close' },
      { icon: 'hand-heart', title: 'Support', open: 'close' },
      { icon: 'heart', title: 'Love', open: 'close' },
      { icon: 'lightbulb', title: 'Insightful', open: 'close' },
      { icon: 'laugh', title: 'Funny', open: 'close' }
    ] }
  ]
});

BB.sheet('communityReactions', {
  title: 'Who reacted',
  body: [
    { t: 'chips', items: ['All', 'Like 18', 'Celebrate 4', 'Support 2'], sel: 0 },
    { t: 'rows', items: [
      { avatar: 'MO', title: 'Meera Oberoi', sub: 'Founder, Ledgerly · Mentor', icon: 'party-popper', open: 'close+screen:communityMember' },
      { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Founder, Invoicely · Bootstrapped', icon: 'thumbs-up', open: 'close+screen:communityMember' },
      { avatar: 'JT', title: 'Jaya Thomas', sub: 'Founder, Kindred Labs', icon: 'thumbs-up', open: 'close+screen:communityMember' },
      { avatar: 'DL', title: 'Dev Lal', sub: 'Community lead, BossBuddy', icon: 'hand-heart', open: 'close+screen:communityMember' }
    ] },
    { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Loading…' }
  ]
});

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

BB.sheet('communityThreadSummary', {
  title: 'CAI\'s summary of 8 comments',
  body: [
    { t: 'text', text: 'Members congratulate Priya on the Jaipur retail chain. Meera asks whether per-store pricing worked and Priya says it saved the deal. Sahil and Rajesh ask how long the chain took to agree.' },
    { t: 'text', text: 'Used one credit.', muted: true },
    { t: 'text', text: 'A summary can miss things, so read the comments too.', muted: true }
  ],
  actions: [ { label: 'Sum it up again', style: 'secondary', open: 'toast:CAI is reading the thread...' } ]
});

/* ----------------------- menus, report, block ----------------------- */

BB.sheet('communityPostMenu', {
  title: 'More for this post',
  body: [ { t: 'rows', items: [
    { icon: 'flag', title: 'Report this post', open: 'sheet:communityReport' },
    { icon: 'ban', title: 'Block Priya Sharma', danger: true, open: 'dialog:communityBlock' }
  ] } ]
});

BB.sheet('communityPostMenuMine', {
  title: 'More for this post',
  body: [ { t: 'rows', items: [
    { icon: 'pencil', title: 'Edit', open: 'close+screen:communityComposeEdit' },
    { icon: 'trash-2', title: 'Delete', danger: true, open: 'dialog:communityPostDelete' }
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
  title: 'More for this comment',
  body: [ { t: 'rows', items: [
    { icon: 'circle-check', title: 'Mark as solved', open: 'close+toast:Marked as the answer that solved it.' },
    { icon: 'flag', title: 'Report this comment', open: 'sheet:communityReportComment' }
  ] } ]
});

BB.sheet('communityCommentMenuMine', {
  title: 'More for this comment',
  body: [ { t: 'rows', items: [
    { icon: 'trash-2', title: 'Delete', danger: true, open: 'dialog:communityCommentDelete' }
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

BB.sheet('communityReport', {
  title: 'Report this post',
  body: [
    { t: 'text', text: 'What is wrong with it?' },
    { t: 'checks', items: [
      { title: 'Spam', on: true },
      { title: 'Abuse or bullying' },
      { title: 'A scam' },
      { title: 'Something else' }
    ] },
    { t: 'field', label: 'Anything to add (optional)', kind: 'area' }
  ],
  actions: [
    { label: 'Send the report', style: 'primary', open: 'close+toast:Thank you. Our team will look at it.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('communityReportComment', {
  title: 'Report this comment',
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

BB.sheet('communityReportMember', {
  title: 'Report Meera Oberoi',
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

BB.sheet('communityReportMessage', {
  title: 'Report this message',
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

BB.dialog('communityBlock', {
  title: 'Block Priya Sharma?',
  text: 'You won\'t see each other\'s posts, comments or messages. They aren\'t told. You can unblock them from your community settings.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Block Priya Sharma', style: 'danger', open: 'close+toast:You\'ve blocked Priya Sharma. You won\'t see each other here.' }
  ]
});

/* ------------------------------ compose ------------------------------ */

BB.screen('communityCompose', {
  title: 'New post',
  actions: [ { icon: 'send', label: 'Post', open: 'toast:Posted to the community' } ],
  body: [
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', text: 'Anyone in the community' },
    { t: 'chips', items: ['Post', 'Wins', 'Ask', 'Tips'], sel: 1 },
    { t: 'field', label: 'Post in', value: 'Wins this Week', kind: 'select', open: 'sheet:communityPostIn' },
    { t: 'field', label: 'Topic', value: 'Sales', kind: 'select', open: 'sheet:communityTopic' },
    { t: 'field', label: 'What did you achieve?', placeholder: 'What did you achieve?' },
    { t: 'field', label: 'Post', kind: 'area', placeholder: 'What do you want to share? A win, a question, a tip…' },
    { t: 'field', label: 'Number to show (optional)', placeholder: '₹10,00,000' },
    { t: 'field', label: 'What it is', placeholder: 'What it is, like Revenue in November' },
    { t: 'buttons', items: [
      { label: 'Add a photo', icon: 'image', style: 'quiet', open: 'toast:Choose a photo' },
      { label: 'Add a video', icon: 'video', style: 'quiet', open: 'sheet:communitySoon' },
      { label: 'Add an event', icon: 'calendar', style: 'quiet', open: 'sheet:communitySoon' },
      { label: 'Add a poll', icon: 'vote', style: 'quiet', open: 'sheet:communitySoon' }
    ] }
  ],
  footer: [ { label: 'Post', style: 'primary', open: 'toast:Posted to the community' } ]
});

BB.screen('communityComposeEdit', {
  title: 'Edit your post',
  actions: [ { icon: 'check', label: 'Save', open: 'toast:Saved' } ],
  body: [
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', text: 'Anyone in the community' },
    { t: 'chips', items: ['Post', 'Wins', 'Ask', 'Tips'], sel: 2 },
    { t: 'field', label: 'Post in', value: 'Ask the Community', kind: 'select', open: 'sheet:communityPostIn' },
    { t: 'field', label: 'Topic', value: 'Sales', kind: 'select', open: 'sheet:communityTopic' },
    { t: 'field', label: 'Your question in a line (optional)', value: 'How do you price afternoon tea boxes for cafés?' },
    { t: 'field', label: 'Post', kind: 'area', value: 'Green Leaf Cafe wants Afternoon tea cakes every month. I charge £180 a month now. Per box or per month?' }
  ],
  footer: [ { label: 'Save', style: 'primary', open: 'toast:Saved' } ]
});

BB.screen('communityComposeQuote', {
  title: 'Repost',
  actions: [ { icon: 'send', label: 'Post', open: 'toast:Reposted' } ],
  body: [
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', text: 'Anyone in the community' },
    { t: 'field', label: 'Post', kind: 'area', placeholder: 'Add your thoughts…' },
    { t: 'card', avatar: 'PS', title: 'Priya Sharma', text: 'Our first retail chain\nWe just signed our first retail chain: 20 stores across Jaipur.', open: 'screen:communityPost' }
  ],
  footer: [ { label: 'Post', style: 'primary', open: 'toast:Reposted' } ]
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

BB.sheet('communitySoon', {
  title: 'Coming next',
  text: 'Coming next. We are building this part of the community now.',
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

/* -------------------------- member profile -------------------------- */

BB.screen('communityMember', {
  title: 'Meera Oberoi',
  actions: [ { icon: 'ellipsis-vertical', label: 'More for Meera Oberoi', open: 'sheet:communityMemberMenu' } ],
  body: [
    { t: 'card', avatar: 'MO', title: 'Meera Oberoi', badge: { label: 'Mentor', tone: 'brand' },
      text: 'Active now\nFounder, Ledgerly · Mentor\nDelhi · Fintech · Growing\n\n12 connections · 5,200 followers · 310 following · 48 posts · Follows you\nHelped 23 founders with an answer' },
    { t: 'buttons', items: [
      { label: 'Website', icon: 'globe', style: 'link', open: 'toast:Opens ledgerly.in in the browser' },
      { label: 'LinkedIn', icon: 'external-link', style: 'link', open: 'toast:Opens LinkedIn in the browser' }
    ] },
    { t: 'progress', label: 'Level 6 · Guide', value: 0.7, text: '8,420 points · 580 to Level 7 · 9 week streak' },
    { t: 'text', text: 'Built Ledgerly to 40 people. Happy to help with pricing and first sales hires.' },
    { t: 'buttons', items: [
      { label: 'Connect', icon: 'plus', style: 'primary', open: 'sheet:communityConnectAsk' },
      { label: 'Following', icon: 'check', style: 'secondary', open: 'toast:Unfollow Meera Oberoi' },
      { label: 'Message', icon: 'send', style: 'secondary', open: 'screen:communityChat' }
    ] },
    { t: 'card', icon: 'building-2', title: 'Company', rows: [
      { title: 'Ledgerly', sub: 'Accounting for small shops' },
      { title: 'Stage', value: 'Growing' },
      { title: 'Team', value: '40 people' }
    ], text: 'From the company record' },
    { t: 'card', icon: 'trophy', title: 'Latest win', text: 'Ledgerly passed 10,000 shops this month.',
      buttons: [ { label: 'Read the post', style: 'link', open: 'screen:communityPost' } ] },
    { t: 'segmented', items: ['Posts · 48', 'Followers · 5,200', 'Following · 310'], sel: 0 },
    { t: 'card', avatar: 'MO', title: 'Meera Oberoi', badge: { label: 'Tips', tone: 'info' },
        text: '4h · Tips & How-tos · Sales\n\nTip for anyone pricing for a chain: quote per store per month, not per unit. It keeps your margin safe when volumes swing.\n\nSahil Bhatt and 41 others · 12 comments · 6 reposts',
        open: 'screen:communityPost' },
    { t: 'card', avatar: 'MO', title: 'Meera Oberoi',
        text: '3d\n\nOur Saturday founders\' breakfast in Delhi turned into a pricing clinic. Same time next month, bring your price list.\n\nArjun Kapoor and 28 others · 6 comments · 0 reposts',
        open: 'screen:communityPost' },
    { t: 'empty', icon: 'newspaper', title: 'Meera Oberoi hasn\'t posted yet.', text: 'Shown when a member has no posts.' },
    { t: 'section', title: 'Followers · 5,200' },
    { t: 'rows', items: [
      { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed', chevron: true, open: 'screen:communityMember' },
      { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Founder, Invoicely · Bootstrapped', chevron: true, open: 'screen:communityMember' },
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Founder, Bright Bakes Ltd', chevron: true, open: 'screen:communityMember' }
    ] },
    { t: 'button', label: 'Show more', style: 'secondary', open: 'toast:Loading…' },
    { t: 'empty', icon: 'users', title: 'No followers yet.', text: 'Not following anyone yet.' }
  ]
});

BB.sheet('communityMemberMenu', {
  title: 'More for Meera Oberoi',
  body: [ { t: 'rows', items: [
    { icon: 'flag', title: 'Report Meera Oberoi', open: 'sheet:communityReportMember' },
    { icon: 'ban', title: 'Block Meera Oberoi', danger: true, open: 'dialog:communityBlockMember' }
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

/* ------------------------- connect (members) ------------------------- */

BB.screen('communityConnect', {
  title: 'Members',
  tabs: [
    { label: 'Requests (2)', body: [
      { t: 'card', avatar: 'JT', title: 'Jaya Thomas wants to connect', text: 'Founder, Kindred Labs\n2 mutual connections · 3h\n\n"Hi Rajesh, we both sell to small teams. Happy to swap notes."',
        buttons: [
          { label: 'Accept', style: 'primary', open: 'toast:You and Jaya Thomas are connected' },
          { label: 'Not now', style: 'secondary', open: 'toast:Hidden. Jaya Thomas is not told.' }
        ] },
      { t: 'card', avatar: 'YO', title: 'Yusuf Omar wants to connect', text: 'Founder, Kiln Coffee Roasters\n1 mutual connection · 1d',
        buttons: [
          { label: 'Accept', style: 'primary', open: 'toast:You and Yusuf Omar are connected' },
          { label: 'Not now', style: 'secondary', open: 'toast:Hidden. Yusuf Omar is not told.' }
        ] },
      { t: 'empty', icon: 'user-check', title: 'You\'re all caught up', text: 'New requests show here and in the bell.' }
    ] },
    { label: 'Sent (1)', body: [
      { t: 'rows', items: [
        { avatar: 'PS', title: 'Priya Sharma', sub: 'Founder, Saffron & Co · Seed', value: 'Withdraw', open: 'toast:Request taken back' }
      ] },
      { t: 'empty', icon: 'clock', title: 'No requests waiting', text: 'Ask members to connect from their page or the Members tab.' }
    ] },
    { label: 'Connected (4)', body: [
      { t: 'rows', items: [
        { avatar: 'DL', title: 'Dev Lal', sub: 'Community lead, BossBuddy', value: 'Message', chevron: true, open: 'screen:communityMember' },
        { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Founder, Invoicely · Bootstrapped', value: 'Message', chevron: true, open: 'screen:communityMember' },
        { avatar: 'AS', title: 'Asha Shah', sub: 'Co-founder, Bright Bakes Ltd', value: 'Message', chevron: true, open: 'screen:communityMember' },
        { avatar: 'TR', title: 'Tom Reid', sub: 'Bright Bakes Ltd', value: 'Message', chevron: true, open: 'screen:communityMember' }
      ] },
      { t: 'button', label: 'Remove connection', style: 'danger', open: 'sheet:communityConnectRemove' },
      { t: 'empty', icon: 'users', title: 'No connections yet', text: 'Connect with founders you\'d like to talk to. Once they accept, you can message each other.' }
    ] }
  ]
});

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

BB.screen('communityMessages', {
  title: 'Messages',
  tabs: [
    { label: 'All', body: [
      { t: 'rows', items: [
        { icon: 'mail-warning', title: '1 message request', chevron: true, open: 'screen:communityMessageRequests' }
      ] },
      { t: 'rows', items: [
        { avatar: 'MO', title: 'Meera Oberoi', sub: 'Got it. Two quick thoughts on the pricing page…', value: '10:46 AM', badge: { label: '2 unread', tone: 'brand' }, open: 'screen:communityChat' },
        { avatar: 'PS', title: 'Priya Sharma', sub: 'See you Saturday at the breakfast!', value: '9:12 AM', open: 'screen:communityChatPriya' },
        { avatar: 'SB', title: 'Sahil Bhatt', sub: 'Happy to share how we priced Invoicely.', value: 'Yesterday', open: 'screen:communityChatPriya' },
        { avatar: 'AK', title: 'Arjun Kapoor', sub: 'You: Sent the deck, thanks for the intro', value: 'Yesterday', open: 'screen:communityChatPriya' }
      ] },
      { t: 'empty', icon: 'message-circle', title: 'No messages yet. Message a member from their page.', text: 'Shown before the first message.' }
    ] },
    { label: 'Unread', body: [
      { t: 'rows', items: [
        { avatar: 'MO', title: 'Meera Oberoi', sub: 'Got it. Two quick thoughts on the pricing page…', value: '10:46 AM', badge: { label: '2 unread', tone: 'brand' }, open: 'screen:communityChat' }
      ] },
      { t: 'empty', icon: 'check', title: 'Nothing unread.', text: '' }
    ] },
    { label: 'Requests · 1', body: [
      { t: 'text', text: 'Messages from people you don\'t follow. They won\'t know you\'ve seen it until you reply.', muted: true },
      { t: 'rows', items: [
        { avatar: 'YO', title: 'Yusuf Omar', sub: 'Would love to stock your salads in our cafés', value: 'Sun', badge: { label: 'Request', tone: 'warning' }, open: 'screen:communityChatRequest' }
      ] },
      { t: 'empty', icon: 'mail', title: 'No message requests.', text: '' }
    ] }
  ]
});

BB.screen('communityMessageRequests', {
  title: 'Messages',
  body: [
    { t: 'chips', items: ['All', 'Unread', 'Requests · 1'], sel: 2 },
    { t: 'text', text: 'Messages from people you don\'t follow. They won\'t know you\'ve seen it until you reply.', muted: true },
    { t: 'rows', items: [
      { avatar: 'YO', title: 'Yusuf Omar', sub: 'Would love to stock your salads in our cafés', value: 'Sun', badge: { label: 'Request', tone: 'warning' }, open: 'screen:communityChatRequest' }
    ] }
  ]
});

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
    { t: 'text', text: 'Meera is typing…', muted: true },
    { t: 'button', label: 'More for this message', icon: 'ellipsis-vertical', style: 'quiet', open: 'sheet:communityMessageMenu' },
    { t: 'buttons', items: [ { label: 'Send a photo or a PDF', icon: 'paperclip', style: 'quiet', open: 'sheet:communityChatAttach' } ] },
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
    ] },
    { t: 'buttons', items: [ { label: 'Send a photo or a PDF', icon: 'paperclip', style: 'quiet', open: 'sheet:communityChatAttach' } ] },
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
      { label: 'Accept', style: 'primary', open: 'toast:Accept' },
      { label: 'Ignore', style: 'secondary', open: 'back' }
    ] },
    { t: 'chat', items: [
      { from: 'other', name: 'Yusuf Omar', text: 'Would love to stock your salads in our cafés', time: 'Sun' }
    ] },
    { t: 'button', label: 'Report this message', icon: 'flag', style: 'quiet', open: 'sheet:communityMessageMenu' },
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
  title: 'More for this message',
  body: [ { t: 'rows', items: [
    { icon: 'flag', title: 'Report this message', open: 'sheet:communityReportMessage' }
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
    { label: 'Going', style: 'secondary', open: 'toast:I\'m going' },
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
    { label: 'I\'m going', style: 'secondary', open: 'toast:Going' },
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
    { t: 'field', label: 'Time zone', value: 'Europe/London', kind: 'select', open: 'sheet:communityNotifyZone', hint: 'Members elsewhere see the time in their own zone.' },
    { t: 'section', title: 'Where' },
    { t: 'segmented', items: ['In person', 'Online'], sel: 0 },
    { t: 'field', label: 'City', placeholder: 'Leeds' },
    { t: 'field', label: 'Venue or address (optional)', placeholder: 'The Mill, 12 Park Row' },
    { t: 'section', title: 'Places and price' },
    { t: 'field', label: 'How many people can come (optional)', placeholder: 'No limit' },
    { t: 'segmented', items: ['Free', 'Paid'], sel: 0 },
    { t: 'text', text: 'For a paid event, link to your own ticket page. We never take payment.', muted: true },
    { t: 'section', title: 'Cover picture (optional)' },
    { t: 'text', text: 'A JPG or PNG, up to 5 MB.', muted: true },
    { t: 'button', label: 'Choose a picture', icon: 'image-plus', style: 'secondary', open: 'toast:Choose a picture' }
  ],
  footer: [ { label: 'Publish event', style: 'primary', open: 'toast:Your event is live in Events.' } ]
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
    { t: 'field', label: 'Time zone', value: 'Europe/London', kind: 'select', open: 'sheet:communityNotifyZone' },
    { t: 'section', title: 'Where' },
    { t: 'segmented', items: ['In person', 'Online'], sel: 0 },
    { t: 'field', label: 'City', value: 'Leeds' },
    { t: 'field', label: 'Venue or address (optional)', value: 'The Mill, 12 Park Row' },
    { t: 'section', title: 'Places and price' },
    { t: 'field', label: 'How many people can come (optional)', value: '20' },
    { t: 'segmented', items: ['Free', 'Paid'], sel: 0 },
    { t: 'section', title: 'Cover picture (optional)' },
    { t: 'buttons', items: [
      { label: 'Change picture', icon: 'image-plus', style: 'secondary', open: 'toast:Picture saved.' },
      { label: 'Remove picture', icon: 'trash-2', style: 'quiet', open: 'toast:Picture removed.' }
    ] }
  ],
  footer: [ { label: 'Save changes', style: 'primary', open: 'toast:Your event is updated.' } ]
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
  body: [
    { t: 'card', avatar: 'RK', title: 'Rajesh Kumar', text: 'HOW MEMBERS SEE YOU\nFounder, Bright Bakes Ltd\nLondon · Food & drink\n\nChanges show here as you type.',
      buttons: [ { label: 'Choose a photo', icon: 'camera', style: 'secondary', open: 'toast:Your photo is up.' } ] },
    { t: 'text', text: 'A JPG or PNG, up to 5 MB.', muted: true },
    { t: 'intro', title: 'Your profile', text: 'What every member sees about you.' },
    { t: 'field', label: 'Your name', value: 'Rajesh Kumar' },
    { t: 'field', label: 'Headline', value: 'Founder, Bright Bakes Ltd' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'Industry', value: 'Food & drink' },
    { t: 'field', label: 'Where your business is', value: 'Making money', kind: 'select', open: 'sheet:communityStage' },
    { t: 'field', label: 'Website', value: 'brightbakes.co.uk', placeholder: 'yourbusiness.com' },
    { t: 'field', label: 'LinkedIn', placeholder: 'linkedin.com/in/your-name' },
    { t: 'field', label: 'About you', kind: 'area', value: 'Cakes and afternoon tea for cafés across London.', hint: '48 / 300' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'Show when I\'m active', sub: 'Members see "Active now" while you\'re here. Never a last-seen time.', toggle: true, on: true },
      { icon: 'building-2', title: 'Show my company', sub: 'Your company\'s name, what it does and team size, from your company record. Never its number or address.', toggle: true, on: true }
    ] },
    { t: 'intro', title: 'Your cover', text: 'The wide picture at the top of your page.' },
    { t: 'buttons', items: [
      { label: 'Choose a cover picture', style: 'secondary', open: 'toast:Your cover is up.' },
      { label: 'Take my cover off', style: 'quiet', open: 'toast:Your cover is off.' }
    ] },
    { t: 'rows', items: [
      { icon: 'bell', title: 'What you hear about', sub: 'In the bell and on your phone. Messages and mentions always reach the bell; turning them off only stops the phone. Nothing but messages reaches your phone between 10pm and 7am.', chevron: true, open: 'screen:communityNotify' }
    ] },
    { t: 'intro', title: 'People you blocked', text: 'You don\'t see each other anywhere in the community.' },
    { t: 'rows', items: [
      { avatar: 'XX', title: 'Spam Seller', value: 'Unblock Spam Seller', open: 'toast:Unblock Spam Seller' }
    ] },
    { t: 'text', text: 'You haven\'t blocked anyone.', muted: true },
    { t: 'intro', title: 'Leave the community', text: 'Your profile and posts are hidden from everyone at once. Join again any time and they come back.' },
    { t: 'button', label: 'Leave the community', style: 'danger', open: 'dialog:communityLeave' }
  ],
  footer: [
    { label: 'Undo', style: 'quiet', open: 'toast:Undo' },
    { label: 'Save my profile', style: 'primary', open: 'toast:Your profile is saved.' }
  ]
});

BB.sheet('communityStage', {
  title: 'Where your business is',
  body: [ { t: 'rows', items: [
    { title: 'Not saying', open: 'close' },
    { title: 'Idea', open: 'close' },
    { title: 'Building', open: 'close' },
    { title: 'Launched', open: 'close' },
    { title: 'Making money', value: '✓', open: 'close' },
    { title: 'Growing', open: 'close' }
  ] } ]
});

BB.dialog('communityLeave', {
  title: 'Leave the Founders Community?',
  text: 'Your profile and posts are hidden from every member straight away. You can join again later.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Leave the community', style: 'danger', open: 'close+screen:communityJoin' }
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

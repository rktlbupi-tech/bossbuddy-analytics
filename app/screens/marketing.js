/* marketing: copied from APP lib/features/marketing, research, app, website, store, email, prospect, partners on 22 Dec 2026 */

/* ===================================================================== */
/* SOCIAL MEDIA (marketing_screen.dart, phone: day strip)                 */
/* ===================================================================== */

(function () {
  /* One post as the phone's day card (_DayPostCard): a tap opens that post's own sheet.
     "I posted it" marks it posted in place, with no toast, as the app does (haptic only). */
  function card(p) {
    return { t: 'card', icon: 'megaphone', title: p.ch, text: p.meta + '\n\n' + p.head + '\n' + p.desc,
      badge: p.late ? { label: 'Late', tone: 'warning' } : undefined, open: 'sheet:' + p.id,
      /* CButton expand: "Copy post | I posted it" split the card's width evenly. */
      buttons: [ { label: 'Copy post', style: 'secondary', icon: 'copy', expand: true, open: 'toast:Copied' },
                 { label: 'I posted it', style: 'primary', icon: 'check', expand: true, flip: { label: 'Posted', style: 'secondary' } } ] };
  }
  /* The post as it will read (post_sheet.dart): the header with a small grey copy glyph at its right (IconButton,
     tooltip "Copy the header"), then the description with its own copy glyph. */
  function postCard(head, desc) {
    return { t: 'card', title: head, action: { label: '', icon: 'copy', tooltip: 'Copy the header', open: 'toast:Copied' }, body: [
      { t: 'text', text: desc },
      { t: 'buttons', align: 'end', items: [ { icon: 'copy', style: 'ghost', tooltip: 'Copy the description', open: 'toast:Copied' } ] } ] };
  }
  window.MKT_POST_CARD = postCard;
  /* The post's own sheet (post_sheet.dart). "Post to …" only for Instagram and Facebook (PostToSocial);
     "Open …" only where a share link exists (shareIntentUrl: Facebook with a published site, never Instagram or WhatsApp). */
  function sheet(p) {
    var tiles = [ { icon: 'copy-check', title: 'Copy both', open: 'toast:Copied' },
                  { icon: 'share', title: 'Send it to another app', open: 'toast:Opens your phone\'s share sheet' } ];
    if (p.ch === 'Facebook') tiles.push({ icon: 'external-link', title: 'Open Facebook', open: 'toast:Opens Facebook in the browser' });
    tiles.push({ icon: 'pencil', title: 'Edit', open: 'sheet:marketingEdit' });
    /* _PhonePost: theme pill, the post as a card (header, then description), the lock line as plain small words
       (not a tinted box), then the doors as ONE row of even tiles (_Tile), then the buttons. */
    var body = [
      { t: 'pills', items: [ { label: p.theme, tone: 'brand' } ] },
      postCard(p.head, p.desc),
      { t: 'text', text: 'CAI never posts anything. You do, on your own account.', small: true },
      { t: 'tiles', cols: tiles.length, items: tiles }
    ];
    var postTo = p.ch === 'Instagram' || p.ch === 'Facebook';
    if (postTo) body.push({ t: 'button', label: 'Post to ' + p.ch, style: 'primary', icon: 'send', open: 'sheet:marketingPostTo' });
    /* One blue button: when "Post to ..." leads, "I posted this" follows as secondary; alone (WhatsApp) it is the blue one. */
    body.push({ t: 'button', label: 'I posted this', style: postTo ? 'secondary' : 'primary', icon: 'check', flip: { label: 'I did not post this after all', style: 'secondary', icon: 'undo' } });
    /* "Drop this post": red words, no box (body text in t.danger). */
    body.push({ t: 'button', label: 'Drop this post', style: 'dangerText', open: 'close' });
    BB.sheet(p.id, { title: p.ch, text: 'Planned for ' + p.when, full: true, body: body });
  }
  var POSTS = {
    late: { id: 'marketingPostLate', ch: 'WhatsApp', late: true, meta: 'Sat 19 Dec at 10:00 · Christmas orders', when: 'Saturday 19 December at 10:00', theme: 'Christmas orders',
      head: 'Order your Christmas box', desc: 'Our afternoon tea boxes for Christmas week are filling up. Reply with how many you need and I will hold them for you.' },
    tue1: { id: 'marketingPost', ch: 'Instagram', meta: '12:00 · Behind the scenes', when: 'Tuesday 22 December at 12:00', theme: 'Behind the scenes',
      head: 'Fresh out of the oven at 6am', desc: 'Every afternoon tea cake starts before sunrise in our London kitchen. Which one would you pick first?' },
    tue2: { id: 'marketingPostTue', ch: 'WhatsApp', meta: '17:30 · Christmas orders', when: 'Tuesday 22 December at 17:30', theme: 'Christmas orders',
      head: 'Last collections before Christmas', desc: 'Our afternoon tea boxes can be collected until Wednesday 23 December. Reply here and I will put one aside for you.' },
    wed: { id: 'marketingPostWed', ch: 'WhatsApp', meta: '08:00 · Christmas orders', when: 'Wednesday 23 December at 08:00', theme: 'Christmas orders',
      head: 'Last collection day is today', desc: 'The kitchen is open until 5. Pop in for your afternoon tea box, or reply and I will keep one back.' },
    thu: { id: 'marketingPostThu', ch: 'Instagram', meta: '11:00 · Behind the scenes', when: 'Thursday 24 December at 11:00', theme: 'Behind the scenes',
      head: 'The last bake before Christmas', desc: 'One more tray of mince pie cakes, then the ovens rest until Monday.' },
    sat: { id: 'marketingPostSat', ch: 'WhatsApp', meta: '10:00 · Meet the team', when: 'Saturday 26 December at 10:00', theme: 'Meet the team',
      head: 'Back on Monday', desc: 'Thank you for a lovely year. Bright Bakes Ltd opens again on Monday 28 December.' }
  };
  for (var k in POSTS) sheet(POSTS[k]);

  var LATE = [ { t: 'text', text: 'Late · 1 post' }, card(POSTS.late) ];
  /* An empty day is the app's dashed panel with one plain line (CDashedPanel), not a tinted note. */
  function none(day) { return [ { t: 'text', text: day }, { t: 'dashed', text: 'Nothing planned for this day.' } ]; }
  var NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  /* The day strip (_DayStrip): the month, the late chip, the previous / next week arrows, then the seven days.
     A day shows its posts in place; the arrows move the strip a week at a time (another state of the same page). */
  function socialPage(id, month, firstDay, sel, bodies, prev, next) {
    var items = ['1 late'];
    for (var i = 0; i < 7; i++) items.push(SHORT[i] + ' ' + firstDay[i]);
    BB.screen(id, {
      hub: 'Marketing',
      title: 'Social media',
      actions: [
        { icon: 'pencil', label: 'Write one', open: 'sheet:marketingCompose' },
        { icon: 'ellipsis', label: 'More ways to add posts', open: 'popup:marketingMore' }
      ],
      body: [
        { t: 'text', text: month },
        { t: 'buttons', items: [
          { label: 'Previous week', style: 'quiet', icon: 'chevron-left', open: 'replace:' + prev },
          { label: 'Next week', style: 'quiet', icon: 'chevron-right', open: 'replace:' + next } ] },
        { t: 'chips', sel: sel, items: items, bodies: [LATE].concat(bodies) }
      ],
      footer: [ { label: 'Plan a week', style: 'primary', icon: 'sparkles', open: 'sheet:marketingPlan' } ]
    });
  }
  function emptyWeek() { return NAMES.map(function (n) { return none(n); }); }

  /* This week: opens on today (Tue 22). */
  socialPage('marketing', 'December 2026', [21, 22, 23, 24, 25, 26, 27], 2, [
    [ { t: 'text', text: 'Monday · 1 post' },
      { t: 'card', icon: 'megaphone', title: 'Facebook', text: "09:00 · Meet the team\n\nMeet Asha, our co-founder\nAsha tastes every batch before it leaves the kitchen. Say hello next time you collect.", badge: { label: 'Posted', tone: 'success' }, open: 'sheet:marketingPostPosted' } ],
    [ { t: 'text', text: 'Today · 2 posts' }, card(POSTS.tue1), card(POSTS.tue2) ],
    [ { t: 'text', text: 'Wednesday · 1 post' }, card(POSTS.wed) ],
    [ { t: 'text', text: 'Thursday · 1 post' }, card(POSTS.thu) ],
    none('Friday'),
    [ { t: 'text', text: 'Saturday · 1 post' }, card(POSTS.sat) ],
    none('Sunday')
  ], 'marketingWeekPrev', 'marketingWeekNext');
  /* Other weeks have nothing planned in the sample world. The farthest weeks' outer arrow redraws the same week. */
  socialPage('marketingWeekPrev2', 'December 2026', [7, 8, 9, 10, 11, 12, 13], 1, emptyWeek(), 'marketingWeekPrev2', 'marketingWeekPrev');
  socialPage('marketingWeekPrev', 'December 2026', [14, 15, 16, 17, 18, 19, 20], 1, emptyWeek(), 'marketingWeekPrev2', 'marketing');
  socialPage('marketingWeekNext', 'December 2026', [28, 29, 30, 31, 1, 2, 3], 1, emptyWeek(), 'marketing', 'marketingWeekNext2');
  socialPage('marketingWeekNext2', 'January 2027', [4, 5, 6, 7, 8, 9, 10], 1, emptyWeek(), 'marketingWeekNext', 'marketingWeekNext2');
})();

/* The "..." in the bar is a pop-up menu in the app (CPopupMenuButton), not a sheet. */
BB.popup('marketingMore', { items: [
  { icon: 'image-plus', label: 'Add your design', open: 'sheet:marketingDesignTools' },
  { icon: 'bell-ring', label: 'Remind me when to post', open: 'toast:5 reminders set. I will email you at each post\'s time, with the words ready to copy.' },
  { icon: 'notebook-text', label: 'This week\'s plan', open: 'sheet:marketingStrategy' },
  { icon: 'users', label: 'Your accounts', open: 'sheet:marketingAccounts' }
] });

/* Social media with no posts yet (_MarketingEmpty). The app shows it on the Social media page itself, so it is URL only here. */
BB.screen('marketingEmpty', {
  hub: 'Marketing',
  title: 'Social media',
  body: [
    { t: 'empty', icon: 'megaphone', title: 'Let\'s tell the world about Bright Bakes Ltd', text: 'I will plan your week: 2 Instagram, 2 Facebook and 4 WhatsApp posts, each a header and a description ready to copy. You post them yourself, and mark each one done.' },
    { t: 'button', label: 'Plan my week', style: 'primary', icon: 'sparkles', open: 'sheet:marketingPlan' },
    { t: 'button', label: 'Write one myself', style: 'secondary', icon: 'pencil', open: 'sheet:marketingCompose' },
    { t: 'button', label: 'Add your design', style: 'secondary', icon: 'image-plus', open: 'sheet:marketingDesignTools' },
    { t: 'text', text: 'Made a design in Canva or anywhere else? Add it here and I will write the header and description for it. For more polish, ask me for high-quality posts in the chat.', muted: true }
  ]
});

BB.sheet('marketingStrategy', {
  title: 'This week\'s plan',
  /* _StrategyCard: one card; small upper-case eyebrows; each theme its own edged box with a number (_Theme), not one grouped list. */
  body: [
    { t: 'card', body: [
      { t: 'text', text: 'THIS WEEK\'S PLAN', muted: true },
      { t: 'text', text: 'WHO IT IS FOR', muted: true },
      { t: 'text', text: 'Offices, cafes and families in London who want fresh cakes without baking them, and the regulars who already order from Bright Bakes Ltd.' },
      { t: 'text', text: 'WHAT WE WILL POST ABOUT', muted: true },
      { t: 'rows', items: [ { avatar: '1', title: 'Behind the scenes', sub: 'People trust a bakery they can see working at 6am.' } ] },
      { t: 'rows', items: [ { avatar: '2', title: 'Christmas orders', sub: 'The last collection day is close, so regulars need a nudge.' } ] },
      { t: 'rows', items: [ { avatar: '3', title: 'Meet the team', sub: 'A face behind the cakes turns a shop into a neighbour.' } ] },
      { t: 'text', text: 'HOW THE WEEK FLOWS', muted: true },
      { t: 'text', text: 'Instagram and Facebook early in the week to bring new people in; WhatsApp near the weekend to remind the regulars.' }
    ] }
  ]
});

BB.sheet('marketingAccounts', {
  title: 'Your accounts',
  /* _AccountsCard: everything inside one card, the eyebrow in small capitals. */
  body: [
    { t: 'card', body: [
      { t: 'text', text: 'YOUR ACCOUNTS', muted: true },
      { t: 'text', text: 'None connected yet, so you post each one yourself.' },
      { t: 'rows', items: [
        { title: 'Instagram', value: 'You post it' },
        { title: 'Facebook', value: 'You post it' },
        { title: 'WhatsApp', value: 'You post it' }
      ] },
      { t: 'text', text: 'Copy the post, paste it in, then tap I posted it. Connecting an account so a post goes out for you is not available yet.' },
      { t: 'button', label: 'See Apps & Plugins', style: 'link', open: 'close+screen:integration' }
    ] }
  ]
});

BB.sheet('marketingPlan', {
  title: 'Plan my week',
  text: 'I will plan who the posts talk to and what to post about, then write each one as a header and a description, ready to copy.',
  full: true,
  body: [
    { t: 'text', text: 'How many on each?' },
    { t: 'rows', items: [
      { icon: 'camera', title: 'Instagram', value: '2' },
      { icon: 'thumbs-up', title: 'Facebook', value: '2' },
      { icon: 'message-square', title: 'WhatsApp', value: '4' }
    ] },
    { t: 'text', text: '8 posts this week' },
    { t: 'text', text: 'WhatsApp keeps your regulars close; Instagram and Facebook bring new people in.', muted: true },
    { t: 'text', text: 'Written in' },
    { t: 'chips', items: ['English', 'Hinglish', 'Hindi'], sel: 0 },
    { t: 'text', text: 'Anything this week is about?' },
    { t: 'text', text: 'Optional. Each one gets a post of its own. I will only use what you have told me, so I will not invent an offer or a date to fit one.', muted: true },
    { t: 'field', label: 'This week', value: 'Last Christmas collections on Wednesday', placeholder: 'e.g. we are open Sunday' },
    { t: 'fold', title: 'Add another', icon: 'plus', body: [ { t: 'field', label: 'This week', placeholder: 'e.g. we are open Sunday' } ] },
    /* The button sits at the end of the sheet's own words in the app, with the small line UNDER it (not pinned). */
    { t: 'gap' },
    { t: 'button', label: 'Plan 8 posts', style: 'primary', icon: 'sparkles', open: 'close+toast:Writing your week. This takes about a minute.' },
    { t: 'text', text: 'CAI never posts anything. You do, on your own account.', small: true }
  ]
});

BB.sheet('marketingCompose', {
  title: 'Write a post',
  text: 'Your words, exactly as you type them. It goes into the calendar and waits for you to post it.',
  full: true,
  body: [
    { t: 'text', text: 'Where' },
    { t: 'chips', items: ['Instagram', 'Facebook', 'WhatsApp'], sel: 0 },
    { t: 'field', label: 'Header, the first line people see', placeholder: '' },
    { t: 'field', label: 'Description, exactly as it will appear', kind: 'area', placeholder: '' },
    /* The day is a full-width secondary button with a calendar icon (marketingDayIs), then the blue save button, both in the sheet's body. */
    { t: 'button', label: 'Planned for Wed, 23 Dec 2026', style: 'secondary', icon: 'calendar', open: 'toast:Planned for Wed, 23 Dec 2026' },
    { t: 'gap' },
    { t: 'button', label: 'Put it on the calendar', style: 'primary', open: 'close+toast:Put it on the calendar' }
  ]
});

BB.sheet('marketingEdit', {
  title: 'Change the words',
  text: 'Your words, exactly as you type them. It goes into the calendar and waits for you to post it.',
  full: true,
  body: [
    { t: 'field', label: 'Header, the first line people see', value: 'Fresh out of the oven at 6am' },
    { t: 'field', label: 'Description, exactly as it will appear', kind: 'area', value: 'Every afternoon tea cake starts before sunrise in our London kitchen. Which one would you pick first?' },
    { t: 'button', label: 'Planned for Tue, 22 Dec 2026', style: 'secondary', icon: 'calendar', open: 'toast:Planned for Tue, 22 Dec 2026' },
    { t: 'gap' },
    { t: 'button', label: 'Put it on the calendar', style: 'primary', open: 'close+toast:Put it on the calendar' }
  ]
});

BB.sheet('marketingPostPosted', {
  title: 'Facebook',
  text: 'You posted this on Monday 21 December',
  full: true,
  body: [
    /* The app's header row carries the green "Posted" badge with a check; here it leads the pill line. */
    { t: 'pills', items: [ { label: 'Posted', tone: 'success', icon: 'check' }, { label: 'Meet the team', tone: 'brand' } ] },
    MKT_POST_CARD('Meet Asha, our co-founder', 'Asha tastes every batch before it leaves the kitchen. Say hello next time you collect.'),
    { t: 'text', text: 'CAI never posts anything. You do, on your own account.', small: true },
    { t: 'tiles', cols: 2, items: [
      { icon: 'copy-check', title: 'Copy both', open: 'toast:Copied' },
      { icon: 'share', title: 'Send it to another app', open: 'toast:Opens your phone\'s share sheet' }
    ] },
    /* A posted post: the undo button is secondary (post.isPosted), Facebook's "Post to" door is gone. */
    { t: 'button', label: 'I did not post this after all', style: 'secondary', icon: 'undo', flip: { label: 'I posted this', style: 'primary', icon: 'check' } },
    { t: 'button', label: 'Drop this post', style: 'dangerText', open: 'close' }
  ]
});

/* post_to_social.dart: the sheet is titled with the platform's name; its two buttons sit side by side under the
   sentence (Connect primary, Not now secondary), inside the sheet's body. */
BB.sheet('marketingPostTo', {
  title: 'Instagram',
  body: [
    { t: 'text', text: 'Your Instagram isn\'t connected to BossBuddy yet.' },
    { t: 'buttons', items: [
      { label: 'Connect Instagram and Facebook', style: 'primary', open: 'close+screen:integration' },
      { label: 'Not now', style: 'secondary', open: 'close' }
    ] }
  ]
});

/* design_tools_sheet.dart: the blue "add it" button, then the four tools as cards in post-tools.ts order. Each card shows
   its name, the Free badge and its line; a tap opens its steps (numbered, with "come back here" as the last) and its
   Open button IN PLACE, one at a time. */
(function () {
  var BACK = 'Come back here, add the picture, and I will turn it into a post with its words.';
  function tool(name, line, steps, toast) {
    return { t: 'card', title: name, badge: { label: 'Free', tone: 'info' }, text: line, body: [
      { t: 'fold', title: 'Polished posts with ' + name, group: 'designTool', body: [
        { t: 'steps', items: steps.concat([BACK]).map(function (w) { return { title: w }; }) },
        { t: 'button', label: 'Open ' + name, style: 'secondary', icon: 'external-link', open: 'toast:Opens ' + toast + ' in the browser' } ] } ] };
  }
  BB.sheet('marketingDesignTools', {
    title: 'Tools for polished posts',
    text: 'I write every header and description; the tool makes it look polished. Paste my words in, download the picture, then add it here.',
    full: true,
    body: [
      { t: 'button', label: 'I have made it - add it', style: 'primary', icon: 'image-plus', open: 'toast:Reading your design' },
      tool('Canva', 'Ready-made designs for every platform. Drop in the words I wrote and it looks professionally made.', [
        'Go to canva.com and sign up free with Google or your email',
        'In the search bar type “Instagram post” - or “Facebook post”, or “Instagram story” for a WhatsApp Status',
        'Pick a design you like, then tap its words and paste in the header I wrote',
        'Tap a colour to change it to your brand colours, so every post looks like you',
        'Tap Share, then Download, and choose PNG' ], 'Canva'),
      tool('Adobe Express', 'Adobe\'s free design app: templates, fonts and simple animations for posts and stories.', [
        'Go to adobe.com/express and sign up free',
        'Choose Social media, then the platform you are posting to',
        'Pick a template and replace its words with the header I wrote',
        'Change the colours and add your logo, so it looks like your business',
        'Tap Download and save it as a PNG' ], 'Adobe Express'),
      tool('Picmaker', 'A free poster and social post maker with lots of templates, and downloads with no watermark.', [
        'Go to picmaker.com and sign up free',
        'Search the templates for “social media post” or “poster”, or for your trade - “bakery”, say',
        'Pick one you like and replace its words with the header I wrote',
        'Change the colours to your brand colours and add your logo',
        'Download it as a PNG or JPG' ], 'Picmaker'),
      tool('Design.com', 'Free templates you can change and download straight away, and an AI helper that starts a design for you.', [
        'Go to design.com and sign up free',
        'Choose social media posts, then describe your business in a few words, or search the templates for your trade',
        'Pick a design and replace its words with the header I wrote',
        'Change the colours to your brand colours, so it looks like you',
        'Download it as a PNG' ], 'Design.com'),
      { t: 'text', text: BACK, muted: true }
    ]
  });
})();

/* ===================================================================== */
/* RESEARCH (research_screen.dart, phone)                                 */
/* ===================================================================== */

/* research_screen.dart, phone: large collapsing title; the "who else" half with no card round it (heading, small
   line, the glance strip); "The ones nearest you" and "Where your trade gathers" as headings, the rivals in ONE card,
   the streets as plain lines; the papers card with its two rows inside it; then the contacts line and the credit as
   small print under a hairline (_ContactsNote), not a tinted note. */
BB.screen('research', {
  title: 'Research',
  large: true,
  actions: [ { icon: 'user-search', label: 'Where to look for customers', open: 'sheet:researchCustomers' } ],
  body: [
    { t: 'section', title: 'Who else does what you do' },
    { t: 'text', text: 'Businesses like yours near you, from public listings. This is what I found last time I looked; it never looks again on its own.', muted: true },
    /* CGlanceStrip: the three facts in one row. */
    { t: 'stats', strip: true, cols: 3, items: [
      { label: 'Bakeries within 2 km', value: '14' },
      { label: 'Publish no website', value: '5' },
      { label: 'Average rating', value: '4.4' }
    ] },
    { t: 'section', title: 'The ones nearest you' },
    { t: 'rows', items: [
      { icon: 'store', title: 'Camden Crumb', sub: 'Bakery, Camden High Street · 4.6 out of 5, from 212 reviews' },
      { icon: 'store', title: 'The Flour Room', sub: 'Bakery, Kentish Town Road · 4.3 out of 5, from 88 reviews' },
      { icon: 'store', title: 'Little Oven', sub: 'Cake shop, Chalk Farm Road · 4.8 out of 5, from 41 reviews' },
      { icon: 'store', title: 'Primrose Patisserie', sub: 'Patisserie, Regent\'s Park Road · 4.5 out of 5' }
    ] },
    { t: 'section', title: 'Where your trade gathers' },
    { t: 'text', text: 'Camden High Street - 4 of them' },
    { t: 'text', text: 'Kentish Town Road - 3 of them' },
    { t: 'text', text: 'Chalk Farm Road - 2 of them' },
    { t: 'text', text: 'Where a customer already expects to find one. It is not advice about where to open premises.', muted: true },
    { t: 'text', text: 'I looked on 18 Dec 2026.' },
    { t: 'gap' },
    { t: 'card', title: 'Turn it into papers', text: 'What you learn here goes into your business plan and your investor deck. Both are written on Raise funds, from your own figures, and kept in Documents.',
      rows: [
        { icon: 'file-text', title: 'Business plan', chevron: true, open: 'screen:companyFunds' },
        { icon: 'presentation', title: 'Investor deck', chevron: true, open: 'screen:companyFunds' } ] },
    { t: 'gap' },
    { t: 'text', text: 'I hold no phone numbers and no email addresses for any of these, and I contact nobody.', small: true },
    { t: 'text', text: 'Some of this comes from OpenStreetMap contributors.', small: true }
  ]
});

BB.sheet('researchCustomers', {
  title: 'Where to look for customers',
  text: 'Businesses in public listings that might buy from you. You approach them; I only find them.',
  full: true,
  body: [
    { t: 'text', text: '3 worth a look. I last looked on 18 December 2026.', muted: true },
    { t: 'card', title: 'Office catering, Camden', text: 'Co-working spaces near you order cakes for Friday team teas.\n\nReach them yourself: their website contact form', badge: { label: 'Added as a deal', tone: 'info' } },
    { t: 'card', title: 'Independent cafe, Kentish Town', text: 'A cafe that sells cake but lists no bakery of its own.\n\nReach them yourself: in person' },
    { t: 'card', title: 'Event planner, Primrose Hill', text: 'Plans weddings and parties and lists dessert tables among its services.\n\nReach them yourself: their website contact form' },
    { t: 'text', text: 'I hold no phone numbers and no email addresses for any of these, and I contact nobody.', small: true },
    { t: 'text', text: 'Some listings come from OpenStreetMap contributors.', small: true }
  ]
});

/* ===================================================================== */
/* BUILD MY APP (app_screen.dart, app_gallery.dart, phone v2)            */
/* ===================================================================== */

/* _PhoneGallery / _CarouselLook: every look shows the same card - its picture (blurred under a PRO mark when locked),
   its name with two tags, its line. A locked look is NOT a lock tile with "Comes with PRO". */
var MKT_APP_LOOKS = { t: 'tiles', cols: 2, items: [
  { icon: 'smartphone', title: 'Crumb', text: 'Stamps · Rewards', open: 'sheet:appLookCrumb' },
  { icon: 'smartphone', title: 'Brew', text: 'Order ahead · Pickup', open: 'sheet:appLookBrew' },
  { icon: 'smartphone', title: 'Pulse', text: 'Classes · Streaks', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookPulse' },
  { icon: 'smartphone', title: 'Atelier', text: 'Lookbook · Bag', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookAtelier' },
  { icon: 'smartphone', title: 'Bloom', text: 'Services · Slots', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookBloom' },
  { icon: 'smartphone', title: 'Sweep', text: 'Quotes · Tracking', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookSweep' },
  { icon: 'smartphone', title: 'Clinic', text: 'Appointments · Reminders', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookClinic' },
  { icon: 'smartphone', title: 'Stay', text: 'Rooms · Dates', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookStay' },
  { icon: 'smartphone', title: 'Tutor', text: 'Lessons · Homework', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookTutor' },
  { icon: 'smartphone', title: 'Basket', text: 'Delivery · Basket', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:appLookBasket' }
] };

BB.screen('app', {
  title: 'Build my app',
  large: true,
  body: [
    { t: 'intro', text: 'Your app is not built yet. Look through the example looks below for ideas, then get in touch and our team builds a real one with you.' },
    { t: 'section', title: 'How your app can look' },
    { t: 'text', text: '2 of 10 on Free', muted: true },
    { t: 'text', text: '10 example looks, each for a different kind of business. They are examples to point at, not your app - yours will wear your name, your colours and your words. Two are yours on Free; every look comes with PRO.' },
    MKT_APP_LOOKS
  ],
  footer: [ { label: 'Contact us', style: 'primary', icon: 'message-circle', open: 'replace:appAsked' } ]
});

/* After "Contact us": the team's reply sits on the page in a green box (_Said), and the button can no longer be pressed. */
BB.screen('appAsked', {
  title: 'Build my app',
  large: true,
  body: [
    { t: 'intro', text: 'Your app is not built yet. Look through the example looks below for ideas, then get in touch and our team builds a real one with you.' },
    { t: 'note', tone: 'success', icon: 'check', text: 'Brilliant, Rajesh. One of our team will be in touch at rajesh@brightbakes.co.uk. I\'ve passed it on.' },
    { t: 'section', title: 'How your app can look' },
    { t: 'text', text: '2 of 10 on Free', muted: true },
    { t: 'text', text: '10 example looks, each for a different kind of business. They are examples to point at, not your app - yours will wear your name, your colours and your words. Two are yours on Free; every look comes with PRO.' },
    MKT_APP_LOOKS
  ],
  footer: [ { label: 'Contact us', style: 'primary', icon: 'message-circle', disabled: true } ]
});

BB.sheet('appLookCrumb', {
  title: 'Crumb: an example look',
  full: true,
  body: [
    { t: 'text', text: '1 OF 10', muted: true },
    { t: 'text', text: 'A bakery loyalty app - stamps, rewards, and order-for-pickup.' },
    { t: 'chips', items: ['Stamps', 'Rewards', 'Pickup'], sel: -1 },
    { t: 'card', icon: 'smartphone', title: 'Crumb', text: 'Three example phone screens, side by side.' },
    { t: 'text', text: '10 example looks, each for a different kind of business. They are examples to point at, not your app - yours will wear your name, your colours and your words.' }
  ],
  actions: [ { label: 'Contact us', style: 'primary', icon: 'message-circle', open: 'close+replace:appAsked' } ]
});

BB.sheet('appLookBrew', {
  title: 'Brew: an example look',
  full: true,
  body: [
    { t: 'text', text: '2 OF 10', muted: true },
    { t: 'text', text: 'A cafe ordering app - browse the menu, order ahead, collect it hot.' },
    { t: 'chips', items: ['Order ahead', 'Pickup', 'Menu'], sel: -1 },
    { t: 'card', icon: 'smartphone', title: 'Brew', text: 'Three example phone screens, side by side.' },
    { t: 'text', text: '10 example looks, each for a different kind of business. They are examples to point at, not your app - yours will wear your name, your colours and your words.' }
  ],
  actions: [ { label: 'Contact us', style: 'primary', icon: 'message-circle', open: 'close+replace:appAsked' } ]
});

BB.sheet('appLookPulse', {
  title: 'Pulse: an example look',
  body: [
    { t: 'text', text: 'A class booking app for a gym or studio - dark, bold, built around today.' },
    { t: 'text', text: 'Two looks are yours on Free. Pulse and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});
BB.sheet('appLookAtelier', {
  title: 'Atelier: an example look',
  body: [
    { t: 'text', text: 'A boutique shop app - quiet and editorial, the products do the talking.' },
    { t: 'text', text: 'Two looks are yours on Free. Atelier and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});
BB.sheet('appLookBloom', {
  title: 'Bloom: an example look',
  body: [
    { t: 'text', text: 'A salon booking app - pick a service, pick a time, done in a minute.' },
    { t: 'text', text: 'Two looks are yours on Free. Bloom and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});
BB.sheet('appLookSweep', {
  title: 'Sweep: an example look',
  body: [
    { t: 'text', text: 'A home services app - a fixed quote, a booked visit, live job tracking.' },
    { t: 'text', text: 'Two looks are yours on Free. Sweep and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});
BB.sheet('appLookClinic', {
  title: 'Clinic: an example look',
  body: [
    { t: 'text', text: 'A clinic booking app - pick who you see, pick a time, and every visit remembered.' },
    { t: 'text', text: 'Two looks are yours on Free. Clinic and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});
BB.sheet('appLookStay', {
  title: 'Stay: an example look',
  body: [
    { t: 'text', text: 'A booking app for a hotel or homestay - the rooms free on your dates, reserved in a tap.' },
    { t: 'text', text: 'Two looks are yours on Free. Stay and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});
BB.sheet('appLookTutor', {
  title: 'Tutor: an example look',
  body: [
    { t: 'text', text: 'A tuition app - the next lesson, the homework, and progress a parent can see.' },
    { t: 'text', text: 'Two looks are yours on Free. Tutor and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});
BB.sheet('appLookBasket', {
  title: 'Basket: an example look',
  body: [
    { t: 'text', text: 'A grocery delivery app for a local shop - order the usual, track it to the door.' },
    { t: 'text', text: 'Two looks are yours on Free. Basket and every other look come with PRO, with more designs for more kinds of business.' },
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] }
  ]
});

/* ===================================================================== */
/* WEBSITE (website_screen.dart _PhonePanel, sheets, editor, messages)    */
/* ===================================================================== */

BB.screen('website', {
  hub: 'Website',
  title: 'Your website',
  actions: [
    { icon: 'inbox', label: 'Messages', open: 'screen:websiteMessages' },
    { icon: 'fullscreen', label: 'Full size', open: 'screen:websiteFull' }
  ],
  body: [
    /* _PhonePanel: the Live pill and the address on one plain line (no icon tile), Copy and Share beside it. */
    { t: 'rows', items: [
      { title: 'https://bright-bakes.bossbuddy.site', badge: { label: 'Live', tone: 'success' },
        endButton: { style: 'ghost', icon: 'copy', tooltip: 'Copy link', open: 'toast:Link copied.' },
        trail: { icon: 'share-2', tooltip: 'Share', open: 'toast:Opens your phone\'s share sheet' } }
    ] },
    { t: 'card', icon: 'globe', title: 'Fresh cakes for London afternoons', text: 'Baked every morning in our London kitchen and delivered to your door.\n\nWhat we do · About us · Questions · Contact' },
    { t: 'segmented', items: ['Desktop', 'Tablet', 'Phone'], sel: 2 },
    { t: 'buttons', items: [
      { label: 'Edit', style: 'primary', icon: 'pencil', open: 'sheet:websiteEdit' },
      { label: 'Template', style: 'secondary', icon: 'palette', open: 'sheet:websiteLook' }
    ] },
    { t: 'buttons', items: [
      { label: 'Open live', style: 'secondary', icon: 'external-link', open: 'toast:Opens your website in the browser' },
      { label: 'Share', style: 'secondary', icon: 'share', open: 'toast:Opens your phone\'s share sheet' },
      /* The app's red trash glyph with no words (IconButton, tooltip "Take it down"). */
      { style: 'dangerText', icon: 'trash-2', tooltip: 'Take it down', open: 'replace:websiteDown' }
    ] },
    { t: 'rows', items: [
      { title: 'Get it with our partner', sub: 'Hostinger', chevron: true, open: 'sheet:websitePartner' }
    ] }
  ],
  /* "Published" is greyed out while nothing changed since it went live (_PublishBar), so it has no tap. */
  footer: [ { label: 'Published', style: 'primary', disabled: true } ]
});

/* After "Take it down" (cubit.unpublish): the same page, now a draft nobody can see. Publishing swaps it back. */
BB.screen('websiteDown', {
  hub: 'Website',
  title: 'Your website',
  actions: [
    { icon: 'inbox', label: 'Messages', open: 'screen:websiteMessages' },
    { icon: 'fullscreen', label: 'Full size', open: 'screen:websiteFull' }
  ],
  body: [
    /* A draft shows the grey Draft pill (surfaceSunken, not orange) and the site's name, not its address. */
    { t: 'rows', items: [
      { title: 'bright-bakes', badge: { label: 'Draft' } }
    ] },
    { t: 'card', icon: 'globe', title: 'Fresh cakes for London afternoons', text: 'Baked every morning in our London kitchen and delivered to your door.\n\nWhat we do · About us · Questions · Contact' },
    { t: 'segmented', items: ['Desktop', 'Tablet', 'Phone'], sel: 2 },
    { t: 'buttons', items: [
      { label: 'Edit', style: 'primary', icon: 'pencil', open: 'sheet:websiteEdit' },
      { label: 'Template', style: 'secondary', icon: 'palette', open: 'sheet:websiteLook' }
    ] },
    { t: 'rows', items: [
      { title: 'Get it with our partner', sub: 'Hostinger', chevron: true, open: 'sheet:websitePartner' }
    ] }
  ],
  footer: [ { label: 'Publish my website', style: 'primary', open: 'replace:website' } ]
});

/* No site yet (_NoSite). The app shows these on the Your website page itself before a site exists, so they are URL only here. */
BB.screen('websiteNoSite', {
  hub: 'Website',
  title: 'Your website',
  body: [
    { t: 'note', tone: 'info', icon: 'info', text: 'The site needs a company name first. Want to pick one on Company, then I will draft the page?', action: { label: 'Open your company', open: 'screen:companyRecord' } }
  ]
});

BB.screen('websiteBuilding', {
  hub: 'Website',
  title: 'Your website',
  body: [
    { t: 'empty', icon: 'loader', title: 'Building your website', text: 'I\'m putting it together from what you\'ve told me about your business. It only takes a few seconds.' }
  ]
});

BB.sheet('websitePartner', {
  title: 'Get it with our partner',
  body: [
    /* WebsitePartnerCard: one card - the badge, "Hostinger:" and its line, the fee note under it, then Open Hostinger (arrow-up-right). */
    { t: 'card', title: 'Hostinger:', badge: { label: 'Our partner', tone: 'info' }, text: 'The easy way to get your web address, hosting and professional email in one place. BossBuddy founders get a discount through our link.',
      body: [ { t: 'text', text: 'Hostinger is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.', small: true } ],
      buttons: [ { label: 'Open Hostinger', style: 'primary', icon: 'arrow-up-right', open: 'toast:Opens Hostinger in the browser' } ] }
  ]
});

BB.screen('websiteFull', {
  hub: 'Website',
  title: 'Your website, full size',
  actions: [ { icon: 'x', label: 'Close', open: 'back' } ],
  body: [
    { t: 'segmented', items: ['Desktop', 'Tablet', 'Phone'], sel: 0 },
    { t: 'card', icon: 'globe', title: 'Fresh cakes for London afternoons', text: 'Baked every morning in our London kitchen and delivered to your door.' },
    { t: 'article', title: 'What we do', text: 'Afternoon tea cakes - A monthly box of seasonal cakes for your office or cafe.\n\nCelebration cakes - Birthdays, weddings and everything in between.\n\nOffice deliveries - Fresh to your door across London.' },
    { t: 'article', title: 'About us', text: 'Bright Bakes Ltd is a small London bakery started by Rajesh Kumar and Asha Shah. We bake every morning and deliver the same day.' },
    { t: 'article', title: 'Contact', text: 'hello@brightbakes.co.uk · 020 7946 0321\nMonday to Saturday, 8 to 5' }
  ]
});

BB.screen('websiteMessages', {
  hub: 'Website',
  title: 'Messages',
  body: [
    { t: 'text', text: 'What visitors wrote from your contact form.', muted: true },
    /* _MessageCard: no icon; the name as a heading with the date small beside it, the contact line, then the message. */
    { t: 'card', title: 'Priya Patel', badge: { label: '21 Dec' }, text: 'priya@patelhomes.co.uk · 07700 900412\n\nDo you deliver to Wembley? We would like cakes for an office party of 30 on 8 January.' },
    { t: 'card', title: 'Someone', badge: { label: '17 Dec' }, text: 'Are your celebration cakes nut free?' },
    { t: 'card', title: 'Green Leaf Cafe', badge: { label: '12 Dec' }, text: 'hello@greenleafcafe.co.uk\n\nCan we move our January box to the 5th instead of the 2nd?' }
  ]
});

BB.sheet('websiteEdit', {
  title: 'Edit your site',
  full: true,
  /* WebsiteEditor / _SectionCard: every section is ONE edged card - a small brand icon tile and the section's name
     (Contact adds "4 of 5 added" on the right), its line, then its fields. Every field edits in place (_FieldRow).
     "What you do" and the questions show each item as its own box, with "Edit these" / "Edit the questions" opening
     the editor in place. */
  body: [
    { t: 'card', icon: 'image', tone: 'brand', title: 'Picture', text: 'One photo across the top. Your own work, your shop, your team. Without one, you get a drawing instead.', body: [
      { t: 'text', text: 'No picture yet, so the top of your site shows a drawing.' },
      { t: 'button', label: 'Add a picture', style: 'secondary', icon: 'image', open: 'sheet:websitePhoto' },
      { t: 'text', text: 'A JPG or PNG. It is made smaller on your own machine before it is sent, and where the photo was taken is never published.', muted: true } ] },
    { t: 'card', icon: 'heading', tone: 'brand', title: 'Header', text: 'The first thing a visitor reads.', body: [
        { t: 'inline', label: 'Headline', question: 'What should the big line say?', value: "Fresh cakes for London afternoons", save: 'Save', cancel: 'Cancel' },
        { t: 'inline', label: 'Under it', question: 'And the line under it?', value: "Baked every morning in our London kitchen and delivered to your door.", save: 'Save', cancel: 'Cancel' },
        { t: 'inline', label: 'Button', question: 'What should the button say?', value: "Get in touch", hint: "This labels the button on your contact section. A few words: 'Message me', 'Get in touch'.", save: 'Save', cancel: 'Cancel' } ] },
    { t: 'card', icon: 'file-text', tone: 'brand', title: 'About', body: [
        { t: 'inline', label: 'Section heading', question: 'What should that section be called?', value: "About us", save: 'Save', cancel: 'Cancel' },
        { t: 'inline', label: 'About you', question: 'What should the About bit say?', value: "Bright Bakes Ltd is a small London bakery started by Rajesh Kumar and Asha Shah. We bake every morning and deliver the same day.", hint: "Write as much as you like - this is the one place to tell your story in full.", kind: 'area', save: 'Save', cancel: 'Cancel' } ] },
    { t: 'card', icon: 'layout-grid', tone: 'brand', title: 'What you do', text: 'Two or three things you offer. Keep each one short.', body: [
        { t: 'card', tint: 'neutral', title: 'Afternoon tea cakes', text: 'A monthly box of seasonal cakes for your office or cafe.' },
      { t: 'card', tint: 'neutral', title: 'Celebration cakes', text: 'Birthdays, weddings and everything in between.' },
      { t: 'card', tint: 'neutral', title: 'Office deliveries', text: 'Fresh to your door across London.' },
        { t: 'fold', title: 'Edit these', body: [
          { t: 'field', label: 'Thing 1', value: 'Afternoon tea cakes', placeholder: 'What it\'s called' },
          { t: 'field', label: 'Thing 1 description', value: 'A monthly box of seasonal cakes for your office or cafe.', placeholder: 'One short line about it (optional)' },
          { t: 'button', label: 'Remove thing 1', style: 'quiet', icon: 'x', open: 'toast:Remove thing 1' },
          { t: 'field', label: 'Thing 2', value: 'Celebration cakes', placeholder: 'What it\'s called' },
          { t: 'field', label: 'Thing 2 description', value: 'Birthdays, weddings and everything in between.', placeholder: 'One short line about it (optional)' },
          { t: 'field', label: 'Thing 3', value: 'Office deliveries', placeholder: 'What it\'s called' },
          { t: 'field', label: 'Thing 3 description', value: 'Fresh to your door across London.', placeholder: 'One short line about it (optional)' },
          { t: 'fold', title: 'Add another', icon: 'plus', body: [
            { t: 'field', label: 'Thing 4', placeholder: 'What it\'s called' },
            { t: 'field', label: 'Thing 4 description', placeholder: 'One short line about it (optional)' } ] },
          { t: 'buttons', items: [ { label: 'Save', style: 'primary', open: 'fold:close' }, { label: 'Cancel', style: 'quiet', open: 'fold:close' } ] }
        ] } ] },
    { t: 'card', icon: 'phone', tone: 'brand', title: 'Contact', badge: { label: '4 of 5 added' }, text: 'How people reach you. The law needs an email and an address.', body: [
        { t: 'inline', label: 'Email', question: 'Which email should go on the site?', value: "hello@brightbakes.co.uk", hint: "This goes on a public page. Use one you are happy for strangers to have - not necessarily the one you sign in with.", save: 'Save', cancel: 'Cancel' },
        { t: 'inline', label: 'Phone', question: 'A number people can ring?', value: "020 7946 0321", hint: "Optional. It becomes a tap-to-call button on a phone.", save: 'Save', cancel: 'Cancel' },
        { t: 'inline', label: 'When you are open', question: 'When are you open?', value: "Monday to Saturday, 8 to 5", hint: "Optional. Plain words are fine: Tuesday to Saturday, 9 to 5.", save: 'Save', cancel: 'Cancel' },
        { t: 'inline', label: 'What it costs', question: 'Roughly what does it cost?', value: "Afternoon tea cakes from £180 a month", hint: "Optional, and a rough answer helps: people leave a site that hides its prices.", save: 'Save', cancel: 'Cancel' },
        { t: 'inline', label: 'Reviews link', question: 'A link to your reviews?', value: '', placeholder: 'Add this', hint: 'Optional. A Google or Trustpilot page, so people can read what others said.', save: 'Save', cancel: 'Cancel' } ] },
    { t: 'card', icon: 'message-circle', tone: 'brand', title: 'Questions people ask', text: 'Six to start you off. Answer the ones that fit, reword them, or delete what does not apply.', body: [
        { t: 'card', tint: 'neutral', title: 'Do you deliver?', text: 'Yes, across London, Monday to Saturday.' },
      { t: 'card', tint: 'neutral', title: 'How far ahead should I order?', text: 'Two days for a box, a week for a celebration cake.' },
      { t: 'card', tint: 'neutral', title: 'Do you cater for allergies?', text: 'Waiting for your answer, so it is not on your site.' },
      { t: 'card', tint: 'neutral', title: 'Can I change my monthly box?', text: 'Waiting for your answer, so it is not on your site.' },
        { t: 'fold', title: 'Edit the questions', body: [
          { t: 'field', label: 'Question 1', value: 'Do you deliver?', placeholder: 'The question, as people ask it' },
          { t: 'field', label: 'Answer to question 1', kind: 'area', value: 'Yes, across London, Monday to Saturday.', placeholder: 'Your answer, in your own words' },
          { t: 'field', label: 'Question 2', value: 'How far ahead should I order?', placeholder: 'The question, as people ask it' },
          { t: 'field', label: 'Answer to question 2', kind: 'area', value: 'Two days for a box, a week for a celebration cake.', placeholder: 'Your answer, in your own words' },
          { t: 'field', label: 'Question 3', value: 'Do you cater for allergies?', placeholder: 'The question, as people ask it' },
          { t: 'field', label: 'Answer to question 3', kind: 'area', placeholder: 'Your answer, in your own words', hint: 'Only you can answer this one. It stays off your site until you do.' },
          { t: 'button', label: 'Remove question 3', style: 'quiet', icon: 'x', open: 'toast:Remove question 3' },
          { t: 'fold', title: 'Add another', icon: 'plus', body: [
            { t: 'field', label: 'Question 4', placeholder: 'The question, as people ask it' },
            { t: 'field', label: 'Answer to question 4', kind: 'area', placeholder: 'Your answer, in your own words' } ] },
          { t: 'buttons', items: [ { label: 'Save', style: 'primary', open: 'fold:close' }, { label: 'Cancel', style: 'quiet', open: 'fold:close' } ] }
        ] } ] },
    { t: 'card', icon: 'message-circle', tone: 'brand', title: 'Closing', body: [
        { t: 'inline', label: 'Closing line', question: 'Anything to end on?', value: "Thank you for choosing a small London bakery.", hint: "Optional. One warm sentence.", save: 'Save', cancel: 'Cancel' } ] }
  ]
});

BB.sheet('websitePhoto', {
  title: 'Your photograph',
  text: 'One picture at the top of the page. Yours, of your own work - never a stock photograph of somebody else\'s.',
  actions: [
    { label: 'Choose a photograph', style: 'primary', icon: 'images', open: 'close+toast:Opens your photos' },
    { label: 'Take a photograph', style: 'secondary', icon: 'camera', open: 'close+toast:Opens the camera' }
  ]
});

/* WebsiteLookSheet / _LookRow: one edged card per look - its name (with the PRO mark when locked) and its line;
   the one in use carries "On now". No icon tiles. */
BB.sheet('websiteLook', {
  title: 'Choose a look',
  text: 'Same words, different clothes. Switch as often as you like - nothing you have written is lost.',
  full: true,
  body: [
    { t: 'card', title: 'Launch', text: 'Bold and modern. Suits startups, apps and anything about to open.', badge: { label: 'On now', tone: 'info' } },
    { t: 'card', title: 'Clean', text: 'Crisp, light and precise. Suits trades, services and anything professional.', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:websiteLookClean' },
    { t: 'card', title: 'Warm', text: 'Soft and friendly, with a proper serif. Suits food, craft and care.', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:websiteLookWarm' },
    { t: 'card', title: 'Night', text: 'Dark and confident, lit by your colour. Suits studios and agencies.', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:websiteLookNight' },
    { t: 'card', title: 'Editorial', text: 'Big type laid out like a magazine. Suits writers, coaches and consultants.', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:websiteLookEditorial' },
    { t: 'card', title: 'Shopfront', text: 'Bright and bold, built around what you sell. Suits shops and makers.', badge: { label: 'PRO', tone: 'brand' }, open: 'sheet:websiteLookShopfront' }
  ]
});

BB.sheet('websiteLookClean', { title: 'Clean', body: [
  { t: 'text', text: 'Crisp, light and precise. Suits trades, services and anything professional.' },
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Clean is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookWarm', { title: 'Warm', body: [
  { t: 'text', text: 'Soft and friendly, with a proper serif. Suits food, craft and care.' },
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Warm is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookNight', { title: 'Night', body: [
  { t: 'text', text: 'Dark and confident, lit by your colour. Suits studios and agencies.' },
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Night is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookEditorial', { title: 'Editorial', body: [
  { t: 'text', text: 'Big type laid out like a magazine. Suits writers, coaches and consultants.' },
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Editorial is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookShopfront', { title: 'Shopfront', body: [
  { t: 'text', text: 'Bright and bold, built around what you sell. Suits shops and makers.' },
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Shopfront is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });

/* ===================================================================== */
/* LAUNCH MY STORE (store_screen.dart + store do-it guide, phone page)    */
/* ===================================================================== */

BB.screen('store', {
  title: 'Launch my store',
  large: true,
  body: [
    { t: 'intro', text: 'Selling things online? Pick how you want to launch your shop. Do it yourself with the steps in order, or get it built on Shopify.' },
    { t: 'section', title: 'How do you want to launch your store?' },
    /* CTwoRoads / _RoadBox: no icon tile. A grey "Your way" badge (Shopify's box: an info "Our partner" badge and its
       banner), the title, the line, the full-width button, and the small note UNDER the button. */
    { t: 'card', title: 'Set it up on a platform you choose', badge: { label: 'Your way' },
      text: 'Answer two quick questions and get the steps in order: where it lives, what you must tell customers, the privacy policy, and when VAT starts. You do each step yourself.',
      body: [
        { t: 'button', label: 'I\'ll do it myself', style: 'primary', icon: 'arrow-down', open: 'screen:storeGuide' },
        { t: 'text', text: 'This is a guide. It builds nothing and sends nobody anything.', small: true } ] },
    { t: 'card', title: 'Build and launch it with Shopify', badge: { label: 'Our partner', tone: 'info' },
      text: 'Build an online shop to sell your products, with a cart and a way to be paid. BossBuddy does not build shops, so this is the way to get one.',
      body: [
        { t: 'button', label: 'Open Shopify', style: 'secondary', icon: 'arrow-up-right', open: 'toast:Opens Shopify in the browser' },
        { t: 'text', text: 'Shopify is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.', small: true } ] }
  ]
});

/* CDoItGuidePage on a phone: a large collapsing title, then the guide with no box round it - the small upper-case
   "I'll do it myself" line, "Question 1 of 2" in blue over its bar, the question as a big heading with its reason,
   then each answer as its own edged card with a letter in a circle (A, B, C). The X (Close the guide) sits at the
   top right; Back is a quiet button; then "Checked 23 Nov 2026" and the disclaimer. The guide's intro is not drawn. */
BB.screen('storeGuide', {
  title: 'Launch your own online shop',
  large: true,
  actions: [ { icon: 'x', label: 'Close the guide', open: 'back' } ],
  body: [
    { t: 'text', text: 'I\'LL DO IT MYSELF', muted: true },
    { t: 'progress', label: 'Question 1 of 2', value: 0.5, segments: 2 },
    { t: 'intro', title: 'What kind of business will run the shop?', text: 'A limited company has to show more on its website.' },
    /* _QuizChoice: edged cards, a letter dot that turns into a tick, a radio at the end. */
    { t: 'choices', letters: true, sel: -1, items: [
      { label: 'A limited company', open: 'replace:storeGuideSell' },
      { label: 'A sole trader or a partnership', open: 'replace:storeGuideSell' },
      { label: 'I have not set the business up yet', open: 'replace:storeGuideSell' } ] },
    { t: 'text', text: 'Checked 23 Nov 2026', small: true },
    { t: 'text', text: 'A guide, not advice. It follows the official pages, and the official pages decide.', small: true }
  ]
});

BB.screen('storeGuideSell', {
  title: 'Launch your own online shop',
  large: true,
  actions: [ { icon: 'x', label: 'Close the guide', open: 'back' } ],
  body: [
    { t: 'text', text: 'I\'LL DO IT MYSELF', muted: true },
    { t: 'progress', label: 'Question 2 of 2', value: 1, segments: 2 },
    { t: 'intro', title: 'What will you sell?', text: 'The rules on delivery and cancelling are written for goods you send to customers.' },
    { t: 'choices', letters: true, sel: -1, items: [
      { label: 'Goods I send to customers', open: 'replace:storeGuidePlan' },
      { label: 'Services, bookings or downloads', open: 'replace:storeGuidePlan' } ] },
    { t: 'button', label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'replace:storeGuide' },
    { t: 'text', text: 'Checked 23 Nov 2026', small: true },
    { t: 'text', text: 'A guide, not advice. It follows the official pages, and the official pages decide.', small: true }
  ]
});

/* _PhonePlan: the tone box (Looks good, the headline, the line, the reason), "Your steps" as a heading, how many are
   ticked, then every step in ONE card down a numbered rail (title, words, its official page), Ask CAI, then
   Back / Start again, the checked date and the disclaimer. */
BB.screen('storeGuidePlan', {
  title: 'Launch your own online shop',
  large: true,
  actions: [ { icon: 'x', label: 'Close the guide', open: 'back' } ],
  body: [
    { t: 'text', text: 'I\'LL DO IT MYSELF', muted: true },
    /* _PhonePlan tone box: the success-subtle ground, the green check and "LOOKS GOOD", the headline, the line, the reason as a bullet. */
    { t: 'verdict', tone: 'success', word: 'Looks good', title: 'Here is your shop, in order',
      text: 'You choose the platform and set it up. These are the things the official pages say you must do before and after a customer buys online.',
      items: [ 'The rules come from the official pages, read on the date shown. Check them again before you open, as they can change.' ] },
    { t: 'section', title: 'Your steps' },
    /* _RailStep: numbered dots joined by a line in one card; tap a dot or title to tick it (strike-through); the
       count and bar above update. Each official page is its own link line with arrow-up-right. */
    { t: 'steps', rail: true, tally: '{n} of {total} ticked off. Ticks last for this visit only.', items: [
      { title: 'Choose where the shop will live', sub: 'A shop needs a platform that holds your products, a cart and a way to be paid. Compare a few, and check each one\'s price and what it includes on its own site before you sign up. Our partner\'s way is the other box on this page.' },
      { title: 'Say who you are, before anyone buys', sub: 'Before an order, give your business name, contact details and address, and a description of what you sell. Show the price, including all taxes.', link: { label: 'Online and distance selling for businesses', open: 'toast:Opens GOV.UK in the browser', out: true } },
      { title: 'Show your company details on the website', sub: 'On a website, a limited company must show its registered number, its registered office address, where it is registered (England and Wales, Scotland or Northern Ireland), and that it is a limited company, usually by spelling out the full name including Limited or Ltd.', link: { label: 'Signs, stationery and promotional material', open: 'toast:Opens GOV.UK in the browser', out: true } },
      { title: 'Tell them about delivery and cancelling', sub: 'Before the order, tell the customer your delivery arrangements, what delivery costs and how long goods take to arrive. You must tell them they can cancel up to 14 days after the order is delivered, and give them a standard cancellation form. If you do not, they can cancel at any time in the next 12 months.', link: { label: 'Online and distance selling for businesses', open: 'toast:Opens GOV.UK in the browser', out: true } },
      { title: 'Send the contract, and deliver on time', sub: 'Give the customer a copy of the contract, on paper or in a form they can save, no later than delivery. Deliver within 30 days unless you have agreed otherwise with them. The page lists some exceptions, so read it in full.', link: { label: 'Online and distance selling for businesses', open: 'toast:Opens GOV.UK in the browser', out: true } },
      { title: 'Write a privacy policy, and check the data protection fee', sub: 'A shop takes customers\' names and addresses. Organisations, including sole traders, that use personal information need to pay a data protection fee unless they are exempt. Our guides walk you through the privacy policy and the fee.', link: { label: 'Privacy policy', open: 'screen:legalPrivacy' } },
      { title: 'Know when VAT starts', sub: 'You must register for VAT if your taxable turnover for the last 12 months goes over £90,000, or you expect it to go over £90,000 in the next 30 days. You can register earlier if you choose. The threshold can change, so check the page.', link: { label: 'Register for VAT', open: 'toast:Opens GOV.UK in the browser', out: true } }
    ] },
    { t: 'gap' },
    { t: 'button', label: 'Ask CAI about this', style: 'primary', icon: 'message-circle', open: 'chat' },
    { t: 'text', text: 'CAI takes your answers with you, so you do not start again.' },
    { t: 'buttons', items: [
      { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'replace:storeGuideSell' },
      { label: 'Start again', style: 'quiet', icon: 'rotate-ccw', open: 'replace:storeGuide' } ] },
    { t: 'text', text: 'Checked 23 Nov 2026', small: true },
    { t: 'text', text: 'A guide, not advice. It follows the official pages, and the official pages decide.', small: true }
  ]
});

/* ===================================================================== */
/* EMAIL (email_screen.dart phone, letter, compose, Outlook, settings)    */
/* ===================================================================== */

/* _phoneMonths: ONE white list edge to edge, the upper-case grey headings (WAITING TO SEND, DECEMBER 2026) inside it,
   hairlines between rows. Each row (_EmailRow phone): initials circle, the name with the short date at its right, the
   subject, then the status words in their colour; a draft carries Later and Send on its status line.
   Send: the list reloads and the draft leaves "Waiting to send" (EmailCubit.sendDraft), no toast. */
function MKT_EMAIL_LOG(drafts, sent) {
  var items = [];
  if (drafts) items.push({ head: 'WAITING TO SEND' },
    { avatar: 'PH', title: 'Patel Homes', sub: 'Invoice INV-0001 is 9 days late', subTail: { text: ' · Draft - not sent yet', tone: 'muted' }, value: 'Draft', chevron: false, open: 'screen:emailLetterDraft',
      foot: { button: { label: 'Later', style: 'secondary', size: 'sm', icon: 'calendar-clock', open: 'sheet:emailSchedule' } },
      endButton: { label: 'Send', style: 'primary', icon: 'send', open: 'remove' } });
  if (sent) items.push({ head: 'DECEMBER 2026' },
    { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'Your afternoon tea cakes for January', subTail: { text: ' · Delivered', tone: 'success' }, value: '18 Dec', chevron: false, open: 'screen:emailLetter' },
    { avatar: 'OC', title: 'Oak & Co', sub: 'Thank you for your order', subTail: { text: ' · Delivered', tone: 'success' }, value: '15 Dec', chevron: false, open: 'screen:emailLetter' },
    { avatar: 'AS', title: 'Asha Shah', sub: 'Christmas rota for the kitchen', subTail: { text: ' · Sent', tone: 'success' }, value: '9 Dec', chevron: false, open: 'screen:emailLetter' },
    { head: 'NOVEMBER 2026' },
    { avatar: 'PH', title: 'Patel Homes', sub: 'Invoice INV-0001 from Bright Bakes Ltd', subTail: { text: ' · Delivered', tone: 'success' }, value: '13 Nov', chevron: false, open: 'screen:emailLetter' });
  return { t: 'rows', band: true, items: items };
}
function MKT_EMAIL_PAGER(words) {
  return [ { t: 'text', text: words, muted: true },
    { t: 'buttons', items: [ { label: 'Newer', style: 'quiet', open: 'toast:Newer' }, { label: 'Older', style: 'quiet', open: 'toast:Older' } ] } ];
}

BB.screen('email', {
  title: 'Email',
  actions: [
    { icon: 'search', label: 'Search emails', open: 'screen:emailSearch' },
    { icon: 'pencil', label: 'Write an email', open: 'sheet:emailCompose' }
  ],
  tabs: [
    { label: 'Sent by BossBuddy', body: [
      /* The folder chips refetch the list for that folder (EmailCubit.pickFolder), so each chip has its own list here. */
      { t: 'chips', sel: 0, items: ['All', 'Drafts', 'Sent', 'Not sent'], bodies: [
        [ MKT_EMAIL_LOG(true, true) ].concat(MKT_EMAIL_PAGER('5 emails · page 1 of 1')),
        [ MKT_EMAIL_LOG(true, false) ].concat(MKT_EMAIL_PAGER('1 email · page 1 of 1')),
        [ MKT_EMAIL_LOG(false, true) ].concat(MKT_EMAIL_PAGER('4 emails · page 1 of 1')),
        [ { t: 'empty', icon: 'circle-check', title: 'Nothing stuck', text: 'Every email went through. If one ever fails to send, it shows up here so you can try again.' } ]
      ] }
    ] },
    { label: 'Outlook inbox', body: [
      { t: 'text', text: 'Read live from rajesh@brightbakes.co.uk. Nothing here is kept by BossBuddy.', muted: true },
      /* Phone: the folder button, then All / Unread / Flagged as chips that refilter the list; Everything / Focused / Other sit in a pop-up behind the filter icon. */
      { t: 'chips', sel: 1, items: [ { label: 'Inbox', open: 'sheet:emailOutlookFolders' }, 'All', 'Unread', 'Flagged' ], bodies: [
        [],
        [ { t: 'rows', items: [
            { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'Re: Your afternoon tea cakes for January · Can we move the box to the 5th?', value: '09:12', badge: { label: 'Unread', tone: 'brand' }, open: 'screen:emailOutlookRead' },
            { avatar: 'TR', title: 'Tom Reid', sub: 'Oven service on Monday · The engineer comes at 7am, so…', value: 'Yesterday', open: 'screen:emailOutlookRead' },
            { avatar: 'PH', title: 'Patel Homes', sub: 'Re: Invoice INV-0001 · Sorry for the delay, paying this week', value: '19 Dec', open: 'screen:emailOutlookRead' },
            { avatar: 'AS', title: 'Asha Shah', sub: 'Christmas rota for the kitchen · Has files', value: '9 Dec', open: 'screen:emailOutlookRead' }
          ] },
          { t: 'button', label: 'Show older emails', style: 'secondary', open: 'toast:Loading…' } ],
        [ { t: 'rows', items: [ { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'Re: Your afternoon tea cakes for January · Can we move the box to the 5th?', value: '09:12', badge: { label: 'Unread', tone: 'brand' }, open: 'screen:emailOutlookRead' } ] } ],
        [ { t: 'text', text: 'Nothing here.' } ]
      ] },
      { t: 'button', label: 'Which inbox', style: 'quiet', icon: 'list-filter', open: 'popup:emailOutlookFocus' }
    ] }
  ]
});

BB.sheet('emailOutlookFolders', {
  title: 'Folders',
  body: [
    { t: 'rows', items: [
      { icon: 'inbox', title: 'Inbox', value: '1', open: 'close' },
      { icon: 'file', title: 'Drafts', open: 'close' },
      { icon: 'send', title: 'Sent Items', open: 'close' },
      { icon: 'archive', title: 'Archive', open: 'close' },
      { icon: 'trash-2', title: 'Deleted Items', open: 'close' },
      { icon: 'ban', title: 'Junk Email', open: 'close' }
    ] }
  ]
});

BB.popup('emailOutlookFocus', { items: [
  { label: 'Everything', check: true },
  { label: 'Focused' },
  { label: 'Other' }
] });

BB.screen('emailSearch', {
  title: 'Email',
  search: 'Search emails',
  body: [
    { t: 'rows', items: [
      { avatar: 'PH', title: 'Patel Homes', sub: 'Invoice INV-0001 from Bright Bakes Ltd · Delivered', value: '13 Nov', open: 'screen:emailLetter' },
      { avatar: 'PH', title: 'Patel Homes', sub: 'Invoice INV-0001 is 9 days late · Draft - not sent yet', value: 'Draft', open: 'screen:emailLetterDraft' }
    ] },
    { t: 'text', text: 'No email matches “cupcakes”.', muted: true }
  ]
});

/* email_letter_screen.dart, phone: the subject as the large collapsing title; one line with the initials in a circle,
   "To … · when" and the Delivered pill; then the letter as sent, in its own framed box. */
BB.screen('emailLetter', {
  title: 'Your afternoon tea cakes for January',
  large: true,
  body: [
    { t: 'rows', items: [ { avatar: 'GL', title: 'To Green Leaf Cafe · 18 Dec 2026, 10:04', badge: { label: 'Delivered', tone: 'success' } } ] },
    { t: 'card', text: 'Hello Green Leaf Cafe team,\n\nThank you for staying with us for another month. Your January box of afternoon tea cakes will arrive on Saturday 2 January, the same time as usual.\n\nIf you would like anything changed, just reply to this email.\n\nRajesh Kumar\nBright Bakes Ltd' }
  ]
});

BB.screen('emailLetterDraft', {
  title: 'Invoice INV-0001 is 9 days late',
  large: true,
  body: [
    { t: 'rows', items: [ { avatar: 'PH', title: 'To Patel Homes · not sent yet', badge: { label: 'Draft' } } ] },
    { t: 'rows', items: [ { icon: 'paperclip', title: 'INV-0001.pdf' } ] },
    { t: 'card', text: 'Hello Priya,\n\nA quick reminder that invoice INV-0001 for £420 was due 9 days ago. You can pay it from the link in the invoice.\n\nThank you,\nRajesh Kumar\nBright Bakes Ltd' }
  ],
  footer: [
    { label: 'Send it later', style: 'secondary', icon: 'calendar-clock', open: 'sheet:emailSchedule' },
    { label: 'Send from Outlook', style: 'primary', icon: 'send', open: 'toast:Sent' }
  ]
});

BB.sheet('emailSchedule', {
  title: 'Schedule something',
  text: 'Step 3 of 3 · When should it happen?',
  body: [
    { t: 'chips', items: ['Tomorrow morning', 'Next Monday 9:00'], sel: -1 },
    { t: 'field', label: 'When', placeholder: 'tomorrow at 6pm', hint: 'In your own words, like “tomorrow at 6pm”.' },
    { t: 'field', label: 'What to call it', value: 'Invoice INV-0001 is 9 days late' },
    { t: 'card', title: 'How it will look', text: 'Tell me when, and I\'ll show you exactly what happens.' }
  ],
  actions: [
    { label: 'Schedule it', style: 'primary', open: 'close+toast:Scheduled for tomorrow at 09:00: Invoice INV-0001 is 9 days late.' },
    { label: 'Back', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('emailCompose', {
  title: 'Write an email',
  full: true,
  body: [
    { t: 'field', label: 'Someone on your team', kind: 'select', value: 'Someone else', open: 'popup:emailComposePerson' },
    { t: 'field', label: 'Who it goes to', kind: 'email', placeholder: 'priya@brightclean.co.uk' },
    { t: 'field', label: 'What it is about', placeholder: 'Your quote for the kitchen' },
    { t: 'field', label: 'Your message', kind: 'area', placeholder: 'Hello Priya,' },
    { t: 'fold', title: 'Attach documents', body: [
      { t: 'text', text: 'Your documents', muted: true },
      { t: 'checks', items: [
        { title: 'Afternoon tea supply agreement', sub: 'Contract', on: false },
        { title: 'Allergen information sheet', sub: 'Document', on: false },
        { title: 'Price list 2027', sub: 'Document', on: false }
      ] },
      { t: 'text', text: 'Ten is the most one email can carry.', muted: true }
    ] },
    { t: 'text', text: 'Send goes as soon as you press it. These are your own words, so I will not ask you again.', muted: true }
  ],
  actions: [
    { label: 'Send it', style: 'primary', open: 'close' },
    { label: 'Keep as a draft', style: 'secondary', open: 'close' }
  ]
});

BB.popup('emailComposePerson', { items: [
  { label: 'Someone else', check: true },
  { label: 'Asha Shah' },
  { label: 'Tom Reid' }
] });

BB.screen('emailOutlookRead', {
  title: 'Re: Your afternoon tea cakes for January',
  body: [
    { t: 'rows', items: [ { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'To rajesh@brightbakes.co.uk', value: 'Tue, 09:12' } ] },
    { t: 'article', text: 'Hi Rajesh,\n\nThanks for the reminder. Could we move the January box to Tuesday 5th instead of Saturday 2nd? We are closed over New Year.\n\nThanks,\nMaya\nGreen Leaf Cafe' },
    { t: 'note', tone: 'info', icon: 'image-off', text: 'Pictures in this email are hidden to keep you safe.', action: { label: 'Show pictures', open: 'toast:Show pictures' } },
    { t: 'text', text: '1 more email in this conversation', muted: true },
    /* Phone action row: a worded Reply, bare glyphs for reply-all and forward, then archive, trash and the ⋯ menu. */
    { t: 'buttons', align: 'start', items: [
      { label: 'Reply', style: 'secondary', size: 'sm', icon: 'reply', open: 'sheet:emailOutlookReply' },
      { style: 'ghost', icon: 'reply-all', tooltip: 'Reply all', open: 'sheet:emailOutlookReplyAll' },
      { style: 'ghost', icon: 'forward', tooltip: 'Forward', open: 'sheet:emailOutlookForward' },
      { style: 'ghost', icon: 'archive', tooltip: 'Archive', open: 'back+toast:Archived.' },
      { style: 'ghost', icon: 'trash-2', tooltip: 'Delete', open: 'sheet:emailOutlookDeleteAsk' },
      { style: 'ghost', icon: 'ellipsis', tooltip: 'What to do with this email', open: 'popup:emailOutlookMenu' }
    ] }
  ]
});

BB.popup('emailOutlookMenu', { items: [
  { icon: 'flag', label: 'Flag' },
  { icon: 'mail-warning', label: 'Mark unread', open: 'back' }
] });

BB.sheet('emailOutlookDeleteAsk', {
  title: 'Delete this email?',
  text: 'It moves to Deleted Items in your Outlook. You can undo it straight after.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+back+toast:Moved to Deleted Items.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('emailOutlookReply', {
  title: 'Reply to Green Leaf Cafe',
  full: true,
  body: [
    { t: 'field', label: 'Your message', kind: 'area', value: 'Hi Maya,\n\nOf course. Your January box will come on Tuesday 5th.\n\nRajesh' },
    { t: 'text', text: 'It goes as soon as you press Send from Outlook.', muted: true }
  ],
  actions: [
    { label: 'Send from Outlook', style: 'primary', icon: 'send', open: 'close+toast:Sent' },
    { label: 'Keep as a draft', style: 'secondary', open: 'close+toast:Keep as a draft' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('emailOutlookReplyAll', {
  title: 'Reply to everyone',
  full: true,
  body: [
    { t: 'field', label: 'Who it goes to', value: 'hello@greenleafcafe.co.uk, asha@brightbakes.co.uk', placeholder: 'accountant@books.co.uk', hint: 'Separate them with commas. Ten at most.' },
    { t: 'field', label: 'Your message', kind: 'area' },
    { t: 'text', text: 'It goes as soon as you press Send from Outlook.', muted: true }
  ],
  actions: [
    { label: 'Send from Outlook', style: 'primary', icon: 'send', open: 'close+toast:Sent' },
    { label: 'Keep as a draft', style: 'secondary', open: 'close+toast:Keep as a draft' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('emailOutlookForward', {
  title: 'Forward this email',
  full: true,
  body: [
    { t: 'field', label: 'Who it goes to', kind: 'email', placeholder: 'accountant@books.co.uk', hint: 'Separate them with commas. Ten at most.' },
    { t: 'field', label: 'Your message', kind: 'area' },
    { t: 'text', text: 'It goes as soon as you press Send from Outlook.', muted: true }
  ],
  actions: [
    { label: 'Send from Outlook', style: 'primary', icon: 'send', open: 'close+toast:Sent' },
    { label: 'Keep as a draft', style: 'secondary', open: 'close+toast:Keep as a draft' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* Email settings (sending_screen.dart, phone) - reached from More / Settings */

BB.screen('emailSending', {
  title: 'Email settings',
  large: true,
  body: [
    { t: 'intro', text: 'Choose how your emails go out. You can change it any time.' },
    { t: 'text', text: 'Three ways. The first one that is ready is used.', muted: true },
    { t: 'card', icon: 'mail', title: 'Your Outlook', text: 'Your emails go out from your Outlook, and your inbox shows here.', badge: { label: 'In use', tone: 'success' } },
    { t: 'button', label: 'Disconnect Outlook', style: 'quiet', open: 'sheet:emailOutlookDisconnect' },
    { t: 'card', icon: 'at-sign', title: 'Your own address', text: 'Add an address you own. We check it is yours first.' },
    { t: 'button', label: 'Add an address', style: 'link', icon: 'plus', open: 'sheet:emailSendingAdd' },
    { t: 'card', icon: 'mail', title: 'BossBuddy', text: 'Sent through us, with your company name on it.' },
    { t: 'rows', items: [
      { icon: 'users', title: 'People you have emailed', sub: 'Last emailed 18 Dec 2026', chevron: true, open: 'screen:emailSendingWritten' },
      { icon: 'pen-line', title: 'Email signature', chevron: true, open: 'screen:emailSendingSignature' },
      { icon: 'ban', title: 'People who will not be written to', chevron: true, open: 'screen:emailSendingStopped' }
    ] }
  ]
});

BB.sheet('emailOutlookDisconnect', {
  title: 'Disconnect Outlook?',
  text: 'Your emails will go out through BossBuddy instead, and your Outlook inbox won\'t show here. Nothing in your Outlook is changed.',
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+toast:Disconnect' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('emailSendingAdd', {
  title: 'Your own address',
  body: [
    { t: 'segmented', items: ['An address', 'A whole domain'], sel: 0 },
    { t: 'field', label: 'Your email address', kind: 'email', placeholder: 'priya@brightclean.co.uk' },
    { t: 'text', text: 'An address gets a confirmation email from Amazon, our sending service. A whole domain gets three records to publish, and then everything from that domain is signed as you.', muted: true }
  ],
  actions: [ { label: 'Add', style: 'primary', open: 'close+toast:Add' } ]
});

BB.screen('emailSendingWritten', {
  title: 'People you have emailed',
  body: [
    { t: 'rows', items: [
      { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'hello@greenleafcafe.co.uk · Last emailed 18 Dec 2026', value: '4 emails' },
      { avatar: 'OC', title: 'Oak & Co', sub: 'orders@oakandco.co.uk · Last emailed 15 Dec 2026', value: '2 emails' },
      { avatar: 'AS', title: 'Asha Shah', sub: 'asha@brightbakes.co.uk · Last emailed 9 Dec 2026', value: '6 emails' },
      { avatar: 'PH', title: 'Patel Homes', sub: 'priya@patelhomes.co.uk · Last emailed 13 Nov 2026', value: '1 email' }
    ] }
    /* "Nobody yet…" is the app's empty line only when the list is empty, so it is not drawn under a list. */
  ]
});

BB.screen('emailSendingStopped', {
  title: 'People who will not be written to',
  body: [
    { t: 'empty', icon: 'ban', title: '', text: 'Nobody has asked you to stop. If somebody does, they land here and I will not write to them again.' },
    { t: 'field', label: 'Never write to this address', kind: 'email', placeholder: 'someone@example.com' },
    { t: 'button', label: 'Add', style: 'secondary', open: 'toast:Added. They will not be written to.' }
  ]
});

BB.screen('emailSendingSignature', {
  title: 'Email signature',
  body: [
    { t: 'intro', text: 'Every email from your business ends with this: the ones you write and the ones CAI sends for you.' },
    { t: 'rows', items: [ { title: 'Add my signature to emails', sub: 'Under every email. On CAI\'s, she signs as herself, on your behalf.', toggle: true, on: true } ] },
    { t: 'field', label: 'Your name', value: 'Rajesh Kumar' },
    { t: 'field', label: 'Your role (optional)', value: 'Founder', placeholder: 'Founder' },
    { t: 'field', label: 'Mobile (optional)', kind: 'phone', value: '07700 900123', hint: 'Your own number.' },
    { t: 'field', label: 'Website (optional)', value: 'bright-bakes.bossbuddy.site', placeholder: 'yourbusiness.com' },
    { t: 'field', label: 'Booking link (optional)', hint: 'Adds a Book a call button.' },
    { t: 'rows', items: [ { title: 'Show my logo', toggle: true, on: true } ] },
    { t: 'text', text: 'A line to call, WhatsApp or text CAI is added under it once she answers for your business there.', muted: true },
    { t: 'section', title: 'How it looks' },
    { t: 'segmented', items: ['An email you write', 'One CAI sends'], sel: 0 },
    { t: 'card', title: 'Rajesh Kumar', text: 'Founder · Bright Bakes Ltd\n07700 900123 · bright-bakes.bossbuddy.site' }
  ],
  footer: [
    { label: 'Save signature', style: 'primary', open: 'toast:Saved. Your next emails end with it.' },
    { label: 'Undo changes', style: 'quiet', open: 'toast:Undo changes' }
  ]
});

/* ===================================================================== */
/* FIND CUSTOMERS (prospect_screen.dart) - opened from search / Money     */
/* ===================================================================== */

BB.screen('prospect', {
  hub: 'Experiment',
  title: 'Find customers',
  body: [
    { t: 'intro', text: 'Tell me what you sell and who buys it. I search the web, open real contact pages and business listings, and bring back five buyers with the details they publish. Every one links to the page it came from, so you can check it.' },
    { t: 'field', label: '1. What do you sell?', value: 'Afternoon tea cakes, monthly boxes', placeholder: 'Glass bottles, PET jars' },
    { t: 'field', label: '2. Who buys it?', value: 'Offices, cafes, event planners', placeholder: 'Juice makers, pharma companies, water plants' },
    { t: 'text', text: '3. Where should I look?' },
    { t: 'chips', look: 'buttons', items: ['My city', 'My country', 'Anywhere'], sel: 0 },
    { t: 'text', text: '4. How do they buy?' },
    { t: 'chips', look: 'buttons', items: ['Face to face', 'Online', 'Both'], sel: 2 },
    { t: 'field', label: '5. Your price (optional)', kind: 'money', value: '£180 a month', placeholder: 'Rs 12 per bottle' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'State', value: 'England' },
    { t: 'field', label: 'Country', value: 'United Kingdom' },
    { t: 'button', label: 'Find 5 customers', style: 'primary', icon: 'globe-lock', open: 'toast:Searching the web for businesses that buy this' },
    /* prospect_screen.dart: the summary is a plain line under the button; then the count as a heading and the cards;
       "Find 5 more" is a quiet full-width button; the "check them first" line is small print at the very end. */
    { t: 'text', text: '2 found, after 6 searches and 14 pages read.' },
    { t: 'section', title: '2 customers found' },
    { t: 'card', title: 'Camden Works Co-working', text: 'Runs Friday team teas for its members and orders cakes in.\n\nFront desk\nhello@camdenworks.example\n020 7946 0550\nCamden, London',
      buttons: [
        { label: 'Source page', style: 'quiet', icon: 'external-link', open: 'toast:Opens the source page in the browser' },
        { label: 'Their website', style: 'quiet', icon: 'globe', open: 'toast:Opens their website in the browser' },
        { label: 'Save to leads', style: 'secondary', icon: 'user-plus', open: 'toast:Saved to leads' }
      ] },
    { t: 'card', title: 'Primrose Events', text: 'Plans weddings and lists dessert tables among its services.\n\nNo email published\n020 7946 0871\nPrimrose Hill, London',
      buttons: [
        { label: 'Source page', style: 'quiet', icon: 'external-link', open: 'toast:Opens the source page in the browser' },
        { label: 'Saved to leads', style: 'quiet', icon: 'check', disabled: true }
      ] },
    { t: 'button', label: 'Find 5 more', style: 'quiet', icon: 'plus', open: 'toast:Searching the web for businesses that buy this' },
    { t: 'text', text: 'These are the details each business publishes on the page I linked. Check them before you write, and give people a way to say no thanks.', muted: true }
  ]
});

/* ===================================================================== */
/* PARTNER TOOLS (partners/partner_tools_screen.dart)                     */
/* ===================================================================== */

/* partner_tools_screen.dart: two tiles a row (_PartnerTile) - the partner's logo (or its glyph on brand-subtle), its
   name, the kind in small capitals and the "Our partner" badge. No description line. The fee note is small print. */
BB.screen('partnerTools', {
  title: 'More tools from our partners',
  body: [
    { t: 'intro', text: 'For signing documents, an online shop, expenses and meetings. Each one opens on its own site and is not connected to CAI.' },
    { t: 'tiles', cols: 2, items: [
      { icon: 'signature', title: 'Signable', text: 'SIGNING', badge: { label: 'Our partner', tone: 'info' }, open: 'toast:Opens Signable in the browser' },
      { icon: 'signature', title: 'Zoho Sign', text: 'SIGNING', badge: { label: 'Our partner', tone: 'info' }, open: 'toast:Opens Zoho Sign in the browser' },
      { icon: 'store', title: 'Shopify', text: 'ONLINE SHOP', badge: { label: 'Our partner', tone: 'info' }, open: 'toast:Opens Shopify in the browser' },
      { icon: 'receipt', title: 'Zoho Expense', text: 'EXPENSES', badge: { label: 'Our partner', tone: 'info' }, open: 'toast:Opens Zoho Expense in the browser' },
      { icon: 'video', title: 'Zoho Meeting', text: 'MEETINGS', badge: { label: 'Our partner', tone: 'info' }, open: 'toast:Opens Zoho Meeting in the browser' },
      { icon: 'layout-grid', title: 'Zoho', text: 'BUSINESS APPS', badge: { label: 'Our partner', tone: 'info' }, open: 'toast:Opens Zoho in the browser' }
    ] },
    { t: 'text', text: 'These are BossBuddy partners. We may earn a fee if you sign up, at no extra cost to you.', small: true }
  ]
});

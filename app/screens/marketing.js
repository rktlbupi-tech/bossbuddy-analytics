/* marketing: copied from APP lib/features/marketing, research, app, website, store, email, prospect, partners on 22 Dec 2026 */

/* ===================================================================== */
/* SOCIAL MEDIA (marketing_screen.dart, phone: day strip)                 */
/* ===================================================================== */

BB.screen('marketing', {
  hub: 'Marketing',
  title: 'Social media',
  actions: [
    { icon: 'pencil', label: 'Write one', open: 'sheet:marketingCompose' },
    { icon: 'ellipsis', label: 'More ways to add posts', open: 'sheet:marketingMore' }
  ],
  body: [
    { t: 'section', title: 'December 2026' },
    { t: 'chips', items: ['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25', 'Sat 26', 'Sun 27'], sel: 1 },
    { t: 'text', text: 'Today · 2 posts' },
    { t: 'card', icon: 'megaphone', title: 'Instagram', text: '12:00 · Behind the scenes\n\nFresh out of the oven at 6am\nEvery afternoon tea cake starts before sunrise in our London kitchen. Which one would you pick first?',
      open: 'sheet:marketingPost',
      buttons: [
        { label: 'Copy post', style: 'secondary', icon: 'copy', open: 'toast:Copied' },
        { label: 'I posted it', style: 'primary', icon: 'check', open: 'toast:Posted' }
      ] },
    { t: 'card', icon: 'megaphone', title: 'WhatsApp', text: '17:30 · Christmas orders\n\nLast collections before Christmas\nOur afternoon tea boxes can be collected until Wednesday 23 December. Reply here and I will put one aside for you.',
      open: 'sheet:marketingPost',
      buttons: [
        { label: 'Copy post', style: 'secondary', icon: 'copy', open: 'toast:Copied' },
        { label: 'I posted it', style: 'primary', icon: 'check', open: 'toast:Posted' }
      ] },
    { t: 'text', text: 'Monday · 1 post', muted: true },
    { t: 'card', icon: 'megaphone', title: 'Facebook', text: '09:00 · Meet the team\n\nMeet Asha, our co-founder\nAsha tastes every batch before it leaves the kitchen. Say hello next time you collect.',
      badge: { label: 'Posted', tone: 'success' }, open: 'sheet:marketingPostPosted' }
  ],
  footer: [ { label: 'Plan a week', style: 'primary', icon: 'sparkles', open: 'sheet:marketingPlan' } ]
});

BB.sheet('marketingMore', {
  title: 'More ways to add posts',
  body: [
    { t: 'rows', items: [
      { icon: 'image-plus', title: 'Add your design', open: 'close+sheet:marketingDesignTools' },
      { icon: 'bell-ring', title: 'Remind me when to post', open: 'close+toast:6 reminders set. I will email you at each post\'s time, with the words ready to copy.' },
      { icon: 'notebook-text', title: 'This week\'s plan', open: 'close+sheet:marketingStrategy' },
      { icon: 'users', title: 'Your accounts', open: 'close+sheet:marketingAccounts' }
    ] }
  ]
});

BB.sheet('marketingStrategy', {
  title: 'This week\'s plan',
  body: [
        { t: 'text', text: 'Who it is for', muted: true },
    { t: 'text', text: 'Offices, cafes and families in London who want fresh cakes without baking them, and the regulars who already order from Bright Bakes Ltd.' },
    { t: 'text', text: 'What we will post about', muted: true },
    { t: 'rows', items: [
      { avatar: '1', title: 'Behind the scenes', sub: 'People trust a bakery they can see working at 6am.' },
      { avatar: '2', title: 'Christmas orders', sub: 'The last collection day is close, so regulars need a nudge.' },
      { avatar: '3', title: 'Meet the team', sub: 'A face behind the cakes turns a shop into a neighbour.' }
    ] },
    { t: 'text', text: 'How the week flows', muted: true },
    { t: 'text', text: 'Instagram and Facebook early in the week to bring new people in; WhatsApp near the weekend to remind the regulars.' }
  ]
});

BB.sheet('marketingAccounts', {
  title: 'Your accounts',
  body: [
    { t: 'text', text: 'Your accounts', muted: true },
    { t: 'text', text: 'None connected yet, so you post each one yourself.' },
    { t: 'rows', items: [
      { title: 'Instagram', value: 'You post it' },
      { title: 'Facebook', value: 'You post it' },
      { title: 'WhatsApp', value: 'You post it' }
    ] },
    { t: 'text', text: 'Copy the post, paste it in, then tap I posted it. Connecting an account so a post goes out for you is not available yet.' },
    { t: 'button', label: 'See Apps & Plugins', style: 'link', open: 'close+screen:integration' }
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
    { t: 'button', label: 'Add another', style: 'quiet', icon: 'plus', open: 'toast:Add another' },
    { t: 'text', text: 'CAI never posts anything. You do, on your own account.', muted: true }
  ],
  actions: [ { label: 'Plan 8 posts', style: 'primary', icon: 'sparkles', open: 'close+toast:Writing your week. This takes about a minute.' } ]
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
    { t: 'field', label: 'Planned for Wed, 23 Dec 2026', kind: 'date', value: 'Wed, 23 Dec 2026' }
  ],
  actions: [ { label: 'Put it on the calendar', style: 'primary', open: 'close+toast:Put it on the calendar' } ]
});

BB.sheet('marketingEdit', {
  title: 'Change the words',
  text: 'Your words, exactly as you type them. It goes into the calendar and waits for you to post it.',
  full: true,
  body: [
    { t: 'field', label: 'Header, the first line people see', value: 'Fresh out of the oven at 6am' },
    { t: 'field', label: 'Description, exactly as it will appear', kind: 'area', value: 'Every afternoon tea cake starts before sunrise in our London kitchen. Which one would you pick first?' },
    { t: 'field', label: 'Planned for Tue, 22 Dec 2026', kind: 'date', value: 'Tue, 22 Dec 2026' }
  ],
  actions: [ { label: 'Put it on the calendar', style: 'primary', open: 'close+toast:Put it on the calendar' } ]
});

BB.sheet('marketingPost', {
  title: 'Instagram',
  text: 'Planned for Tuesday 22 December at 12:00',
  full: true,
  body: [
    { t: 'chips', items: ['Behind the scenes'], sel: 0 },
    { t: 'card', title: 'Fresh out of the oven at 6am', text: 'Every afternoon tea cake starts before sunrise in our London kitchen. Which one would you pick first?',
      buttons: [
        { label: 'Copy the header', style: 'quiet', icon: 'copy', open: 'toast:Copied' },
        { label: 'Copy the description', style: 'quiet', icon: 'copy', open: 'toast:Copied' }
      ] },
    { t: 'note', icon: 'lock', tone: 'info', text: 'CAI never posts anything. You do, on your own account.' },
    { t: 'tiles', cols: 2, items: [
      { icon: 'copy-check', title: 'Copy both', open: 'toast:Copied' },
      { icon: 'share', title: 'Send it to another app', open: 'toast:Opens your phone\'s share sheet' },
      { icon: 'external-link', title: 'Open Instagram', open: 'toast:Opens Instagram in the browser' },
      { icon: 'pencil', title: 'Edit', open: 'sheet:marketingEdit' }
    ] },
    { t: 'button', label: 'Post to Instagram', style: 'primary', icon: 'send', open: 'sheet:marketingPostTo' },
    { t: 'button', label: 'I posted this', style: 'secondary', icon: 'check', open: 'close+toast:Posted' },
    { t: 'button', label: 'Drop this post', style: 'danger', icon: 'trash-2', open: 'close+toast:Drop this post' }
  ]
});

BB.sheet('marketingPostPosted', {
  title: 'Facebook',
  text: 'You posted this on Monday 21 December',
  full: true,
  body: [
    { t: 'chips', items: ['Meet the team'], sel: 0 },
    { t: 'card', title: 'Meet Asha, our co-founder', text: 'Asha tastes every batch before it leaves the kitchen. Say hello next time you collect.', badge: { label: 'Posted', tone: 'success' },
      buttons: [
        { label: 'Copy the header', style: 'quiet', icon: 'copy', open: 'toast:Copied' },
        { label: 'Copy the description', style: 'quiet', icon: 'copy', open: 'toast:Copied' }
      ] },
    { t: 'note', icon: 'lock', tone: 'info', text: 'CAI never posts anything. You do, on your own account.' },
    { t: 'tiles', cols: 2, items: [
      { icon: 'copy-check', title: 'Copy both', open: 'toast:Copied' },
      { icon: 'share', title: 'Send it to another app', open: 'toast:Opens your phone\'s share sheet' }
    ] },
    { t: 'button', label: 'I did not post this after all', style: 'secondary', icon: 'undo', open: 'close+toast:Not posted yet' },
    { t: 'button', label: 'Drop this post', style: 'danger', icon: 'trash-2', open: 'close+toast:Drop this post' }
  ]
});

BB.sheet('marketingPostTo', {
  title: 'Post to Instagram',
  body: [
    { t: 'text', text: 'Your Instagram isn\'t connected to BossBuddy yet.' }
  ],
  actions: [
    { label: 'Connect Instagram and Facebook', style: 'primary', open: 'close+screen:integration' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('marketingDesignTools', {
  title: 'Tools for polished posts',
  text: 'I write every header and description; the tool makes it look polished. Paste my words in, download the picture, then add it here.',
  full: true,
  body: [
    { t: 'button', label: 'I have made it - add it', style: 'primary', icon: 'image-plus', open: 'toast:Reading your design' },
    { t: 'card', title: 'Canva', badge: { label: 'Free', tone: 'info' }, text: 'Ready-made designs for every platform. Drop in the words I wrote and it looks professionally made.',
      buttons: [ { label: 'Open Canva', style: 'secondary', icon: 'external-link', open: 'toast:Opens Canva in the browser' } ] },
    { t: 'steps', items: [
      { title: 'Polished posts with Canva', sub: '' },
      { title: '1. Go to canva.com and sign up free with Google or your email' },
      { title: '2. In the search bar type “Instagram post” - or “Facebook post”, or “Instagram story” for a WhatsApp Status' },
      { title: '3. Pick a design you like, then tap its words and paste in the header I wrote' },
      { title: '4. Tap a colour to change it to your brand colours, so every post looks like you' },
      { title: '5. Tap Share, then Download, and choose PNG' },
      { title: '6. Come back here, add the picture, and I will turn it into a post with its words.' }
    ] },
    { t: 'card', title: 'Adobe Express', badge: { label: 'Free', tone: 'info' }, text: 'Adobe\'s free design app: templates, fonts and simple animations for posts and stories.',
      buttons: [ { label: 'Open Adobe Express', style: 'secondary', icon: 'external-link', open: 'toast:Opens Adobe Express in the browser' } ] },
    { t: 'card', title: 'Picmaker', badge: { label: 'Free', tone: 'info' }, text: 'A free poster and social post maker with lots of templates, and downloads with no watermark.',
      buttons: [ { label: 'Open Picmaker', style: 'secondary', icon: 'external-link', open: 'toast:Opens Picmaker in the browser' } ] },
    { t: 'card', title: 'Design.com', badge: { label: 'Free', tone: 'info' }, text: 'Free templates you can change and download straight away, and an AI helper that starts a design for you.',
      buttons: [ { label: 'Open Design.com', style: 'secondary', icon: 'external-link', open: 'toast:Opens Design.com in the browser' } ] },
    { t: 'text', text: 'Come back here, add the picture, and I will turn it into a post with its words.', muted: true }
  ]
});

/* ===================================================================== */
/* RESEARCH (research_screen.dart, phone)                                 */
/* ===================================================================== */

BB.screen('research', {
  title: 'Research',
  actions: [ { icon: 'user-search', label: 'Where to look for customers', open: 'sheet:researchCustomers' } ],
  body: [
    { t: 'section', title: 'Who else does what you do' },
    { t: 'text', text: 'Businesses like yours near you, from public listings. This is what I found last time I looked; it never looks again on its own.', muted: true },
    { t: 'stats', items: [
      { label: 'Bakeries within 2 km', value: '14' },
      { label: 'Publish no website', value: '5' },
      { label: 'Average rating', value: '4.4' }
    ] },
    { t: 'text', text: 'The ones nearest you' },
    { t: 'rows', items: [
      { icon: 'store', title: 'Camden Crumb', sub: 'Bakery, Camden High Street · 4.6 out of 5, from 212 reviews' },
      { icon: 'store', title: 'The Flour Room', sub: 'Bakery, Kentish Town Road · 4.3 out of 5, from 88 reviews' },
      { icon: 'store', title: 'Little Oven', sub: 'Cake shop, Chalk Farm Road · 4.8 out of 5, from 41 reviews' },
      { icon: 'store', title: 'Primrose Patisserie', sub: 'Patisserie, Regent\'s Park Road · 4.5 out of 5' }
    ] },
    { t: 'text', text: 'Where your trade gathers' },
    { t: 'rows', items: [
      { title: 'Camden High Street - 4 of them' },
      { title: 'Kentish Town Road - 3 of them' },
      { title: 'Chalk Farm Road - 2 of them' }
    ] },
    { t: 'text', text: 'Where a customer already expects to find one. It is not advice about where to open premises.', muted: true },
    { t: 'text', text: 'I looked on 18 Dec 2026.', muted: true },
    { t: 'card', icon: 'file-text', tone: 'brand', title: 'Turn it into papers', text: 'What you learn here goes into your business plan and your investor deck. Both are written on Raise funds, from your own figures, and kept in Documents.' },
    { t: 'rows', items: [
      { icon: 'file-text', title: 'Business plan', chevron: true, open: 'screen:companyFunds' },
      { icon: 'presentation', title: 'Investor deck', chevron: true, open: 'screen:companyFunds' }
    ] },
    { t: 'note', icon: 'info', tone: 'info', text: 'I hold no phone numbers and no email addresses for any of these, and I contact nobody.' },
    { t: 'text', text: 'Some of this comes from OpenStreetMap contributors.', muted: true }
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
    { t: 'note', icon: 'info', tone: 'info', text: 'I hold no phone numbers and no email addresses for any of these, and I contact nobody.' },
    { t: 'text', text: 'Some listings come from OpenStreetMap contributors.', muted: true },
    { t: 'empty', icon: 'globe-lock', title: '', text: 'I have not found anybody around you yet. Sales is where I go looking, and whatever I find turns up here.', button: { label: 'Go to Sales', open: 'close+screen:sales' } }
  ]
});

/* ===================================================================== */
/* BUILD MY APP (app_screen.dart, app_gallery.dart, phone v2)            */
/* ===================================================================== */

BB.screen('app', {
  title: 'Build my app',
  large: true,
  body: [
    { t: 'intro', text: 'Your app is not built yet. Look through the example looks below for ideas, then get in touch and our team builds a real one with you.' },
    { t: 'section', title: 'How your app can look' },
    { t: 'text', text: '2 of 10 on Free', muted: true },
    { t: 'text', text: '10 example looks, each for a different kind of business. They are examples to point at, not your app - yours will wear your name, your colours and your words. Two are yours on Free; every look comes with PRO.' },
    { t: 'tiles', cols: 2, items: [
      { icon: 'smartphone', title: 'Crumb', text: 'Stamps · Rewards · See it bigger', open: 'sheet:appLookCrumb' },
      { icon: 'smartphone', title: 'Brew', text: 'Order ahead · Pickup · See it bigger', open: 'sheet:appLookBrew' },
      { icon: 'lock', title: 'Pulse', text: 'Comes with PRO', open: 'sheet:appLookPulse' },
      { icon: 'lock', title: 'Atelier', text: 'Comes with PRO', open: 'sheet:appLookAtelier' },
      { icon: 'lock', title: 'Bloom', text: 'Comes with PRO', open: 'sheet:appLookBloom' },
      { icon: 'lock', title: 'Sweep', text: 'Comes with PRO', open: 'sheet:appLookSweep' },
      { icon: 'lock', title: 'Clinic', text: 'Comes with PRO', open: 'sheet:appLookClinic' },
      { icon: 'lock', title: 'Stay', text: 'Comes with PRO', open: 'sheet:appLookStay' },
      { icon: 'lock', title: 'Tutor', text: 'Comes with PRO', open: 'sheet:appLookTutor' },
      { icon: 'lock', title: 'Basket', text: 'Comes with PRO', open: 'sheet:appLookBasket' }
    ] }
  ],
  footer: [ { label: 'Contact us', style: 'primary', icon: 'message-circle', open: 'toast:Brilliant, Rajesh. One of our team will be in touch at rajesh@brightbakes.co.uk. I\'ve passed it on.' } ]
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
  actions: [ { label: 'Contact us', style: 'primary', icon: 'message-circle', open: 'close+toast:Brilliant, Rajesh. One of our team will be in touch at rajesh@brightbakes.co.uk. I\'ve passed it on.' } ]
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
  actions: [ { label: 'Contact us', style: 'primary', icon: 'message-circle', open: 'close+toast:Brilliant, Rajesh. One of our team will be in touch at rajesh@brightbakes.co.uk. I\'ve passed it on.' } ]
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
    { t: 'rows', items: [
      { icon: 'globe', title: 'https://bright-bakes.bossbuddy.site', badge: { label: 'Live', tone: 'success' } },
      { icon: 'copy', title: 'Copy link', open: 'toast:Link copied.' }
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
      { label: 'Take it down', style: 'danger', icon: 'trash-2', open: 'toast:Take it down' }
    ] },
    { t: 'rows', items: [
      { icon: 'handshake', title: 'Get it with our partner', sub: 'Hostinger', chevron: true, open: 'sheet:websitePartner' }
    ] }
  ],
  footer: [ { label: 'Published', style: 'secondary', open: 'toast:Published' } ]
});

BB.sheet('websitePartner', {
  title: 'Get it with our partner',
  body: [
    { t: 'card', title: 'Hostinger:', badge: { label: 'Our partner', tone: 'info' }, text: 'The easy way to get your web address, hosting and professional email in one place. BossBuddy founders get a discount through our link.',
      buttons: [ { label: 'Open Hostinger', style: 'primary', icon: 'external-link', open: 'toast:Opens Hostinger in the browser' } ] },
    { t: 'text', text: 'Hostinger is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.', muted: true }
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
    { t: 'card', icon: 'mail', title: 'Priya Patel', text: 'priya@patelhomes.co.uk · 07700 900412\n\nDo you deliver to Wembley? We would like cakes for an office party of 30 on 8 January.', value: '21 Dec' },
    { t: 'card', icon: 'mail', title: 'Someone', text: 'Are your celebration cakes nut free?', value: '17 Dec' },
    { t: 'card', icon: 'mail', title: 'Green Leaf Cafe', text: 'hello@greenleafcafe.co.uk\n\nCan we move our January box to the 5th instead of the 2nd?', value: '12 Dec' },
    { t: 'empty', icon: 'inbox', title: 'No messages yet', text: 'When someone writes to you from your website\'s contact form, it lands here.' }
  ]
});

BB.sheet('websiteEdit', {
  title: 'Edit your site',
  full: true,
  body: [
    { t: 'section', title: 'Picture' },
    { t: 'text', text: 'One photo across the top. Your own work, your shop, your team. Without one, you get a drawing instead.', muted: true },
    { t: 'card', icon: 'image-off', text: 'No picture yet, so the top of your site shows a drawing.', buttons: [ { label: 'Add a picture', style: 'secondary', icon: 'image', open: 'sheet:websitePhoto' } ] },
    { t: 'text', text: 'A JPG or PNG. It is made smaller on your own machine before it is sent, and where the photo was taken is never published.', muted: true },

    { t: 'section', title: 'Header' },
    { t: 'text', text: 'The first thing a visitor reads.', muted: true },
    { t: 'rows', items: [
      { title: 'Headline', sub: 'Fresh cakes for London afternoons', icon: 'pencil', open: 'sheet:websiteEditHeadline' },
      { title: 'Under it', sub: 'Baked every morning in our London kitchen and delivered to your door.', icon: 'pencil', open: 'sheet:websiteEditSubhead' },
      { title: 'Button', sub: 'Get in touch', icon: 'pencil', open: 'sheet:websiteEditButton' }
    ] },

    { t: 'section', title: 'About' },
    { t: 'rows', items: [
      { title: 'Section heading', sub: 'About us', icon: 'pencil', open: 'sheet:websiteEditAboutTitle' },
      { title: 'About you', sub: 'Bright Bakes Ltd is a small London bakery started by Rajesh Kumar and Asha Shah…', icon: 'pencil', open: 'sheet:websiteEditAbout' }
    ] },

    { t: 'section', title: 'What you do' },
    { t: 'text', text: 'Two or three things you offer. Keep each one short.', muted: true },
    { t: 'rows', items: [
      { title: 'Afternoon tea cakes', sub: 'A monthly box of seasonal cakes for your office or cafe.' },
      { title: 'Celebration cakes', sub: 'Birthdays, weddings and everything in between.' },
      { title: 'Office deliveries', sub: 'Fresh to your door across London.' }
    ] },
    { t: 'button', label: 'Edit these', style: 'secondary', icon: 'pencil', open: 'sheet:websiteEditServices' },

    { t: 'section', title: 'Contact' },
    { t: 'text', text: 'How people reach you. The law needs an email and an address. · 4 of 5 added', muted: true },
    { t: 'rows', items: [
      { title: 'Email', sub: 'hello@brightbakes.co.uk', icon: 'pencil', open: 'sheet:websiteEditEmail' },
      { title: 'Phone', sub: '020 7946 0321', icon: 'pencil', open: 'sheet:websiteEditPhone' },
      { title: 'When you are open', sub: 'Monday to Saturday, 8 to 5', icon: 'pencil', open: 'sheet:websiteEditHours' },
      { title: 'What it costs', sub: 'Afternoon tea cakes from £180 a month', icon: 'pencil', open: 'sheet:websiteEditPrice' },
      { title: 'Reviews link', sub: 'Add this', icon: 'pencil', open: 'sheet:websiteEditReviews' }
    ] },

    { t: 'section', title: 'Questions people ask' },
    { t: 'text', text: 'Six to start you off. Answer the ones that fit, reword them, or delete what does not apply.', muted: true },
    { t: 'rows', items: [
      { title: 'Do you deliver?', sub: 'Yes, across London, Monday to Saturday.' },
      { title: 'How far ahead should I order?', sub: 'Two days for a box, a week for a celebration cake.' },
      { title: 'Do you cater for allergies?', sub: 'Waiting for your answer, so it is not on your site.' },
      { title: 'Can I change my monthly box?', sub: 'Waiting for your answer, so it is not on your site.' }
    ] },
    { t: 'button', label: 'Edit the questions', style: 'secondary', icon: 'pencil', open: 'sheet:websiteEditFaqs' },

    { t: 'section', title: 'Closing' },
    { t: 'rows', items: [
      { title: 'Closing line', sub: 'Thank you for choosing a small London bakery.', icon: 'pencil', open: 'sheet:websiteEditClosing' }
    ] }
  ]
});

BB.sheet('websiteEditHeadline', { title: 'What should the big line say?', body: [ { t: 'field', label: 'Headline', value: 'Fresh cakes for London afternoons' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditSubhead', { title: 'And the line under it?', body: [ { t: 'field', label: 'Under it', value: 'Baked every morning in our London kitchen and delivered to your door.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditButton', { title: 'What should the button say?', body: [ { t: 'field', label: 'Button', value: 'Get in touch', placeholder: 'Get in touch', hint: 'This labels the button on your contact section. A few words: \'Message me\', \'Get in touch\'.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditAboutTitle', { title: 'What should that section be called?', body: [ { t: 'field', label: 'Section heading', value: 'About us' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditAbout', { title: 'What should the About bit say?', full: true, body: [ { t: 'field', label: 'About you', kind: 'area', value: 'Bright Bakes Ltd is a small London bakery started by Rajesh Kumar and Asha Shah. We bake every morning and deliver the same day.', hint: 'Write as much as you like - this is the one place to tell your story in full.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditEmail', { title: 'Which email should go on the site?', body: [ { t: 'field', label: 'Email', kind: 'email', value: 'hello@brightbakes.co.uk', placeholder: 'hello@yourbusiness.co.uk', hint: 'This goes on a public page. Use one you are happy for strangers to have - not necessarily the one you sign in with.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditPhone', { title: 'A number people can ring?', body: [ { t: 'field', label: 'Phone', kind: 'phone', value: '020 7946 0321', hint: 'Optional. It becomes a tap-to-call button on a phone.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditHours', { title: 'When are you open?', body: [ { t: 'field', label: 'When you are open', value: 'Monday to Saturday, 8 to 5', hint: 'Optional. Plain words are fine: Tuesday to Saturday, 9 to 5.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditPrice', { title: 'Roughly what does it cost?', body: [ { t: 'field', label: 'What it costs', value: 'Afternoon tea cakes from £180 a month', hint: 'Optional, and a rough answer helps: people leave a site that hides its prices.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditReviews', { title: 'A link to your reviews?', body: [ { t: 'field', label: 'Reviews link', placeholder: 'https://', hint: 'Optional. A Google or Trustpilot page, so people can read what others said.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });
BB.sheet('websiteEditClosing', { title: 'Anything to end on?', body: [ { t: 'field', label: 'Closing line', value: 'Thank you for choosing a small London bakery.', hint: 'Optional. One warm sentence.' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ] });

BB.sheet('websiteEditServices', {
  title: 'What you do',
  full: true,
  body: [
    { t: 'field', label: 'Thing 1', value: 'Afternoon tea cakes', placeholder: 'What it\'s called' },
    { t: 'field', label: 'Thing 1 description', value: 'A monthly box of seasonal cakes for your office or cafe.', placeholder: 'One short line about it (optional)' },
    { t: 'button', label: 'Remove thing 1', style: 'quiet', icon: 'x', open: 'toast:Remove thing 1' },
    { t: 'field', label: 'Thing 2', value: 'Celebration cakes', placeholder: 'What it\'s called' },
    { t: 'field', label: 'Thing 2 description', value: 'Birthdays, weddings and everything in between.', placeholder: 'One short line about it (optional)' },
    { t: 'field', label: 'Thing 3', value: 'Office deliveries', placeholder: 'What it\'s called' },
    { t: 'field', label: 'Thing 3 description', value: 'Fresh to your door across London.', placeholder: 'One short line about it (optional)' },
    { t: 'button', label: 'Add another', style: 'quiet', icon: 'plus', open: 'toast:Add another' }
  ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('websiteEditFaqs', {
  title: 'Questions people ask',
  full: true,
  body: [
    { t: 'field', label: 'Question 1', value: 'Do you deliver?', placeholder: 'The question, as people ask it' },
    { t: 'field', label: 'Answer to question 1', kind: 'area', value: 'Yes, across London, Monday to Saturday.', placeholder: 'Your answer, in your own words' },
    { t: 'field', label: 'Question 2', value: 'How far ahead should I order?', placeholder: 'The question, as people ask it' },
    { t: 'field', label: 'Answer to question 2', kind: 'area', value: 'Two days for a box, a week for a celebration cake.', placeholder: 'Your answer, in your own words' },
    { t: 'field', label: 'Question 3', value: 'Do you cater for allergies?', placeholder: 'The question, as people ask it' },
    { t: 'field', label: 'Answer to question 3', kind: 'area', placeholder: 'Your answer, in your own words', hint: 'Only you can answer this one. It stays off your site until you do.' },
    { t: 'button', label: 'Remove question 3', style: 'quiet', icon: 'x', open: 'toast:Remove question 3' },
    { t: 'button', label: 'Add another', style: 'quiet', icon: 'plus', open: 'toast:Add another' }
  ],
  actions: [ { label: 'Save', style: 'primary', open: 'close+toast:Saving…' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('websitePhoto', {
  title: 'Your photograph',
  text: 'One picture at the top of the page. Yours, of your own work - never a stock photograph of somebody else\'s.',
  actions: [
    { label: 'Choose a photograph', style: 'primary', icon: 'images', open: 'close+toast:Opens your photos' },
    { label: 'Take a photograph', style: 'secondary', icon: 'camera', open: 'close+toast:Opens the camera' }
  ]
});

BB.sheet('websiteLook', {
  title: 'Choose a look',
  text: 'Same words, different clothes. Switch as often as you like - nothing you have written is lost.',
  full: true,
  body: [
    { t: 'rows', items: [
      { icon: 'palette', title: 'Launch', sub: 'Bold and modern. Suits startups, apps and anything about to open.', badge: { label: 'On now', tone: 'info' } },
      { icon: 'lock', title: 'Clean', sub: 'Crisp, light and precise. Suits trades, services and anything professional.', badge: { label: 'Comes with PRO', tone: 'brand' }, open: 'sheet:websiteLookClean' },
      { icon: 'lock', title: 'Warm', sub: 'Soft and friendly, with a proper serif. Suits food, craft and care.', badge: { label: 'Comes with PRO', tone: 'brand' }, open: 'sheet:websiteLookWarm' },
      { icon: 'lock', title: 'Night', sub: 'Dark and confident, lit by your colour. Suits studios and agencies.', badge: { label: 'Comes with PRO', tone: 'brand' }, open: 'sheet:websiteLookNight' },
      { icon: 'lock', title: 'Editorial', sub: 'Big type laid out like a magazine. Suits writers, coaches and consultants.', badge: { label: 'Comes with PRO', tone: 'brand' }, open: 'sheet:websiteLookEditorial' },
      { icon: 'lock', title: 'Shopfront', sub: 'Bright and bold, built around what you sell. Suits shops and makers.', badge: { label: 'Comes with PRO', tone: 'brand' }, open: 'sheet:websiteLookShopfront' }
    ] }
  ]
});

BB.sheet('websiteLookClean', { title: 'Clean', body: [
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Clean is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookWarm', { title: 'Warm', body: [
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Warm is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookNight', { title: 'Night', body: [
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Night is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookEditorial', { title: 'Editorial', body: [
  { t: 'text', text: 'Put your site in any look, and switch as often as you like. Your words stay exactly as they are. Editorial is one of them, and it comes with PRO. Your site keeps the look it has until you choose.' },
  { t: 'card', icon: 'sparkles', tone: 'brand', title: 'PRO', text: 'You pay through the App Store, never here. Nothing you’ve made is ever lost.', buttons: [ { label: 'Upgrade to PRO', style: 'primary', open: 'close+screen:plan' }, { label: 'Skip for now', style: 'quiet', open: 'close' } ] } ] });
BB.sheet('websiteLookShopfront', { title: 'Shopfront', body: [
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
    { t: 'card', icon: 'map', title: 'Set it up on a platform you choose', badge: { label: 'Your way', tone: 'brand' },
      text: 'Answer two quick questions and get the steps in order: where it lives, what you must tell customers, the privacy policy, and when VAT starts. You do each step yourself.\n\nThis is a guide. It builds nothing and sends nobody anything.',
      buttons: [ { label: 'I\'ll do it myself', style: 'secondary', icon: 'arrow-down', open: 'screen:storeGuide' } ] },
    { t: 'card', icon: 'store', title: 'Build and launch it with Shopify', badge: { label: 'Our partner', tone: 'info' },
      text: 'Build an online shop to sell your products, with a cart and a way to be paid. BossBuddy does not build shops, so this is the way to get one.\n\nShopify is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.',
      buttons: [ { label: 'Open Shopify', style: 'primary', icon: 'external-link', open: 'toast:Opens Shopify in the browser' } ] }
  ]
});

BB.screen('storeGuide', {
  title: 'Launch your own online shop',
  body: [
    { t: 'intro', text: 'Two quick questions, then the steps, in order, with the official page for each. You choose the platform and you set it up. About two minutes.' },
    { t: 'progress', label: 'Question 1 of 2', value: 0.5 },
    { t: 'section', title: 'What kind of business will run the shop?' },
    { t: 'text', text: 'A limited company has to show more on its website.', muted: true },
    { t: 'rows', items: [
      { title: 'A limited company', chevron: true, open: 'screen:storeGuideSell' },
      { title: 'A sole trader or a partnership', chevron: true, open: 'screen:storeGuideSell' },
      { title: 'I have not set the business up yet', chevron: true, open: 'screen:storeGuideSell' }
    ] },
    { t: 'button', label: 'Close the guide', style: 'quiet', open: 'back' },
    { t: 'text', text: 'A guide, not advice. It follows the official pages, and the official pages decide.', muted: true }
  ]
});

BB.screen('storeGuideSell', {
  title: 'Launch your own online shop',
  body: [
    { t: 'progress', label: 'Question 2 of 2', value: 1 },
    { t: 'section', title: 'What will you sell?' },
    { t: 'text', text: 'The rules on delivery and cancelling are written for goods you send to customers.', muted: true },
    { t: 'rows', items: [
      { title: 'Goods I send to customers', chevron: true, open: 'screen:storeGuidePlan' },
      { title: 'Services, bookings or downloads', chevron: true, open: 'screen:storeGuidePlan' }
    ] },
    { t: 'button', label: 'Back', style: 'quiet', open: 'back' },
    { t: 'text', text: 'A guide, not advice. It follows the official pages, and the official pages decide.', muted: true }
  ]
});

BB.screen('storeGuidePlan', {
  title: 'Launch your own online shop',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Looks good' },
    { t: 'intro', title: 'Here is your shop, in order', text: 'You choose the platform and set it up. These are the things the official pages say you must do before and after a customer buys online.' },
    { t: 'text', text: 'The rules come from the official pages, read on the date shown. Check them again before you open, as they can change.', muted: true },
    { t: 'section', title: 'Your steps' },
    { t: 'text', text: '0 of 7 ticked off. Ticks last for this visit only.', muted: true },
    { t: 'card', title: 'Step 1 · Choose where the shop will live', text: 'A shop needs a platform that holds your products, a cart and a way to be paid. Compare a few, and check each one\'s price and what it includes on its own site before you sign up. Our partner\'s way is the other box on this page.' },
    { t: 'card', title: 'Step 2 · Say who you are, before anyone buys', text: 'Before an order, give your business name, contact details and address, and a description of what you sell. Show the price, including all taxes.',
      buttons: [ { label: 'Online and distance selling for businesses (opens in your browser)', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 3 · Show your company details on the website', text: 'On a website, a limited company must show its registered number, its registered office address, where it is registered (England and Wales, Scotland or Northern Ireland), and that it is a limited company, usually by spelling out the full name including Limited or Ltd.',
      buttons: [ { label: 'Signs, stationery and promotional material (opens in your browser)', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 4 · Tell them about delivery and cancelling', text: 'Before the order, tell the customer your delivery arrangements, what delivery costs and how long goods take to arrive. You must tell them they can cancel up to 14 days after the order is delivered, and give them a standard cancellation form. If you do not, they can cancel at any time in the next 12 months.',
      buttons: [ { label: 'Online and distance selling for businesses (opens in your browser)', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 5 · Send the contract, and deliver on time', text: 'Give the customer a copy of the contract, on paper or in a form they can save, no later than delivery. Deliver within 30 days unless you have agreed otherwise with them. The page lists some exceptions, so read it in full.',
      buttons: [ { label: 'Online and distance selling for businesses (opens in your browser)', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 6 · Write a privacy policy, and check the data protection fee', text: 'A shop takes customers\' names and addresses. Organisations, including sole traders, that use personal information need to pay a data protection fee unless they are exempt. Our guides walk you through the privacy policy and the fee.',
      buttons: [ { label: 'Privacy policy', style: 'link', open: 'screen:legalPrivacy' } ] },
    { t: 'card', title: 'Step 7 · Know when VAT starts', text: 'You must register for VAT if your taxable turnover for the last 12 months goes over £90,000, or you expect it to go over £90,000 in the next 30 days. You can register earlier if you choose. The threshold can change, so check the page.',
      buttons: [ { label: 'Register for VAT (opens in your browser)', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'button', label: 'Ask CAI about this', style: 'primary', icon: 'message-circle', open: 'chat' },
    { t: 'text', text: 'CAI takes your answers with you, so you do not start again.', muted: true },
    { t: 'button', label: 'Start again', style: 'quiet', open: 'screen:storeGuide' },
    { t: 'text', text: 'A guide, not advice. It follows the official pages, and the official pages decide.', muted: true }
  ]
});

/* ===================================================================== */
/* EMAIL (email_screen.dart phone, letter, compose, Outlook, settings)    */
/* ===================================================================== */

BB.screen('email', {
  title: 'Email',
  actions: [
    { icon: 'search', label: 'Search emails', open: 'screen:emailSearch' },
    { icon: 'pencil', label: 'Write an email', open: 'sheet:emailCompose' }
  ],
  tabs: [
    { label: 'Sent by BossBuddy', body: [
      { t: 'chips', items: ['All', 'Drafts', 'Sent', 'Not sent'], sel: 0 },
      { t: 'rows', title: 'WAITING TO SEND', items: [
        { avatar: 'PH', title: 'Patel Homes', sub: 'Invoice INV-0001 is 9 days late · Draft - not sent yet', value: 'Draft', open: 'screen:emailLetterDraft' }
      ] },
      { t: 'buttons', items: [
        { label: 'Later', style: 'secondary', icon: 'calendar-clock', open: 'sheet:emailSchedule' },
        { label: 'Send', style: 'primary', icon: 'send', open: 'toast:Sent' }
      ] },
      { t: 'rows', title: 'DECEMBER 2026', items: [
        { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'Your afternoon tea cakes for January · Delivered', value: '18 Dec', open: 'screen:emailLetter' },
        { avatar: 'OC', title: 'Oak & Co', sub: 'Thank you for your order · Delivered', value: '15 Dec', open: 'screen:emailLetter' },
        { avatar: 'AS', title: 'Asha Shah', sub: 'Christmas rota for the kitchen · Sent', value: '9 Dec', open: 'screen:emailLetter' }
      ] },
      { t: 'rows', title: 'NOVEMBER 2026', items: [
        { avatar: 'PH', title: 'Patel Homes', sub: 'Invoice INV-0001 from Bright Bakes Ltd · Delivered', value: '13 Nov', open: 'screen:emailLetter' }
      ] },
      { t: 'text', text: '5 emails · page 1 of 1', muted: true },
      { t: 'buttons', items: [
        { label: 'Newer', style: 'quiet', open: 'toast:Newer' },
        { label: 'Older', style: 'quiet', open: 'toast:Older' }
      ] }
    ] },
    { label: 'Outlook inbox', body: [
      { t: 'text', text: 'Read live from rajesh@brightbakes.co.uk. Nothing here is kept by BossBuddy.', muted: true },
      { t: 'text', text: 'Show', muted: true },
      { t: 'chips', items: ['All', 'Unread', 'Flagged'], sel: 0 },
      { t: 'text', text: 'Which inbox', muted: true },
      { t: 'segmented', items: ['Everything', 'Focused', 'Other'], sel: 0 },
      { t: 'rows', items: [
        { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'Re: Your afternoon tea cakes for January · Can we move the box to the 5th?', value: '09:12', badge: { label: 'Unread', tone: 'brand' }, open: 'screen:emailOutlookRead' },
        { avatar: 'TR', title: 'Tom Reid', sub: 'Oven service on Monday · The engineer comes at 7am, so…', value: 'Yesterday', open: 'screen:emailOutlookRead' },
        { avatar: 'PH', title: 'Patel Homes', sub: 'Re: Invoice INV-0001 · Sorry for the delay, paying this week', value: '19 Dec', open: 'screen:emailOutlookRead' },
        { avatar: 'AS', title: 'Asha Shah', sub: 'Christmas rota for the kitchen · Has files', value: '9 Dec', open: 'screen:emailOutlookRead' }
      ] },
      { t: 'button', label: 'Show older emails', style: 'secondary', open: 'toast:Loading…' }
    ] }
  ]
});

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

BB.screen('emailLetter', {
  title: 'Your afternoon tea cakes for January',
  body: [
    { t: 'text', text: 'To Green Leaf Cafe · 18 Dec 2026, 10:04', muted: true },
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Delivered' },
    { t: 'article', text: 'Hello Green Leaf Cafe team,\n\nThank you for staying with us for another month. Your January box of afternoon tea cakes will arrive on Saturday 2 January, the same time as usual.\n\nIf you would like anything changed, just reply to this email.\n\nRajesh Kumar\nBright Bakes Ltd' }
  ]
});

BB.screen('emailLetterDraft', {
  title: 'Invoice INV-0001 is 9 days late',
  body: [
    { t: 'text', text: 'To Patel Homes · not sent yet', muted: true },
    { t: 'note', tone: 'info', icon: 'file', text: 'Draft' },
    { t: 'article', text: 'Hello Priya,\n\nA quick reminder that invoice INV-0001 for £420 was due 9 days ago. You can pay it from the link in the invoice.\n\nThank you,\nRajesh Kumar\nBright Bakes Ltd' },
    { t: 'rows', items: [ { icon: 'paperclip', title: 'INV-0001.pdf' } ] }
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
    { t: 'field', label: 'Someone on your team', kind: 'select', value: 'Someone else', open: 'sheet:emailComposePerson' },
    { t: 'field', label: 'Who it goes to', kind: 'email', placeholder: 'priya@brightclean.co.uk' },
    { t: 'field', label: 'What it is about', placeholder: 'Your quote for the kitchen' },
    { t: 'field', label: 'Your message', kind: 'area', placeholder: 'Hello Priya,' },
    { t: 'button', label: 'Attach documents', style: 'quiet', icon: 'paperclip', open: 'sheet:emailComposeDocs' },
    { t: 'text', text: 'Send goes as soon as you press it. These are your own words, so I will not ask you again.', muted: true }
  ],
  actions: [
    { label: 'Send it', style: 'primary', open: 'close+toast:Sent' },
    { label: 'Keep as a draft', style: 'secondary', open: 'close+toast:Keep as a draft' }
  ]
});

BB.sheet('emailComposePerson', {
  title: 'Someone on your team',
  body: [
    { t: 'rows', items: [
      { title: 'Someone else', open: 'close' },
      { avatar: 'AS', title: 'Asha Shah', sub: 'asha@brightbakes.co.uk', open: 'close' },
      { avatar: 'TR', title: 'Tom Reid', sub: 'tom@brightbakes.co.uk', open: 'close' }
    ] }
  ]
});

BB.sheet('emailComposeDocs', {
  title: 'Your documents',
  body: [
    { t: 'checks', items: [
      { title: 'Afternoon tea supply agreement', sub: 'Contract', on: false },
      { title: 'Allergen information sheet', sub: 'Document', on: false },
      { title: 'Price list 2027', sub: 'Document', on: false }
    ] },
    { t: 'text', text: 'Ten is the most one email can carry.', muted: true },
    { t: 'empty', icon: 'folder-open', title: '', text: 'Nothing in your Documents yet. Fill in a template and it lands there.' }
  ],
  actions: [ { label: 'Attached', style: 'primary', open: 'close' } ]
});

BB.screen('emailOutlookRead', {
  title: 'Re: Your afternoon tea cakes for January',
  actions: [ { icon: 'ellipsis', label: 'What to do with this email', open: 'sheet:emailOutlookMore' } ],
  body: [
    { t: 'rows', items: [ { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'To rajesh@brightbakes.co.uk', value: 'Tue, 09:12' } ] },
    { t: 'article', text: 'Hi Rajesh,\n\nThanks for the reminder. Could we move the January box to Tuesday 5th instead of Saturday 2nd? We are closed over New Year.\n\nThanks,\nMaya\nGreen Leaf Cafe' },
    { t: 'note', tone: 'info', icon: 'image-off', text: 'Pictures in this email are hidden to keep you safe.', action: { label: 'Show pictures', open: 'toast:Show pictures' } },
    { t: 'text', text: '1 more email in this conversation', muted: true },
    { t: 'tiles', cols: 3, items: [
      { icon: 'reply', title: 'Reply', open: 'sheet:emailOutlookReply' },
      { icon: 'reply-all', title: 'Reply all', open: 'sheet:emailOutlookReplyAll' },
      { icon: 'forward', title: 'Forward', open: 'sheet:emailOutlookForward' },
      { icon: 'archive', title: 'Archive', open: 'toast:Archived.' },
      { icon: 'trash-2', title: 'Delete', open: 'sheet:emailOutlookDeleteAsk' }
    ] }
  ]
});

BB.sheet('emailOutlookMore', {
  title: 'What to do with this email',
  body: [
    { t: 'rows', items: [
      { icon: 'flag', title: 'Flag', open: 'close+toast:Flag' },
      { icon: 'mail-warning', title: 'Mark unread', open: 'close+toast:Mark unread' }
    ] }
  ]
});

BB.sheet('emailOutlookDeleteAsk', {
  title: 'Delete this email?',
  text: 'It moves to Deleted Items in your Outlook. You can undo it straight after.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+toast:Moved to Deleted Items.' },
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
    ] },
    { t: 'empty', icon: 'users', title: '', text: 'Nobody yet. Everyone you write to will be listed here, with where their address came from.' }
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
    { t: 'chips', items: ['My city', 'My country', 'Anywhere'], sel: 0 },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'Country', value: 'United Kingdom' },
    { t: 'text', text: '4. How do they buy?' },
    { t: 'chips', items: ['Face to face', 'Online', 'Both'], sel: 2 },
    { t: 'field', label: '5. Your price (optional)', kind: 'money', value: '£180 a month', placeholder: 'Rs 12 per bottle' },
    { t: 'button', label: 'Find 5 customers', style: 'primary', icon: 'globe-lock', open: 'toast:Searching the web for businesses that buy this' },
    { t: 'section', title: '2 customers found' },
    { t: 'text', text: '2 found, after 6 searches and 14 pages read.', muted: true },
    { t: 'note', tone: 'info', icon: 'info', text: 'These are the details each business publishes on the page I linked. Check them before you write, and give people a way to say no thanks.' },
    { t: 'card', title: 'Camden Works Co-working', text: 'Runs Friday team teas for its members and orders cakes in.\n\nFront desk\nhello@camdenworks.example\n020 7946 0550\nCamden, London',
      buttons: [
        { label: 'Source page', style: 'quiet', icon: 'external-link', open: 'toast:Opens the source page in the browser' },
        { label: 'Their website', style: 'quiet', icon: 'globe', open: 'toast:Opens their website in the browser' },
        { label: 'Save to leads', style: 'secondary', icon: 'user-plus', open: 'toast:Saved to leads' }
      ] },
    { t: 'card', title: 'Primrose Events', text: 'Plans weddings and lists dessert tables among its services.\n\nNo email published\n020 7946 0871\nPrimrose Hill, London',
      buttons: [
        { label: 'Source page', style: 'quiet', icon: 'external-link', open: 'toast:Opens the source page in the browser' },
        { label: 'Saved to leads', style: 'secondary', icon: 'check', open: 'toast:Saved to leads' }
      ] },
    { t: 'button', label: 'Find 5 more', style: 'secondary', icon: 'plus', open: 'toast:Searching the web for businesses that buy this' }
  ]
});

/* ===================================================================== */
/* PARTNER TOOLS (partners/partner_tools_screen.dart)                     */
/* ===================================================================== */

BB.screen('partnerTools', {
  title: 'More tools from our partners',
  body: [
    { t: 'intro', text: 'For signing documents, an online shop, expenses and meetings. Each one opens on its own site and is not connected to CAI.' },
    { t: 'card', icon: 'signature', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'SIGNING\n\nSend a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.', open: 'toast:Opens Signable in the browser' },
    { t: 'card', icon: 'signature', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'SIGNING\n\nSend a document to be signed online, and keep the signed copy.', open: 'toast:Opens Zoho Sign in the browser' },
    { t: 'card', icon: 'store', title: 'Shopify', badge: { label: 'Our partner', tone: 'info' }, text: 'ONLINE SHOP\n\nBuild an online shop to sell your products, with a cart and a way to be paid. BossBuddy does not build shops, so this is the way to get one.', open: 'toast:Opens Shopify in the browser' },
    { t: 'card', icon: 'receipt', title: 'Zoho Expense', badge: { label: 'Our partner', tone: 'info' }, text: 'EXPENSES\n\nKeep receipts, write up what you spent and claim it back, from your phone or your desk.', open: 'toast:Opens Zoho Expense in the browser' },
    { t: 'card', icon: 'video', title: 'Zoho Meeting', badge: { label: 'Our partner', tone: 'info' }, text: 'MEETINGS\n\nHold online meetings and webinars, and send the link with your invite.', open: 'toast:Opens Zoho Meeting in the browser' },
    { t: 'card', icon: 'layout-grid', title: 'Zoho', badge: { label: 'Our partner', tone: 'info' }, text: 'BUSINESS APPS\n\nA suite of business apps from one company, so a team can pick the ones it needs.', open: 'toast:Opens Zoho in the browser' },
    { t: 'text', text: 'These are BossBuddy partners. We may earn a fee if you sign up, at no extra cost to you.', muted: true }
  ]
});

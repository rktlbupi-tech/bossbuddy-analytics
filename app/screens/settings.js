/* settings: copied from APP lib/features/more (more_screen_v2.dart and what it opens), appearance, notifications, badges, knowledge, chat, voice, auth (sign out), email/sending_screen.dart + calendar/video_meetings_screen.dart (opened from Settings), shell/header_search.dart, shell/get_app_sheet.dart on 22 Dec 2026 */

/* ===================================================================== */
/* SETTINGS TAB (MoreScreenV2)                                            */
/* ===================================================================== */

BB.screen('settings', {
  title: 'Settings',
  large: true,
  body: [
    { t: 'rows', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'rajesh@brightbakes.co.uk', icon: 'pencil', chevron: true, open: 'screen:settingsProfile' }
    ] },
    { t: 'rows', title: 'Your account', items: [
      { icon: 'loader-circle', title: 'AI Activity', sub: '38% used · starts again on 1 Jan 2027', chevron: true, open: 'screen:usage' },
      { icon: 'credit-card', title: 'Your plan', sub: 'You\'re on PRO plan', chevron: true, open: 'screen:plan' },
      { icon: 'user-plus', title: 'Invite a founder', sub: 'Your own link to send to a founder you know.', chevron: true, open: 'screen:settingsInvite' },
      { icon: 'users', title: 'Team', sub: 'Invite the people you work with, and choose what each of them can do.', chevron: true, open: 'screen:team' },
      { icon: 'bell', title: 'Updates', sub: 'When I look over your business and leave you a note.', chevron: true, open: 'screen:settingsUpdates' },
      { icon: 'mail', title: 'Email', sub: 'Where your emails go out from, and your Outlook.', chevron: true, open: 'screen:settingsEmail' },
      { icon: 'video', title: 'Video meetings', sub: 'Zoom or Google Meet links', chevron: true, open: 'screen:calendarVideo' },
      { icon: 'brain', title: 'What I remember', sub: 'I use these to help you without asking twice.', chevron: true, open: 'screen:settingsMemory' }
    ] },
    { t: 'section', title: 'This app' },
    { t: 'text', text: 'Appearance' },
    { t: 'segmented', items: ['Follow your device', 'Light', 'Dark'], sel: 0 },
    { t: 'rows', items: [
      { icon: 'newspaper', title: 'The small print', sub: 'Privacy and our terms, written to be read.', chevron: true, open: 'screen:settingsLegal' }
    ] },
    { t: 'rows', title: 'Signing out', items: [
      { icon: 'log-out', title: 'Logout', sub: 'Only on this phone', chevron: true, open: 'sheet:settingsSignOut' },
      { icon: 'monitor-smartphone', title: 'Sign out everywhere', sub: 'Every phone and computer, this one too', chevron: true, open: 'sheet:settingsSignOutEverywhere' }
    ] },
    { t: 'text', text: 'DANGER ZONE', muted: true },
    { t: 'card', title: 'Delete account', text: 'Erases the business and everything in it after 30 days.',
      buttons: [ { label: 'Delete', style: 'danger', open: 'screen:settingsDeleteReason' } ] }
  ]
});

BB.sheet('settingsSignOut', {
  title: 'Sign out of BossBuddy?',
  text: 'Everything is saved. You can sign back in with a six-digit code whenever you like.',
  actions: [
    { label: 'Not now', style: 'quiet', open: 'close' },
    { label: 'Yes, sign me out', style: 'primary', open: 'close+toast:Signed out' }
  ]
});

BB.sheet('settingsSignOutEverywhere', {
  title: 'Sign out everywhere',
  text: 'Sign out on every phone and computer, this one too?',
  actions: [
    { label: 'Keep me signed in', style: 'quiet', open: 'close' },
    { label: 'Sign out everywhere', style: 'danger', open: 'close+toast:Signed out everywhere' }
  ]
});

/* ---------------- Appearance (appearance/appearance_screen.dart) ----------------
   Only the old Settings (more_screen.dart) opens this page. Settings v2, the search
   and the chat never link to it, so it is reachable by URL only. */

BB.screen('settingsAppearance', {
  title: 'Appearance',
  body: [
    { t: 'intro', text: 'Light or dark, or whatever your phone is set to.' },
    { t: 'segmented', items: ['Follow your device', 'Light', 'Dark'], sel: 0, bodies: [
      [ { t: 'rows', items: [
        { title: 'Follow your device', sub: 'BossBuddy turns dark when your phone does, and light again when it does.', icon: 'check' },
        { title: 'Light', sub: 'Always light, whatever your phone is set to.' },
        { title: 'Dark', sub: 'Always dark, whatever your phone is set to.' }
      ] } ],
      [ { t: 'rows', items: [
        { title: 'Follow your device', sub: 'BossBuddy turns dark when your phone does, and light again when it does.' },
        { title: 'Light', sub: 'Always light, whatever your phone is set to.', icon: 'check' },
        { title: 'Dark', sub: 'Always dark, whatever your phone is set to.' }
      ] } ],
      [ { t: 'rows', items: [
        { title: 'Follow your device', sub: 'BossBuddy turns dark when your phone does, and light again when it does.' },
        { title: 'Light', sub: 'Always light, whatever your phone is set to.' },
        { title: 'Dark', sub: 'Always dark, whatever your phone is set to.', icon: 'check' }
      ] } ]
    ] },
    { t: 'text', text: 'This is remembered on this phone only. It does not follow you to another device or to the website.' }
  ]
});

/* ---------------- Profile ---------------- */

BB.screen('settingsProfile', {
  title: 'Your profile',
  body: [
    { t: 'card', title: 'Rajesh Kumar', text: 'rajesh@brightbakes.co.uk',
      rows: [ { avatar: 'RK', title: 'Edit your photo', icon: 'pencil', chevron: true, open: 'sheet:settingsPhoto' } ] },
    { t: 'section', title: 'Badges  ·  3 of 15', action: { label: 'View all', open: 'screen:settingsBadges' } },
    { t: 'tiles', cols: 3, items: [
      { icon: 'award', title: 'Rookie', text: 'Growth · Level 1', open: 'sheet:settingsBadgeRookie' },
      { icon: 'award', title: 'Hustler', text: 'Growth · Level 2', open: 'sheet:settingsBadgeHustler' },
      { icon: 'award', title: 'Community Explorer', text: 'Community · Level 1', open: 'sheet:settingsBadgeExplorer' }
    ] },
    { t: 'rows', title: 'You', items: [
      { icon: 'user', title: 'Name', value: 'Rajesh Kumar', chevron: true, open: 'sheet:settingsName' },
      { icon: 'phone', title: 'Mobile', value: '+44 7700 900123', chevron: true, open: 'sheet:settingsMobile' },
      { icon: 'mail', title: 'Sign-in email', value: 'rajesh@brightbakes.co.uk', badge: { label: 'Locked', tone: 'neutral' } }
    ] },
    { t: 'rows', title: 'How I talk to you', items: [
      { icon: 'text', title: 'Answers', value: 'Short and simple', chevron: true, open: 'sheet:settingsAnswers' },
      { icon: 'languages', title: 'Language', value: 'Whatever I write in', chevron: true, open: 'sheet:settingsLanguage' },
      { icon: 'list-checks', title: 'Help me most with', value: '3 picked', chevron: true, open: 'sheet:settingsHelp' },
      { icon: 'speech', title: 'CAI\'s voice', value: 'Female voice', chevron: true, open: 'sheet:settingsVoice' },
      { icon: 'clock', title: 'Working hours', value: 'Mon–Fri · 9:00 AM – 5:30 PM', chevron: true, open: 'sheet:settingsHours' }
    ] }
  ]
});

BB.sheet('settingsPhoto', {
  title: 'Your photo',
  text: 'It appears beside your name. I shrink it before it is sent, so a big photo is fine.',
  body: [
    { t: 'button', label: 'Take a photo', icon: 'camera', style: 'secondary', open: 'close+screen:settingsPhotoCrop' },
    { t: 'button', label: 'Choose an existing photo', icon: 'images', style: 'secondary', open: 'close+screen:settingsPhotoCrop' },
    { t: 'button', label: 'Remove photo', icon: 'trash-2', style: 'danger', open: 'close+toast:Photo removed' }
  ]
});

BB.screen('settingsPhotoCrop', {
  title: 'Move and scale',
  body: [
    { t: 'empty', icon: 'circle-user-round', title: 'Move and scale' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Done', style: 'primary', open: 'back' }
  ]
});

BB.sheet('settingsName', {
  title: 'Your name',
  body: [
    { t: 'field', label: 'Your name', value: 'Rajesh Kumar', hint: 'What I call you.' }
  ],
  actions: [ { label: 'Save changes', style: 'primary', open: 'close+toast:Saved. I\'ll use this from your next message.' } ]
});

BB.sheet('settingsMobile', {
  title: 'Mobile number',
  text: 'So our team can reach you quickly if something needs you. You still sign in with your email.',
  body: [
    { t: 'field', label: 'Mobile number', kind: 'phone', value: '+44 7700 900123', placeholder: '+44 7700 900123' },
    { t: 'note', tone: 'warning', text: 'Not verified' },
    { t: 'fold', title: 'Verify it', body: [
      { t: 'text', text: 'Type the 6-digit code I texted to +44 7700 900123.' },
      { t: 'field', label: 'Code', placeholder: '______' },
      { t: 'button', label: 'Check the code', style: 'primary', open: 'toast:Verified' }
    ] }
  ],
  actions: [ { label: 'Save changes', style: 'primary', open: 'close+toast:Saved. I\'ll use this from your next message.' } ]
});

BB.sheet('settingsAnswers', {
  title: 'How long should my answers be?',
  text: 'So my answers suit how much you know and how much you want to read.',
  body: [
    { t: 'rows', items: [
      { title: 'Short and simple', sub: 'Two lines wherever I can.', badge: { label: 'On', tone: 'brand' }, open: 'close' },
      { title: 'A bit more detail', sub: 'I\'ll explain why when it helps.', open: 'close' }
    ] }
  ]
});

BB.sheet('settingsLanguage', {
  title: 'Which language should I answer in?',
  text: 'So my answers suit how much you know and how much you want to read.',
  body: [
    { t: 'rows', items: [
      { title: 'Whatever I write in', sub: 'English, Hinglish or Hindi: I\'ll answer in the same one.', badge: { label: 'On', tone: 'brand' }, open: 'close' },
      { title: 'English', sub: 'Always British English.', open: 'close' },
      { title: 'Hinglish', sub: 'Hindi in English letters, jaise WhatsApp pe.', open: 'close' },
      { title: 'हिन्दी', sub: 'हमेशा हिन्दी में।', open: 'close' }
    ] }
  ]
});

BB.sheet('settingsHelp', {
  title: 'What you\'d like help with most',
  text: 'Tick as many as you like. I\'ll lean my suggestions that way.',
  body: [
    { t: 'checks', items: [
      { title: 'Finding customers', on: true },
      { title: 'Getting paid', on: true },
      { title: 'Staying legal and on time', on: false },
      { title: 'Marketing and posts', on: true },
      { title: 'Saving time on admin', on: false },
      { title: 'My website', on: false }
    ] }
  ]
});

BB.sheet('settingsVoice', {
  title: 'CAI\'s voice',
  text: 'Who you talk to in the chat and in Talk. The same CAI either way.',
  body: [
    { t: 'text', text: 'Which voice would you like?' },
    { t: 'segmented', items: ['Female voice', 'Male voice'], sel: 0, bodies: [
      [ { t: 'card', icon: 'user-round', title: 'Female voice', badge: { label: 'On', tone: 'brand' },
          buttons: [ { label: 'Hear me', icon: 'play', style: 'secondary', open: 'toast:Pause' } ] },
        { t: 'card', icon: 'user-round', title: 'Male voice',
          buttons: [ { label: 'Hear me', icon: 'play', style: 'secondary', open: 'toast:Pause' } ] } ],
      [ { t: 'card', icon: 'user-round', title: 'Female voice',
          buttons: [ { label: 'Hear me', icon: 'play', style: 'secondary', open: 'toast:Pause' } ] },
        { t: 'card', icon: 'user-round', title: 'Male voice', badge: { label: 'On', tone: 'brand' },
          buttons: [ { label: 'Hear me', icon: 'play', style: 'secondary', open: 'toast:Pause' } ] } ]
    ] },
    { t: 'text', text: 'It changes straight away, in the chat and in Talk.', muted: true }
  ]
});

BB.sheet('settingsHours', {
  title: 'Working hours',
  text: 'When Find a time suggests meetings with you. Your calendar still takes anything at any hour.',
  body: [
    { t: 'text', text: 'The days you work' },
    { t: 'checks', items: [
      { title: 'Mon', on: true }, { title: 'Tue', on: true }, { title: 'Wed', on: true },
      { title: 'Thu', on: true }, { title: 'Fri', on: true }, { title: 'Sat', on: false }, { title: 'Sun', on: false }
    ] },
    { t: 'field', label: 'From', kind: 'select', value: '9:00 AM' },
    { t: 'field', label: 'Until', kind: 'select', value: '5:30 PM' },
    { t: 'text', text: 'In your own calendar\'s time zone (Europe/London).', muted: true }
  ],
  actions: [ { label: 'Save working hours', style: 'primary', open: 'toast:Saved. Find a time now suggests inside these hours.' } ]
});

/* ---------------- Badges ---------------- */

BB.screen('settingsBadges', {
  title: 'Badges',
  body: [
    { t: 'card', icon: 'award', tone: 'brand', value: '3/15', title: '3 of 15 badges earned',
      text: 'Next up: Rockstar, Connector, Community Regular' },
    { t: 'section', title: 'Growth' },
    { t: 'text', text: 'For building your business  ·  2 of 5', muted: true },
    { t: 'tiles', cols: 3, items: [
      { icon: 'award', title: 'Rookie', text: 'Earned', open: 'sheet:settingsBadgeRookie' },
      { icon: 'award', title: 'Hustler', text: 'Earned', open: 'sheet:settingsBadgeHustler' },
      { icon: 'award', title: 'Rockstar', text: '2 of 6 steps', open: 'sheet:settingsBadgeRockstar' },
      { icon: 'award', title: 'Trailblazer', text: 'Not yet', open: 'sheet:settingsBadgeTrailblazer' },
      { icon: 'award', title: 'Visionary', text: 'Not yet', open: 'sheet:settingsBadgeVisionary' }
    ] },
    { t: 'section', title: 'Influence' },
    { t: 'text', text: 'For bringing other founders in  ·  0 of 5', muted: true },
    { t: 'text', text: 'No qualified referrals yet. A founder counts once they sign up through your link and finish setting up.' },
    { t: 'tiles', cols: 3, items: [
      { icon: 'award', title: 'Connector', text: '0 of 1', open: 'sheet:settingsBadgeConnector' },
      { icon: 'award', title: 'Hustler', text: '0 of 3', open: 'sheet:settingsBadgeInfluence2' },
      { icon: 'award', title: 'Influencer', text: '0 of 5', open: 'sheet:settingsBadgeInfluence3' },
      { icon: 'award', title: 'Ambassador', text: '0 of 10', open: 'sheet:settingsBadgeInfluence4' },
      { icon: 'award', title: 'Legend', text: '0 of 25', open: 'sheet:settingsBadgeInfluence5' }
    ] },
    { t: 'section', title: 'Community' },
    { t: 'text', text: 'For taking part in Community  ·  1 of 5', muted: true },
    { t: 'tiles', cols: 3, items: [
      { icon: 'award', title: 'Community Explorer', text: 'Earned', open: 'sheet:settingsBadgeExplorer' },
      { icon: 'award', title: 'Community Regular', text: '3 of 7 steps', open: 'sheet:settingsBadgeRegular' },
      { icon: 'award', title: 'Community Contributor', text: 'Not yet', open: 'sheet:settingsBadgeContributor' },
      { icon: 'award', title: 'Community Champion', text: 'Not yet', open: 'sheet:settingsBadgeChampion' },
      { icon: 'award', title: 'Community Icon', text: 'Not yet', open: 'sheet:settingsBadgeIcon' }
    ] }
  ]
});

BB.sheet('settingsBadgeRookie', {
  title: 'Rookie',
  text: 'GROWTH · LEVEL 1  ·  Earned',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Confirm your location and registration status in Company details.', on: true },
      { title: 'Add your business name and idea.', on: true },
      { title: 'Pick a web address.', on: true },
      { title: 'Create or upload your logo.', on: true }
    ] }
  ]
});

BB.sheet('settingsBadgeHustler', {
  title: 'Hustler',
  text: 'GROWTH · LEVEL 2  ·  Earned',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Build your website with the free Launch design.', on: true },
      { title: 'Complete your profile and add a photo.', on: true },
      { title: 'Create 1 post and a weekly plan in Social media.', on: true },
      { title: 'Add your first customer in Manage customers.', on: true },
      { title: 'Open BossBuddy 7 days in a row.', on: true }
    ] }
  ]
});

BB.sheet('settingsBadgeRockstar', {
  title: 'Rockstar',
  text: 'GROWTH · LEVEL 3  ·  2 of 6 steps done.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Open BossBuddy 15 days in a row. (11 of 15)', on: false },
      { title: 'Add 5 customers and note their interests. (3 of 5)', on: false },
      { title: 'Use the Pricing calculator in Knowledge Hub for 3 items or services.', on: true },
      { title: 'Save itemised quotes for 2 customers at those prices in Documents.', on: false },
      { title: 'Post on 4 different days.', on: true },
      { title: 'Mark each post as done in Social media.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeTrailblazer', {
  title: 'Trailblazer',
  text: 'GROWTH · LEVEL 4  ·  Still to unlock.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Open BossBuddy 21 days in a row.', on: false },
      { title: 'Grow your list to 10 customers.', on: false },
      { title: 'Use the Quotation template for 4 different customers.', on: false },
      { title: 'Set a follow-up reminder in Calendar before each quote expires.', on: false },
      { title: 'Raise invoices with due dates for 2 confirmed orders.', on: false },
      { title: 'Mark posts as done on 2 days a week for 3 weeks in a row.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeVisionary', {
  title: 'Visionary',
  text: 'GROWTH · LEVEL 5  ·  Still to unlock.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Open BossBuddy 30 days in a row.', on: false },
      { title: 'Grow your list to 15 customers.', on: false },
      { title: 'Log dates and outcomes in customer notes.', on: false },
      { title: 'Invoice 5 customers who accepted your quotes.', on: false },
      { title: 'Check your break-even point in Knowledge Hub.', on: false },
      { title: 'Set a monthly sales target in Financial forecast and budget.', on: false },
      { title: 'Mark posts as done on 3 days a week for 4 weeks in a row.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeConnector', {
  title: 'Connector',
  text: 'INFLUENCE · LEVEL 1  ·  0 of 1 qualified referrals so far.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Get 1 qualified referral: a founder who signs up through your invite link and finishes setting up.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeInfluence2', {
  title: 'Hustler',
  text: 'INFLUENCE · LEVEL 2  ·  0 of 3 qualified referrals so far.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Get 3 qualified referrals: founders who sign up through your invite link and finish setting up.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeInfluence3', {
  title: 'Influencer',
  text: 'INFLUENCE · LEVEL 3  ·  0 of 5 qualified referrals so far.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Get 5 qualified referrals: founders who sign up through your invite link and finish setting up.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeInfluence4', {
  title: 'Ambassador',
  text: 'INFLUENCE · LEVEL 4  ·  0 of 10 qualified referrals so far.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Get 10 qualified referrals: founders who sign up through your invite link and finish setting up.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeInfluence5', {
  title: 'Legend',
  text: 'INFLUENCE · LEVEL 5  ·  0 of 25 qualified referrals so far.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Get 25 qualified referrals: founders who sign up through your invite link and finish setting up.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeContributor', {
  title: 'Community Contributor',
  text: 'COMMUNITY · LEVEL 3  ·  Still to unlock.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Like 30 posts.', on: false },
      { title: 'Comment on 10 posts.', on: false },
      { title: 'Share 5 posts.', on: false },
      { title: 'Repost 3 posts.', on: false },
      { title: 'Follow 10 members.', on: false },
      { title: 'Connect with 5 members.', on: false },
      { title: 'Message 4 members.', on: false },
      { title: 'Sign up for 1 event.', on: false },
      { title: 'Participate on 15 different days.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeChampion', {
  title: 'Community Champion',
  text: 'COMMUNITY · LEVEL 4  ·  Still to unlock.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Like 50 posts.', on: false },
      { title: 'Comment on 20 posts.', on: false },
      { title: 'Share 10 posts.', on: false },
      { title: 'Repost 5 posts.', on: false },
      { title: 'Publish 3 original posts.', on: false },
      { title: 'Follow 15 members.', on: false },
      { title: 'Connect with 10 members.', on: false },
      { title: 'Message 7 members.', on: false },
      { title: 'Sign up for 2 events.', on: false },
      { title: 'Participate on 21 different days.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeIcon', {
  title: 'Community Icon',
  text: 'COMMUNITY · LEVEL 5  ·  Still to unlock.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Like 100 posts.', on: false },
      { title: 'Comment on 40 posts.', on: false },
      { title: 'Share 20 posts.', on: false },
      { title: 'Repost 10 posts.', on: false },
      { title: 'Publish 5 original posts.', on: false },
      { title: 'Follow 25 members.', on: false },
      { title: 'Connect with 15 members.', on: false },
      { title: 'Message 10 members.', on: false },
      { title: 'Sign up for 3 events.', on: false },
      { title: 'Participate on 30 different days.', on: false }
    ] }
  ]
});

BB.sheet('settingsBadgeExplorer', {
  title: 'Community Explorer',
  text: 'COMMUNITY · LEVEL 1  ·  Earned',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Like 5 posts. (5 of 5)', on: true },
      { title: 'Comment on 2 posts. (2 of 2)', on: true },
      { title: 'Follow 3 members. (3 of 3)', on: true },
      { title: 'Connect with 1 member. (1 of 1)', on: true },
      { title: 'Send your first message. (1 of 1)', on: true }
    ] }
  ]
});

BB.sheet('settingsBadgeRegular', {
  title: 'Community Regular',
  text: 'COMMUNITY · LEVEL 2  ·  3 of 7 steps done.',
  body: [
    { t: 'section', title: 'What to do' },
    { t: 'checks', items: [
      { title: 'Like 15 posts. (15 of 15)', on: true },
      { title: 'Comment on 5 posts. (5 of 5)', on: true },
      { title: 'Share 2 posts. (0 of 2)', on: false },
      { title: 'Follow 5 members. (5 of 5)', on: true },
      { title: 'Connect with 3 members. (1 of 3)', on: false },
      { title: 'Message 2 members. (1 of 2)', on: false },
      { title: 'Participate on 7 different days. (4 of 7)', on: false }
    ] }
  ]
});

/* ---------------- Updates ---------------- */

BB.screen('settingsUpdates', {
  title: 'Updates',
  body: [
    { t: 'intro', text: 'When I look over your business and leave you a note.' },
    { t: 'card', icon: 'bell', tone: 'brand', title: 'Daily updates', text: '9 AM – 10 AM and 5 PM – 6 PM',
      badge: { label: 'Change', tone: 'brand' }, open: 'sheet:settingsCheckIn',
      rows: [ { icon: 'clock', title: 'Next note: today, 5 PM' } ] },
    { t: 'rows', items: [
      { icon: 'smartphone', title: 'Tell me on my phone when my morning note is ready', toggle: true, on: true }
    ] },
    { t: 'section', title: 'See today\'s note now' },
    { t: 'text', text: 'Shows the note I would leave if I looked right now. Nothing is saved, and it doesn\'t use up a real update.' },
    { t: 'fold', title: 'Show me', body: [
      { t: 'card', rows: [ { title: 'Not a check-in time right now · 11:40 AM' } ],
        text: 'Patel Homes still owes £420 on INV-0001, now 9 days late. Green Leaf Cafe opened your quote yesterday but has not replied.' },
      { t: 'text', text: 'I would also get this ready for your yes:' },
      { t: 'text', text: 'A polite reminder to Patel Homes for INV-0001' },
      { t: 'text', text: 'A follow-up email to Green Leaf Cafe' },
      { t: 'text', text: 'None of it has been written yet. This is only a look ahead.', muted: true }
    ] },
    { t: 'section', title: 'Emails you get' },
    { t: 'text', text: 'Choose what BossBuddy sends you. You can change this any time.' },
    { t: 'rows', items: [
      { icon: 'shield-check', title: 'Account and security', sub: 'You\'ll always get these, as they\'re about your account.', value: 'Always' },
      { icon: 'key', title: 'Sign-in codes', sub: 'You\'ll always get these, as they\'re about your account.', value: 'Always' },
      { icon: 'sunset', title: 'Morning briefs', toggle: true, on: true },
      { icon: 'chart-bar', title: 'Check-in notes', toggle: true, on: true },
      { icon: 'file-text', title: 'Reports', toggle: true, on: true },
      { icon: 'bell', title: 'Reminders', toggle: true, on: true },
      { icon: 'calendar', title: 'Deadlines', toggle: true, on: true }
    ] },
    { t: 'section', title: 'App notifications' },
    { t: 'text', text: 'Tips and reminders on your phone, from the app.' },
    { t: 'rows', items: [
      { icon: 'smartphone', title: 'Tips and reminders on your phone', sub: 'BossBuddy sends at most one a day, never at night.', toggle: true, on: true }
    ] },
    { t: 'button', label: 'Open phone settings', icon: 'settings', style: 'link', open: 'toast:Opens your phone\'s settings' }
  ]
});

BB.sheet('settingsCheckIn', {
  title: 'When may I send you an update?',
  text: 'Pick up to four hours in your day. I only speak up on my own inside them, and never outside them.',
  body: [
    { t: 'text', text: 'Europe/London · it is 11:40 AM for you now', muted: true },
    { t: 'field', label: 'From', kind: 'select', value: '9 AM' },
    { t: 'field', label: 'To', kind: 'select', value: '10 AM' },
    { t: 'button', label: 'Remove this time', icon: 'x', style: 'quiet', open: 'toast:Remove this time' },
    { t: 'field', label: 'From', kind: 'select', value: '5 PM' },
    { t: 'field', label: 'To', kind: 'select', value: '6 PM' },
    { t: 'button', label: 'Remove this time', icon: 'x', style: 'quiet', open: 'toast:Remove this time' },
    { t: 'fold', title: 'Add another time', body: [
      { t: 'field', label: 'From', kind: 'select', value: '6 PM' },
      { t: 'field', label: 'To', kind: 'select', value: '7 PM' }
    ] }
  ],
  actions: [ { label: 'Save these times', style: 'primary', open: 'close' } ]
});

/* ---------------- Email settings (email/sending_screen.dart, phone) ---------------- */

BB.screen('settingsEmail', {
  title: 'Email settings',
  body: [
    { t: 'intro', text: 'Choose how your emails go out. You can change it any time.' },
    { t: 'section', title: 'Primary email' },
    { t: 'text', text: 'Everything BossBuddy sends for you goes out this way. When your Outlook is connected, it\'s your Outlook.' },
    { t: 'text', text: 'Three ways. The first one that is ready is used.', muted: true },
    { t: 'rows', items: [
      { icon: 'mail', title: 'Your Outlook', sub: 'Send from your own mailbox and read your inbox here.', chevron: true, open: 'toast:Opens Outlook in the browser' },
      { icon: 'at-sign', title: 'Your own address', sub: 'Add an address you own. We check it is yours first.' },
      { icon: 'mail', title: 'BossBuddy', sub: 'From hello@brightbakes.bossbuddy.app, with your company name on it.', badge: { label: 'In use', tone: 'success' } }
    ] },
    { t: 'button', label: 'Connect Outlook', style: 'secondary', open: 'toast:Opens Outlook in the browser' },
    { t: 'button', label: 'Add an address', icon: 'plus', style: 'link', open: 'sheet:settingsEmailAdd' },
    { t: 'rows', items: [
      { icon: 'users', title: 'People you have emailed', sub: 'Last emailed 19 Dec 2026', chevron: true, open: 'screen:settingsEmailPeople' },
      { icon: 'pen-line', title: 'Email signature', chevron: true, open: 'screen:settingsEmailSignature' },
      { icon: 'ban', title: 'People who will not be written to', chevron: true, open: 'screen:settingsEmailStopped' }
    ] }
  ]
});

BB.sheet('settingsEmailAdd', {
  title: 'Your own address',
  body: [
    { t: 'segmented', items: ['An address', 'A whole domain'], sel: 0 },
    { t: 'field', label: 'Your email address', kind: 'email', placeholder: 'priya@brightclean.co.uk' },
    { t: 'text', text: 'An address gets a confirmation email from Amazon, our sending service. A whole domain gets three records to publish, and then everything from that domain is signed as you.', muted: true }
  ],
  actions: [ { label: 'Add', style: 'primary', open: 'close+toast:Added' } ]
});

BB.screen('settingsEmailPeople', {
  title: 'People you have emailed',
  body: [
    { t: 'rows', items: [
      { avatar: 'PH', title: 'Patel Homes', sub: '4 emails · Last emailed 19 Dec 2026' },
      { avatar: 'GL', title: 'Green Leaf Cafe', sub: '3 emails · Last emailed 18 Dec 2026' },
      { avatar: 'OC', title: 'Oak & Co', sub: '1 email · Last emailed 2 Dec 2026' }
    ] }
  ]
});

BB.screen('settingsEmailSignature', {
  title: 'Email signature',
  body: [
    { t: 'intro', text: 'Every email from your business ends with this: the ones you write and the ones CAI sends for you.' },
    { t: 'rows', items: [
      { title: 'Add my signature to emails', sub: 'Under every email. On CAI\'s, she signs as herself, on your behalf.', toggle: true, on: true }
    ] },
    { t: 'field', label: 'Your name', value: 'Rajesh Kumar' },
    { t: 'field', label: 'Your role (optional)', value: 'Founder', placeholder: 'Founder' },
    { t: 'field', label: 'Mobile (optional)', kind: 'phone', value: '+44 7700 900123', hint: 'Your own number.' },
    { t: 'field', label: 'Website (optional)', value: 'brightbakes.co.uk' },
    { t: 'field', label: 'Booking link (optional)', hint: 'Adds a Book a call button.' },
    { t: 'rows', items: [ { title: 'Show my logo', toggle: true, on: true } ] },
    { t: 'section', title: 'How it looks' },
    { t: 'card', title: 'Rajesh Kumar', text: 'Founder, Bright Bakes Ltd\n+44 7700 900123 · brightbakes.co.uk' }
  ],
  footer: [ { label: 'Save signature', style: 'primary', open: 'toast:Saved.' } ]
});

BB.screen('settingsEmailStopped', {
  title: 'People who will not be written to',
  body: [
    { t: 'empty', icon: 'ban', title: 'People who will not be written to', text: 'Nobody has asked you to stop. If somebody does, they land here and I will not write to them again.' },
    { t: 'field', label: 'Never write to this address', kind: 'email', placeholder: 'someone@example.com' },
    { t: 'button', label: 'Add', style: 'secondary', open: 'toast:Added' }
  ]
});

/* ---------------- Video meetings (calendar/video_meetings_screen.dart) ---------------- */

BB.screen('settingsVideo', {
  title: 'Video meetings',
  body: [
    { t: 'intro', text: 'Zoom or Google Meet for the links on your meetings.' },
    { t: 'text', text: 'LINKS ON YOUR MEETINGS', muted: true },
    { t: 'card', title: 'Your meetings get Zoom links', text: 'CAI adds one to every new meeting, booking and invite. Connect both apps to choose between them.' },
    { t: 'rows', title: 'YOUR VIDEO APPS', items: [
      { icon: 'video', title: 'Zoom', sub: 'Connected', badge: { label: 'Manage', tone: 'neutral' }, chevron: true, open: 'screen:integration' },
      { icon: 'video', title: 'Google Meet', sub: 'Needs Google Calendar', badge: { label: 'Connect', tone: 'brand' }, chevron: true, open: 'toast:Opens Google in the browser' }
    ] },
    { t: 'note', tone: 'info', icon: 'info', text: 'Google Meet uses your Google Calendar. Connect it to make Meet links.' },
    { t: 'rows', items: [ { icon: 'layout-grid', title: 'See all apps', chevron: true, open: 'screen:integration' } ] }
  ]
});

/* ---------------- What I remember ---------------- */

BB.screen('settingsMemory', {
  title: 'What I remember',
  body: [
    { t: 'intro', text: 'I use these to help you without asking twice. Delete any of them here, or say "forget that" in the chat.' },
    { t: 'chips', items: ['All · 5', 'Our chat so far', 'How you like things', 'Something you decided', 'Something I learnt'], sel: 0, bodies: [
      [
        { t: 'card', title: 'Our chat so far', text: 'Rajesh runs Bright Bakes Ltd in London, selling afternoon tea cakes on a monthly plan. We chased INV-0001 with Patel Homes and drafted a quote for Green Leaf Cafe.', badge: { label: 'Updated today', tone: 'brand' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] },
        { t: 'card', title: 'How you like things', text: 'Keep emails to customers short and friendly, signed with your first name.', badge: { label: 'Learnt today', tone: 'warning' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] },
        { t: 'card', title: 'Something you decided', text: 'Afternoon tea cakes stay at £180 a month until March.', badge: { label: 'Learnt on 12 Dec 2026', tone: 'success' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] },
        { t: 'card', title: 'Something you decided', text: 'Invoices are due 14 days after they are sent.', badge: { label: 'Learnt on 3 Dec 2026', tone: 'success' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] },
        { t: 'card', title: 'Something I learnt', text: 'Asha Shah is your co-founder and handles the bakery side.', badge: { label: 'Learnt on 28 Nov 2026', tone: 'info' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] }
      ],
      [
        { t: 'card', title: 'Our chat so far', text: 'Rajesh runs Bright Bakes Ltd in London, selling afternoon tea cakes on a monthly plan. We chased INV-0001 with Patel Homes and drafted a quote for Green Leaf Cafe.', badge: { label: 'Updated today', tone: 'brand' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] }
      ],
      [
        { t: 'card', title: 'How you like things', text: 'Keep emails to customers short and friendly, signed with your first name.', badge: { label: 'Learnt today', tone: 'warning' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] }
      ],
      [
        { t: 'card', title: 'Something you decided', text: 'Afternoon tea cakes stay at £180 a month until March.', badge: { label: 'Learnt on 12 Dec 2026', tone: 'success' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] },
        { t: 'card', title: 'Something you decided', text: 'Invoices are due 14 days after they are sent.', badge: { label: 'Learnt on 3 Dec 2026', tone: 'success' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] }
      ],
      [
        { t: 'card', title: 'Something I learnt', text: 'Asha Shah is your co-founder and handles the bakery side.', badge: { label: 'Learnt on 28 Nov 2026', tone: 'info' }, buttons: [ { label: 'Delete', icon: 'trash-2', style: 'quiet', open: 'toast:Forgotten.' } ] }
      ]
    ] },
    { t: 'button', label: 'Forget everything', style: 'danger', open: 'sheet:settingsMemoryForgetAll' }
  ]
});

BB.sheet('settingsMemoryForgetAll', {
  title: 'Forget everything?',
  text: 'I\'ll forget every note here and the summary of our chat. Your chat itself stays. This can\'t be undone.',
  actions: [
    { label: 'Cancel', style: 'quiet', open: 'close' },
    { label: 'Forget everything', style: 'danger', open: 'close+toast:I\'ve forgotten everything.' }
  ]
});

/* ---------------- Invite a founder ---------------- */

BB.screen('settingsInvite', {
  title: 'Invite a founder',
  body: [
    { t: 'intro', text: 'Send your link to a founder you know.' },
    { t: 'field', label: 'Your invite link', value: 'bossbuddy.app/r/rajesh-k7f2' },
    { t: 'button', label: 'Copy your invite link', icon: 'copy', style: 'secondary', open: 'toast:Link copied' },
    { t: 'section', title: 'Pick a message' },
    { t: 'chips', items: ['Simple', 'What it did for me', 'Starting out'], sel: 0, bodies: [
      [ { t: 'card', text: 'I use BossBuddy to set up and run my business. It is free to start: bossbuddy.app/r/rajesh-k7f2' },
        { t: 'inline', label: 'Change the words', value: 'I use BossBuddy to set up and run my business. It is free to start:', kind: 'area', hint: 'Change the words if you like. Your link is added at the end.' } ],
      [ { t: 'card', text: 'BossBuddy helped me get my business going: company, website, invoices and more. Have a look, it is free to start: bossbuddy.app/r/rajesh-k7f2' },
        { t: 'inline', label: 'Change the words', value: 'BossBuddy helped me get my business going: company, website, invoices and more. Have a look, it is free to start:', kind: 'area', hint: 'Change the words if you like. Your link is added at the end.' } ],
      [ { t: 'card', text: 'Thinking of starting a business? This is what I use. Free to start: bossbuddy.app/r/rajesh-k7f2' },
        { t: 'inline', label: 'Change the words', value: 'Thinking of starting a business? This is what I use. Free to start:', kind: 'area', hint: 'Change the words if you like. Your link is added at the end.' } ]
    ] },
    { t: 'text', text: 'Send it by', muted: true },
    { t: 'tiles', cols: 3, items: [
      { icon: 'message-circle', title: 'WhatsApp', open: 'toast:Opens WhatsApp' },
      { icon: 'mail', title: 'Email', open: 'toast:Opens your email app' },
      { icon: 'linkedin', title: 'LinkedIn', open: 'toast:Opens LinkedIn in the browser' },
      { icon: 'qr-code', title: 'QR code', open: 'sheet:settingsInviteQr' },
      { icon: 'ellipsis', title: 'More', open: 'toast:Opens your phone\'s share sheet' }
    ] },
    { t: 'button', label: 'Share the link', icon: 'share', style: 'primary', open: 'toast:Opens your phone\'s share sheet' },
    { t: 'section', title: 'How it is doing' },
    { t: 'text', text: '2 founders have joined through your link.' },
    { t: 'text', text: 'None has finished setting up yet.' }
  ]
});

BB.sheet('settingsInviteQr', {
  title: 'Your QR code',
  body: [
    { t: 'empty', icon: 'qr-code', title: 'QR code of your invite link' },
    { t: 'text', text: 'Anyone can scan this to sign up through your link.' }
  ],
  actions: [ { label: 'Save the picture', style: 'primary', open: 'toast:Opens your phone\'s share sheet' } ]
});

/* ---------------- The small print ---------------- */

BB.screen('settingsLegal', {
  title: 'The small print',
  body: [
    { t: 'intro', text: 'What we do with your information, and the deal between us. Both are written to be read.' },
    { t: 'card', icon: 'shield-check', title: 'Privacy', text: 'What BossBuddy knows about you, where it goes, how long it is kept, and what you can ask us to do with it.',
      buttons: [ { label: 'Read Privacy', icon: 'chevron-right', style: 'link', open: 'screen:settingsPrivacy' } ] },
    { t: 'card', icon: 'file-text', title: 'Terms', text: 'The agreement between you and us. Short on purpose, and it says where the real limits are.',
      buttons: [ { label: 'Read Terms', icon: 'external-link', style: 'link', open: 'toast:Opens Terms in the browser' } ] }
  ]
});

BB.screen('settingsPrivacy', {
  title: 'Privacy',
  body: [
    { t: 'text', text: 'Last updated 1 December 2026', muted: true },
    { t: 'article', title: 'What we collect', text: 'Your name, email and phone, the details of your business you give us, and what you write in the chat.\n\nWe use them to run BossBuddy for you: to draft, remind and keep your records together.' },
    { t: 'article', title: 'What you can ask us', text: 'You can ask for a copy of your data, ask us to correct it, or delete your account at any time from Settings.' }
  ]
});

/* ---------------- Delete account (two pages) ---------------- */

BB.screen('settingsDeleteReason', {
  title: 'Why are you leaving?',
  hub: 'Step 1 of 2',
  body: [
    { t: 'text', text: 'Pick the one that fits best. You can skip this.' },
    { t: 'checks', items: [
      { title: 'It costs too much', on: false },
      { title: 'It is not what I need', on: true },
      { title: 'It is too hard to use', on: false },
      { title: 'It takes too long', on: false },
      { title: 'Something I need is missing', on: false },
      { title: 'I am not ready yet', on: false },
      { title: 'I am worried about privacy', on: false },
      { title: 'Something did not work', on: false },
      { title: 'I am using something else', on: false },
      { title: 'Something else', on: false }
    ] },
    { t: 'field', label: 'Anything you want to add?', kind: 'area', hint: '0/1000' }
  ],
  footer: [
    { label: 'Skip', style: 'quiet', open: 'screen:settingsDeleteConfirm' },
    { label: 'Continue', style: 'primary', open: 'screen:settingsDeleteConfirm' }
  ]
});

BB.screen('settingsDeleteConfirm', {
  title: 'Delete account',
  hub: 'Step 2 of 2',
  body: [
    { t: 'section', title: 'What happens' },
    { t: 'rows', items: [
      { icon: 'log-out', title: 'You and your team are signed out at once.' },
      { icon: 'credit-card', title: 'A plan paid on the website stops.' },
      { icon: 'trash-2', title: 'The business and everything in it is erased after 30 days.' },
      { icon: 'smartphone', title: 'Paying through the App Store? Cancel that plan in Apple subscriptions too.' }
    ] },
    { t: 'text', text: 'Your reason: It is not what I need' },
    { t: 'button', label: 'Change', style: 'link', open: 'back' },
    { t: 'field', label: 'Type DELETE to confirm', placeholder: 'DELETE' }
  ],
  footer: [ { label: 'Delete my account', style: 'danger', open: 'screen:settingsDeleteDone' } ]
});

BB.screen('settingsDeleteDone', {
  title: 'Delete account',
  hub: 'Step 2 of 2',
  body: [
    { t: 'text', text: 'Your account is closed. Bright Bakes Ltd and everything in it will be erased on 21 January 2027.' }
  ],
  footer: [
    { label: 'Open Apple subscriptions', style: 'secondary', open: 'toast:Opens Apple subscriptions' },
    { label: 'Close', style: 'primary', open: 'home' }
  ]
});

/* ===================================================================== */
/* NOTIFICATIONS (the bell)                                               */
/* ===================================================================== */

BB.screen('notifications', {
  title: 'Notifications',
  body: [
      { t: 'text', text: '2 new', muted: true },
      { t: 'rows', title: 'Today', items: [
        { icon: 'mail', title: 'Reminder sent to Patel Homes', sub: 'INV-0001 for £420 is 9 days late. I sent the polite reminder you approved. · 12m ago', badge: { label: 'Open now', tone: 'brand' }, chevron: true, open: 'screen:invoicing' },
        { icon: 'sun', title: 'Your morning note is ready', sub: 'Two things need you today: Patel Homes and the Green Leaf Cafe quote. · 3h ago', badge: { label: 'Open now', tone: 'brand' }, chevron: true, open: 'chat' }
      ] },
      { t: 'rows', title: 'Yesterday', items: [
        { icon: 'file-text', title: 'Quote saved to Documents', sub: 'Quotation for Green Leaf Cafe · 1d ago', chevron: true, open: 'screen:documents' },
        { icon: 'calendar-clock', title: 'Scheduled post went out', sub: 'Your Instagram post about Christmas cake boxes is live. · 1d ago', chevron: true, open: 'screen:automations' }
      ] },
      { t: 'rows', title: 'Earlier', items: [
        { icon: 'file-text', title: 'Your November report is ready', sub: 'Sales, money in and money out for November. · 5d ago', chevron: true, open: 'screen:reports' },
        { icon: 'sparkles', title: 'New in BossBuddy: Find a time', sub: 'CAI now suggests meeting times inside your working hours. · 6d ago', chevron: true, open: 'screen:settingsProfile' }
      ] }
  ]
});

/* ===================================================================== */
/* HEADER SEARCH                                                          */
/* ===================================================================== */

BB.sheet('search', {
  full: true,
  title: 'Search',
  body: [
    { t: 'search', placeholder: 'Search anything across your business…' },
    { t: 'text', text: 'patel', muted: true },
    { t: 'rows', title: 'CUSTOMERS', items: [
      { icon: 'users', title: 'Patel Homes', sub: 'Customer · London', chevron: true, open: 'close+screen:customers' }
    ] },
    { t: 'rows', title: 'INVOICES', items: [
      { icon: 'file-text', title: 'INV-0001', sub: 'Patel Homes · £420 · 9 days late', chevron: true, open: 'close+screen:invoicing' }
    ] },
    { t: 'rows', title: 'DOCUMENTS', items: [
      { icon: 'files', title: 'Quotation for Patel Homes', chevron: true, open: 'close+screen:documents' }
    ] },
    { t: 'rows', title: 'EMAILS', items: [
      { icon: 'mail', title: 'Reminder: INV-0001 from Bright Bakes Ltd', chevron: true, open: 'close+screen:email' }
    ] },
    { t: 'rows', title: 'ASK CAI', items: [
      { icon: 'message-circle', title: 'Ask CAI: “patel”', chevron: true, open: 'close+screen:chat' }
    ] },
    { t: 'text', text: 'Nothing matches “xyz”.', muted: true }
  ],
  actions: [ { label: 'Close the search', style: 'quiet', open: 'close' } ]
});

BB.sheet('getApp', {
  title: 'Get the BossBuddy app',
  text: 'Your business in your pocket: the same chat, the same records, wherever you are.',
  body: [
    { t: 'text', text: 'Tap your store' },
    { t: 'buttons', items: [
      { label: 'Get it on Google Play', style: 'secondary', open: 'toast:Opens Google Play in the browser' },
      { label: 'Get it on App Store', style: 'secondary', open: 'toast:Opens App Store in the browser' }
    ] }
  ]
});

/* ===================================================================== */
/* CHAT (CAI ChatScreen on a phone)                                       */
/* ===================================================================== */

BB.screen('chat', {
  title: 'BossBuddy',
  actions: [
    { icon: 'menu', label: 'Company', open: 'menu' },
    { icon: 'search', label: 'Search', open: 'sheet:search' },
    { icon: 'bell', label: 'Notifications', open: 'screen:notifications' }
  ],
  body: [
    { t: 'chat', items: [
      { from: 'cai', text: 'Morning Rajesh. Two things need you today: Patel Homes still owes £420 on INV-0001 (9 days late), and Green Leaf Cafe opened your quote yesterday.', time: '09:02' }
    ] },
    { t: 'buttons', items: [
      { label: 'Copy the reply', icon: 'copy', style: 'quiet', open: 'toast:Copied' },
      { label: 'Good answer', icon: 'thumbs-up', style: 'quiet', open: 'toast:Thanks, noted.' }
    ] },
    { t: 'fold', title: 'Not a good answer', body: [
      { t: 'field', label: 'What was wrong? (optional)', kind: 'area' },
      { t: 'buttons', items: [
        { label: 'Skip', style: 'quiet', open: 'toast:Thanks, noted.' },
        { label: 'Send', style: 'primary', open: 'toast:Thanks, noted.' }
      ] }
    ] },
    { t: 'chat', items: [
      { from: 'me', text: 'Show me INV-0001', time: '09:10' },
      { from: 'cai', text: 'Here it is. Patel Homes has not paid yet.', time: '09:10' }
    ] },
    { t: 'card', icon: 'file-text', title: 'INV-0001', value: '£420', badge: { label: 'Overdue', tone: 'danger' },
      text: 'Issued 4 Dec 2026 · Due 13 Dec 2026 · 9 days late',
      rows: [
        { title: 'Bill to', value: 'Patel Homes' },
        { title: 'Afternoon tea cakes, monthly', sub: '1 × £350', value: '£350' },
        { title: 'Subtotal', value: '£350' },
        { title: 'Tax', value: '£70' },
        { title: 'Total', value: '£420' },
        { title: 'Owed', value: '£420' }
      ],
      buttons: [ { label: 'Open the page', icon: 'arrow-right', style: 'secondary', open: 'screen:invoicingDetail' } ] },
    { t: 'chat', items: [
      { from: 'me', text: 'Chase Patel Homes for me', time: '09:14' },
      { from: 'cai', text: 'Here is a short, friendly reminder for INV-0001.', time: '09:14' }
    ] },
    { t: 'card', icon: 'mail', title: 'Reminder: INV-0001 from Bright Bakes Ltd', badge: { label: 'Draft', tone: 'neutral' },
      rows: [
        { title: 'To: Patel Homes' },
        { title: 'From: hello@brightbakes.bossbuddy.app (through BossBuddy)' }
      ],
      text: 'Hi Patel Homes, a quick reminder that invoice INV-0001 for £420 was due on 13 Dec 2026. You can pay by bank transfer to the details on the invoice. Thanks, Rajesh' },
    { t: 'inline', label: 'Change the words', value: 'Hi Patel Homes, a quick reminder that invoice INV-0001 for £420 was due on 13 Dec 2026. You can pay by bank transfer to the details on the invoice. Thanks, Rajesh', kind: 'area' },
    { t: 'text', text: 'Nothing has gone yet. Read it, change anything you like, and tap Send when you\'re happy.', muted: true },
    { t: 'buttons', items: [
      { label: 'Send', icon: 'send', style: 'primary', open: 'toast:Sent.' },
      { label: 'Send it later', style: 'secondary', open: 'sheet:automationsNewEmail' },
      { label: 'Copy', icon: 'copy', style: 'secondary', open: 'toast:Copied' }
    ] },
    { t: 'chat', items: [
      { from: 'me', text: 'Raise an invoice for Green Leaf Cafe, £180', time: '09:20' },
      { from: 'cai', text: 'I can raise it now. Shall I?', time: '09:20' }
    ] },
    { t: 'card', icon: 'file-text', title: 'Raise an invoice for Green Leaf Cafe for £180',
      text: 'Why: their monthly box of afternoon tea cakes starts on 1 January.',
      buttons: [
        { label: 'Yes, raise it as a draft', style: 'primary', open: 'toast:Raise an invoice for Green Leaf Cafe for £180 - done' },
        { label: 'No, don\'t', style: 'secondary', open: 'toast:You said no to: Raise an invoice for Green Leaf Cafe for £180. Nothing was done.' }
      ] },
    { t: 'chat', items: [
      { from: 'cai', text: 'Added Oak & Co to your customers.', time: '09:31' }
    ] },
    { t: 'text', text: 'See it in:', muted: true },
    { t: 'buttons', items: [ { label: 'Customers', icon: 'users', style: 'secondary', open: 'screen:customers' } ] },
    { t: 'chat', items: [
      { from: 'me', text: 'Write me a post for the Christmas cake boxes', time: '09:40' },
      { from: 'cai', text: 'Here is one for Instagram, ready to copy.', time: '09:41' }
    ] },
    { t: 'card', icon: 'megaphone', title: 'Instagram', text: 'Christmas cake boxes are here. Order by 20 December for delivery across London.',
      rows: [ { title: 'Who it\'s for: ', sub: 'Offices and families ordering for the holidays' } ],
      buttons: [
        { label: 'Copy the Instagram header', icon: 'copy', style: 'secondary', open: 'toast:Copied' },
        { label: 'Copy the Instagram description', icon: 'copy', style: 'secondary', open: 'toast:Copied' },
        { label: 'Save picture', icon: 'download', style: 'secondary', open: 'toast:Opens your phone\'s share sheet' },
        { label: 'I posted it', icon: 'check', style: 'primary', open: 'toast:Posted' }
      ] },
    { t: 'chips', items: ['What should I do first?', 'Show me my numbers'] },
    { t: 'composer', placeholder: 'Talk to CAI...', open: 'toast:Sent' },
    { t: 'buttons', items: [
      { label: 'Add', icon: 'plus', style: 'quiet', open: 'sheet:chatPlus' },
      { label: 'Talk with CAI', icon: 'audio-lines', style: 'secondary', open: 'screen:chatVoice' }
    ] }
  ]
});

BB.sheet('chatPlus', {
  title: 'Add to the chat',
  body: [
    { t: 'tiles', cols: 2, items: [
      { icon: 'camera', title: 'Camera', open: 'close+toast:Photo added' },
      { icon: 'images', title: 'Photos', open: 'close+toast:Photo added' }
    ] },
    { t: 'tiles', cols: 3, items: [
      { icon: 'paperclip', title: 'Attach', open: 'close+toast:File attached' },
      { icon: 'upload', title: 'Upload', open: 'close+toast:File uploaded' }
    ] },
    { t: 'fold', title: 'Contacts', body: [
      { t: 'field', label: 'Paste your contacts', kind: 'area', placeholder: 'One person per line: name, email, phone' },
      { t: 'text', text: 'I\'ll read them and show you who I found. Nothing is added until you say so.', muted: true },
      { t: 'button', label: 'Read them', style: 'primary', open: 'close+toast:Read them' }
    ] },
    { t: 'text', text: 'PDF, CSV, photo or text, up to 5 MB', muted: true }
  ]
});

BB.screen('chatVoice', {
  title: 'Hands-free',
  body: [
    { t: 'text', text: 'LISTENING', muted: true },
    { t: 'chat', items: [ { from: 'cai', text: 'Hi Rajesh, how can I help you today?' } ] },
    { t: 'text', text: 'Just talk. I keep listening between answers - say “stop” when you are done.' },
    { t: 'button', label: 'Skip the rest', style: 'quiet', open: 'toast:Skip the rest' },
    { t: 'text', text: 'Your phone does the listening, through its own speech service. CAI only keeps what you send.', muted: true }
  ],
  footer: [ { label: 'Stop and go back', style: 'quiet', open: 'back' } ]
});

BB.sheet('chatMic', {
  title: 'I need the microphone to hear you',
  text: 'It is only open while you are talking to me. You can allow it, or type instead.',
  actions: [ { label: 'Allow the microphone', style: 'primary', open: 'close+screen:chatVoice' } ]
});

/* ===================================================================== */
/* KNOWLEDGE HUB                                                          */
/* ===================================================================== */

/* ---------------- FAQ ---------------- */

BB.screen('knowledgeFaq', {
  hub: 'Knowledge Hub',
  title: 'Straight answers',
  body: [
    { t: 'intro', text: 'The questions founders ask most, answered plainly.' },
    { t: 'search', placeholder: 'Search questions' },
    { t: 'chips', items: ['All', 'Getting started', 'Plans', 'How BossBuddy works'], sel: 0, bodies: [
      [
        { t: 'fold', title: 'What does BossBuddy actually do for me?', text: 'It takes you from idea to a running company in one app. BossBuddy guides you through the company setup steps, compares bank accounts, drafts your website, posts and first sales letters, keeps your customers and invoices together, and tracks your deadlines and simple books. It drafts and prepares, and anything you haven’t switched to Auto waits for your yes.', open: true },
        { t: 'fold', title: 'Why not just use a general AI chatbot?', text: 'General chatbots are excellent assistants, and you can keep using them. Build is made for one job, setting up and running your first company. It remembers your business, follows the UK or India steps in order, keeps your customers, invoices and deadlines in one workspace, and turns each step into a draft you approve. You don’t have to piece together prompts, spreadsheets and other apps yourself.', open: false },
        { t: 'fold', title: 'How is it free, and what’s the catch?', text: 'The Free plan includes the setup conversation, your website, customers, deals, invoices and reminders, with a monthly allowance of CAI’s help. You don’t need a card. PRO, at £9.99 a month + VAT, adds a bigger allowance and features such as email sending, the Scheduler, research and Find customers. We also offer optional services from trusted partners at the steps where founders often need them, which helps keep the core free. If a partner pays us, we’ll tell you, and the free route stays.', open: false },
        { t: 'fold', title: 'What do I get for £9.99 a month?', text: 'More of CAI’s help each month, plus the features that take the most work: emails sent from BossBuddy once you approve them, scheduling, research, Find customers, the Idea Lab, every website look and Apps & Plugins. It’s £11.99 including VAT, or ₹999 a month in India. You can stay on Free for as long as you like.', open: false },
        { t: 'fold', title: 'Does BossBuddy register my company, open my bank account or send things without me?', text: 'BossBuddy doesn’t register your company or open your bank account. It gets everything ready and tells you exactly what to enter on the official form. You submit it and pay any official fee. It compares bank accounts, but you open the account with the bank. For email, invoices and posts you choose. In Manual, everything is shown to you word for word and waits for your yes. In Auto, CAI acts on your behalf only inside the powers you switch on, such as replying to an enquiry, and it records what it did. You can pause it or switch a power off at any time. CAI can make mistakes and isn’t a lawyer or an accountant, so check legal and tax points with a qualified adviser.', open: false },
        { t: 'fold', title: 'Who is it for, and where can I use it?', text: 'First-time founders in the UK and India, whether you have an idea, are about to set up a company or are already trading. Build is available now on desktop, and the mobile apps are coming soon.', open: false }
      ],
      [
        { t: 'fold', title: 'What does BossBuddy actually do for me?', text: 'It takes you from idea to a running company in one app. BossBuddy guides you through the company setup steps, compares bank accounts, drafts your website, posts and first sales letters, keeps your customers and invoices together, and tracks your deadlines and simple books. It drafts and prepares, and anything you haven’t switched to Auto waits for your yes.', open: true },
        { t: 'fold', title: 'Why not just use a general AI chatbot?', text: 'General chatbots are excellent assistants, and you can keep using them. Build is made for one job, setting up and running your first company. It remembers your business, follows the UK or India steps in order, keeps your customers, invoices and deadlines in one workspace, and turns each step into a draft you approve. You don’t have to piece together prompts, spreadsheets and other apps yourself.', open: false },
        { t: 'fold', title: 'Who is it for, and where can I use it?', text: 'First-time founders in the UK and India, whether you have an idea, are about to set up a company or are already trading. Build is available now on desktop, and the mobile apps are coming soon.', open: false }
      ],
      [
        { t: 'fold', title: 'How is it free, and what’s the catch?', text: 'The Free plan includes the setup conversation, your website, customers, deals, invoices and reminders, with a monthly allowance of CAI’s help. You don’t need a card. PRO, at £9.99 a month + VAT, adds a bigger allowance and features such as email sending, the Scheduler, research and Find customers. We also offer optional services from trusted partners at the steps where founders often need them, which helps keep the core free. If a partner pays us, we’ll tell you, and the free route stays.', open: false },
        { t: 'fold', title: 'What do I get for £9.99 a month?', text: 'More of CAI’s help each month, plus the features that take the most work: emails sent from BossBuddy once you approve them, scheduling, research, Find customers, the Idea Lab, every website look and Apps & Plugins. It’s £11.99 including VAT, or ₹999 a month in India. You can stay on Free for as long as you like.', open: false }
      ],
      [
        { t: 'fold', title: 'Does BossBuddy register my company, open my bank account or send things without me?', text: 'BossBuddy doesn’t register your company or open your bank account. It gets everything ready and tells you exactly what to enter on the official form. You submit it and pay any official fee. It compares bank accounts, but you open the account with the bank. For email, invoices and posts you choose. In Manual, everything is shown to you word for word and waits for your yes. In Auto, CAI acts on your behalf only inside the powers you switch on, such as replying to an enquiry, and it records what it did. You can pause it or switch a power off at any time. CAI can make mistakes and isn’t a lawyer or an accountant, so check legal and tax points with a qualified adviser.', open: false }
      ]
    ] },
    { t: 'text', text: 'Something else? Email support@bossbuddy.app' },
    { t: 'button', label: 'Email support', icon: 'mail', style: 'secondary', open: 'toast:Opens your email app' }
  ]
});


/* ---------------- Templates ---------------- */

BB.screen('knowledgeTemplates', {
  hub: 'Knowledge Hub',
  title: 'Templates',
  body: [
    { t: 'intro', text: 'Editable templates for the documents a business writes again and again: plans, forecasts, proposals, quotations, emails and more. Fill in the boxes, change any paragraph, and save it to your Documents.' },
    { t: 'note', tone: 'info', icon: 'info', text: 'A starting point to help you, not legal advice. Check anything important with an adviser.' },
    { t: 'search', placeholder: 'Search' },
    { t: 'chips', items: ['All', 'Plans and forecasts', 'Raising money', 'Sales and marketing', 'Running the business', 'Employment', 'HR letters and job descriptions'], sel: 0, bodies: [
      [ { t: 'rows', items: [
          { icon: 'chart-line', title: 'Business plan', sub: 'A plan a bank, an investor or you can read in ten minutes: the problem, your answer, the market, the money.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'piggy-bank', title: 'Investor pitch deck outline', sub: 'The twelve slides investors expect, in order, with what each one must say.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Sales proposal', sub: 'A proposal that shows the customer you understood them, then what you will do, by when, for how much.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Quotation', sub: 'A clear price for a piece of work or an order, with what is included and how long it stands.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Marketing plan', sub: 'Who you are selling to, what you will say, where, how much it costs and how you will know it works.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'chart-line', title: 'Financial forecast and budget', sub: 'Your expected sales, costs and cash for the year, with the assumptions written down so you can check them.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'store', title: 'Standard operating procedure', sub: 'Write down how a job is done, step by step, so anyone can do it the same way every time.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Business emails', sub: 'Five emails every business sends: an introduction, a follow-up, a quote, a payment reminder and a thank you.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Presentation outline', sub: 'A simple structure for any business presentation: the point, the story, the proof and the ask.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'briefcase', title: 'Offer letter', sub: 'Employment', chevron: true, open: 'screen:hrTemplates' },
          { icon: 'mail', title: 'Job description', sub: 'HR letters and job descriptions', chevron: true, open: 'screen:hrTemplates' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'chart-line', title: 'Business plan', sub: 'A plan a bank, an investor or you can read in ten minutes: the problem, your answer, the market, the money.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'chart-line', title: 'Financial forecast and budget', sub: 'Your expected sales, costs and cash for the year, with the assumptions written down so you can check them.', chevron: true, open: 'screen:knowledgeTemplateUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'piggy-bank', title: 'Investor pitch deck outline', sub: 'The twelve slides investors expect, in order, with what each one must say.', chevron: true, open: 'screen:knowledgeTemplateUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'megaphone', title: 'Sales proposal', sub: 'A proposal that shows the customer you understood them, then what you will do, by when, for how much.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Quotation', sub: 'A clear price for a piece of work or an order, with what is included and how long it stands.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Marketing plan', sub: 'Who you are selling to, what you will say, where, how much it costs and how you will know it works.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Business emails', sub: 'Five emails every business sends: an introduction, a follow-up, a quote, a payment reminder and a thank you.', chevron: true, open: 'screen:knowledgeTemplateUse' },
          { icon: 'megaphone', title: 'Presentation outline', sub: 'A simple structure for any business presentation: the point, the story, the proof and the ask.', chevron: true, open: 'screen:knowledgeTemplateUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'store', title: 'Standard operating procedure', sub: 'Write down how a job is done, step by step, so anyone can do it the same way every time.', chevron: true, open: 'screen:knowledgeTemplateUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'briefcase', title: 'Offer letter', sub: 'Employment', chevron: true, open: 'screen:hrTemplates' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'mail', title: 'Job description', sub: 'HR letters and job descriptions', chevron: true, open: 'screen:hrTemplates' }
        ] } ]
    ] }
  ]
});

BB.screen('knowledgeTemplateUse', {
  title: 'Quotation',
  body: [
    { t: 'text', text: 'STEP 1 OF 2 · THE DETAILS', muted: true },
    { t: 'text', text: 'I\'ve filled in what I already know. Fields marked * are needed.' },
    { t: 'section', title: 'What I already know', action: { label: 'Filled in by CAI', open: 'toast:Filled in by CAI' } },
    { t: 'field', label: 'Company name *', value: 'Bright Bakes Ltd' },
    { t: 'field', label: 'Company address *', value: '12 Baker Street, London W1U 3BW' },
    { t: 'field', label: 'Date *', kind: 'date', value: '22 Dec 2026', open: 'toast:Pick a day' },
    { t: 'section', title: 'Your answers' },
    { t: 'field', label: 'Quotation number *', value: 'Q-0003' },
    { t: 'field', label: 'Customer\'s name *', value: 'Green Leaf Cafe' },
    { t: 'field', label: 'Valid until *', kind: 'date', placeholder: 'Pick a day', open: 'toast:Pick a day' },
    { t: 'field', label: 'What you are quoting for: each item, quantity and price *', kind: 'area', value: 'Afternoon tea cakes, monthly box × 1, £180' },
    { t: 'field', label: 'Total before tax *', kind: 'money', value: '£180' },
    { t: 'field', label: 'Tax: for example "plus VAT at 20%" or "plus GST at 18%" *', kind: 'area', value: 'plus VAT at 20%' },
    { t: 'field', label: 'What is included and what is not *', kind: 'area' },
    { t: 'field', label: 'Payment terms, for example 30 days from invoice *', value: '14 days from invoice' }
  ],
  footer: [
    { label: '2 left · Tap to go to the next one', style: 'quiet', open: 'toast:Tap to go to the next one' },
    { label: 'Next: read it through', style: 'primary', open: 'screen:knowledgeTemplateRead' }
  ]
});

BB.screen('knowledgeTemplateRead', {
  title: 'Quotation',
  body: [
    { t: 'text', text: 'STEP 2 OF 2 · READ IT THROUGH', muted: true },
    { t: 'card', title: 'Quotation', text: 'Bright Bakes Ltd for Green Leaf Cafe',
      rows: [ { title: 'Quotation number', value: 'Q-0003' }, { title: 'Date', value: '22 Dec 2026' }, { title: 'Valid until', value: '21 Jan 2027' } ] },
    { t: 'section', title: 'What this covers' },
    { t: 'inline', label: 'Edit this paragraph', value: 'Afternoon tea cakes, monthly box × 1, £180', kind: 'area', hint: 'This paragraph, in your own words', toast: 'You\'ve changed the template\'s wording. Worth a solicitor\'s eye before it\'s signed.' },
    { t: 'section', title: 'Price' },
    { t: 'inline', label: 'Edit this paragraph', value: 'Total before tax: £180. plus VAT at 20%', kind: 'area', hint: 'This paragraph, in your own words', toast: 'You\'ve changed the template\'s wording. Worth a solicitor\'s eye before it\'s signed.' },
    { t: 'article', title: 'Terms', text: 'This quotation is valid until 21 Jan 2027.\n\nPayment: 14 days from invoice.\n\nWork starts once you accept this quotation in writing.' },
    { t: 'note', tone: 'info', icon: 'info', text: 'A starting point to help you, not legal advice. Check anything important with an adviser.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Save to Documents', style: 'primary', open: 'screen:knowledgeTemplateSaved' }
  ]
});

BB.screen('knowledgeTemplateSaved', {
  title: 'Saved',
  body: [
    { t: 'note', tone: 'success', icon: 'check', text: 'Saved to your Documents as Quotation for Green Leaf Cafe.' },
    { t: 'buttons', items: [
      { label: 'Download PDF', style: 'secondary', open: 'toast:Downloading PDF' },
      { label: 'Download Word', style: 'secondary', open: 'toast:Downloading Word' }
    ] },
    { t: 'button', label: 'Open Documents', icon: 'folder-open', style: 'secondary', open: 'screen:documents' },
    { t: 'button', label: 'Send it', icon: 'mail', style: 'primary', open: 'screen:email' }
  ]
});

/* ---------------- Contracts ---------------- */

BB.screen('knowledgeContracts', {
  hub: 'Knowledge Hub',
  title: 'Contracts',
  body: [
    { t: 'intro', text: 'Editable contracts and letters for founders, the people you work with, suppliers, partners and your website. Fill them in, change any clause, and save them to your Documents.' },
    { t: 'note', tone: 'info', icon: 'info', text: 'A starting point to help you, not legal advice. Check anything important with a solicitor.' },
    { t: 'search', placeholder: 'Search' },
    { t: 'chips', items: ['All', 'Founders and shareholders', 'People you work with', 'Suppliers and partners', 'Your website', 'Employment', 'Customers'], sel: 0, bodies: [
      [ { t: 'rows', items: [
          { icon: 'users-round', title: 'Founders\' agreement', sub: 'Agree between co-founders who owns what, who does what, how shares vest, and what happens if someone leaves.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'id-card', title: 'Consultancy agreement', sub: 'Engage a consultant or freelancer for a piece of work: what they do, what they are paid, and who owns the results.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'id-card', title: 'Termination letter', sub: 'Confirm in writing that an employment is ending, why, the last day, final pay and the right to appeal.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'truck', title: 'Supplier agreement', sub: 'Buy goods or services from a supplier on clear terms: what you order, quality, delivery, price and payment.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'truck', title: 'Partnership and reseller agreement', sub: 'Let a partner resell or refer your product: the territory, the commission or discount, and how the brand is used.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'globe', title: 'Website privacy policy', sub: 'Your website', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'globe', title: 'Website disclaimer', sub: 'Set out the limits of the information on your website: that it is general, may change, and that links lead elsewhere.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'briefcase', title: 'Employment contract', sub: 'Employment', chevron: true, open: 'screen:hrTemplates' },
          { icon: 'handshake', title: 'Customer service agreement', sub: 'Customers', chevron: true, open: 'screen:contracts' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'users-round', title: 'Founders\' agreement', sub: 'Agree between co-founders who owns what, who does what, how shares vest, and what happens if someone leaves.', chevron: true, open: 'screen:knowledgeContractUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'id-card', title: 'Consultancy agreement', sub: 'Engage a consultant or freelancer for a piece of work: what they do, what they are paid, and who owns the results.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'id-card', title: 'Termination letter', sub: 'Confirm in writing that an employment is ending, why, the last day, final pay and the right to appeal.', chevron: true, open: 'screen:knowledgeContractUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'truck', title: 'Supplier agreement', sub: 'Buy goods or services from a supplier on clear terms: what you order, quality, delivery, price and payment.', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'truck', title: 'Partnership and reseller agreement', sub: 'Let a partner resell or refer your product: the territory, the commission or discount, and how the brand is used.', chevron: true, open: 'screen:knowledgeContractUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'globe', title: 'Website privacy policy', sub: 'Your website', chevron: true, open: 'screen:knowledgeContractUse' },
          { icon: 'globe', title: 'Website disclaimer', sub: 'Set out the limits of the information on your website: that it is general, may change, and that links lead elsewhere.', chevron: true, open: 'screen:knowledgeContractUse' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'briefcase', title: 'Employment contract', sub: 'Employment', chevron: true, open: 'screen:hrTemplates' }
        ] } ],
      [ { t: 'rows', items: [
          { icon: 'handshake', title: 'Customer service agreement', sub: 'Customers', chevron: true, open: 'screen:contracts' }
        ] } ]
    ] },
  ]
});

BB.screen('knowledgeContractUse', {
  title: 'Founders\' agreement',
  body: [
    { t: 'text', text: 'STEP 1 OF 2 · THE DETAILS', muted: true },
    { t: 'text', text: 'I\'ve filled in what I already know. Fields marked * are needed.' },
    { t: 'section', title: 'What I already know', action: { label: 'Filled in by CAI', open: 'toast:Filled in by CAI' } },
    { t: 'field', label: 'Company name *', value: 'Bright Bakes Ltd' },
    { t: 'field', label: 'Date *', kind: 'date', value: '22 Dec 2026', open: 'toast:Pick a day' },
    { t: 'section', title: 'Your answers' },
    { t: 'card', title: 'Each founder: name, role and percentage of shares *', rows: [
      { title: 'Rajesh Kumar', sub: 'CEO', value: '60%' },
      { title: 'Asha Shah', sub: 'Co-founder', value: '40%' }
    ], buttons: [ { label: 'Add a founder', icon: 'plus', style: 'link', open: 'toast:Added' } ] },
    { t: 'text', text: 'Shares: 100% of 100%', muted: true },
    { t: 'segmented', items: ['3', '4'], sel: 1 },
    { t: 'text', text: 'Years over which shares vest *', muted: true },
    { t: 'segmented', items: ['6', '12'], sel: 1 },
    { t: 'text', text: 'Months before any shares vest (the cliff) *', muted: true },
    { t: 'field', label: 'Decisions that need every founder to agree *', kind: 'area' },
    { t: 'field', label: 'Time each founder commits, for example full time *', kind: 'area', value: 'Both full time' },
    { t: 'section', title: 'Clauses you can leave out' },
    { t: 'text', text: 'Each one is on to start with. Switch one off to leave it out of the document.' },
    { t: 'rows', items: [ { title: 'Who owns the work', toggle: true, on: true } ] }
  ],
  footer: [
    { label: '1 left · Tap to go to the next one', style: 'quiet', open: 'toast:Tap to go to the next one' },
    { label: 'Next: read it through', style: 'primary', open: 'screen:knowledgeTemplateRead' }
  ]
});

/* ---------------- Insights & case studies ---------------- */

BB.screen('knowledgeInsights', {
  hub: 'Knowledge Hub',
  title: 'Insights & case studies',
  actions: [ { icon: 'search', label: 'Search', open: 'screen:knowledgeArticleSearch' } ],
  body: [
    { t: 'intro', text: 'How other founders won, what went wrong for some, and ideas to grow your business. Written from public sources, with each one listed.' },
    { t: 'section', title: 'Browse by topic' },
    { t: 'chips', items: ['All stories · 10 stories', 'Startup case studies · 2 stories', 'Founder success stories · 2 stories', 'Lessons from failed startups · 2 stories', 'Business growth strategies · 1 story', 'Industry research and trends · 1 story', 'Emerging technology and AI · 1 story', 'Business white papers · 1 story'], sel: 0, bodies: [
      [ { t: 'rows', title: 'Latest stories', items: [
          { icon: 'building-2', title: 'Zerodha: building a giant without outside investors', sub: 'How an Indian stockbroker grew to millions of customers on low prices, its own technology and free education, without raising venture capital.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'building-2', title: 'Airbnb: from air mattresses and cereal boxes to a global brand', sub: 'How three founders kept a struggling idea alive long enough to find what worked, and what a small business can take from it.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'star', title: 'Sara Blakely and Spanx: an idea, savings and a lot of persistence', sub: 'How a door-to-door fax machine saleswoman built a global brand from her own savings, and the habits that got her there.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'star', title: 'Zoho: a global software company built from India without venture capital', sub: 'How Sridhar Vembu grew Zoho from Chennai into software used around the world, and moved work to small towns and villages.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'triangle-alert', title: 'Quibi: $1.75 billion, six months', sub: 'A short-form video app with star backers and huge funding closed six months after launch. The lessons are about customers, not money.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'triangle-alert', title: 'Juicero: when the product is more than the problem needs', sub: 'A start-up raised about $120 million for a connected juice press, then closed within 18 months of launch. What went wrong and what to learn.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'trending-up', title: 'The four ways a business grows', sub: 'Every growth plan is one of four moves: sell more of the same, find new customers, make new things, or both. How to choose, and the risk in each.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'chart-bar', title: 'Where to find reliable data about your market', sub: 'The free, official sources for market size, business numbers and trends in the UK and India, and how to use them in a plan.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'sparkles', title: 'How a small business can use AI today', sub: 'Practical, low-risk ways to save time with AI in writing, customer service, research and admin, and the rules to keep you safe.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'file-text', title: 'Pricing for small businesses: a practical white paper', sub: 'The three ways to set a price, why most small businesses charge too little, and a step-by-step method to set and raise prices with confidence.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ],
      [ { t: 'rows', title: 'Startup case studies', items: [
          { icon: 'building-2', title: 'Zerodha: building a giant without outside investors', sub: 'How an Indian stockbroker grew to millions of customers on low prices, its own technology and free education, without raising venture capital.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'building-2', title: 'Airbnb: from air mattresses and cereal boxes to a global brand', sub: 'How three founders kept a struggling idea alive long enough to find what worked, and what a small business can take from it.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ],
      [ { t: 'rows', title: 'Founder success stories', items: [
          { icon: 'star', title: 'Sara Blakely and Spanx: an idea, savings and a lot of persistence', sub: 'How a door-to-door fax machine saleswoman built a global brand from her own savings, and the habits that got her there.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'star', title: 'Zoho: a global software company built from India without venture capital', sub: 'How Sridhar Vembu grew Zoho from Chennai into software used around the world, and moved work to small towns and villages.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ],
      [ { t: 'rows', title: 'Lessons from failed startups', items: [
          { icon: 'triangle-alert', title: 'Quibi: $1.75 billion, six months', sub: 'A short-form video app with star backers and huge funding closed six months after launch. The lessons are about customers, not money.', chevron: true, open: 'screen:knowledgeInsightArticle' },
          { icon: 'triangle-alert', title: 'Juicero: when the product is more than the problem needs', sub: 'A start-up raised about $120 million for a connected juice press, then closed within 18 months of launch. What went wrong and what to learn.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ],
      [ { t: 'rows', title: 'Business growth strategies', items: [
          { icon: 'trending-up', title: 'The four ways a business grows', sub: 'Every growth plan is one of four moves: sell more of the same, find new customers, make new things, or both. How to choose, and the risk in each.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ],
      [ { t: 'rows', title: 'Industry research and trends', items: [
          { icon: 'chart-bar', title: 'Where to find reliable data about your market', sub: 'The free, official sources for market size, business numbers and trends in the UK and India, and how to use them in a plan.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ],
      [ { t: 'rows', title: 'Emerging technology and AI', items: [
          { icon: 'sparkles', title: 'How a small business can use AI today', sub: 'Practical, low-risk ways to save time with AI in writing, customer service, research and admin, and the rules to keep you safe.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ],
      [ { t: 'rows', title: 'Business white papers', items: [
          { icon: 'file-text', title: 'Pricing for small businesses: a practical white paper', sub: 'The three ways to set a price, why most small businesses charge too little, and a step-by-step method to set and raise prices with confidence.', chevron: true, open: 'screen:knowledgeInsightArticle' }
        ] } ]
    ] }
  ]
});

BB.screen('knowledgeInsightArticle', {
  hub: 'Insights & case studies',
  title: 'Zerodha: building a giant without outside investors',
  body: [
    { t: 'text', text: 'Startup case studies · 6 min read', muted: true },
    { t: 'intro', text: 'How an Indian stockbroker grew to millions of customers on low prices, its own technology and free education, without raising venture capital.' },
    { t: 'article', title: 'What they did', text: 'Zerodha charged a small flat fee where other brokers took a percentage, built its own trading tools, and taught investing for free so that customers came to it.' },
    { t: 'article', title: 'What a small business can take from it', text: 'A clear, simple price can be the product. Teaching your customers for free builds trust that advertising cannot buy. Growing from your own profits keeps the decisions yours.' },
    { t: 'section', title: 'Sources' },
    { t: 'rows', items: [ { icon: 'external-link', title: 'Zerodha: About us', chevron: true, open: 'toast:Opens Zerodha in the browser' } ] },
    { t: 'text', text: 'A guide to help you think it through, not legal, tax or financial advice.', muted: true },
    { t: 'button', label: 'Ask CAI about this', icon: 'message-circle', style: 'secondary', open: 'chat' }
  ]
});

BB.screen('knowledgeArticleSearch', {
  title: 'Search',
  search: 'Search',
  body: [
    { t: 'rows', items: [
      { icon: 'book-open', title: 'How to win your first 100 customers', sub: 'The first hundred customers come from doing things that do not scale. Here is where to find them and how to keep them.', chevron: true, open: 'screen:knowledgeArticle' },
      { icon: 'lightbulb', title: 'The four ways a business grows', sub: 'Every growth plan is one of four moves: sell more of the same, find new customers, make new things, or both.', chevron: true, open: 'screen:knowledgeInsightArticle' }
    ] },
    { t: 'empty', icon: 'search', title: 'Nothing matches that. Try another word, or ask CAI in the chat.', button: { label: 'Ask CAI', open: 'chat' } }
  ]
});

/* ---------------- Business playbooks ---------------- */

BB.screen('knowledgePlaybooks', {
  hub: 'Knowledge Hub',
  title: 'Business playbooks',
  actions: [ { icon: 'search', label: 'Search', open: 'screen:knowledgeArticleSearch' } ],
  body: [
    { t: 'intro', text: 'Step-by-step plans for the big moments: starting up, winning customers, raising money, hiring and growing.' },
    { t: 'chips', items: ['All', 'Starting up', 'Customers and sales', 'Funding', 'Growing'], sel: 0, bodies: [
      [ { t: 'text', text: '8 playbooks', muted: true },
        { t: 'tiles', cols: 2, items: [
          { icon: 'rocket', title: 'How to start a business in 30 days', text: 'Starting up', open: 'screen:knowledgeArticle' },
          { icon: 'rocket', title: 'How to launch a product', text: 'Starting up', open: 'screen:knowledgeArticle' },
          { icon: 'users', title: 'How to win your first 100 customers', text: 'Customers and sales', open: 'screen:knowledgeArticle' },
          { icon: 'users', title: 'How to build a sales pipeline', text: 'Customers and sales', open: 'screen:knowledgeArticle' },
          { icon: 'banknote', title: 'How to raise your first investment', text: 'Funding', open: 'screen:knowledgeArticle' },
          { icon: 'trending-up', title: 'How to build a profitable business', text: 'Growing', open: 'screen:knowledgeArticle' },
          { icon: 'trending-up', title: 'How to hire your first employee', text: 'Growing', open: 'screen:knowledgeArticle' },
          { icon: 'trending-up', title: 'How to expand internationally', text: 'Growing', open: 'screen:knowledgeArticle' }
        ] } ],
      [ { t: 'text', text: '2 playbooks', muted: true },
        { t: 'tiles', cols: 2, items: [
          { icon: 'rocket', title: 'How to start a business in 30 days', text: 'Starting up', open: 'screen:knowledgeArticle' },
          { icon: 'rocket', title: 'How to launch a product', text: 'Starting up', open: 'screen:knowledgeArticle' }
        ] } ],
      [ { t: 'text', text: '2 playbooks', muted: true },
        { t: 'tiles', cols: 2, items: [
          { icon: 'users', title: 'How to win your first 100 customers', text: 'Customers and sales', open: 'screen:knowledgeArticle' },
          { icon: 'users', title: 'How to build a sales pipeline', text: 'Customers and sales', open: 'screen:knowledgeArticle' }
        ] } ],
      [ { t: 'text', text: '1 playbook', muted: true },
        { t: 'tiles', cols: 2, items: [
          { icon: 'banknote', title: 'How to raise your first investment', text: 'Funding', open: 'screen:knowledgeArticle' }
        ] } ],
      [ { t: 'text', text: '3 playbooks', muted: true },
        { t: 'tiles', cols: 2, items: [
          { icon: 'trending-up', title: 'How to build a profitable business', text: 'Growing', open: 'screen:knowledgeArticle' },
          { icon: 'trending-up', title: 'How to hire your first employee', text: 'Growing', open: 'screen:knowledgeArticle' },
          { icon: 'trending-up', title: 'How to expand internationally', text: 'Growing', open: 'screen:knowledgeArticle' }
        ] } ]
    ] }
  ]
});

BB.screen('knowledgeArticle', {
  hub: 'Business playbooks',
  title: 'How to win your first 100 customers',
  body: [
    { t: 'text', text: 'Customers and sales · 4 min read', muted: true },
    { t: 'intro', text: 'The first hundred customers come from doing things that do not scale. Here is where to find them and how to keep them.' },
    { t: 'text', text: 'Your first hundred customers rarely come from advertising. They come from you: your contacts, your conversations and your follow-ups. It is slow, personal work, and it is the fastest way to learn what sells.' },
    { t: 'article', title: 'Customers 1 to 10: people you can reach directly', text: 'List everyone you know who has the problem, or knows someone who does.\n\nMessage each one personally.\n\nOffer something to say yes to: a first order at a fair price, a free trial week, or a quick call.\n\nDo the work by hand.' },
    { t: 'article', title: 'Customers 10 to 50: go where your customers already are', text: 'Pick one or two channels where your customers gather.\n\nBe useful there before you sell.\n\nAsk every happy customer for a referral and a review.\n\nWrite down where each customer came from.' },
    { t: 'article', title: 'Customers 50 to 100: make it repeatable', text: 'Turn what worked into a routine.\n\nMake buying easy.\n\nFollow up.\n\nLook after the ones you have.' },
    { t: 'article', title: 'Measures to watch', text: 'Conversations had each week\n\nHow many of those become customers\n\nWhere your best customers came from\n\nHow many come back or refer someone' },
    { t: 'article', title: 'How Cerebera helps', text: 'Find customers in Sales lists businesses that match your ideal customer, CAI drafts personal emails for you to approve, and Manage customers keeps every conversation in one place.' },
    { t: 'text', text: 'A guide to help you think it through, not legal, tax or financial advice.', muted: true },
    { t: 'button', label: 'Back to Business playbooks', icon: 'arrow-left', style: 'link', open: 'back' }
  ]
});

/* ---------------- Business calculators & tools ---------------- */

BB.screen('knowledgeTools', {
  hub: 'Knowledge Hub',
  title: 'Business calculators & tools',
  actions: [ { icon: 'search', label: 'Search the calculators', open: 'screen:knowledgeToolsSearch' } ],
  body: [
    { t: 'intro', text: 'Quick answers to the sums every founder does. Type your own numbers and the answer updates as you go. Nothing you type is saved.' },
    { t: 'chips', items: ['All', 'Raising money', 'Cash and profit', 'Pricing and growth', 'Tax and people'], sel: 0, bodies: [
      [ { t: 'tiles', cols: 2, items: [
          { icon: 'trending-up', title: 'Valuation', text: 'Raising money', open: 'screen:knowledgeToolValuation' },
          { icon: 'chart-pie', title: 'Dilution', text: 'Raising money', open: 'screen:knowledgeToolDilution' },
          { icon: 'clock', title: 'Cash runway', text: 'Cash and profit', open: 'screen:knowledgeToolRunway' },
          { icon: 'scale', title: 'Break-even', text: 'Cash and profit', open: 'screen:knowledgeToolBreakEven' },
          { icon: 'percent', title: 'Profit margin', text: 'Cash and profit', open: 'screen:knowledgeToolMargin' },
          { icon: 'tag', title: 'Pricing', text: 'Pricing and growth', open: 'screen:knowledgeToolPricing' },
          { icon: 'user-plus', title: 'Customer cost', text: 'Pricing and growth', open: 'screen:knowledgeToolCac' },
          { icon: 'refresh-cw', title: 'SaaS revenue', text: 'Pricing and growth', open: 'screen:knowledgeToolSaas' },
          { icon: 'receipt', title: 'VAT and GST', text: 'Tax and people', open: 'screen:knowledgeToolVat' },
          { icon: 'briefcase', title: 'Employee cost', text: 'Tax and people', open: 'screen:knowledgeToolEmployee' }
        ] } ],
      [ { t: 'tiles', cols: 2, items: [
          { icon: 'trending-up', title: 'Valuation', text: 'Raising money', open: 'screen:knowledgeToolValuation' },
          { icon: 'chart-pie', title: 'Dilution', text: 'Raising money', open: 'screen:knowledgeToolDilution' }
        ] } ],
      [ { t: 'tiles', cols: 2, items: [
          { icon: 'clock', title: 'Cash runway', text: 'Cash and profit', open: 'screen:knowledgeToolRunway' },
          { icon: 'scale', title: 'Break-even', text: 'Cash and profit', open: 'screen:knowledgeToolBreakEven' },
          { icon: 'percent', title: 'Profit margin', text: 'Cash and profit', open: 'screen:knowledgeToolMargin' }
        ] } ],
      [ { t: 'tiles', cols: 2, items: [
          { icon: 'tag', title: 'Pricing', text: 'Pricing and growth', open: 'screen:knowledgeToolPricing' },
          { icon: 'user-plus', title: 'Customer cost', text: 'Pricing and growth', open: 'screen:knowledgeToolCac' },
          { icon: 'refresh-cw', title: 'SaaS revenue', text: 'Pricing and growth', open: 'screen:knowledgeToolSaas' }
        ] } ],
      [ { t: 'tiles', cols: 2, items: [
          { icon: 'receipt', title: 'VAT and GST', text: 'Tax and people', open: 'screen:knowledgeToolVat' },
          { icon: 'briefcase', title: 'Employee cost', text: 'Tax and people', open: 'screen:knowledgeToolEmployee' }
        ] } ]
    ] }
  ]
});

BB.screen('knowledgeToolsSearch', {
  title: 'Search the calculators',
  search: 'Search the calculators',
  body: [
    { t: 'rows', items: [
      { icon: 'percent', title: 'Profit margin calculator', sub: 'Your profit, margin and markup from what you sell and what it costs.', chevron: true, open: 'screen:knowledgeToolMargin' },
      { icon: 'tag', title: 'Pricing calculator', sub: 'The price to charge for the margin or markup you want, with tax on top.', chevron: true, open: 'screen:knowledgeToolPricing' }
    ] },
    { t: 'empty', icon: 'search', title: 'No calculator matches that. Try another word.' }
  ]
});

BB.screen('knowledgeToolBreakEven', {
  hub: 'Knowledge Hub',
  title: 'Break-even calculator',
  body: [
    { t: 'intro', text: 'How many sales a month cover your costs.' },
    { t: 'stats', items: [
      { label: 'Sales to break even', value: '100', sub: 'a month', tone: 'brand' },
      { label: 'Revenue at break-even', value: '£5,000' }
    ] },
    { t: 'field', label: 'Fixed costs a month', kind: 'money', value: '£3,000', hint: 'Rent, salaries, software: what you pay whatever you sell.' },
    { t: 'field', label: 'Price of one sale', kind: 'money', value: '£50' },
    { t: 'field', label: 'Cost of one sale', kind: 'money', value: '£20', hint: 'Materials, delivery, payment fees: what each sale costs you.' },
    { t: 'kv', items: [ ['Each sale leaves', '£30'], ['Sales to break even', '100'], ['Revenue at break-even', '£5,000'] ] },
    { t: 'note', tone: 'brand', text: 'Every sale after that point is profit, before tax.' },
    { t: 'section', title: 'What if you sell' },
    { t: 'chips', items: ['50 sales a month', '100 sales a month', '150 sales a month'], sel: 2, bodies: [
      [ { t: 'text', text: 'You lose £1,500 a month' }, { t: 'progress', label: 'Your sales cover 50% of your fixed costs.', value: 0.5 } ],
      [ { t: 'text', text: 'You make £0 a month' }, { t: 'progress', label: 'Your sales cover 100% of your fixed costs.', value: 1 } ],
      [ { t: 'text', text: 'You make £1,500 a month' }, { t: 'progress', label: 'Your sales cover 150% of your fixed costs.', value: 1 } ]
    ] },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'Each sale leaves = price − cost of one sale\n\nSales to break even = fixed costs ÷ what each sale leaves, rounded up\n\nRevenue at break-even = sales × price' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolMargin', {
  hub: 'Knowledge Hub',
  title: 'Profit margin calculator',
  body: [
    { t: 'intro', text: 'Your profit, margin and markup from what you sell and what it costs.' },
    { t: 'stats', items: [ { label: 'Profit margin', value: '40%', tone: 'brand' }, { label: 'Profit', value: '£40' } ] },
    { t: 'field', label: 'Revenue (or price)', kind: 'money', value: '£100' },
    { t: 'field', label: 'Cost', kind: 'money', value: '£60' },
    { t: 'kv', items: [ ['Profit', '£40'], ['Profit margin', '40%'], ['Markup', '66.7%'] ] },
    { t: 'note', tone: 'brand', text: 'Margin is profit as a share of the price; markup is profit as a share of the cost. A 50% markup is only a 33% margin.' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'Profit = revenue − cost\n\nMargin = profit ÷ revenue × 100\n\nMarkup = profit ÷ cost × 100' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolPricing', {
  hub: 'Knowledge Hub',
  title: 'Pricing calculator',
  body: [
    { t: 'intro', text: 'The price to charge for the margin or markup you want, with tax on top.' },
    { t: 'stats', items: [ { label: 'Price your customer pays', value: '£120', tone: 'brand' }, { label: 'Price before VAT', value: '£100' } ] },
    { t: 'field', label: 'Cost of one item or hour', kind: 'money', value: '£60' },
    { t: 'text', text: 'Work it out from', muted: true },
    { t: 'segmented', items: ['A margin', 'A markup'], sel: 0 },
    { t: 'field', label: 'Margin or markup you want', value: '40%' },
    { t: 'field', label: 'VAT or GST on top', kind: 'select', value: '20% standard', open: 'sheet:knowledgeToolUkRates' },
    { t: 'kv', items: [ ['Price before VAT', '£100'], ['Price your customer pays', '£120'], ['Profit', '£40'], ['Margin', '40%'], ['Markup', '66.7%'] ] },
    { t: 'note', tone: 'brand', text: 'Check the price against what your competitors charge before you settle on it.' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'From a margin: price = cost ÷ (1 − margin)\n\nFrom a markup: price = cost × (1 + markup)\n\nPrice with tax = price × (1 + tax rate)' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.sheet('knowledgeToolUkRates', {
  title: 'VAT or GST on top',
  body: [ { t: 'rows', items: [
    { title: '20% standard', badge: { label: 'On', tone: 'brand' }, open: 'close' },
    { title: '5% reduced', open: 'close' },
    { title: '0% zero rate', open: 'close' }
  ] } ]
});

BB.screen('knowledgeToolRunway', {
  hub: 'Knowledge Hub',
  title: 'Cash runway calculator',
  body: [
    { t: 'intro', text: 'How many months your cash lasts at today\'s spending.' },
    { t: 'stats', items: [ { label: 'Runway', value: '12 months', tone: 'brand' }, { label: 'Net burn a month', value: '£5,000' } ] },
    { t: 'field', label: 'Cash in the bank', kind: 'money', value: '£60,000' },
    { t: 'field', label: 'Costs a month', kind: 'money', value: '£8,000' },
    { t: 'field', label: 'Income a month', kind: 'money', value: '£3,000' },
    { t: 'field', label: 'Income growth a month', value: '0%', hint: 'Optional. 0 keeps income flat.' },
    { t: 'kv', items: [ ['Runway', '12 months'], ['Net burn a month', '£5,000'], ['Cash runs out around', 'Dec 2027'] ] },
    { t: 'note', tone: 'brand', text: 'Six to twelve months: plan your next raise or your route to profit soon.' },
    { t: 'chart', kind: 'line', labels: ['Month 1', '3', '6', '9', 'Month 12'], values: [55000, 45000, 30000, 15000, 0], caption: 'Cash in the bank' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'Net burn = costs a month − income a month\n\nRunway = cash ÷ net burn, in whole months\n\nWith growth, income rises each month and the months are counted one by one' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolVat', {
  hub: 'Knowledge Hub',
  title: 'VAT and GST calculator',
  body: [
    { t: 'intro', text: 'Add VAT or GST to a price, or take it out of one.' },
    { t: 'stats', items: [ { label: 'With VAT', value: '£120', tone: 'brand' }, { label: 'VAT', value: '£20' } ] },
    { t: 'text', text: 'Rules for', muted: true },
    { t: 'segmented', items: ['UK', 'India', 'Elsewhere'], sel: 0 },
    { t: 'field', label: 'Amount', kind: 'money', value: '£100' },
    { t: 'segmented', items: ['Has no VAT yet', 'Already includes VAT'], sel: 0 },
    { t: 'field', label: 'Rate', kind: 'select', value: '20% standard', open: 'sheet:knowledgeToolUkRates' },
    { t: 'kv', items: [ ['Before VAT', '£100'], ['VAT', '£20'], ['With VAT', '£120'] ] },
    { t: 'note', tone: 'brand', text: 'You charge VAT only once you are VAT registered, which you must be above £90,000 of sales in a year.' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'Adding: tax = amount × rate; total = amount + tax\n\nTaking out: amount before tax = total ÷ (1 + rate); tax = total − that\n\nIndia: CGST = SGST = half the GST inside a state; IGST = all of it between states' },
    { t: 'text', text: 'Rates checked on 1 Dec 2026, from: GOV.UK: VAT rates', muted: true },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolValuation', {
  hub: 'Knowledge Hub',
  title: 'Startup valuation calculator',
  body: [
    { t: 'intro', text: 'What a round says your company is worth, before and after the money.' },
    { t: 'stats', items: [ { label: 'Post-money valuation', value: '£1,000,000', tone: 'brand' }, { label: 'Pre-money valuation', value: '£800,000' } ] },
    { t: 'field', label: 'Investment', kind: 'money', value: '£200,000' },
    { t: 'field', label: 'Equity you give for it', value: '20%' },
    { t: 'field', label: 'Revenue in the last 12 months', kind: 'money', value: '£0', hint: 'Optional, for a check against your sales.' },
    { t: 'field', label: 'Revenue multiple for your sector', value: '3', hint: 'Often 1 to 3 for services and shops, 5 to 10 for growing software.' },
    { t: 'note', tone: 'brand', text: 'Investors usually agree the pre-money value first, then the share follows from it.' },
    { t: 'chart', kind: 'bars', labels: ['You keep', 'New investor'], values: [80, 20], caption: 'Share after the round (%)' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'Post-money valuation = investment ÷ share given\n\nPre-money valuation = post-money − investment\n\nValue from revenue = last 12 months\' revenue × sector multiple' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolDilution', {
  hub: 'Knowledge Hub',
  title: 'Equity dilution calculator',
  body: [
    { t: 'intro', text: 'How much of your company you keep after each funding round.' },
    { t: 'stats', items: [ { label: 'Founders after the last round', value: '80%', tone: 'brand' }, { label: 'Valuation after the last round', value: '£1,250,000' } ] },
    { t: 'field', label: 'Founders own today', value: '100%' },
    { t: 'field', label: 'Round 1: investment', kind: 'money', value: '£250,000' },
    { t: 'field', label: 'Round 1: pre-money valuation', kind: 'money', value: '£1,000,000' },
    { t: 'field', label: 'Round 1: new option pool', value: '0%', hint: 'Leave at 0 to skip.' },
    { t: 'field', label: 'Round 2: investment', kind: 'money', value: '£0' },
    { t: 'kv', items: [ ['Founders after the last round', '80%'], ['All investors', '20%'], ['Option pool and others', '0%'], ['Valuation after the last round', '£1,250,000'] ] },
    { t: 'note', tone: 'brand', text: 'Your share falls from 100% to 80%, but it is a share of a company worth more.' },
    { t: 'section', title: 'Step by step' },
    { t: 'kv', items: [ ['Round 1 · Founders', '80%'], ['Round 1 · New investors', '20%'], ['Round 1 · Post-money', '£1,250,000'] ] },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'New investors\' share = investment ÷ (pre-money + investment)\n\nEveryone already there keeps (100% − new investors − new pool) of what they had\n\nA new option pool is a share of the company after the round' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolCac', {
  hub: 'Knowledge Hub',
  title: 'Customer acquisition cost calculator',
  body: [
    { t: 'intro', text: 'What each new customer costs you, and how fast they pay it back.' },
    { t: 'stats', items: [ { label: 'Customer acquisition cost', value: '£100', tone: 'brand' }, { label: 'Lifetime value to CAC', value: '8 : 1' } ] },
    { t: 'field', label: 'Sales and marketing spend', kind: 'money', value: '£5,000', hint: 'Over a period: ads, tools, salespeople\'s pay.' },
    { t: 'field', label: 'New customers in that period', value: '50' },
    { t: 'field', label: 'Revenue from one customer a month', kind: 'money', value: '£50' },
    { t: 'field', label: 'Gross margin', value: '80%' },
    { t: 'field', label: 'Customers lost a month', value: '5%' },
    { t: 'kv', items: [ ['Customer acquisition cost', '£100'], ['Months to pay it back', '2.5 months'], ['Lifetime value of a customer', '£800'], ['Lifetime value to CAC', '8 : 1'] ] },
    { t: 'note', tone: 'brand', text: 'At 3 : 1 or better, each customer earns well over what they cost to win.' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'CAC = sales and marketing spend ÷ new customers\n\nMonthly profit per customer = revenue a month × gross margin\n\nPayback = CAC ÷ monthly profit per customer\n\nLifetime value = monthly profit per customer ÷ customers lost a month' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolSaas', {
  hub: 'Knowledge Hub',
  title: 'SaaS revenue calculator',
  body: [
    { t: 'intro', text: 'Monthly and yearly recurring revenue as customers join and leave.' },
    { t: 'stats', items: [ { label: 'MRR after 12 months', value: '£3,429', tone: 'brand' }, { label: 'ARR after 12 months', value: '£41,145' } ] },
    { t: 'field', label: 'Customers today', value: '100' },
    { t: 'field', label: 'Price a month', kind: 'money', value: '£20' },
    { t: 'field', label: 'New customers a month', value: '10' },
    { t: 'field', label: 'Customers lost a month', value: '3%' },
    { t: 'field', label: 'Months to look ahead', value: '12' },
    { t: 'kv', items: [ ['MRR today', '£2,000'], ['ARR today', '£24,000'], ['MRR after 12 months', '£3,429'], ['ARR after 12 months', '£41,145'], ['Customers then', '171'] ] },
    { t: 'note', tone: 'brand', text: 'Growth stops at about 333 customers, where the ones you lose match the ones you win.' },
    { t: 'chart', kind: 'line', labels: ['Month 1', '3', '6', '9', 'Month 12'], values: [2140, 2400, 2760, 3100, 3429], caption: 'MRR' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'MRR = customers × price a month; ARR = MRR × 12\n\nEach month: customers × (1 − churn) + new customers\n\nGrowth levels off where new customers = customers × churn' },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

BB.screen('knowledgeToolEmployee', {
  hub: 'Knowledge Hub',
  title: 'Employee cost calculator',
  body: [
    { t: 'intro', text: 'What one employee really costs you a year, on top of their pay.' },
    { t: 'stats', items: [ { label: 'Total cost a year', value: '£34,463', tone: 'brand' }, { label: 'Total cost a month', value: '£2,872' } ] },
    { t: 'text', text: 'Rules for', muted: true },
    { t: 'segmented', items: ['UK', 'India', 'Elsewhere'], sel: 0 },
    { t: 'field', label: 'Salary a year', kind: 'money', value: '£30,000' },
    { t: 'text', text: 'Workplace pension', muted: true },
    { t: 'segmented', items: ['The legal minimum, 3%', 'Leave it out'], sel: 0 },
    { t: 'kv', items: [ ['Salary', '£30,000'], ['Employer National Insurance', '£3,750'], ['Workplace pension (employer)', '£713'], ['Total cost a year', '£34,463'], ['Total cost a month', '£2,872'] ] },
    { t: 'note', tone: 'brand', text: 'For 2026 to 2027. The Employment Allowance can take up to £10,500 off your National Insurance bill if you qualify.' },
    { t: 'section', title: 'How it is worked out' },
    { t: 'text', text: 'UK: National Insurance = 15% of salary above £5,000\n\nUK: pension = 3% of salary between £6,240 and £50,270, for pay of £10,000 or more' },
    { t: 'text', text: 'Rates checked on 1 Dec 2026, from: GOV.UK: Rates and thresholds for employers 2026 to 2027 · The Pensions Regulator: earnings thresholds', muted: true },
    { t: 'text', text: 'A quick guide to help you plan, not financial or tax advice.', muted: true }
  ]
});

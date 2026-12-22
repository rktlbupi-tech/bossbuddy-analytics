/* people: copied from APP lib/features/hr, team, team_chat, slack, zoom, calendar, integration/calendly_screen on 22 Dec 2026 */

/* ---- HR: Hire and payroll (features/hr) ---- */

BB.screen('hr', {
  title: 'Hire and payroll',
  large: true,
  actions: [ { icon: 'upload', label: 'Upload a contract or payslip', open: 'sheet:hrUpload' } ],
  body: [
    { t: 'intro', text: 'Hiring someone, paying them and the contract, with me or with our partner.' },
    { t: 'stats', items: [
      { label: 'People', value: '2', tone: 'brand' },
      { label: 'On the books', value: '2', tone: 'success' }
    ] },
    { t: 'section', title: 'People you have told me about' },
    { t: 'rows', items: [
      { avatar: 'TR', title: 'Tom Reid', sub: 'Marketing assistant · £28,000', badge: { label: 'On the books', tone: 'success' }, chevron: true, open: 'screen:hrPersonTom' },
      { avatar: 'AS', title: 'Asha Shah', sub: 'Co-founder', badge: { label: 'On the books', tone: 'success' }, chevron: true, open: 'screen:hrPersonAsha' }
    ] },
    { t: 'section', title: 'Help with hiring' },
    { t: 'rows', items: [
      { icon: 'user-plus', title: 'Hiring or paying someone?', sub: 'Do it yourself with me beside you, or hand the payroll and paperwork to our partner.', chevron: true, open: 'sheet:hrPayrollRoads' },
      { icon: 'undo', title: 'Back from Deel?', sub: 'Tell CAI who you took on there, and keep their contract or payslips with it. BossBuddy does not connect to Deel or run your payroll, so this is your own record of your people.', chevron: true, open: 'sheet:hrBackFromDeel' }
    ] },
    { t: 'text', muted: true, text: 'Empty list shows: Nobody yet. Add the first person you have hired.' }
  ],
  footer: [ { label: 'Add a person', icon: 'plus', style: 'primary', open: 'sheet:hrAddPerson' } ]
});

BB.sheet('hrPayrollRoads', {
  title: 'Hiring or paying someone?',
  text: 'Do it yourself with me beside you, or hand the payroll and paperwork to our partner.',
  full: true,
  body: [
    { t: 'card', icon: 'sparkles', tone: 'brand', title: 'Hire and set up payroll, step by step',
      badge: { label: 'BossBuddy', tone: 'brand' },
      text: 'Answer three quick questions and I give you the steps in order: the right-to-work check, registering with HMRC, the contract, payroll, the pension and insurance. You do each step yourself.',
      buttons: [ { label: 'I\'ll do it myself', icon: 'arrow-down', style: 'primary', open: 'close+screen:hrHireGuide' } ] },
    { t: 'text', muted: true, text: 'This is a guide. CAI does not run payroll or keep your team\'s records here.' },
    { t: 'card', icon: 'file-text', title: 'Manage your HR documents with ease',
      text: 'Access ready-to-use HR templates to help you hire, manage and grow your team. From offer letters and employment contracts to warning letters, HR policies and other essential documents, simply choose a template, customise it to your business and get started.',
      buttons: [ { label: 'Explore templates & contracts', style: 'link', open: 'close+screen:hrTemplates' } ] },
    { t: 'card', icon: 'globe', title: 'Pay and look after your people, anywhere',
      badge: { label: 'Our partner', tone: 'info' },
      text: 'Deel handles payroll, contractors and hiring in other countries, and the HR side too: contracts, benefits and the paperwork. Check their price on their site before you sign up.',
      buttons: [ { label: 'Open Deel', icon: 'external-link', style: 'secondary', open: 'toast:Opens Deel in the browser' } ] },
    { t: 'text', muted: true, text: 'Deel is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.' }
  ]
});

BB.sheet('hrBackFromDeel', {
  title: 'Back from Deel?',
  text: 'Tell CAI who you took on there, and keep their contract or payslips with it. BossBuddy does not connect to Deel or run your payroll, so this is your own record of your people.',
  actions: [
    { label: 'Add a person', icon: 'user-plus', style: 'primary', open: 'close+sheet:hrAddPerson' },
    { label: 'Upload a contract or payslip', icon: 'file-up', style: 'secondary', open: 'close+sheet:hrUpload' }
  ]
});

BB.sheet('hrAddPerson', {
  title: 'Add a person',
  full: true,
  body: [
    { t: 'field', label: 'Their name', value: 'Priya Nair' },
    { t: 'field', label: 'Their job', placeholder: 'Marketing assistant', value: 'Baker' },
    { t: 'field', label: 'First day', kind: 'date', value: '5 Jan 2027', placeholder: 'Choose a date' },
    { t: 'text', muted: true, text: 'Hours' },
    { t: 'segmented', items: ['Full time', 'Part time'], sel: 1 },
    { t: 'field', label: 'Pay for a year, if you want it kept', kind: 'money', placeholder: '28000', value: '14000' },
    { t: 'field', label: 'Their email, if you want it kept', kind: 'email', value: 'priya@brightbakes.co.uk' }
  ],
  actions: [
    { label: 'Add them', style: 'primary', open: 'close+toast:Priya Nair is on your list.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('hrUpload', {
  title: 'Upload a document',
  body: [
    { t: 'empty', icon: 'file-up', title: 'Choose files', text: 'Up to 10 at a time, 25 MB each. Photos, PDF, Word, Excel, PowerPoint, CSV and text.' },
    { t: 'button', label: 'Add from photos', icon: 'images', style: 'secondary', open: 'toast:Opens your photos' }
  ],
  actions: [
    { label: 'Upload', style: 'primary', open: 'close+toast:Kept. You can find it in Documents.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* One person on the team (hr_employee_screen.dart) */
BB.screen('hrPersonTom', {
  title: 'Tom Reid',
  body: [
    { t: 'card', avatar: 'TR', title: 'Tom Reid', text: 'Marketing assistant', badge: { label: 'On the books', tone: 'success' } },
    { t: 'tiles', cols: 2, items: [
      { icon: 'briefcase', title: 'Job', text: 'Marketing assistant' },
      { icon: 'banknote', title: 'Pay', text: '£28,000 a year' },
      { icon: 'clock', title: 'Hours', text: 'Full-time' },
      { icon: 'calendar-days', title: 'Starts', text: '1 Dec 2026' }
    ] },
    { t: 'rows', items: [ { icon: 'mail', title: 'Contact', sub: 'tom@brightbakes.co.uk' } ] },
    { t: 'note', icon: 'file-text', tone: 'brand', text: 'Their offer letter and contract will show here once I have written them. Tell me in the chat when you are ready.', action: { label: 'Talk to CAI', open: 'chat' } }
  ]
});

BB.screen('hrPersonAsha', {
  title: 'Asha Shah',
  body: [
    { t: 'card', avatar: 'AS', title: 'Asha Shah', text: 'Co-founder', badge: { label: 'On the books', tone: 'success' } },
    { t: 'tiles', cols: 2, items: [
      { icon: 'briefcase', title: 'Job', text: 'Co-founder' },
      { icon: 'banknote', title: 'Pay', text: 'Not set yet' },
      { icon: 'clock', title: 'Hours', text: 'Full-time' },
      { icon: 'calendar-days', title: 'Starts', text: '3 Mar 2025' }
    ] },
    { t: 'rows', items: [ { icon: 'mail', title: 'Contact', sub: 'No details yet' } ] },
    { t: 'note', icon: 'file-text', tone: 'brand', text: 'Their offer letter and contract will show here once I have written them. Tell me in the chat when you are ready.', action: { label: 'Talk to CAI', open: 'chat' } }
  ]
});

/* Hire guide (CDoItGuidePage with hireGuide) - three questions, then the plan */
BB.screen('hrHireGuide', {
  title: 'Hire someone and set up payroll',
  body: [
    { t: 'intro', title: 'I\'ll do it myself', text: 'Three quick questions, then the steps in the order to do them, with what to have ready. Written for the UK. About two minutes.' },
    { t: 'progress', label: 'Question 1 of 3', value: 0.33 },
    { t: 'section', title: 'Who are you taking on?' },
    { t: 'text', muted: true, text: 'An employee and a contractor are treated very differently.' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'An employee', open: 'screen:hrHireGuideWhere' },
      { icon: 'circle', title: 'A self-employed contractor', open: 'screen:hrHireGuideWhere' },
      { icon: 'circle', title: 'I am not sure which', open: 'screen:hrHireGuideWhere' }
    ] },
    { t: 'button', label: 'Close the guide', icon: 'x', style: 'quiet', open: 'back' },
    { t: 'text', muted: true, text: 'A guide, not advice. It follows the official pages, and the official pages decide.' }
  ]
});

BB.screen('hrHireGuideWhere', {
  title: 'Hire someone and set up payroll',
  body: [
    { t: 'progress', label: 'Question 2 of 3', value: 0.66 },
    { t: 'section', title: 'Where will they work?' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'In the UK', open: 'screen:hrHireGuidePayroll' },
      { icon: 'circle', title: 'Outside the UK', open: 'screen:hrHireGuidePayroll' }
    ] },
    { t: 'buttons', items: [
      { label: 'Back', icon: 'arrow-left', style: 'quiet', open: 'back' },
      { label: 'Start again', icon: 'rotate-ccw', style: 'quiet', open: 'back' }
    ] },
    { t: 'text', muted: true, text: 'A guide, not advice. It follows the official pages, and the official pages decide.' }
  ]
});

BB.screen('hrHireGuidePayroll', {
  title: 'Hire someone and set up payroll',
  body: [
    { t: 'progress', label: 'Question 3 of 3', value: 1 },
    { t: 'section', title: 'Has the company paid anyone through payroll before?' },
    { t: 'text', muted: true, text: 'If it has, you already have an employer reference with HMRC.' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'No, this is the first', open: 'screen:hrHirePlan' },
      { icon: 'circle', title: 'Yes', open: 'screen:hrHirePlan' }
    ] },
    { t: 'buttons', items: [
      { label: 'Back', icon: 'arrow-left', style: 'quiet', open: 'back' },
      { label: 'Start again', icon: 'rotate-ccw', style: 'quiet', open: 'back' }
    ] },
    { t: 'text', muted: true, text: 'A guide, not advice. It follows the official pages, and the official pages decide.' }
  ]
});

BB.screen('hrHirePlan', {
  title: 'Hire someone and set up payroll',
  body: [
    { t: 'note', icon: 'circle-check', tone: 'success', text: 'Looks good' },
    { t: 'intro', title: 'Here is the order to do it in, for a first hire', text: 'These are the steps GOV.UK sets out for a UK employer. CAI does not run your payroll: you do each step, and I stay beside you.' },
    { t: 'section', title: 'Your steps' },
    { t: 'progress', label: '0 of 7 ticked off. Ticks last for this visit only.', value: 0 },
    { t: 'card', title: 'Step 1 · Check they can work in the UK, before they start', text: 'Do the right-to-work check before the first day, either with their share code online or by seeing the original documents with them present. Keep a copy of what you checked and the date, for as long as they work for you and 2 years after.', buttons: [ { label: 'Check a job applicant\'s right to work (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 2 · Register as an employer with HMRC', text: 'You must register before the first payday, and not more than 2 months before you start paying people. HMRC posts your PAYE reference number to you and its page gives no timescale, so register early. If it has not come by payday, run the payroll anyway and send HMRC a late full payment submission.', buttons: [ { label: 'Register as an employer (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 3 · Write their terms', text: 'On or before their first day, give them a written statement of the main terms: pay, hours, holiday, where they work, notice and so on. A fuller statement, covering pensions and disciplinary and grievance steps, is due within 2 months of starting.', buttons: [ { label: 'Written statement of employment particulars (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 4 · Pick how you will run payroll', text: 'Payroll has to report to HMRC every time you pay, on or before the day. Use payroll software, or ask an accountant or a payroll provider to do it. Our partner Deel is another way in.', buttons: [ { label: 'Running payroll (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 5 · Set up a workplace pension', text: 'Your duties start on the day your first member of staff starts. People aged 22 up to State Pension age who earn at least £10,000 a year must be enrolled, and you pay in too. Staff who become eligible later must be enrolled and written to within 6 weeks.', buttons: [ { label: 'Workplace pensions: your duties (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 6 · Take out employers\' liability insurance', text: 'You need at least £5 million of cover as soon as you become an employer, from an insurer the FCA authorises. The fine is £2,500 for every day you are not covered. You are exempt if you employ only close family.', buttons: [ { label: 'Employers\' liability insurance (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 7 · Pay them, and give a payslip', text: 'Pay at least the minimum wage that applies to their age, and give a payslip each time they are paid. Then add them to Manage team so you can see who is on it.', buttons: [ { label: 'Open Manage team', style: 'link', open: 'screen:team' } ] },
    { t: 'button', label: 'Ask CAI about this', icon: 'sparkles', style: 'primary', open: 'chat' },
    { t: 'text', muted: true, text: 'CAI takes your answers with you, so you do not start again.' },
    { t: 'buttons', items: [
      { label: 'Back', icon: 'arrow-left', style: 'quiet', open: 'back' },
      { label: 'Start again', icon: 'rotate-ccw', style: 'quiet', open: 'screen:hrHireGuide' }
    ] },
    { t: 'text', muted: true, text: 'A guide, not advice. It follows the official pages, and the official pages decide.' }
  ]
});

/* Templates & contracts (hr_templates_screen.dart) */
BB.screen('hrTemplates', {
  title: 'Templates & contracts',
  large: true,
  actions: [ { icon: 'mail', label: 'Send documents', open: 'screen:email' } ],
  body: [
    { t: 'intro', text: 'Ready to fill in for the United Kingdom. Choose one, make it yours, then download it or send it. These are templates only: a solicitor should approve one before you use it.' },
    { t: 'search', placeholder: 'Search templates' },
    { t: 'chips', items: ['All', 'Hiring', 'Managing your team', 'Warnings and discipline', 'Leaving'], sel: 0, bodies: [
      [
        { t: 'card', title: 'Offer letter', text: 'Offer someone the job in writing: the role, pay, start date and any conditions.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] },
        { t: 'card', title: 'Employment contract', text: 'The written statement of the main terms, given on or before the first day.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] },
        { t: 'card', title: 'Holiday policy', text: 'How much holiday your team gets, how to book it and what happens at the end of the year.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] },
        { t: 'card', title: 'First written warning', text: 'Put a conduct or performance concern in writing, with what must change and by when.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] },
        { t: 'card', title: 'Resignation acceptance letter', text: 'Accept a resignation and confirm the last day, notice and final pay.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] },
        { t: 'text', muted: true, text: 'When the search finds nothing: Nothing matches that. Try other words, or another stage.' }
      ],
      [
        { t: 'card', title: 'Offer letter', text: 'Offer someone the job in writing: the role, pay, start date and any conditions.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] },
        { t: 'card', title: 'Employment contract', text: 'The written statement of the main terms, given on or before the first day.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] }
      ],
      [
        { t: 'card', title: 'Holiday policy', text: 'How much holiday your team gets, how to book it and what happens at the end of the year.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] }
      ],
      [
        { t: 'card', title: 'First written warning', text: 'Put a conduct or performance concern in writing, with what must change and by when.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] }
      ],
      [
        { t: 'card', title: 'Resignation acceptance letter', text: 'Accept a resignation and confirm the last day, notice and final pay.',
          rows: [ { title: 'Checked 1 Dec 2026', sub: 'A template only. Have a solicitor check it before you use it.' } ],
          buttons: [ { label: 'Use this template', style: 'primary', open: 'screen:hrTplUse' }, { label: 'More actions', icon: 'ellipsis', style: 'quiet', open: 'popup:hrTplCardMenu' } ] }
      ]
    ] },
    { t: 'card', icon: 'briefcase', title: 'Paying a contractor? Read about IR35',
      text: 'If someone works for you through their own company, the off-payroll working rules can apply. Two quick questions tell you who decides, and what you must do.',
      buttons: [ { label: 'IR35 and contractors', style: 'secondary', open: 'screen:hrIr35' } ] },
    { t: 'section', title: 'Need a contract signed?' },
    { t: 'text', text: 'Download or send the template, then have it signed online on their site and keep the signed copy in your Documents.' },
    { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' },
      text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
      buttons: [ { label: 'Open Signable', icon: 'external-link', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
    { t: 'text', muted: true, text: 'Signable is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.' },
    { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' },
      text: 'Send a document to be signed online, and keep the signed copy.',
      buttons: [ { label: 'Open Zoho Sign', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] },
    { t: 'text', muted: true, text: 'Zoho Sign is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.' }
  ]
});

/* The card's "..." on a phone (CPopupMenuButton with one item, Preview). */
BB.popup('hrTplCardMenu', { items: [ { icon: 'eye', label: 'Preview', open: 'sheet:hrTplPreview' } ] });

BB.sheet('hrTplPreview', {
  title: 'Offer letter',
  full: true,
  body: [
    { t: 'text', text: 'Offer someone the job in writing: the role, pay, start date and any conditions.' },
    { t: 'article', title: 'Offer of employment', text: 'Dear [Their name],\n\nWe are pleased to offer you the job of [Job title] at Bright Bakes Ltd, starting on [Start date].\n\nYour pay will be [Pay] a year, paid monthly. This offer depends on a satisfactory right-to-work check.\n\nPlease confirm you accept by [Reply by].' },
    { t: 'section', title: 'The law it follows' },
    { t: 'rows', items: [
      { icon: 'external-link', title: 'Employment contracts and conditions (opens in a new tab)', open: 'toast:Opens GOV.UK in the browser' },
      { icon: 'external-link', title: 'Check a job applicant\'s right to work (opens in a new tab)', open: 'toast:Opens GOV.UK in the browser' }
    ] },
    { t: 'note', tone: 'warning', icon: 'info', text: 'A template only. Have a solicitor check it before you use it.' }
  ],
  actions: [ { label: 'Use this template', style: 'primary', open: 'close+screen:hrTplUse' } ]
});

/* Use this template (use_template_screen.dart): Who → Details → Read → Saved */
BB.screen('hrTplUse', {
  title: 'Offer letter',
  body: [
    { t: 'intro', text: 'Offer someone the job in writing: the role, pay, start date and any conditions.' },
    { t: 'steps', items: [
      { title: '1. Who is it for?', sub: 'Now' },
      { title: '2. The details' },
      { title: '3. Read it through' }
    ] },
    { t: 'section', title: 'Who is it for?' },
    { t: 'text', text: 'Choose someone on your team and I\'ll fill in their name, job, pay and dates.' },
    { t: 'field', label: 'The person', kind: 'select', value: 'Tom Reid, Marketing assistant', open: 'popup:hrTplPickPerson' },
    { t: 'button', label: 'Next: the details', style: 'primary', open: 'screen:hrTplUseDetails' },
    { t: 'gap' },
    { t: 'section', title: 'Need it signed?' },
    { t: 'text', text: 'Send the file to be signed online on their site, then upload the signed copy to your Documents.' },
    { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
      buttons: [ { label: 'Open Signable', icon: 'external-link', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
    { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a document to be signed online, and keep the signed copy.',
      buttons: [ { label: 'Open Zoho Sign', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] }
  ]
});

BB.popup('hrTplPickPerson', { items: [
  { label: 'Someone not on the team yet' },
  { label: 'Tom Reid, Marketing assistant', check: true },
  { label: 'Asha Shah, Co-founder' }
] });

BB.screen('hrTplUseDetails', {
  title: 'Offer letter',
  body: [
    { t: 'steps', items: [
      { title: '1. Who is it for?', done: true, open: 'back' },
      { title: '2. The details', sub: 'Now' },
      { title: '3. Read it through' }
    ] },
    { t: 'section', title: 'The details' },
    { t: 'text', text: 'I\'ve filled in what I already know. Fields marked * are needed.' },
    { t: 'field', label: 'Their name *', value: 'Tom Reid' },
    { t: 'field', label: 'Job title *', value: 'Marketing assistant' },
    { t: 'field', label: 'Pay *', kind: 'money', value: '£28,000' },
    { t: 'field', label: 'Start date *', kind: 'date', value: '1 Dec 2026', placeholder: 'Pick a day' },
    { t: 'field', label: 'Hours', kind: 'select', value: 'Full time', placeholder: 'Choose one', open: 'popup:hrTplPickHours' },
    { t: 'field', label: 'Reply by', kind: 'date', placeholder: 'Pick a day' },
    { t: 'section', title: 'Clauses you can leave out' },
    { t: 'text', muted: true, text: 'Each one is on to start with. Switch one off to leave it out of the document.' },
    { t: 'rows', items: [
      { title: 'Probation period', sub: 'It says: “The first 3 months of your job are a probation period.”', toggle: true, on: true },
      { title: 'References', sub: 'It says: “This offer depends on two references we are happy with.”', toggle: true, on: true }
    ] },
    { t: 'buttons', items: [
      { label: 'Back', style: 'secondary', open: 'back' },
      { label: 'Next: read it through', style: 'primary', open: 'screen:hrTplUseRead' }
    ] },
    { t: 'text', muted: true, text: 'When a needed field is blank: Still needed: Their name.' }
  ]
});

BB.popup('hrTplPickHours', { items: [
  { label: 'Choose one' },
  { label: 'Full time', check: true },
  { label: 'Part time' }
] });

BB.screen('hrTplUseRead', {
  title: 'Offer letter',
  body: [
    { t: 'steps', items: [
      { title: '1. Who is it for?', done: true },
      { title: '2. The details', done: true, open: 'back' },
      { title: '3. Read it through', sub: 'Now' }
    ] },
    { t: 'section', title: 'Read it through' },
    { t: 'inline', label: 'Offer of employment', kind: 'area', value: 'Dear Tom Reid,\n\nWe are pleased to offer you the job of Marketing assistant at Bright Bakes Ltd, starting on 1 Dec 2026.', hint: 'Edit this paragraph', save: 'Keep my words', cancel: 'Cancel' },
    { t: 'inline', kind: 'area', value: 'Your pay will be £28,000 a year, paid monthly. This offer depends on a satisfactory right-to-work check.', hint: 'Edit this paragraph', save: 'Keep my words', cancel: 'Cancel' },
    { t: 'inline', kind: 'area', value: 'The first 3 months of your job are a probation period.', hint: 'Edit this paragraph', save: 'Keep my words', cancel: 'Cancel' },
    { t: 'note', tone: 'warning', icon: 'info', text: 'A template only. Have a solicitor check it before you use it.' },
    { t: 'buttons', items: [
      { label: 'Back', style: 'secondary', open: 'back' },
      { label: 'Save to Documents', icon: 'check', style: 'primary', open: 'screen:hrTplSaved' }
    ] }
  ]
});

BB.screen('hrTplSaved', {
  title: 'Saved',
  body: [
    { t: 'card', icon: 'circle-check', tone: 'success', text: 'Saved to your Documents as Offer letter - Tom Reid.',
      buttons: [
        { label: 'Download PDF', icon: 'download', style: 'secondary', open: 'toast:Downloaded. Opening it now.' },
        { label: 'Download Word', icon: 'download', style: 'secondary', open: 'toast:Downloaded. Opening it now.' },
        { label: 'Open Documents', icon: 'folder-open', style: 'secondary', open: 'screen:documents' },
        { label: 'Send it', icon: 'mail', style: 'secondary', open: 'screen:email' }
      ] },
    { t: 'section', title: 'Need it signed?' },
    { t: 'text', text: 'Send the file to be signed online on their site, then upload the signed copy to your Documents.' },
    { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
      buttons: [ { label: 'Open Signable', icon: 'external-link', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
    { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a document to be signed online, and keep the signed copy.',
      buttons: [ { label: 'Open Zoho Sign', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] }
  ]
});

/* IR35 and contractors (ir35_screen.dart) + its guide */
BB.screen('hrIr35', {
  title: 'IR35 and contractors',
  large: true,
  body: [
    { t: 'intro', text: 'If you pay a contractor who works through their own company, the off-payroll working rules, known as IR35, can apply. This tells you who decides, and what you must do.' },
    { t: 'card', icon: 'briefcase', title: 'IR35 and paying a contractor',
      text: 'Two quick questions, then who decides whether IR35 applies, what you must do, and the official pages for each step. Written for the UK. About two minutes.',
      buttons: [ { label: 'I\'ll do it myself', icon: 'arrow-down', style: 'primary', open: 'screen:hrIr35Guide' } ] },
    { t: 'text', muted: true, text: 'This is a guide. CAI does not do these steps for you.' }
  ]
});

BB.screen('hrIr35Guide', {
  title: 'IR35 and paying a contractor',
  body: [
    { t: 'intro', title: 'I\'ll do it myself', text: 'Two quick questions, then who decides whether IR35 applies, what you must do, and the official pages for each step. Written for the UK. About two minutes.' },
    { t: 'progress', label: 'Question 1 of 2', value: 0.5 },
    { t: 'section', title: 'How does the contractor work for you?' },
    { t: 'text', muted: true, text: 'IR35 only applies when a worker supplies their services through their own company or similar.' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'Through their own limited company', open: 'screen:hrIr35GuideSize' },
      { icon: 'circle', title: 'In their own name, as a sole trader', open: 'screen:hrIr35GuideSize' },
      { icon: 'circle', title: 'Through an agency or an umbrella company', open: 'screen:hrIr35GuideSize' },
      { icon: 'circle', title: 'I do not know', open: 'screen:hrIr35GuideSize' }
    ] },
    { t: 'button', label: 'Close the guide', icon: 'x', style: 'quiet', open: 'back' },
    { t: 'text', muted: true, text: 'A guide, not advice. It follows the official pages, and the official pages decide.' }
  ]
});

BB.screen('hrIr35GuideSize', {
  title: 'IR35 and paying a contractor',
  body: [
    { t: 'progress', label: 'Question 2 of 2', value: 1 },
    { t: 'section', title: 'How big is your business?' },
    { t: 'text', muted: true, text: 'Only the client\'s size matters. A small private-sector client does not decide the contractor\'s status.' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'Small: it meets fewer than 2 of the 3 limits', open: 'screen:hrIr35Plan' },
      { icon: 'circle', title: 'Medium or large: it meets 2 or more of the 3 limits', open: 'screen:hrIr35Plan' },
      { icon: 'circle', title: 'I do not know', open: 'screen:hrIr35Plan' }
    ] },
    { t: 'buttons', items: [
      { label: 'Back', icon: 'arrow-left', style: 'quiet', open: 'back' },
      { label: 'Start again', icon: 'rotate-ccw', style: 'quiet', open: 'back' }
    ] },
    { t: 'text', muted: true, text: 'A guide, not advice. It follows the official pages, and the official pages decide.' }
  ]
});

BB.screen('hrIr35Plan', {
  title: 'IR35 and paying a contractor',
  body: [
    { t: 'note', icon: 'circle-check', tone: 'success', text: 'Looks good' },
    { t: 'intro', title: 'The contractor\'s own company decides, not you', text: 'When the client is a small private-sector business, the worker\'s intermediary is responsible for deciding their employment status and whether the rules apply. You do not issue a status determination.' },
    { t: 'checks', items: [
      { title: 'If the contractor or their company asks, you must confirm your size.', on: true },
      { title: 'If your business grows to meet 2 of the 3 limits, the rules change and you become responsible.', on: true }
    ] },
    { t: 'section', title: 'Your steps' },
    { t: 'progress', label: '0 of 5 ticked off. Ticks last for this visit only.', value: 0 },
    { t: 'card', title: 'Step 1 · Know what IR35 is', text: 'The off-payroll working rules, often called IR35, make sure a worker pays broadly the same Income Tax and National Insurance as an employee would. They apply when someone supplies their services through their own intermediary, usually a limited company, and would have been an employee if you had hired them directly. They apply contract by contract, and a contract can be written, spoken or implied.', buttons: [ { label: 'Understanding off-payroll working (IR35) (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 2 · Confirm you are small, and keep proof', text: 'Keep the figures that show you are under the limits. A small client must confirm its size if the worker or the contracting party asks.' },
    { t: 'card', title: 'Step 3 · Check your business\'s size against the limits', text: 'A company is medium or large if it meets 2 or more of: turnover of more than £10.2 million, a balance sheet total of more than £5.1 million, or more than 50 employees. Public authorities are covered whatever their size. Check the financial year in which your accounts filing period ended, before the start of the tax year. These limits can change, so check the official page for the current ones.', buttons: [ { label: 'Off-payroll working rules for clients (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'card', title: 'Step 4 · Agree the work in writing', text: 'Write down what they will do, by when, what you will pay and how, and that they invoice you.' },
    { t: 'card', title: 'Step 5 · Check their right to work', text: 'Check it as you would an employee\'s.', buttons: [ { label: 'Check a job applicant\'s right to work (opens in your browser)', icon: 'arrow-up-right', style: 'link', open: 'toast:Opens GOV.UK in the browser' } ] },
    { t: 'button', label: 'Ask CAI about this', icon: 'sparkles', style: 'primary', open: 'chat' },
    { t: 'text', muted: true, text: 'CAI takes your answers with you, so you do not start again.' },
    { t: 'buttons', items: [
      { label: 'Back', icon: 'arrow-left', style: 'quiet', open: 'back' },
      { label: 'Start again', icon: 'rotate-ccw', style: 'quiet', open: 'screen:hrIr35Guide' }
    ] },
    { t: 'text', muted: true, text: 'A guide, not advice. It follows the official pages, and the official pages decide.' }
  ]
});

BB.screen('team', {
  title: 'Manage team & roles',
  hub: 'HR Hub',
  large: true,
  actions: [
    { icon: 'search', label: 'Search your team', open: 'screen:teamSearch' },
    { icon: 'ellipsis', label: 'More', open: 'popup:teamMore' },
    { icon: 'user-plus', label: 'Invite your team', open: 'sheet:teamInvite' }
  ],
  body: [
    { t: 'text', text: 'Everyone who works on the business with you, in one place. Add everyone here, and choose what each person can see and do.' },
    { t: 'progress', label: '3 of 4 seats used · 1 free', value: 0.75 },
    { t: 'chips', items: ['All', 'Active', 'Invited'], sel: 0, bodies: [
      [ { t: 'rows', title: 'Owner', items: [
        { avatar: 'RK', title: 'Rajesh Kumar', sub: 'rajesh@brightbakes.co.uk · Active · Last here just now', badge: { label: 'Owner', tone: 'info' } }
      ] },
        { t: 'rows', title: 'Members · 1', items: [
        { avatar: 'AS', title: 'Asha Shah', sub: 'asha@brightbakes.co.uk · Active · Last here 2 hours ago', badge: { label: 'Admin' }, chevron: true, open: 'sheet:teamPerson' }
      ] },
        { t: 'rows', title: 'Invited · 1', items: [
        { avatar: 'TR', title: 'Tom Reid', sub: 'tom@brightbakes.co.uk · Invited · invited 18 Dec 2026', badge: { label: 'Member', tone: 'warning' }, chevron: true, open: 'sheet:teamInviteDetail' },
        { icon: 'plus', title: 'Invite a teammate', open: 'sheet:teamInvite' }
      ] } ],
      [ { t: 'rows', title: 'Owner', items: [
        { avatar: 'RK', title: 'Rajesh Kumar', sub: 'rajesh@brightbakes.co.uk · Active · Last here just now', badge: { label: 'Owner', tone: 'info' } }
      ] },
        { t: 'rows', title: 'Members · 1', items: [
        { avatar: 'AS', title: 'Asha Shah', sub: 'asha@brightbakes.co.uk · Active · Last here 2 hours ago', badge: { label: 'Admin' }, chevron: true, open: 'sheet:teamPerson' },
        { icon: 'plus', title: 'Invite a teammate', open: 'sheet:teamInvite' }
      ] } ],
      [ { t: 'rows', title: 'Invited · 1', items: [
        { avatar: 'TR', title: 'Tom Reid', sub: 'tom@brightbakes.co.uk · Invited · invited 18 Dec 2026', badge: { label: 'Member', tone: 'warning' }, chevron: true, open: 'sheet:teamInviteDetail' },
        { icon: 'plus', title: 'Invite a teammate', open: 'sheet:teamInvite' }
      ] } ]
    ] }
  ]
});

/* The bar's "..." (CPopupMenuButton): Roles, Sort your team, Add seats. */
BB.popup('teamMore', { items: [
  { icon: 'shield-check', label: 'Roles', open: 'screen:teamRoles' },
  { icon: 'arrow-up-down', label: 'Sort your team', open: 'sheet:teamSort' },
  { icon: 'plus', label: 'Add seats', open: 'sheet:teamSeats' }
] });

BB.sheet('teamSort', {
  title: 'Sort your team',
  body: [
    { t: 'rows', items: [
      { title: 'Newest first', badge: { label: 'Chosen', tone: 'brand' }, open: 'close' },
      { title: 'Name A to Z', open: 'close' }
    ] }
  ]
});

BB.screen('teamSearch', {
  title: 'Search your team',
  search: 'Search your team',
  body: [
    { t: 'rows', title: 'Owner', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'rajesh@brightbakes.co.uk · Active · Last here just now', badge: { label: 'Owner', tone: 'info' } }
    ] },
    { t: 'rows', title: 'Members · 1', items: [
      { avatar: 'AS', title: 'Asha Shah', sub: 'asha@brightbakes.co.uk · Active · Last here 2 hours ago', badge: { label: 'Admin' }, chevron: true, open: 'sheet:teamPerson' }
    ] },
    { t: 'rows', title: 'Invited · 1', items: [
      { avatar: 'TR', title: 'Tom Reid', sub: 'tom@brightbakes.co.uk · Invited · invited 18 Dec 2026', badge: { label: 'Member', tone: 'warning' }, chevron: true, open: 'sheet:teamInviteDetail' }
    ] },
    { t: 'text', muted: true, text: 'When nothing matches: Nobody on your team matches “Sam”.' }
  ]
});

BB.sheet('teamPerson', {
  title: 'Asha Shah',
  body: [
    { t: 'card', avatar: 'AS', title: 'asha@brightbakes.co.uk', text: 'Last here 2 hours ago', badge: { label: 'Admin' } },
    { t: 'kv', items: [ ['Joined', 'October 14, 2026'] ] },
    { t: 'fold', title: 'Change role', body: [
      { t: 'field', label: 'Asha\'s role', value: 'Admin', kind: 'select', open: 'popup:teamRolePick' },
      { t: 'text', text: 'What each role can see and do is set on the Roles page.' },
      { t: 'buttons', items: [
        { label: 'Cancel', style: 'quiet', open: 'fold:close' },
        { label: 'Save', style: 'primary', open: 'close+toast:Saved. Asha sees the change straight away.' }
      ] }
    ] },
    { t: 'button', label: 'Remove Asha', icon: 'trash-2', style: 'danger', open: 'close+sheet:teamRemove' }
  ]
});

/* The role box is a CSelect (DropdownButton): a pop-up list. */
BB.popup('teamRolePick', { items: [
  { label: 'Admin', check: true },
  { label: 'Member' },
  { label: 'Viewer' },
  { label: 'Sales team' }
] });

BB.sheet('teamRemove', {
  title: 'Remove Asha from the team?',
  text: 'Asha is signed out straight away and the seat is free again. Everything Asha added stays with the business.',
  actions: [
    { label: 'Remove Asha', style: 'danger', open: 'close+toast:Asha is off the team, and the seat is free again.' },
    { label: 'Keep Asha', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('teamInviteDetail', {
  title: 'Tom Reid',
  body: [
    { t: 'kv', items: [
      ['Name', 'Tom Reid'],
      ['Email', 'tom@brightbakes.co.uk'],
      ['Role', 'Member'],
      ['Status', 'Invited'],
      ['Sent', 'December 18, 2026'],
      ['Works until', 'December 25, 2026']
    ] },
    { t: 'buttons', items: [
      { label: 'Send again', icon: 'mail', style: 'secondary', open: 'close+toast:Invite sent to tom@brightbakes.co.uk. It works for 7 days.' },
      { label: 'Cancel invite', icon: 'x', style: 'quiet', open: 'close' }
    ] }
  ]
});

BB.sheet('teamInvite', {
  title: 'Invite your team',
  body: [
    { t: 'field', label: 'Name', placeholder: 'Full name', kind: 'text' },
    { t: 'field', label: 'Email', placeholder: 'name@example.com', kind: 'email' },
    { t: 'field', label: 'Role', value: 'Admin', kind: 'select', open: 'popup:teamRolePick' },
    { t: 'text', text: 'The person you invite gets an email from BossBuddy with a link to join, and signs in with a code, so there\'s no password to share.' }
  ],
  actions: [
    { label: 'Send invite', style: 'primary', open: 'close+toast:Invite sent to sam@brightbakes.co.uk. It works for 7 days.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('teamSeats', {
  title: 'Add seats',
  full: true,
  body: [
    { t: 'note', icon: 'info', tone: 'brand', text: 'All 4 seats are in use. Add one here to invite someone.' },
    { t: 'intro', title: 'Build your team. Grow together.', text: 'Invite your co-founders and team members to join you on BossBuddy. Give everyone their own login so you can chat, collaborate, share documents, manage customers, invoices and business activities, all in one place.' },
    { t: 'text', text: 'Build your team and grow your business together, for less.' },
    { t: 'stats', items: [ { label: 'per person, per month', value: '£10' } ] },
    { t: 'text', muted: true, text: 'You pay £10 a person each month, on 3 January 2027, with your plan.' },
    { t: 'section', title: 'People to add' },
    { t: 'segmented', items: ['−', '1 person', '+'], sel: 1 },
    { t: 'text', text: 'Adding 1 person: £3.55 today.' },
    { t: 'text', text: 'Then £40.00 for 4 people from 3 January 2027.' },
    { t: 'text', muted: true, text: 'Charged to the card you pay your plan with. You can remove people any time from the next month.' }
  ],
  actions: [
    { label: 'Pay £3.55', style: 'primary', open: 'close+sheet:teamSeatsPaid' }
  ]
});

BB.sheet('teamSeatsPaid', {
  title: 'Add seats',
  body: [
    { t: 'note', tone: 'success', text: 'Paid £3.55. 1 more person can join your team now.' }
  ],
  actions: [
    { label: 'Invite your team', style: 'primary', open: 'close+sheet:teamInvite' }
  ]
});

BB.sheet('teamPitch', {
  body: [
    { t: 'card', icon: 'users', tone: 'brand', title: 'Build your team. Grow together.', text: 'Invite your co-founders and team members to join you on BossBuddy. Give everyone their own login so you can chat, collaborate, share documents, manage customers, invoices and business activities, all in one place.' },
    { t: 'text', text: 'Build your team and grow your business together, for less.' },
    { t: 'text', text: 'Keep your existing plan at its original price and add co-founders or team members at a special discounted rate of just £10 per person, per month.' },
    { t: 'stats', items: [ { label: 'per person, per month', value: '£10' } ] },
    { t: 'section', title: 'People to add' },
    { t: 'segmented', items: ['−', '1 person', '+'], sel: 1 },
    { t: 'text', text: 'Adding 1 person: £3.55 today.' },
    { t: 'text', text: 'Then £10.00 for 1 person from 3 January 2027.' },
    { t: 'text', muted: true, text: 'Charged to the card you pay your plan with. You can remove people any time from the next month.' }
  ],
  actions: [
    { label: 'Pay £3.55', style: 'primary', open: 'close+sheet:teamSeatsPaid' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.screen('teamEmpty', {
  title: 'Manage team & roles',
  hub: 'HR Hub',
  large: true,
  actions: [
    { icon: 'search', label: 'Search your team', open: 'screen:teamSearch' },
    { icon: 'ellipsis', label: 'More', open: 'popup:teamMore' },
    { icon: 'tag', label: 'Team plans', open: 'sheet:teamPitch' },
    { icon: 'user-plus', label: 'Invite your team', open: 'sheet:teamSeats' }
  ],
  body: [
    { t: 'text', text: 'Everyone who works on the business with you, in one place. Add everyone here, and choose what each person can see and do.' },
    { t: 'progress', label: '0 of 0 seats used · 0 free', value: 0 },
    { t: 'chips', items: ['All', 'Active', 'Invited'], sel: 0 },
    { t: 'rows', title: 'Owner', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'rajesh@brightbakes.co.uk · Active · Last here just now', badge: { label: 'Owner', tone: 'info' } },
      { icon: 'plus', title: 'Invite a teammate', open: 'sheet:teamSeats' }
    ] },
    { t: 'empty', icon: 'users', title: 'Nobody else yet', text: 'Invite the people you work with, and choose what each person can do. You can also ask me in the chat and I\'ll set it up.', button: { label: 'Invite your team', open: 'sheet:teamSeats' } },
    { t: 'button', label: 'Add seats', icon: 'plus', style: 'secondary', open: 'sheet:teamSeats' }
  ]
});

BB.screen('teamRoles', {
  title: 'Roles',
  large: true,
  actions: [ { icon: 'plus', label: 'Make a new role', open: 'screen:teamRoleNew' } ],
  body: [
    { t: 'text', text: 'A role decides what someone can see and do. Everyone on a role gets the same.' },
    { t: 'section', title: 'Your roles' },
    { t: 'text', muted: true, text: 'Open one to see what it can do.' },
    { t: 'card', title: 'Owner', text: 'Everything, including the plan and payment. That\'s you.' },
    { t: 'card', title: 'Admin', badge: { label: 'Built in' }, text: 'Everything except the plan and payment. Can manage the team.', value: '1 person', open: 'screen:teamRoleBuiltIn' },
    { t: 'card', title: 'Member', badge: { label: 'Built in' }, text: 'Day-to-day work. Can view money, banking and shares.', value: '1 person', open: 'screen:teamRoleBuiltIn' },
    { t: 'card', title: 'Viewer', badge: { label: 'Built in' }, text: 'Can look at everything, change nothing.', value: '0 people', open: 'screen:teamRoleBuiltIn' },
    { t: 'card', title: 'Sales team', text: 'Sales, Customers and Invoicing.', value: '0 people', open: 'screen:teamRoleEdit' }
  ]
});

BB.screen('teamRoleBuiltIn', {
  title: 'Admin',
  body: [
    { t: 'intro', title: 'Admin', text: 'Everything except the plan and payment. Can manage the team. It comes built in, so it stays as it is.' },
    { t: 'note', icon: 'lock', tone: 'brand', text: 'It comes built in, so it stays as it is. Copy it to make one you can change.', action: { label: 'Copy', open: 'screen:teamRoleCopy' } },
    { t: 'section', title: 'For each part of BossBuddy' },
    { t: 'text', muted: true, text: 'None: hidden · View: look only · Manage: change' },
    { t: 'rows', items: [
      { title: 'Sales', value: 'Manage' },
      { title: 'Customers', value: 'Manage' },
      { title: 'Find customers', value: 'Manage' },
      { title: 'Invoicing', value: 'Manage' },
      { title: 'Money', value: 'Manage' },
      { title: 'Banking', value: 'Manage' },
      { title: 'Reports', value: 'Manage' },
      { title: 'HR', value: 'Manage' },
      { title: 'Social media', value: 'Manage' },
      { title: 'Email', value: 'Manage' },
      { title: 'Research', value: 'Manage' },
      { title: 'Reminders', value: 'Manage' },
      { title: 'Calendar', value: 'Manage' },
      { title: 'Scheduler', value: 'Manage' },
      { title: 'Your company', value: 'Manage' },
      { title: 'Shareholding', value: 'Manage' },
      { title: 'Documents', value: 'Manage' },
      { title: 'Website', value: 'Manage' },
      { title: 'App', value: 'Manage' },
      { title: 'Idea Lab', value: 'Manage' },
      { title: 'Brand', value: 'Manage' },
      { title: 'Apps', value: 'Manage' },
      { title: 'Activity', value: 'View' }
    ] },
    { t: 'section', title: 'Things that go outside the business' },
    { t: 'rows', items: [
      { title: 'Send invoices and reminders', toggle: true, on: true },
      { title: 'Send emails and letters', toggle: true, on: true },
      { title: 'Send invites', toggle: true, on: true },
      { title: 'Schedule things to run on their own', toggle: true, on: true },
      { title: 'Approve cards', toggle: true, on: true }
    ] },
    { t: 'section', title: 'How much CAI does on its own' },
    { t: 'rows', items: [
      { icon: 'circle-dot', title: 'Review', sub: 'CAI asks before doing anything' },
      { icon: 'circle', title: 'Auto', sub: 'CAI gets on with small things and tells them after' }
    ] },
    { t: 'text', text: 'Even on Auto, CAI only sends things this role is allowed to send.' },
    { t: 'buttons', items: [
      { label: 'Copy this role', icon: 'copy', style: 'primary', open: 'screen:teamRoleCopy' },
      { label: 'Back to roles', icon: 'arrow-left', style: 'quiet', open: 'back' }
    ] }
  ]
});

BB.screen('teamRoleNew', {
  title: 'Roles',
  body: [
    { t: 'intro', title: 'A new role', text: 'For each part of BossBuddy, choose what this role can do.' },
    { t: 'field', label: 'Name', placeholder: 'Sales team', kind: 'text' },
    { t: 'section', title: 'For each part of BossBuddy' },
    { t: 'text', muted: true, text: 'None: hidden · View: look only · Manage: change' },
    { t: 'text', text: 'Sales' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'Customers' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'Invoicing' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'Money' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'Banking' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'HR' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'Calendar' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'Documents' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'section', title: 'Things that go outside the business' },
    { t: 'rows', items: [
      { title: 'Send invoices and reminders', sub: 'Set Invoicing to Can manage first.', toggle: true, on: false },
      { title: 'Send emails and letters', sub: 'Set Email to Can manage first.', toggle: true, on: false },
      { title: 'Send invites', sub: 'Set Calendar to Can manage first.', toggle: true, on: false },
      { title: 'Schedule things to run on their own', sub: 'Set Scheduler to Can manage first.', toggle: true, on: false },
      { title: 'Approve cards', toggle: true, on: false }
    ] },
    { t: 'section', title: 'How much CAI does on its own' },
    { t: 'segmented', items: ['Review', 'Auto'], sel: 0 },
    { t: 'text', muted: true, text: 'Review: CAI asks before doing anything. Auto: CAI gets on with small things and tells them after.' },
    { t: 'text', text: 'Even on Auto, CAI only sends things this role is allowed to send.' }
  ],
  footer: [
    { label: 'Save role', style: 'primary', open: 'toast:Saved. Everyone on Sales team has this from now on.' },
    { label: 'Cancel', style: 'quiet', open: 'back' }
  ]
});

BB.screen('teamRoleCopy', {
  title: 'Roles',
  body: [
    { t: 'intro', title: 'Admin', text: 'For each part of BossBuddy, choose what this role can do.' },
    { t: 'field', label: 'Name', value: 'Admin copy', placeholder: 'Sales team', kind: 'text' },
    { t: 'section', title: 'For each part of BossBuddy' },
    { t: 'text', muted: true, text: 'None: hidden · View: look only · Manage: change' },
    { t: 'text', text: 'Sales' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'Customers' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'Invoicing' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'Money' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'Banking' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'HR' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'section', title: 'Things that go outside the business' },
    { t: 'rows', items: [
      { title: 'Send invoices and reminders', toggle: true, on: true },
      { title: 'Send emails and letters', toggle: true, on: true },
      { title: 'Send invites', toggle: true, on: true },
      { title: 'Schedule things to run on their own', toggle: true, on: true },
      { title: 'Approve cards', toggle: true, on: true }
    ] },
    { t: 'section', title: 'How much CAI does on its own' },
    { t: 'segmented', items: ['Review', 'Auto'], sel: 0 },
    { t: 'text', text: 'Even on Auto, CAI only sends things this role is allowed to send.' }
  ],
  footer: [
    { label: 'Save role', style: 'primary', open: 'toast:Saved. Everyone on Admin copy has this from now on.' },
    { label: 'Cancel', style: 'quiet', open: 'back' }
  ]
});

BB.screen('teamRoleEdit', {
  title: 'Roles',
  body: [
    { t: 'intro', title: 'Sales team', text: 'For each part of BossBuddy, choose what this role can do.' },
    { t: 'field', label: 'Name', value: 'Sales team', placeholder: 'Sales team', kind: 'text' },
    { t: 'section', title: 'For each part of BossBuddy' },
    { t: 'text', muted: true, text: 'None: hidden · View: look only · Manage: change' },
    { t: 'text', text: 'Sales' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'Customers' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'Invoicing' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 2 },
    { t: 'text', text: 'Money' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'Banking' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'text', text: 'HR' }, { t: 'segmented', items: ['None', 'View', 'Manage'], sel: 0 },
    { t: 'section', title: 'Things that go outside the business' },
    { t: 'rows', items: [
      { title: 'Send invoices and reminders', toggle: true, on: true },
      { title: 'Send emails and letters', sub: 'Set Email to Can manage first.', toggle: true, on: false },
      { title: 'Send invites', sub: 'Set Calendar to Can manage first.', toggle: true, on: false },
      { title: 'Schedule things to run on their own', sub: 'Set Scheduler to Can manage first.', toggle: true, on: false },
      { title: 'Approve cards', toggle: true, on: false }
    ] },
    { t: 'section', title: 'How much CAI does on its own' },
    { t: 'segmented', items: ['Review', 'Auto'], sel: 0 },
    { t: 'text', text: 'Even on Auto, CAI only sends things this role is allowed to send.' }
  ],
  footer: [
    { label: 'Save role', style: 'primary', open: 'toast:Saved. Everyone on Sales team has this from now on.' },
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Delete role', style: 'danger', open: 'sheet:teamRoleDelete' }
  ]
});

BB.sheet('teamRoleDelete', {
  title: 'Delete Sales team?',
  text: 'It goes for good. If anyone is on it, I\'ll tell you who to move first.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+toast:Sales team is gone.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.screen('teamJoin', {
  title: 'Join Bright Bakes Ltd on BossBuddy',
  large: true,
  actions: [ { icon: 'x', label: 'Close', open: 'back' } ],
  body: [
    { t: 'text', text: 'Rajesh Kumar added you to the team.' },
    { t: 'field', label: 'Your name', placeholder: 'Sam Patel', kind: 'text' },
    { t: 'text', text: 'We\'ll send a code to t**@brightbakes.co.uk to check it\'s you.' },
    { t: 'button', label: 'Send my code', icon: 'arrow-right', style: 'primary', open: 'screen:teamJoinCode' }
  ]
});

BB.screen('teamJoinCode', {
  title: 'We\'ve sent a 6-digit code to t**@brightbakes.co.uk.',
  large: true,
  actions: [ { icon: 'x', label: 'Close', open: 'back' } ],
  body: [
    { t: 'field', label: 'Your code', placeholder: '6-digit code', kind: 'text' },
    { t: 'text', muted: true, text: 'Didn\'t get it? You can ask again in 30s.' },
    { t: 'button', label: 'Join the team', style: 'primary', open: 'screen:teamJoined' },
    { t: 'button', label: 'Send it again', style: 'link', open: 'toast:Sending your code…' }
  ]
});

BB.screen('teamJoined', {
  title: 'You\'re in.',
  large: true,
  body: [
    { t: 'text', text: 'Taking you to Bright Bakes Ltd now.' },
    { t: 'button', label: 'Close', icon: 'x', style: 'quiet', open: 'home' }
  ]
});

BB.screen('teamJoinRanOut', {
  title: 'This invite has run out.',
  large: true,
  actions: [ { icon: 'x', label: 'Close', open: 'back' } ],
  body: [
    { t: 'text', text: 'Ask Rajesh Kumar to send you a new one. It only takes them a moment.' }
  ]
});

BB.screen('teamJoinOtherAccount', {
  title: 'You\'re signed in as another account.',
  large: true,
  actions: [ { icon: 'x', label: 'Close', open: 'back' } ],
  body: [
    { t: 'text', text: 'Sign out first, and I\'ll bring you straight back here.' },
    { t: 'button', label: 'Sign out', style: 'primary', open: 'screen:teamJoin' }
  ]
});

BB.screen('teamChat', {
  title: 'Chat',
  actions: [ { icon: 'search', label: 'Search chats and people', open: 'screen:teamChatSearch' } ],
  body: [ { t: 'chips', items: ['All', 'Unread · 2', 'Groups'], sel: 0, bodies: [
    [
      { t: 'rows', items: [
        { avatar: 'AS', title: 'Asha Shah', sub: 'Patel Homes paid INV-0001 this morning', value: '09:12', badge: { label: '2', tone: 'brand' }, open: 'screen:teamChatRoom' },
        { icon: 'users', title: 'Christmas orders', sub: 'Tom Reid: Green Leaf Cafe wants 40 more boxes', value: 'Yesterday', badge: { label: '1', tone: 'brand' }, open: 'screen:teamChatGroup' },
        { avatar: 'TR', title: 'Tom Reid', sub: 'You: Thanks, see you at 9', value: 'Mon', open: 'screen:teamChatRoomTom' }
      ] },
      { t: 'text', text: 'Only the people in a chat can see it.', muted: true }
    ],
    [
      { t: 'rows', items: [
        { avatar: 'AS', title: 'Asha Shah', sub: 'Patel Homes paid INV-0001 this morning', value: '09:12', badge: { label: '2', tone: 'brand' }, open: 'screen:teamChatRoom' },
        { icon: 'users', title: 'Christmas orders', sub: 'Tom Reid: Green Leaf Cafe wants 40 more boxes', value: 'Yesterday', badge: { label: '1', tone: 'brand' }, open: 'screen:teamChatGroup' }
      ] },
      { t: 'text', text: 'Only the people in a chat can see it.', muted: true }
    ],
    [
      { t: 'rows', items: [
        { icon: 'users', title: 'Christmas orders', sub: 'Tom Reid: Green Leaf Cafe wants 40 more boxes', value: 'Yesterday', badge: { label: '1', tone: 'brand' }, open: 'screen:teamChatGroup' }
      ] },
      { t: 'text', text: 'Only the people in a chat can see it.', muted: true }
    ]
  ] } ],
  fab: { icon: 'pencil', label: 'New message', open: 'sheet:teamChatStart' }
});

BB.screen('teamChatEmpty', {
  title: 'Chat',
  body: [
    { t: 'empty', icon: 'messages-square', title: 'No chats yet', text: 'Start a chat with someone on your team, or make a group for a project.', button: { label: 'New message', open: 'sheet:teamChatNew' } },
    { t: 'button', label: 'New group', style: 'secondary', icon: 'user-plus', open: 'sheet:teamChatNewGroup' },
    { t: 'section', title: 'On your team' },
    { t: 'chips', items: ['Asha Shah', 'Tom Reid'] },
    { t: 'empty', icon: 'messages-square', title: 'It\'s just you for now', text: 'Invite a teammate to chat here.', button: { label: 'Invite a teammate', open: 'screen:team' } }
  ]
});

BB.sheet('teamChatStart', {
  title: 'New message',
  body: [
    { t: 'rows', items: [
      { icon: 'message-square-plus', title: 'New message', open: 'close+sheet:teamChatNew' },
      { icon: 'user-plus', title: 'New group', open: 'close+sheet:teamChatNewGroup' }
    ] }
  ]
});

BB.sheet('teamChatNew', {
  title: 'New message',
  full: true,
  body: [
    { t: 'search', placeholder: 'Search your team' },
    { t: 'text', text: 'Pick the person you\'d like to talk to. Only the two of you will see it.' },
    { t: 'rows', items: [
      { icon: 'circle-dot', avatar: 'AS', title: 'Asha Shah', sub: 'Co-founder' },
      { icon: 'circle', avatar: 'TR', title: 'Tom Reid', sub: 'Member' }
    ] },
    { t: 'text', text: 'Nobody on your team matches that.', muted: true }
  ],
  actions: [ { label: 'Start chat', style: 'primary', open: 'close+screen:teamChatRoom' } ]
});

BB.sheet('teamChatNewGroup', {
  title: 'New group',
  full: true,
  body: [
    { t: 'search', placeholder: 'Search your team' },
    { t: 'text', text: 'Pick the people for the group, then give it a name everyone will recognise.' },
    { t: 'checks', items: [
      { title: 'Asha Shah', sub: 'Co-founder', on: true },
      { title: 'Tom Reid', sub: 'Member', on: true }
    ] },
    { t: 'field', label: 'Group name', value: 'Christmas orders', kind: 'text' }
  ],
  actions: [ { label: 'Make the group', style: 'primary', open: 'close+screen:teamChatGroup' } ]
});

BB.screen('teamChatSearch', {
  title: 'Search chats and people',
  search: 'Search chats and people',
  body: [
    { t: 'section', title: 'Chats' },
    { t: 'rows', items: [
      { avatar: 'AS', title: 'Asha Shah', sub: 'Patel Homes paid INV-0001 this morning', value: '09:12', open: 'screen:teamChatRoom' },
      { icon: 'users', title: 'Christmas orders', sub: 'Tom Reid: Green Leaf Cafe wants 40 more boxes', value: 'Yesterday', open: 'screen:teamChatGroup' }
    ] },
    { t: 'section', title: 'People' },
    { t: 'rows', items: [
      { avatar: 'TR', title: 'Tom Reid', sub: 'Chat with Tom Reid', chevron: true, open: 'screen:teamChatRoomTom' }
    ] },
    { t: 'text', text: 'No chats match that.', muted: true }
  ]
});

BB.screen('teamChatRoom', {
  title: 'Asha Shah',
  actions: [ { icon: 'ellipsis', label: 'More', open: 'popup:teamChatMore' } ],
  body: [
    { t: 'text', text: 'Yesterday', muted: true },
    { t: 'chat', items: [
      { from: 'other', name: 'Asha Shah', text: 'Did Oak & Co confirm the afternoon tea cakes for January?', time: '17:40' },
      { from: 'me', text: 'Yes, monthly £180 from the 1st.', time: '17:52', hold: 'sheet:teamChatMessageOptions' }
    ] },
    { t: 'text', text: 'Today', muted: true },
    { t: 'chat', items: [
      { from: 'other', name: 'Asha Shah', text: 'Patel Homes paid INV-0001 this morning', time: '09:10' },
      { from: 'other', name: 'Asha Shah', text: 'Photo', time: '09:12' }
    ] },
    { t: 'card', icon: 'table', title: 'December orders.xlsx', text: 'Excel · 24 KB', buttons: [ { label: 'Download', icon: 'download', style: 'secondary', open: 'toast:Getting the file' } ] },
    { t: 'rows', items: [
      { icon: 'image', title: 'Photo', sub: 'Asha Shah, 09:12', chevron: true, open: 'sheet:teamChatPhoto' },
      { icon: 'play', title: 'Play voice message, 0:42', sub: 'Voice message', open: 'toast:Playing voice message' }
    ] },
    { t: 'text', text: 'Asha Shah is typing...', muted: true },
    { t: 'buttons', items: [
      { label: 'Add files', icon: 'plus', style: 'quiet', open: 'sheet:teamChatRoomAddFiles' },
      { label: 'Record a voice message', icon: 'mic', style: 'quiet', open: 'replace:teamChatRoomVoice' }
    ] },
    { t: 'composer', placeholder: 'Message Asha', open: 'toast:Sent' }
  ]
});

BB.screen('teamChatRoomTom', {
  title: 'Tom Reid',
  actions: [ { icon: 'ellipsis', label: 'More', open: 'popup:teamChatMore' } ],
  body: [
    { t: 'text', text: 'Mon', muted: true },
    { t: 'chat', items: [
      { from: 'other', name: 'Tom Reid', text: 'I\'ll open the kitchen at 9 tomorrow.', time: '18:02' },
      { from: 'me', text: 'Thanks, see you at 9', time: '18:05' }
    ] },
    { t: 'text', text: 'Seen', muted: true },
    { t: 'buttons', items: [
      { label: 'Add files', icon: 'plus', style: 'quiet', open: 'sheet:teamChatRoomTomAddFiles' },
      { label: 'Record a voice message', icon: 'mic', style: 'quiet', open: 'replace:teamChatRoomTomVoice' }
    ] },
    { t: 'composer', placeholder: 'Message Tom', open: 'toast:Sent' }
  ]
});

BB.screen('teamChatGroup', {
  title: 'Christmas orders',
  hub: '3 people: You, Asha, Tom',
  actions: [ { icon: 'ellipsis', label: 'More', open: 'popup:teamChatGroupMore' } ],
  body: [
    { t: 'text', text: 'Yesterday', muted: true },
    { t: 'chat', items: [
      { from: 'me', text: 'Let\'s keep all the Christmas orders in here.', time: '10:20' },
      { from: 'other', name: 'Asha Shah', text: 'Patel Homes want 20 boxes on the 18th.', time: '11:04' },
      { from: 'other', name: 'Tom Reid', text: 'Green Leaf Cafe wants 40 more boxes', time: '16:30' }
    ] },
    { t: 'text', text: 'Seen by 2', muted: true },
    { t: 'buttons', items: [
      { label: 'Add files', icon: 'plus', style: 'quiet', open: 'sheet:teamChatGroupAddFiles' },
      { label: 'Record a voice message', icon: 'mic', style: 'quiet', open: 'replace:teamChatGroupVoice' }
    ] },
    { t: 'composer', placeholder: 'Message Christmas orders', open: 'toast:Sent' }
  ]
});

BB.screen('teamChatReadOnly', {
  title: 'Sam Lee',
  actions: [ { icon: 'ellipsis', label: 'More', open: 'popup:teamChatMore' } ],
  body: [
    { t: 'chat', items: [ { from: 'other', name: 'Sam Lee', text: 'Handing over the delivery rota today.', time: '14:00' } ] },
    { t: 'note', tone: 'info', icon: 'info', text: 'Sam Lee isn\'t on the team any more, so this chat is read-only.' }
  ]
});

BB.popup('teamChatMore', { items: [ { icon: 'images', label: 'Media and files', open: 'screen:teamChatMedia' } ] });

BB.popup('teamChatGroupMore', { items: [
  { icon: 'images', label: 'Media and files', open: 'screen:teamChatMedia' },
  { icon: 'sliders-horizontal', label: 'Group settings', open: 'screen:teamChatGroupSettings' }
] });

BB.sheet('teamChatMessageOptions', {
  title: 'Message options',
  body: [ { t: 'rows', items: [
    { icon: 'pencil', title: 'Edit', open: 'close+replace:teamChatRoomEdit' },
    { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:teamChatDelete' }
  ] } ]
});

BB.sheet('teamChatDelete', {
  title: 'Delete this message?',
  text: 'Everyone in the chat will see "Message deleted".',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+replace:teamChatRoomDeleted' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

/* Room states the app draws IN PLACE on the room page (no sheet): the edit box
   in your bubble, the voice bar and the "Files to send" strip where the
   composer was, and "Message deleted" where the bubble was. Each is drawn here
   as a second state of Asha's room; Back (or Cancel / Send) returns to it. */
BB.screen('teamChatRoomEdit', {
  title: 'Asha Shah',
  actions: [ { icon: 'ellipsis', label: 'More', open: 'popup:teamChatMore' } ],
  body: [
    { t: 'text', text: 'Yesterday', muted: true },
    { t: 'chat', items: [ { from: 'other', name: 'Asha Shah', text: 'Did Oak & Co confirm the afternoon tea cakes for January?', time: '17:40' } ] },
    { t: 'field', label: 'Change your message', value: 'Yes, monthly £180 from the 1st.', kind: 'area' },
    { t: 'buttons', items: [
      { label: 'Cancel', style: 'quiet', open: 'replace:teamChatRoom' },
      { label: 'Save', style: 'primary', open: 'replace:teamChatRoom' }
    ] },
    { t: 'composer', placeholder: 'Message Asha' }
  ]
});

BB.screen('teamChatRoomDeleted', {
  title: 'Asha Shah',
  actions: [ { icon: 'ellipsis', label: 'More', open: 'popup:teamChatMore' } ],
  body: [
    { t: 'text', text: 'Yesterday', muted: true },
    { t: 'chat', items: [ { from: 'other', name: 'Asha Shah', text: 'Did Oak & Co confirm the afternoon tea cakes for January?', time: '17:40' } ] },
    { t: 'note', tone: 'info', text: 'Message deleted' },
    { t: 'composer', placeholder: 'Message Asha' }
  ]
});

/* Per room: the "Add files" sheet (a sheet in the app too), then the voice bar
   and the "Files to send" strip, which the app draws where the composer was.
   Each swaps the room in place (replace:) and Cancel / Send swaps it back. */
[
  ['teamChatRoom', 'Asha Shah', 'Message Asha', 'popup:teamChatMore', { from: 'other', name: 'Asha Shah', text: 'Patel Homes paid INV-0001 this morning', time: '09:10' }],
  ['teamChatRoomTom', 'Tom Reid', 'Message Tom', 'popup:teamChatMore', { from: 'other', name: 'Tom Reid', text: 'I\'ll open the kitchen at 9 tomorrow.', time: '18:02' }],
  ['teamChatGroup', 'Christmas orders', 'Message Christmas orders', 'popup:teamChatGroupMore', { from: 'other', name: 'Tom Reid', text: 'Green Leaf Cafe wants 40 more boxes', time: '16:30' }]
].forEach(function (r) {
  var room = r[0], title = r[1], hint = r[2], more = r[3], last = r[4];
  BB.sheet(room + 'AddFiles', {
    title: 'Add files',
    body: [ { t: 'rows', items: [
      { icon: 'image', title: 'Photos', open: 'close+replace:' + room + 'Files' },
      { icon: 'paperclip', title: 'Documents', open: 'close+replace:' + room + 'Files' }
    ] } ]
  });
  BB.screen(room + 'Voice', {
    title: title,
    actions: [ { icon: 'ellipsis', label: 'More', open: more } ],
    body: [
      { t: 'chat', items: [ last ] },
      { t: 'text', text: 'Recording.' },
      { t: 'progress', label: 'Voice message, 0:12 of 5:00', value: 0.04 },
      { t: 'text', text: 'A voice message can be up to 5 minutes.', muted: true },
      { t: 'buttons', items: [
        { label: 'Cancel', icon: 'x', style: 'quiet', open: 'replace:' + room },
        { label: 'Send the voice message', icon: 'send', style: 'primary', open: 'replace:' + room }
      ] }
    ]
  });
  BB.screen(room + 'Files', {
    title: title,
    actions: [ { icon: 'ellipsis', label: 'More', open: more } ],
    body: [
      { t: 'chat', items: [ last ] },
      { t: 'section', title: 'Files to send' },
      { t: 'rows', items: [
        { icon: 'file-text', title: 'Patel Homes quote.pdf', sub: 'Uploading Patel Homes quote.pdf', value: 'Remove', open: 'remove' },
        { icon: 'image', title: 'Cake box.jpg', sub: 'PDF · 180 KB', value: 'Remove', open: 'remove' }
      ] },
      { t: 'text', text: 'You can send 10 files at a time, so only the first 10 were added.', muted: true },
      { t: 'composer', placeholder: hint },
      { t: 'button', label: 'Send, once the files are up', style: 'primary', open: 'replace:' + room }
    ]
  });
});

BB.sheet('teamChatPhoto', {
  title: 'Photo 1 of 2',
  full: true,
  body: [
    { t: 'card', icon: 'image', title: 'Christmas cake box.jpg', text: 'Asha Shah · Today' },
    { t: 'buttons', items: [
      { label: 'Previous photo', icon: 'chevron-left', style: 'secondary', open: 'toast:Photo 1 of 2' },
      { label: 'Next photo', icon: 'chevron-right', style: 'secondary', open: 'toast:Photo 2 of 2' }
    ] }
  ]
});

BB.screen('teamChatMedia', {
  title: 'Media and files',
  tabs: [
    { label: 'Photos', body: [
      { t: 'tiles', cols: 2, items: [
        { icon: 'image', title: 'Christmas cake box.jpg', text: 'Today', open: 'sheet:teamChatPhoto' },
        { icon: 'image', title: 'Stall at the market.jpg', text: 'Yesterday', open: 'sheet:teamChatPhoto' }
      ] }
    ] },
    { label: 'Voice', body: [
      { t: 'rows', items: [ { icon: 'play', title: 'Play voice message, 0:42', sub: 'Asha Shah · Today', open: 'toast:Playing voice message' } ] }
    ] },
    { label: 'Documents', body: [
      { t: 'rows', items: [
        { icon: 'table', title: 'December orders.xlsx', sub: 'Excel · 24 KB', open: 'toast:Getting the file' },
        { icon: 'file-text', title: 'Patel Homes quote.pdf', sub: 'PDF · 180 KB', open: 'toast:Getting the file' }
      ] },
      { t: 'empty', icon: 'file-text', title: 'No documents yet', text: 'No documents in this chat yet. Tap + beside the message box to send one.' }
    ] }
  ]
});

BB.screen('teamChatGroupSettings', {
  title: 'Group settings',
  body: [
    { t: 'card', icon: 'users', title: 'Christmas orders', text: '3 people: You, Asha, Tom', open: 'sheet:teamChatRename' },
    { t: 'rows', items: [ { icon: 'images', title: 'Media and files', chevron: true, open: 'screen:teamChatMedia' } ] },
    { t: 'section', title: 'People' },
    { t: 'fold', title: 'Add people', body: [ { t: 'text', text: 'Everyone on your team is in this group already.' } ] },
    { t: 'rows', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Founder' },
      { avatar: 'AS', title: 'Asha Shah', sub: 'Co-founder', value: 'Remove', open: 'remove' },
      { avatar: 'TR', title: 'Tom Reid', sub: 'Member', value: 'Remove', open: 'remove' }
    ] },
    { t: 'rows', items: [ { icon: 'log-out', title: 'Leave group', danger: true, open: 'sheet:teamChatLeave' } ] }
  ]
});

BB.sheet('teamChatRename', {
  title: 'Name',
  body: [ { t: 'field', label: 'Name', value: 'Christmas orders', kind: 'text' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close' } ]
});

BB.sheet('teamChatLeave', {
  title: 'Leave this group?',
  text: 'You\'ll stop getting its messages, and somebody in it would have to add you back.',
  actions: [
    { label: 'Leave group', style: 'danger', open: 'close+back+back' },
    { label: 'Stay in', style: 'quiet', open: 'close' }
  ]
});

/* ---------------------------------- Slack ---------------------------------- */
/* features/slack/slack_screen.dart (phone body), slack_room.dart, slack_message.dart */

BB.screen('slack', {
  title: 'Slack',
  actions: [ { icon: 'square-pen', label: 'New message', open: 'sheet:slackNewMessage' } ],
  body: [
    { t: 'intro', text: 'Read live from Bright Bakes. Nothing here is kept by BossBuddy.' },
    { t: 'rows', items: [
      { avatar: 'BB', title: 'Bright Bakes' },
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Baking today' }
    ] },
    { t: 'search', placeholder: 'Jump to...' },
    { t: 'chips', items: ['Everything', 'Unreads 3'], sel: 0, bodies: [
      [
        { t: 'fold', title: 'Channels', open: true, body: [ { t: 'rows', items: [
          { icon: 'tag', title: 'general', value: '2', chevron: true, open: 'screen:slackChannel' },
          { icon: 'tag', title: 'orders', value: '1', chevron: true, open: 'screen:slackChannel' },
          { icon: 'lock', title: 'founders', chevron: true, open: 'screen:slackChannel' },
          { icon: 'tag', title: 'random', chevron: true, open: 'screen:slackChannel' }
        ] } ] },
        { t: 'fold', title: 'Direct messages', open: true, body: [ { t: 'rows', items: [
          { avatar: 'AS', title: 'Asha Shah', value: '1', chevron: true, open: 'screen:slackDirect' },
          { avatar: 'TR', title: 'Tom Reid', chevron: true, open: 'screen:slackDirect' }
        ] } ] },
        { t: 'fold', title: 'Show more', body: [ { t: 'rows', items: [
          { icon: 'tag', title: 'deliveries', chevron: true, open: 'screen:slackChannel' }
        ] } ] }
      ],
      [
        { t: 'fold', title: 'Channels', open: true, body: [ { t: 'rows', items: [
          { icon: 'tag', title: 'general', value: '2', chevron: true, open: 'screen:slackChannel' },
          { icon: 'tag', title: 'orders', value: '1', chevron: true, open: 'screen:slackChannel' }
        ] } ] },
        { t: 'fold', title: 'Direct messages', open: true, body: [ { t: 'rows', items: [
          { avatar: 'AS', title: 'Asha Shah', value: '1', chevron: true, open: 'screen:slackDirect' }
        ] } ] },
        { t: 'text', muted: true, text: 'You\'re all caught up.' }
      ]
    ] }
  ]
});

BB.screen('slackChannel', {
  title: '#general',
  search: 'Find a word',
  body: [
    { t: 'text', muted: true, text: 'Yesterday' },
    { t: 'chat', items: [
      { from: 'other', name: 'Tom Reid', text: 'Oven 2 is fixed. Back to full batches tomorrow.', time: '16:40', hold: 'sheet:slackMessageActions' }
    ] },
    { t: 'text', muted: true, text: 'Today' },
    { t: 'chat', items: [
      { from: 'other', name: 'Asha Shah', text: 'Green Leaf Cafe want 40 scones for Friday. Can we do it? 👍 2', time: '09:12', hold: 'sheet:slackMessageActions' }
    ] },
    { t: 'rows', items: [
      { icon: 'messages-square', title: '2 replies', sub: 'Last reply 1 hour ago', chevron: true, open: 'screen:slackThread' }
    ] },
    { t: 'text', muted: true, text: 'New' },
    { t: 'chat', items: [
      { from: 'me', name: 'Rajesh Kumar', text: 'Yes, I\'ll add it to the Friday bake.', time: '10:05', hold: 'sheet:slackMessageActions' }
    ] },
    { t: 'button', label: 'Attach a file', icon: 'plus', style: 'quiet', open: 'popup:slackComposerAdd' },
    { t: 'composer', placeholder: 'Message #general' }
  ]
});

BB.screen('slackDirect', {
  title: 'Asha Shah',
  search: 'Find a word',
  body: [
    { t: 'text', muted: true, text: 'Today' },
    { t: 'chat', items: [
      { from: 'other', name: 'Asha Shah', text: 'Patel Homes paid the deposit. Shall I chase INV-0001 too?', time: '11:20', hold: 'sheet:slackMessageActions' },
      { from: 'me', name: 'Rajesh Kumar', text: 'Please do, it\'s 9 days late. (edited)', time: '11:24', hold: 'sheet:slackMessageActions' }
    ] },
    { t: 'button', label: 'Attach a file', icon: 'plus', style: 'quiet', open: 'popup:slackComposerAdd' },
    { t: 'composer', placeholder: 'Message Asha Shah' }
  ]
});

BB.screen('slackThread', {
  title: 'Thread',
  body: [
    { t: 'chat', items: [
      { from: 'other', name: 'Asha Shah', text: 'Green Leaf Cafe want 40 scones for Friday. Can we do it?', time: '09:12', hold: 'sheet:slackMessageActions' },
      { from: 'other', name: 'Tom Reid', text: 'Yes if we start at 6.', time: '09:30', hold: 'sheet:slackMessageActions' },
      { from: 'me', name: 'Rajesh Kumar', text: 'Let\'s do it.', time: '09:41', hold: 'sheet:slackMessageActions' }
    ] },
    { t: 'checks', items: [ { title: 'Also send to #general', on: false } ] },
    { t: 'button', label: 'Attach a file', icon: 'plus', style: 'quiet', open: 'popup:slackComposerAdd' },
    { t: 'composer', placeholder: 'Reply...' }
  ]
});

/* State the Slack page shows when Slack is not connected yet (CConnectState). */
BB.screen('slackConnect', {
  title: 'Slack',
  body: [
    { t: 'intro', text: 'Your Slack, read live. Nothing here is kept by BossBuddy.' },
    { t: 'empty', icon: 'tag', title: 'Connect Slack', text: 'Connect Slack to read your messages here, beside everything else.',
      button: { label: 'Connect Slack', open: 'screen:integration' } }
  ]
});

/* State when Slack needs one more permission. */
BB.screen('slackReconnect', {
  title: 'Slack',
  body: [
    { t: 'intro', text: 'Read live from Bright Bakes. Nothing here is kept by BossBuddy.' },
    { t: 'note', tone: 'warning', icon: 'tag', text: 'Slack needs one more permission to show your messages here. It takes a minute.',
      action: { label: 'Reconnect Slack', open: 'screen:integration' } }
  ]
});

BB.sheet('slackNewMessage', {
  title: 'New message',
  body: [
    { t: 'search', placeholder: 'A name or #channel' },
    { t: 'rows', items: [
      { icon: 'tag', title: '#general', value: '6 people', open: 'close+screen:slackChannel' },
      { icon: 'tag', title: '#orders', value: '4 people', open: 'close+screen:slackChannel' },
      { icon: 'lock', title: '#founders', value: '2 people', open: 'close+screen:slackChannel' },
      { icon: 'tag', title: '#random', value: '6 people', open: 'close+screen:slackChannel' }
    ] },
    { t: 'text', muted: true, text: 'Type two letters of a name to find a person.' }
  ]
});

BB.sheet('slackMessageActions', {
  body: [
    { t: 'text', muted: true, text: 'Add a reaction' },
    { t: 'chips', items: ['👍', '❤️', '😂', '🎉', '👀', '✅'] },
    { t: 'rows', items: [
      { icon: 'messages-square', title: 'Reply in thread', open: 'close+screen:slackThread' },
      { icon: 'link', title: 'Copy link', open: 'close+toast:Link copied.' },
      { icon: 'pencil', title: 'Edit', open: 'close+sheet:slackEdit' },
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:slackDelete' }
    ] }
  ]
});

BB.sheet('slackEdit', {
  title: 'Edit',
  body: [
    { t: 'field', label: 'Edit', kind: 'area', value: 'Yes, I\'ll add it to the Friday bake.' }
  ],
  actions: [
    { label: 'Cancel', style: 'quiet', open: 'close' },
    { label: 'Save', style: 'primary', open: 'close' }
  ]
});

BB.sheet('slackDelete', {
  title: 'Delete this message?',
  text: 'It will be gone for everyone in #general.',
  actions: [
    { label: 'Delete it', style: 'danger', open: 'close' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.popup('slackComposerAdd', { items: [
  { icon: 'paperclip', label: 'Attach a file', open: 'toast:Opens your files' },
  { icon: 'at-sign', label: 'Mention someone', open: 'sheet:slackMention' },
  { icon: 'smile', label: 'Add an emoji', open: 'sheet:slackEmoji' }
] });

BB.sheet('slackMention', {
  title: 'Mention someone',
  body: [
    { t: 'search', placeholder: 'A name or #channel' },
    { t: 'rows', items: [
      { avatar: 'AS', title: 'Asha Shah', open: 'close' },
      { avatar: 'TR', title: 'Tom Reid', open: 'close' }
    ] },
    { t: 'text', muted: true, text: 'Type two letters of a name to find a person.' }
  ]
});

BB.sheet('slackEmoji', {
  title: 'Add an emoji',
  body: [
    { t: 'chips', items: ['👍', '❤️', '😂', '🎉', '👀', '✅', '🙏', '🔥'] }
  ]
});

/* ---------------------------------- Zoom ----------------------------------- */
/* features/zoom/zoom_screen.dart (phone), new_meeting_sheet.dart */

BB.screen('zoom', {
  title: 'Video',
  actions: [
    { icon: 'video', label: 'New meeting', open: 'sheet:zoomNewMeeting' },
    { icon: 'settings', label: 'Settings', open: 'sheet:zoomSettings' }
  ],
  body: [
    { t: 'intro', text: 'Your Zoom meetings in one place. Book one here, or just ask me in the chat.' },
    { t: 'button', label: 'Start now', icon: 'play', style: 'primary', open: 'toast:Opens Zoom in the browser' },
    { t: 'segmented', items: ['Upcoming', 'Past'], sel: 0, bodies: [
      [ { t: 'rows', title: 'TODAY', items: [
        { icon: 'video', title: 'Catch-up with Asha', sub: '14:00 · 30 minutes · 1 guest · 1 said yes',
          badge: { label: 'Live now', tone: 'success' }, chevron: true, open: 'sheet:zoomMeeting' }
      ] },
      { t: 'rows', title: 'TOMORROW', items: [
        { icon: 'calendar', title: 'Patel Homes order review', sub: '10:30 · 45 minutes · 2 guests · 1 said yes', chevron: true, open: 'sheet:zoomMeeting' }
      ] },
      { t: 'rows', title: 'LATER', items: [
        { icon: 'calendar', title: 'Green Leaf Cafe tasting', sub: '15:00 · 1 hour · 1 guest · 0 said yes · Made in Zoom', chevron: true, open: 'sheet:zoomMeeting' },
        { icon: 'calendar', title: 'Zoom meeting', sub: 'No fixed time · Made in Zoom', chevron: true, open: 'sheet:zoomMeeting' }
      ] },
        { t: 'fold', title: 'Show more', body: [ { t: 'rows', title: 'JANUARY 2027', items: [
          { icon: 'calendar', title: 'Monthly box planning', sub: '10:00 · 30 minutes · 1 guest · 0 said yes', chevron: true, open: 'sheet:zoomMeeting' }
        ] } ] } ],
      [ { t: 'rows', title: 'DECEMBER 2026', items: [
        { icon: 'video', title: 'Oak & Co contract call', sub: '11:00 · 30 minutes · 1 guest · 1 said yes', chevron: true, open: 'sheet:zoomMeetingPast' },
        { icon: 'video', title: 'Weekly team catch-up', sub: '09:00 · 45 minutes · 2 guests · 2 said yes', chevron: true, open: 'sheet:zoomMeetingPast' }
      ] } ]
    ] }
  ]
});

/* State the Video page shows before Zoom is connected (CConnectState). */
BB.screen('zoomConnect', {
  title: 'Video',
  body: [
    { t: 'intro', text: 'Your Zoom meetings in one place. Book one here, or just ask me in the chat.' },
    { t: 'empty', icon: 'video', title: 'Connect Zoom', text: 'Connect Zoom to see your meetings here, and I\'ll book them for you.',
      button: { label: 'Connect Zoom', open: 'screen:integration' } },
    { t: 'note', tone: 'warning', icon: 'video', text: 'Zoom needs you to sign in again.',
      action: { label: 'Reconnect Zoom', open: 'screen:integration' } }
  ]
});

/* Empty Upcoming list, as the app shows it with no meetings booked. */
BB.screen('zoomEmpty', {
  title: 'Video',
  actions: [ { icon: 'video', label: 'New meeting', open: 'sheet:zoomNewMeeting' } ],
  body: [
    { t: 'segmented', items: ['Upcoming', 'Past'], sel: 0 },
    { t: 'empty', icon: 'video', title: 'No meetings yet.', text: 'Book one, or ask me: "set up a Zoom with Priya on Thursday at 3".' }
  ]
});

BB.sheet('zoomMeeting', {
  title: 'Patel Homes order review',
  body: [
    { t: 'text', text: 'Tue 23 Dec, 10:30' },
    { t: 'text', text: '45 minutes' },
    { t: 'button', label: 'Start meeting', icon: 'play', style: 'primary', open: 'toast:Opens Zoom in the browser' },
    { t: 'tiles', cols: 2, items: [
      { icon: 'copy', title: 'Copy link', open: 'toast:Link copied.' },
      { icon: 'pencil', title: 'Change', open: 'close+screen:calendar' }
    ] },
    { t: 'text', muted: true, text: 'To cancel it, open it in Calendar. I\'ll tell your guests.' },
    { t: 'kv', items: [ ['Passcode', '482913'] ] },
    { t: 'section', title: 'Guests' },
    { t: 'rows', items: [
      { avatar: 'PH', title: 'Priya Patel', value: 'Coming' },
      { avatar: 'AS', title: 'Asha Shah', value: 'Not answered yet' }
    ] }
  ],
  full: true
});

BB.sheet('zoomMeetingPast', {
  title: 'Oak & Co contract call',
  body: [
    { t: 'text', text: 'Mon 15 Dec, 11:00' },
    { t: 'text', text: '30 minutes' },
    { t: 'kv', items: [ ['Passcode', '730512'] ] },
    { t: 'section', title: 'Guests' },
    { t: 'rows', items: [
      { avatar: 'OC', title: 'Oak & Co', value: 'Coming' }
    ] },
    { t: 'section', title: 'Afterwards' },
    { t: 'text', text: 'Ran for 32 minutes.' },
    { t: 'text', text: 'Joined: Rajesh Kumar, Oak & Co' },
    { t: 'button', label: 'Watch the recording', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoom in the browser' },
    { t: 'button', label: 'Write the follow-up', icon: 'pencil', style: 'primary', open: 'chat' }
  ],
  full: true
});

BB.sheet('zoomSettings', {
  title: 'Settings',
  body: [
    { t: 'field', label: 'How long by default', kind: 'select', value: '30 minutes', open: 'popup:zoomLengthPick' },
    { t: 'rows', items: [
      { title: 'Waiting room', sub: 'Guests wait until you let them in.', toggle: true, on: true },
      { title: 'Passcode', sub: 'Each meeting has a passcode. The invite carries it.', toggle: true, on: true },
      { title: 'Add a Zoom link to every meeting with guests', sub: 'A meeting with guests gets its Zoom link when it is booked.', toggle: true, on: false }
    ] }
  ]
});

/* How long by default is a DropdownButton: a pop-up list; each pick saves straight away. */
BB.popup('zoomLengthPick', { items: [
  { label: '15 minutes', open: 'toast:Saved.' },
  { label: '30 minutes', check: true, open: 'toast:Saved.' },
  { label: '45 minutes', open: 'toast:Saved.' },
  { label: '1 hour', open: 'toast:Saved.' },
  { label: '1 hour 30 minutes', open: 'toast:Saved.' },
  { label: '2 hours', open: 'toast:Saved.' }
] });

BB.sheet('zoomNewMeeting', {
  title: 'New meeting',
  body: [
    { t: 'field', label: 'Title', placeholder: 'Catch-up with Priya', kind: 'text' },
    { t: 'text', muted: true, text: 'Starts' },
    { t: 'buttons', items: [
      { label: 'Tue 23 Dec', icon: 'calendar', style: 'secondary', open: 'toast:Pick a day' },
      { label: '14:30', icon: 'clock', style: 'secondary', open: 'toast:Pick a time' }
    ] },
    { t: 'field', label: 'How long', kind: 'select', value: '30 minutes', open: 'popup:zoomNewLength' },
    { t: 'field', label: 'Agenda (optional)', placeholder: 'What you\'ll talk about', kind: 'area' }
  ],
  actions: [
    { label: 'Not now', style: 'quiet', open: 'close' },
    { label: 'Book the meeting', style: 'primary', open: 'close' }
  ]
});

BB.popup('zoomNewLength', { items: [
  { label: '15 minutes' }, { label: '30 minutes', check: true }, { label: '45 minutes' }, { label: '1 hour' },
  { label: '1 hour 30 minutes' }, { label: '2 hours' }, { label: '3 hours' }, { label: '4 hours' }
] });

/* -------------------------------- Calendly --------------------------------- */
/* features/integration/calendly_screen.dart */

BB.screen('calendly', {
  title: 'Calendly',
  body: [
    { t: 'intro', text: 'Your booking links and who booked a call with you. Share a link, or ask me in the chat.' },
    { t: 'card', icon: 'calendar-clock', title: 'Calendly', badge: { label: 'Connected', tone: 'success' },
      text: 'Rajesh Kumar · rajesh@brightbakes.co.uk',
      buttons: [
        { label: 'Open Calendly', icon: 'external-link', style: 'secondary', open: 'toast:Opens Calendly in the browser' },
        { label: 'Disconnect Calendly', style: 'secondary', open: 'sheet:calendlyDisconnect' }
      ] },
    { t: 'text', text: 'Disconnect any time. You can also remove BossBuddy in your Calendly account.' },
    { t: 'section', title: 'BOOKING LINKS' },
    { t: 'card', icon: 'circle', title: 'Tasting call', text: '30 min',
      buttons: [
        { label: 'Copy link', icon: 'copy', style: 'secondary', open: 'toast:Link copied.' },
        { label: 'One-time link', icon: 'link', style: 'secondary', open: 'toast:One-time link copied. It works for one booking.' }
      ] },
    { t: 'card', icon: 'circle', title: 'Wholesale order chat', text: '1 hr',
      buttons: [
        { label: 'Copy link', icon: 'copy', style: 'secondary', open: 'toast:Link copied.' },
        { label: 'One-time link', icon: 'link', style: 'secondary', open: 'toast:One-time link copied. It works for one booking.' }
      ] },
    { t: 'section', title: 'BOOKED MEETINGS' },
    { t: 'chips', items: ['Upcoming', 'Past'], sel: 0, bodies: [
      [ { t: 'card', title: 'Tasting call', text: 'Wed 24 Dec, 11:00 · Booked by Priya Patel', open: 'sheet:calendlyBooking' },
        { t: 'card', title: 'Wholesale order chat', text: 'Mon 29 Dec, 15:00 · Booked by Green Leaf Cafe and 1 other', open: 'sheet:calendlyBooking' } ],
      [ { t: 'card', title: 'Tasting call', text: 'Fri 19 Dec, 10:00 · Booked by Oak & Co', badge: { label: 'Cancelled', tone: 'neutral' }, open: 'sheet:calendlyBookingCancelled' } ]
    ] }
  ]
});

/* The page before Calendly is connected (_ConnectCard). */
BB.screen('calendlyConnect', {
  title: 'Calendly',
  body: [
    { t: 'intro', text: 'Your booking links and who booked a call with you. Share a link, or ask me in the chat.' },
    { t: 'card', icon: 'calendar-clock', title: 'Calendly',
      text: 'See who booked a call with you, share your booking links, and cancel from here.',
      buttons: [ { label: 'Connect Calendly', style: 'primary', open: 'toast:Opens Calendly in the browser' } ] },
    { t: 'text', text: 'Disconnect any time. You can also remove BossBuddy in your Calendly account.' },
    { t: 'note', tone: 'warning', text: 'Calendly needs you to sign in again. Reconnect to keep seeing your bookings.',
      action: { label: 'Reconnect Calendly', open: 'toast:Opens Calendly in the browser' } }
  ]
});

/* Empty lists, as the app words them. */
BB.screen('calendlyEmpty', {
  title: 'Calendly',
  tabs: [
    { label: 'Upcoming', body: [
      { t: 'empty', icon: 'link', title: 'No booking links yet.', text: 'Make an event type in Calendly, and its link shows here to share.' },
      { t: 'empty', icon: 'calendar-check', title: 'Nothing booked yet.', text: 'Share a link and bookings show here.' }
    ] },
    { label: 'Past', body: [
      { t: 'empty', icon: 'calendar-check', title: 'No past bookings yet.' }
    ] }
  ]
});

BB.sheet('calendlyDisconnect', {
  title: 'Disconnect Calendly?',
  text: 'Your bookings and links stop showing here, and I can no longer read or cancel them. You can connect it again any time.',
  actions: [
    { label: 'Disconnect Calendly', style: 'danger', open: 'close+screen:calendlyConnect' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('calendlyBooking', {
  title: 'Tasting call',
  body: [
    { t: 'text', text: 'Wed 24 Dec, 11:00' },
    { t: 'section', title: 'WHERE' },
    { t: 'rows', items: [ { icon: 'external-link', title: 'https://zoom.us/j/84213', open: 'toast:Opens Zoom in the browser' } ] },
    { t: 'section', title: 'WHO BOOKED' },
    { t: 'card', title: 'Priya Patel', text: 'priya@patelhomes.co.uk\n\nWhat would you like to taste?\nAfternoon tea cakes, monthly box' },
    { t: 'field', label: 'Reason (optional)', kind: 'area', hint: 'Calendly sends this to them with the cancellation.' },
    { t: 'button', label: 'Cancel meeting', style: 'danger', open: 'sheet:calendlyCancel' }
  ],
  full: true
});

BB.sheet('calendlyBookingCancelled', {
  title: 'Tasting call',
  body: [
    { t: 'text', text: 'Fri 19 Dec, 10:00' },
    { t: 'note', tone: 'info', text: 'Cancelled' },
    { t: 'section', title: 'WHO BOOKED' },
    { t: 'card', title: 'Oak & Co', text: 'hello@oakandco.co.uk' }
  ]
});

BB.sheet('calendlyCancel', {
  title: 'Cancel this meeting with Priya Patel?',
  text: 'Calendly will email them to say it\'s off.',
  actions: [
    { label: 'Cancel meeting', style: 'danger', open: 'close+close+toast:Meeting cancelled. Calendly has emailed them.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.screen('calendar', {
  title: 'Calendar',
  actions: [
    { icon: 'copy', label: 'Copy Calendly link', open: 'sheet:calendarCalendlyLinks' },
    { icon: 'sliders-horizontal', label: 'Choose which calendars to show', open: 'sheet:calendarPanel' },
    { icon: 'plus', label: 'Add an event', open: 'sheet:calendarEventAdd' }
  ],
  tabs: [
    { label: 'Day', body: [
      { t: 'section', title: 'December 2026', action: { label: 'Day', open: 'popup:calendarView' } },
      { t: 'chips', items: ['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25', 'Sat 26', 'Sun 27'], sel: 1 },
      { t: 'rows', items: [
        { icon: 'banknote', title: 'INV-0001 · Patel Homes', sub: 'Invoices due' },
        { icon: 'bell', title: 'Chase Green Leaf Cafe', sub: 'Reminders' }
      ] },
      { t: 'rows', title: 'Tuesday 22 December', items: [
        { icon: 'repeat', title: 'Stand-up with Asha', sub: '09:00 to 09:30 · Rajesh Kumar', chevron: true, hold: 'sheet:calendarEventActions', open: 'sheet:calendarEventRepeating' },
        { icon: 'calendar', title: 'Bakery suppliers meetup', sub: '11:00 to 12:00 · From Google Calendar', chevron: true, hold: 'sheet:calendarEventActions', open: 'sheet:calendarEventInvite' },
        { icon: 'video', title: 'Call with Patel Homes', sub: '14:00 to 14:30 · Join', chevron: true, hold: 'sheet:calendarEventActions', open: 'sheet:calendarEvent' },
        { title: 'Busy', sub: '16:00 to 17:00 · Asha Shah (busy only)' }
      ] },
      { t: 'buttons', items: [
        { label: 'Zoom out', icon: 'minus', style: 'quiet', open: 'toast:Zoom out' },
        { label: 'Zoom in', icon: 'plus', style: 'quiet', open: 'toast:Zoom in' }
      ] }
    ] },
    { label: 'Month', body: [
      { t: 'section', title: 'December 2026' },
      { t: 'buttons', items: [
        { label: 'Today', style: 'secondary', open: 'toast:Today' },
        { label: 'Back', icon: 'chevron-left', style: 'quiet', open: 'toast:November 2026' },
        { label: 'Forward', icon: 'chevron-right', style: 'quiet', open: 'toast:January 2027' }
      ] },
      { t: 'rows', items: [
        { title: 'Mon 21', sub: 'Stand-up with Asha · Busy', chevron: true, open: 'sheet:calendarDay' },
        { title: 'Tue 22', sub: '09:00 Stand-up with Asha · +2 more', chevron: true, open: 'sheet:calendarDay' },
        { title: 'Wed 23', sub: '10:00 Tasting with Oak & Co', chevron: true, open: 'sheet:calendarDay' },
        { title: 'Thu 24', sub: 'Stand-up with Asha', chevron: true, open: 'sheet:calendarDay' },
        { title: 'Fri 25', sub: 'Nothing on this day.', chevron: true, open: 'sheet:calendarDayEmpty' },
        { title: 'Wed 30', sub: 'Company deadlines', chevron: true, open: 'sheet:calendarDay' }
      ] }
    ] },
    { label: 'Agenda', body: [
      { t: 'rows', title: 'Tuesday 22 December', items: [
        { icon: 'repeat', title: '09:00 Stand-up with Asha', sub: '09:00 to 09:30', chevron: true, hold: 'sheet:calendarEventActions', open: 'sheet:calendarEventRepeating' },
        { title: '11:00 Bakery suppliers meetup', sub: '11:00 to 12:00 · From Google Calendar', chevron: true, hold: 'sheet:calendarEventActions', open: 'sheet:calendarEventInvite' },
        { icon: 'video', title: '14:00 Call with Patel Homes', sub: '14:00 to 14:30', chevron: true, hold: 'sheet:calendarEventActions', open: 'sheet:calendarEvent' },
        { icon: 'banknote', title: 'INV-0001 · Patel Homes', sub: 'Invoices due' }
      ] },
      { t: 'rows', title: 'Wednesday 23 December', items: [
        { title: '10:00 Tasting with Oak & Co', sub: '10:00 to 11:00 · Oak & Co, Shoreditch', chevron: true, hold: 'sheet:calendarEventActions', open: 'sheet:calendarEvent' }
      ] },
      { t: 'rows', title: 'Wednesday 30 December', items: [
        { icon: 'flag', title: 'Confirmation statement', sub: 'Company deadlines' },
        { icon: 'calendar-arrow-up', title: 'Monthly invoice to Green Leaf Cafe (paused)', sub: 'Scheduled tasks' }
      ] },
      { t: 'button', label: 'Show the next weeks', style: 'secondary', open: 'toast:Reading the next weeks…' }
    ] }
  ]
});

/* View (PopupMenuButton): the chosen view has a tick; picking one switches the view in place. */
BB.popup('calendarView', { items: [
  { label: 'Day', check: true, open: 'tab:0' },
  { label: 'Month', open: 'tab:1' },
  { label: 'Agenda', open: 'tab:2' }
] });

BB.sheet('calendarCalendlyLinks', {
  title: 'Your Calendly links',
  body: [
    { t: 'card', icon: 'calendar', title: '30 Minute Meeting', text: '30 minutes', buttons: [
      { label: 'Copy link', icon: 'copy', style: 'secondary', open: 'close+toast:Link copied.' },
      { label: 'One-time link', icon: 'link', style: 'secondary', open: 'close+toast:One-time link copied. It works for one booking.' }
    ] },
    { t: 'card', icon: 'calendar', title: 'Tasting session', text: '1 hour', buttons: [
      { label: 'Copy link', icon: 'copy', style: 'secondary', open: 'close+toast:Link copied.' },
      { label: 'One-time link', icon: 'link', style: 'secondary', open: 'close+toast:One-time link copied. It works for one booking.' }
    ] }
  ]
});

BB.sheet('calendarPanel', {
  title: 'Calendars',
  full: true,
  body: [
    { t: 'section', title: 'December 2026' },
    { t: 'chips', items: ['21', '22', '23', '24', '25', '26', '27'], sel: 1 },
    { t: 'checks', items: [
      { title: 'Rajesh Kumar', on: true },
      { title: 'rajesh@brightbakes.co.uk', on: true },
      { title: 'Asha Shah (busy only)', on: true },
      { title: 'Show cancelled meetings', on: false }
    ] },
    { t: 'text', text: 'Confirmation statement due 30 December 2026.' },
    { t: 'text', text: 'Times are shown by this phone\'s clock. Your calendar is kept in London.', muted: true },
    { t: 'section', title: 'Google Calendar' },
    { t: 'text', text: 'rajesh@brightbakes.co.uk', muted: true },
    { t: 'text', text: 'Which of its calendars show here' },
    { t: 'checks', items: [
      { title: 'rajesh@brightbakes.co.uk', on: true },
      { title: 'UK holidays (view only)', on: true }
    ] },
    { t: 'button', label: 'Disconnect', style: 'link', open: 'sheet:calendarExternalDisconnect' },
    { t: 'section', title: 'Outlook Calendar' },
    { t: 'text', text: 'The Outlook calendar comes with the Outlook mailbox. Connect Outlook in Apps, then come back here and turn its calendar on.' },
    { t: 'button', label: 'Connect Outlook', style: 'secondary', open: 'toast:Opens Outlook in the browser' },
    { t: 'section', title: 'Booking links' },
    { t: 'card', icon: 'link', title: '30 minute call', badge: { label: 'On', tone: 'success' }, text: '30 minutes, Mon to Fri, 09:00 to 17:00\nWith a Zoom link', buttons: [
      { label: 'Copy link', icon: 'copy', style: 'quiet', open: 'toast:Copied' },
      { label: 'Share', icon: 'share', style: 'quiet', open: 'toast:Opens the share sheet' },
      { label: 'Preview', icon: 'eye', style: 'quiet', open: 'sheet:calendarBookingPeek' },
      { label: 'Pause', icon: 'pause', style: 'quiet', open: 'toast:Paused. Nobody can book through it until you turn it back on.', flip: { label: 'Turn back on', icon: 'play', style: 'quiet', open: 'toast:It is taking bookings again.' } },
      { label: 'End', icon: 'trash-2', style: 'danger', open: 'sheet:calendarBookingEnd' }
    ] },
    { t: 'button', label: 'New booking link', icon: 'plus', style: 'secondary', open: 'sheet:calendarBookingNew' }
  ]
});

BB.sheet('calendarDay', {
  title: 'Tuesday 22 December',
  body: [
    { t: 'rows', items: [
      { icon: 'repeat', title: 'Stand-up with Asha', sub: '09:00 to 09:30', chevron: true, open: 'close+sheet:calendarEventRepeating' },
      { title: 'Bakery suppliers meetup', sub: '11:00 to 12:00', chevron: true, open: 'close+sheet:calendarEventInvite' },
      { icon: 'video', title: 'Call with Patel Homes', sub: '14:00 to 14:30', chevron: true, open: 'close+sheet:calendarEvent' }
    ] },
    { t: 'chips', items: ['INV-0001 · Patel Homes', 'Chase Green Leaf Cafe'] },
    { t: 'button', label: 'Open the day view', icon: 'calendar-range', style: 'secondary', open: 'close+tab:0' }
  ]
});

BB.sheet('calendarDayEmpty', {
  title: 'Friday 25 December',
  body: [
    { t: 'text', text: 'Nothing on this day.' },
    { t: 'button', label: 'Open the day view', icon: 'calendar-range', style: 'secondary', open: 'close+tab:0' }
  ]
});

BB.sheet('calendarEvent', {
  title: 'Call with Patel Homes',
  full: true,
  body: [
    { t: 'buttons', items: [
      { label: 'Edit event', icon: 'pencil', style: 'quiet', open: 'close+sheet:calendarEventEdit' },
      { label: 'Delete event', icon: 'trash-2', style: 'quiet', open: 'close+sheet:calendarRemoveConfirm' },
      { label: 'More options', icon: 'ellipsis', style: 'quiet', open: 'popup:calendarEventMore' }
    ] },
    { t: 'kv', items: [['Tuesday 22 December 2026', '14:00 to 14:30']] },
    { t: 'button', label: 'Join with Zoom', icon: 'video', style: 'primary', open: 'toast:Opens Zoom in the browser' },
    { t: 'rows', items: [
      { title: 'Meeting ID', sub: '812 3456 7890', icon: 'copy', value: '', flip: { icon: 'check', value: 'Copied' } },
      { title: 'Passcode', sub: 'bakes22', icon: 'copy', value: '', flip: { icon: 'check', value: 'Copied' } }
    ] },
    { t: 'fold', title: 'More ways to join', less: 'Fewer ways to join', body: [
      { t: 'rows', items: [ { icon: 'phone', title: '+44 20 3481 5237', sub: 'then 812 3456 7890#', open: 'toast:Opens your phone app' } ] },
      { t: 'button', label: 'Meeting options and more numbers', style: 'link', open: 'toast:Opens Zoom in the browser' }
    ] },
    { t: 'rows', title: '2 guests · 1 yes, 1 waiting', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Organiser', icon: 'check' },
      { avatar: 'PH', title: 'Patel Homes', sub: 'hasn\'t answered', icon: 'circle-help' }
    ] },
    { t: 'text', text: 'Talk through the January order and the late invoice INV-0001.' },
    { t: 'text', text: 'Rajesh Kumar · Busy\n10 minutes before', muted: true }
  ]
});

BB.sheet('calendarEventRepeating', {
  title: 'Stand-up with Asha',
  full: true,
  body: [
    { t: 'buttons', items: [
      { label: 'Edit event', icon: 'pencil', style: 'quiet', open: 'close+sheet:calendarEventEdit' },
      { label: 'Delete event', icon: 'trash-2', style: 'quiet', open: 'close+sheet:calendarRemoveScope' },
      { label: 'More options', icon: 'ellipsis', style: 'quiet', open: 'popup:calendarEventMore' }
    ] },
    { t: 'kv', items: [['Tuesday 22 December 2026', '09:00 to 09:30']] },
    { t: 'note', icon: 'repeat', tone: 'info', text: 'Every weekday' },
    { t: 'rows', title: '1 guest · 1 yes', items: [
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Organiser', icon: 'check' },
      { avatar: 'AS', title: 'Asha Shah', sub: 'going', icon: 'check' }
    ] },
    { t: 'text', text: 'Rajesh Kumar · Busy', muted: true }
  ]
});

BB.sheet('calendarEventInvite', {
  title: 'Bakery suppliers meetup',
  full: true,
  body: [
    { t: 'buttons', items: [
      { label: 'More options', icon: 'ellipsis', style: 'quiet', open: 'popup:calendarEventMore' }
    ] },
    { t: 'kv', items: [['Tuesday 22 December 2026', '11:00 to 12:00']] },
    { t: 'rows', items: [
      { icon: 'map-pin', title: 'Borough Market, London SE1', open: 'toast:Opens Maps in the browser' }
    ] },
    { t: 'rows', title: '6 guests · 3 yes, 1 maybe, 2 waiting', items: [
      { avatar: 'TR', title: 'Tom Reid', sub: 'Organiser', icon: 'check' },
      { avatar: 'RK', title: 'Rajesh Kumar', sub: 'hasn\'t answered', icon: 'circle-help' },
      { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'going', icon: 'check' },
      { avatar: 'OC', title: 'Oak & Co', sub: 'maybe', icon: 'circle-help' },
      { avatar: 'S', title: 'Someone', sub: 'going', icon: 'check' }
    ] },
    { t: 'fold', title: 'Show all 6', body: [ { t: 'rows', items: [
      { avatar: 'AS', title: 'Asha Shah', sub: 'hasn\'t answered', icon: 'circle-help' }
    ] } ] },
    { t: 'text', text: 'Bring samples of the new range. Coffee from 10:45.' },
    { t: 'fold', title: 'Show more', less: 'Show less', text: 'Park on Stoney Street. Tom has the stall plan and the price list for the new range.' },
    { t: 'text', text: 'rajesh@brightbakes.co.uk · Tentative\n30 minutes before', muted: true },
    { t: 'section', title: 'Going?' },
    { t: 'segmented', items: ['Yes', 'No', 'Maybe'], sel: 0 },
    { t: 'rows', items: [ { title: 'Tell the organiser', toggle: true, on: true } ] }
  ]
});

/* The details' "..." (CPopupMenuButton). Duplicate closes the details, then opens a new event filled in. */
BB.popup('calendarEventMore', { items: [
  { icon: 'copy', label: 'Duplicate', open: 'close+sheet:calendarEventAdd' },
  { icon: 'external-link', label: 'Open in Google Calendar', open: 'toast:Opens Google Calendar in the browser' },
  { icon: 'copy', label: 'Copy details', open: 'toast:Copied' }
] });

BB.sheet('calendarEventActions', {
  title: 'Call with Patel Homes',
  text: 'Tuesday 22 December, 14:00 to 14:30',
  actions: [
    { label: 'Remove from the calendar', style: 'danger', open: 'close+sheet:calendarRemoveConfirm' },
    { label: 'Cancel', style: 'secondary', open: 'close' }
  ]
});

BB.sheet('calendarRemoveScope', {
  title: 'Remove a repeating event',
  actions: [
    { label: 'This event', style: 'secondary', open: 'close+sheet:calendarRemoveConfirm' },
    { label: 'This and following events', style: 'secondary', open: 'close+sheet:calendarRemoveConfirm' },
    { label: 'All events', style: 'secondary', open: 'close+sheet:calendarRemoveConfirm' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('calendarRemoveConfirm', {
  title: 'Remove this event?',
  text: 'It comes off your calendar. This cannot be undone.',
  actions: [
    { label: 'Remove', style: 'danger', open: 'close+toast:That\'s off your calendar.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('calendarEventAdd', {
  title: 'Add an event',
  full: true,
  body: [
    { t: 'field', label: 'Title', placeholder: 'Call with Priya' },
    { t: 'rows', items: [ { title: 'All day', toggle: true, on: false } ] },
    { t: 'field', label: 'Starts', kind: 'date', value: 'Tuesday 22 December 2026 · 09:00' },
    { t: 'field', label: 'Ends', kind: 'date', value: 'Tuesday 22 December 2026 · 10:00' },
    { t: 'fold', title: 'Find a time', body: [
      { t: 'text', text: 'Free for 60 minutes, inside your working hours, in the week from Monday 21 December:' },
      { t: 'buttons', items: [
        { label: 'Tue 22 Dec, 15:00', style: 'secondary', open: 'fold:close' },
        { label: 'Wed 23 Dec, 13:00', style: 'secondary', open: 'fold:close' }
      ] },
      { t: 'buttons', items: [
        { label: 'Thu 24 Dec, 10:00', style: 'secondary', open: 'fold:close' },
        { label: 'Thu 24 Dec, 14:00', style: 'secondary', open: 'fold:close' }
      ] },
      { t: 'text', text: 'There were more free times that week than fit here.', muted: true },
      { t: 'buttons', items: [
        { label: 'Close', style: 'quiet', open: 'fold:close' },
        { label: 'Next week', icon: 'chevron-right', style: 'quiet', open: 'toast:Looking for a time' }
      ] }
    ] },
    { t: 'field', label: 'Repeat', kind: 'select', value: 'Does not repeat', open: 'popup:calendarEventRepeat' },
    { t: 'field', label: 'Remind me', kind: 'select', value: '10 minutes before', open: 'popup:calendarEventRemind' },
    { t: 'field', label: 'Calendar', kind: 'select', value: 'Rajesh Kumar', open: 'popup:calendarEventCalendar' },
    { t: 'field', label: 'Place' },
    { t: 'field', label: 'Video link', placeholder: 'https://meet.google.com/...' },
    { t: 'rows', items: [
      { title: 'Add a Zoom link instead', toggle: true, on: false },
      { title: 'Add a Google Meet link instead', toggle: true, on: false }
    ] },
    { t: 'field', label: 'Notes', kind: 'area' },
    { t: 'section', title: 'People' },
    { t: 'text', text: 'Save the event first, then add the people you want there.' },
    { t: 'button', label: 'Save it and add people', icon: 'user-plus', style: 'secondary', open: 'close+sheet:calendarEventEdit' }
  ],
  actions: [
    { label: 'Cancel', style: 'secondary', open: 'close' },
    { label: 'Save', style: 'primary', open: 'close' }
  ]
});

BB.popup('calendarEventRepeat', { items: [
  { label: 'Does not repeat', check: true }, { label: 'Every day' }, { label: 'Every weekday' }, { label: 'Every week' }, { label: 'Every month' }
] });

BB.popup('calendarEventRemind', { items: [
  { label: 'No reminder' }, { label: '10 minutes before', check: true }, { label: '30 minutes before' }, { label: '1 hour before' }, { label: '1 day before' }
] });

BB.popup('calendarEventCalendar', { items: [
  { label: 'Rajesh Kumar', check: true }, { label: 'rajesh@brightbakes.co.uk' }
] });

BB.sheet('calendarEventEdit', {
  title: 'Change the event',
  full: true,
  body: [
    { t: 'field', label: 'Title', value: 'Call with Patel Homes' },
    { t: 'rows', items: [ { title: 'All day', toggle: true, on: false } ] },
    { t: 'field', label: 'Starts', kind: 'date', value: 'Tuesday 22 December 2026 · 14:00' },
    { t: 'field', label: 'Ends', kind: 'date', value: 'Tuesday 22 December 2026 · 14:30' },
    { t: 'fold', title: 'Find a time', body: [
      { t: 'text', text: 'Free for 60 minutes, inside your working hours, in the week from Monday 21 December:' },
      { t: 'buttons', items: [
        { label: 'Tue 22 Dec, 15:00', style: 'secondary', open: 'fold:close' },
        { label: 'Wed 23 Dec, 13:00', style: 'secondary', open: 'fold:close' }
      ] },
      { t: 'buttons', items: [
        { label: 'Thu 24 Dec, 10:00', style: 'secondary', open: 'fold:close' },
        { label: 'Thu 24 Dec, 14:00', style: 'secondary', open: 'fold:close' }
      ] },
      { t: 'text', text: 'There were more free times that week than fit here.', muted: true },
      { t: 'buttons', items: [
        { label: 'Close', style: 'quiet', open: 'fold:close' },
        { label: 'Next week', icon: 'chevron-right', style: 'quiet', open: 'toast:Looking for a time' }
      ] }
    ] },
    { t: 'field', label: 'Repeat', kind: 'select', value: 'Does not repeat', open: 'popup:calendarEventRepeat' },
    { t: 'field', label: 'Remind me', kind: 'select', value: '10 minutes before', open: 'popup:calendarEventRemind' },
    { t: 'field', label: 'Calendar', kind: 'select', value: 'Rajesh Kumar', open: 'popup:calendarEventCalendar' },
    { t: 'field', label: 'Place' },
    { t: 'field', label: 'Notes', kind: 'area', value: 'Talk through the January order and the late invoice INV-0001.' },
    { t: 'section', title: 'Video call' },
    { t: 'text', text: 'This event has its own Zoom link.' },
    { t: 'button', label: 'Take the Zoom link off', style: 'secondary', open: 'toast:Take the Zoom link off' },
    { t: 'section', title: 'People', action: { label: '2 of 50', open: 'toast:2 of 50' } },
    { t: 'rows', items: [
      { avatar: 'PH', title: 'Patel Homes', sub: 'hello@patelhomes.co.uk · No answer yet', icon: 'x', open: 'toast:Taken off. They already had the invite, and this sends them nothing, so let them know yourself.' },
      { avatar: 'AS', title: 'Asha Shah', sub: 'asha@brightbakes.co.uk · Not invited yet', icon: 'x', open: 'toast:Taken off' }
    ] },
    { t: 'field', label: 'Add people', placeholder: 'A name, or an email address', value: 'Tom' },
    { t: 'rows', items: [
      { icon: 'user', title: 'Tom Reid', sub: 'Team', open: 'toast:Tom Reid added' },
      { icon: 'user-plus', title: 'Add Tom', open: 'toast:Tom added' }
    ] },
    { t: 'button', label: 'Send invite', style: 'primary', open: 'close+chat' }
  ],
  actions: [
    { label: 'Cancel', style: 'secondary', open: 'close' },
    { label: 'Save', style: 'primary', open: 'close' },
    { label: 'Delete', style: 'danger', open: 'sheet:calendarEventDelete' }
  ]
});

BB.sheet('calendarEventScope', {
  title: 'Delete a repeating event',
  text: 'Which days should come off your calendar?',
  body: [
    { t: 'rows', items: [
      { icon: 'calendar', title: 'This event', chevron: true, open: 'close+toast:That\'s off your calendar.' },
      { icon: 'fast-forward', title: 'This and following events', chevron: true, open: 'close+toast:That\'s off your calendar.' },
      { icon: 'repeat', title: 'All events', chevron: true, open: 'close+toast:That\'s off your calendar.' }
    ] }
  ],
  actions: [ { label: 'Cancel', style: 'secondary', open: 'close' } ]
});

BB.sheet('calendarEventDelete', {
  title: 'Take this off your calendar?',
  text: 'It comes off your calendar. Nothing is sent to the people on it, so let them know yourself.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+close+toast:That\'s off your calendar.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('calendarExternal', {
  title: 'Calendars from elsewhere',
  body: [
    { t: 'intro', text: 'Google Calendar and Outlook, kept in step with BossBuddy.' },
    { t: 'card', icon: 'calendar', title: 'Google Calendar', badge: { label: 'Connected', tone: 'success' }, text: 'rajesh@brightbakes.co.uk' },
    { t: 'section', title: 'Which of its calendars show here' },
    { t: 'text', text: 'Taking a tick off hides that calendar here and takes its events out of BossBuddy. Nothing in Google is touched, and ticking it again brings them back.', muted: true },
    { t: 'rows', items: [
      { title: 'rajesh@brightbakes.co.uk', toggle: true, on: true },
      { title: 'Deliveries', toggle: true, on: true, openOff: 'sheet:calendarExternalHide', openOn: 'toast:Saved.' },
      { title: 'UK holidays (view only)', toggle: true, on: true }
    ] },
    { t: 'button', label: 'Disconnect', style: 'link', open: 'sheet:calendarExternalDisconnect' },
    { t: 'gap' },
    { t: 'card', icon: 'calendar', title: 'Outlook Calendar', text: 'The Outlook calendar comes with the Outlook mailbox. Connect Outlook in Apps, then come back here and turn its calendar on.', buttons: [
      { label: 'Connect Outlook', style: 'secondary', open: 'toast:Opens Outlook in the browser' }
    ] }
  ]
});

BB.sheet('calendarExternalHide', {
  title: 'Hide "Deliveries"?',
  text: 'It stops showing here and its events are taken out of BossBuddy. Nothing in Google is touched, and ticking it again brings them back.',
  actions: [
    { label: 'Hide it', style: 'danger', open: 'close+toast:Saved.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('calendarExternalDisconnect', {
  title: 'Disconnect Google Calendar?',
  text: 'Google\'s events leave BossBuddy. Your own events stay, and nothing in Google is touched.',
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+toast:Disconnected. 14 Google events left BossBuddy; yours stay.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.screen('calendarBookingLinks', {
  title: 'Booking links',
  body: [
    { t: 'intro', text: 'A page people can book a time with you on, inside the hours you choose.' },
    { t: 'card', icon: 'link', title: '30 minute call', badge: { label: 'On', tone: 'success' },
      text: '30 minutes, Mon to Fri, 09:00 to 17:00\nWith a Zoom link\nbossbuddy.app/book/bright-bakes/30-minute-call',
      buttons: [
        { label: 'Copy link', icon: 'copy', style: 'quiet', open: 'toast:Copied' },
        { label: 'Share', icon: 'share', style: 'quiet', open: 'toast:Opens the share sheet' },
        { label: 'Preview', icon: 'eye', style: 'quiet', open: 'sheet:calendarBookingPeek' },
        { label: 'Pause', icon: 'pause', style: 'quiet', open: 'toast:Paused. Nobody can book through it until you turn it back on.', flip: { label: 'Turn back on', icon: 'play', style: 'quiet', open: 'toast:It is taking bookings again.' } },
        { label: 'End', icon: 'trash-2', style: 'danger', open: 'sheet:calendarBookingEnd' }
      ] },
    { t: 'card', icon: 'link', title: 'Tasting session', badge: { label: 'Paused', tone: 'warning' },
      text: '1 hour, Tue, Thu, 10:00 to 16:00\nbossbuddy.app/book/bright-bakes/tasting-session',
      buttons: [
        { label: 'Copy link', icon: 'copy', style: 'quiet', open: 'toast:Copied' },
        { label: 'Share', icon: 'share', style: 'quiet', open: 'toast:Opens the share sheet' },
        { label: 'Preview', icon: 'eye', style: 'quiet', open: 'sheet:calendarBookingPeekGone' },
        { label: 'Turn back on', icon: 'play', style: 'quiet', open: 'toast:It is taking bookings again.', flip: { label: 'Pause', icon: 'pause', style: 'quiet', open: 'toast:Paused. Nobody can book through it until you turn it back on.' } },
        { label: 'End', icon: 'trash-2', style: 'danger', open: 'sheet:calendarBookingEnd' }
      ] },
    { t: 'button', label: 'New booking link', icon: 'plus', style: 'primary', open: 'sheet:calendarBookingNew' }
  ]
});

BB.sheet('calendarBookingEnd', {
  title: 'End "30 minute call"?',
  text: 'The link stops working for good, so anyone who has it can no longer book. Meetings already booked stay on your calendar.',
  actions: [
    { label: 'End it', style: 'danger', open: 'close+toast:Ended. Meetings already booked stay on your calendar.' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('calendarBookingPeek', {
  title: 'The page people get',
  body: [
    { t: 'text', text: 'With Rajesh Kumar. 30 minutes.' },
    { t: 'text', text: 'A quick call about cake orders for your shop or event.' },
    { t: 'rows', title: 'The next times on offer', items: [
      { icon: 'clock', title: 'Wednesday 23 December, 09:00' },
      { icon: 'clock', title: 'Wednesday 23 December, 09:30' },
      { icon: 'clock', title: 'Wednesday 23 December, 14:00' },
      { icon: 'clock', title: 'Thursday 24 December, 11:00' }
    ] },
    { t: 'text', text: 'There are more times further ahead than the page shows at once.', muted: true },
    { t: 'text', text: 'Kept in Europe/London; each visitor sees them in their own clock.', muted: true },
    { t: 'note', tone: 'info', text: 'Booking happens on this page, in a browser, by the person booking. Nothing can be booked from here.' },
    { t: 'button', label: 'Open the page', icon: 'arrow-up-right', style: 'secondary', open: 'toast:Opens the booking page in the browser' }
  ]
});

BB.sheet('calendarBookingPeekGone', {
  title: 'The page people get',
  body: [
    { t: 'text', text: 'This link is not taking bookings right now, so anyone who opens it sees one sentence saying so.' },
    { t: 'note', tone: 'info', text: 'Booking happens on this page, in a browser, by the person booking. Nothing can be booked from here.' },
    { t: 'button', label: 'Open the page', icon: 'arrow-up-right', style: 'secondary', open: 'toast:Opens the booking page in the browser' }
  ]
});

BB.sheet('calendarBookingNew', {
  title: 'New booking link',
  full: true,
  body: [
    { t: 'field', label: 'Name', value: '30 minute call' },
    { t: 'field', label: 'What it is for (shown on the page)', kind: 'area' },
    { t: 'field', label: 'How long', kind: 'select', value: '30 minutes' },
    { t: 'section', title: 'Days people can book' },
    { t: 'chips', items: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], sel: 0 },
    { t: 'field', label: 'From', kind: 'select', value: '09:00' },
    { t: 'field', label: 'Until', kind: 'select', value: '17:00' },
    { t: 'field', label: 'Gap around each', kind: 'select', value: 'None' },
    { t: 'field', label: 'How far ahead', kind: 'select', value: '30 days' },
    { t: 'field', label: 'Most in a day', kind: 'select', value: '4' },
    { t: 'rows', items: [
      { title: 'Add a Zoom link to each booking', toggle: true, on: true },
      { title: 'Add a Google Meet link to each booking', toggle: true, on: false }
    ] },
    { t: 'text', text: 'Times are kept in Europe/London. Each visitor sees them in their own.', muted: true },
    { t: 'fold', title: 'See the confirmation', body: [
      { t: 'section', title: 'What every booker gets, word for word' },
      { t: 'article', text: 'Hi Priya,\n\nYou\'re booked in for 30 minute call with Rajesh Kumar on Wednesday 23 December at 09:00. A Zoom link is below.\n\nRajesh Kumar\nBright Bakes Ltd' },
      { t: 'text', text: 'Only their name and the time they choose are filled in. Making the link is your yes to sending this to each person who books and proves their email.', muted: true },
      { t: 'button', label: 'Make the link', style: 'primary', open: 'close+toast:"30 minute call" is ready. Copy the link and put it where people find you.' }
    ] }
  ],
  actions: [
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('calendarVideo', {
  title: 'Video meetings',
  body: [
    { t: 'intro', text: 'Zoom or Google Meet for the links on your meetings.' },
    { t: 'text', text: 'LINKS ON YOUR MEETINGS', muted: true },
    { t: 'section', title: 'Put meeting links on' },
    { t: 'segmented', items: ['Zoom', 'Google Meet'], sel: 0 },
    { t: 'rows', title: 'YOUR VIDEO APPS', items: [
      { icon: 'video', title: 'Zoom', badge: { label: 'Connected', tone: 'success' }, value: 'Manage', chevron: true, open: 'screen:integration' },
      { icon: 'video', title: 'Google Meet', badge: { label: 'Connected', tone: 'success' }, value: 'Turn off', flip: { value: 'Connect' } }
    ] },
    { t: 'note', icon: 'info', tone: 'info', text: 'Uses your Google Calendar connection. Disconnect any time; Google Calendar stays connected.' },
    { t: 'rows', items: [
      { icon: 'layout-grid', title: 'See all apps', chevron: true, open: 'screen:integration' }
    ] }
  ]
});

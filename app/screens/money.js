/* money: copied from APP lib/features/money, sales, banking, accounting (Xero, Zoho Books), hr/contracts_screen + use_template_screen (contract), prospect on 22 Dec 2026 */

/* ---- sales.js ---- */
BB.screen('sales', {
  title: 'Find customers',
  large: true,
  actions: [
    { icon: 'inbox', label: 'Enquiries, 2 waiting for you', open: 'screen:salesEnquiries' },
    { icon: 'user-plus', label: 'Add a lead', open: 'sheet:salesAdd' },
    { icon: 'ellipsis', label: 'More actions', open: 'sheet:salesMore' }
  ],
  body: [
    { t: 'intro', text: 'Everyone you want to sell to, in one book. Add them as you find them, and I\'ll write the first email for you to send.' },
    { t: 'stats', items: [
      { label: 'Not contacted', value: '1' },
      { label: 'In touch', value: '3' },
      { label: 'Leads', value: '5' }
    ] },
    { t: 'search', placeholder: 'Search leads' },
    { t: 'chips', items: ['Active', 'New', 'In touch', 'Interested', 'Quote sent', 'Customer', 'Archived'], sel: 0 },
    { t: 'chips', items: ['All', 'Mine', 'Nobody yet'], sel: 0 },
    { t: 'field', label: 'Sort', value: 'Newest first', kind: 'select', open: 'sheet:salesSort' },
    { t: 'card', title: 'Riverside Deli', text: 'Maya Collins · 020 7946 0182 · maya@riversidedeli.co.uk',
      badge: { label: 'New', tone: 'neutral' }, open: 'sheet:salesLead',
      buttons: [
        { label: 'Add a note', style: 'link', open: 'sheet:salesNotes' },
        { icon: 'mail', label: 'Write them an email', style: 'quiet', open: 'sheet:salesEmail' },
        { icon: 'ellipsis', label: 'More for Riverside Deli', style: 'quiet', open: 'sheet:salesLeadMore' }
      ] },
    { t: 'card', title: 'Hill Street Hotel', text: 'James Ward · 020 7946 0347 · james@hillstreethotel.co.uk',
      badge: { label: 'In touch', tone: 'info' }, open: 'sheet:salesLead',
      buttons: [
        { label: 'Dec 18, 2026 10:24 AM', style: 'link', open: 'sheet:salesNotes' },
        { icon: 'mail', label: 'Write them an email', style: 'quiet', open: 'sheet:salesEmail' },
        { icon: 'ellipsis', label: 'More for Hill Street Hotel', style: 'quiet', open: 'sheet:salesLeadMore' }
      ] },
    { t: 'card', title: 'Bloom Florists', text: 'Sara Ahmed · 07700 900412 · sara@bloomflorists.co.uk',
      badge: { label: 'Interested', tone: 'info' }, open: 'sheet:salesLead',
      buttons: [
        { label: 'Dec 20, 2026 3:10 PM · Added by CAI', style: 'link', open: 'sheet:salesNotes' },
        { icon: 'mail', label: 'Write them an email', style: 'quiet', open: 'sheet:salesEmail' },
        { icon: 'ellipsis', label: 'More for Bloom Florists', style: 'quiet', open: 'sheet:salesLeadMore' }
      ] },
    { t: 'card', title: 'Camden Coffee Co', text: 'Leo Grant · No phone number · leo@camdencoffee.co.uk',
      badge: { label: 'Quote sent', tone: 'warning' }, open: 'sheet:salesLead',
      buttons: [
        { label: 'Dec 21, 2026 11:02 AM', style: 'link', open: 'sheet:salesNotes' },
        { icon: 'mail', label: 'Write them an email', style: 'quiet', open: 'sheet:salesEmail' },
        { icon: 'ellipsis', label: 'More for Camden Coffee Co', style: 'quiet', open: 'sheet:salesLeadMore' }
      ] }
  ]
});

BB.sheet('salesMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { icon: 'sticky-note', title: 'All notes (4)', open: 'close+sheet:salesNotesAll' },
      { icon: 'user-search', title: 'Want more customers?', open: 'close+sheet:salesRoads' },
      { icon: 'upload', title: 'Upload a list', open: 'close+sheet:salesUpload' },
      { icon: 'briefcase', title: 'Sales kit', open: 'close+screen:salesKit' }
    ] }
  ]
});

BB.sheet('salesSort', {
  title: 'Sort leads',
  body: [
    { t: 'rows', items: [
      { icon: 'check', title: 'Newest first', open: 'close' },
      { title: 'Oldest first', open: 'close' },
      { title: 'Company A to Z', open: 'close' },
      { title: 'Company Z to A', open: 'close' }
    ] }
  ]
});

BB.sheet('salesRoads', {
  title: 'Want more customers?',
  body: [
    { t: 'text', text: 'Let me look near you first, or search a bigger database and bring your list back here.' },
    { t: 'card', badge: { label: 'BossBuddy', tone: 'brand' }, title: 'Let me look first',
      text: 'I search for businesses that could buy from you, near you, and you choose who to write to.',
      buttons: [ { label: 'I\'ll do it myself', icon: 'arrow-right', style: 'primary', open: 'close+screen:salesFindCustomers' } ] },
    { t: 'card', icon: 'handshake', badge: { label: 'Our partner', tone: 'info' }, title: 'Search a bigger database with Apollo.io',
      text: 'A huge database of businesses and the people who run them. Search by trade, city and size, then bring your list back here with Upload a list and I turn it into leads.',
      buttons: [
        { label: 'Open Apollo.io', icon: 'arrow-up-right', style: 'secondary', open: 'toast:Opens Apollo.io in the browser' },
        { label: 'Bring your list back', icon: 'upload', style: 'secondary', open: 'close+sheet:salesUploadFound' }
      ] },
    { t: 'text', text: 'Apollo.io is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.' }
  ]
});

BB.sheet('salesAdd', {
  title: 'Add a lead',
  body: [
    { t: 'field', label: 'Company', placeholder: 'Who they are' },
    { t: 'text', muted: true, text: 'Optional' },
    { t: 'field', label: 'Contact', placeholder: 'The person you\'d speak to' },
    { t: 'field', label: 'Email', placeholder: 'them@example.com', kind: 'email' },
    { t: 'field', label: 'Phone', placeholder: 'Their number', kind: 'phone' }
  ],
  actions: [
    { label: 'Add the lead', style: 'primary', open: 'close' },
    { label: 'More details', style: 'quiet', open: 'close+sheet:salesAddMore' }
  ]
});

BB.sheet('salesAddMore', {
  title: 'Add a lead',
  body: [
    { t: 'field', label: 'Company', value: 'Riverside Deli', placeholder: 'Who they are' },
    { t: 'text', muted: true, text: 'Optional' },
    { t: 'field', label: 'Contact', value: 'Maya Collins', placeholder: 'The person you\'d speak to' },
    { t: 'field', label: 'Email', value: 'maya@riversidedeli.co.uk', placeholder: 'them@example.com', kind: 'email' },
    { t: 'field', label: 'Phone', value: '020 7946 0182', placeholder: 'Their number', kind: 'phone' },
    { t: 'field', label: 'Address', placeholder: 'The company\'s address' },
    { t: 'field', label: 'Anything worth remembering', placeholder: 'Where you met, what they\'re after, that kind of thing.', kind: 'area' }
  ],
  actions: [
    { label: 'Add the lead', style: 'primary', open: 'close' }
  ]
});

BB.sheet('salesLead', {
  title: 'Edit Hill Street Hotel',
  full: true,
  body: [
    { t: 'field', label: 'Company', value: 'Hill Street Hotel', placeholder: 'Who they are' },
    { t: 'field', label: 'Contact', value: 'James Ward', placeholder: 'The person you\'d speak to' },
    { t: 'field', label: 'Email', value: 'james@hillstreethotel.co.uk', placeholder: 'them@example.com', kind: 'email' },
    { t: 'field', label: 'Phone', value: '020 7946 0347', placeholder: 'Their number', kind: 'phone' },
    { t: 'field', label: 'Address', value: '12 Hill Street, London W1J 5LX', placeholder: 'The company\'s address' },
    { t: 'section', title: 'Stage' },
    { t: 'chips', items: ['New', 'In touch', 'Interested', 'Quote sent', 'Archived'], sel: 1 },
    { t: 'field', label: 'Anything worth remembering', value: 'Met at the Borough Market stall. Wants afternoon tea cakes for the lounge.', placeholder: 'Where you met, what they\'re after, that kind of thing.', kind: 'area' }
  ],
  actions: [
    { label: 'Save changes', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesLeadMore', {
  title: 'More for Hill Street Hotel',
  body: [
    { t: 'rows', items: [
      { icon: 'arrow-right', title: 'Make a customer', open: 'close' },
      { icon: 'sticky-note', title: 'Notes (2)', open: 'close+sheet:salesNotes' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'close+sheet:salesSchedule' },
      { icon: 'archive', title: 'Archive', open: 'close+sheet:salesLeadArchive' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:salesLeadDelete' }
    ] }
  ]
});

BB.sheet('salesLeadArchive', {
  title: 'Archive Hill Street Hotel?',
  text: 'Archiving is a soft delete: they come off your list, but nothing is lost - their notes and details are kept, and you can restore them any time.',
  actions: [
    { label: 'Archive', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesLeadDelete', {
  title: 'Delete Hill Street Hotel?',
  text: 'This deletes the lead and its notes for good and cannot be undone. If you only want them off your list, archive them instead - you can always bring them back.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesSchedule', {
  title: 'Schedule something',
  text: 'Step 2 of 3',
  body: [
    { t: 'steps', items: [
      { title: 'What', sub: 'Follow up', done: true },
      { title: 'Details' },
      { title: 'When' }
    ] },
    { t: 'section', title: 'The details' },
    { t: 'field', label: 'Who', value: 'Hill Street Hotel', kind: 'select' },
    { t: 'field', label: 'A note for yourself', placeholder: 'Like “Ask about the second order”.', kind: 'area' },
    { t: 'rows', items: [ { title: 'Draft the email for me at the time', toggle: true, on: true } ] }
  ],
  actions: [
    { label: 'Next', style: 'primary', open: 'close+sheet:salesScheduleWhen' },
    { label: 'Back', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesScheduleWhen', {
  title: 'Schedule something',
  text: 'Step 3 of 3',
  body: [
    { t: 'section', title: 'When should it happen?' },
    { t: 'chips', items: ['Tomorrow morning', 'Next Monday 9:00'], sel: 0 },
    { t: 'field', label: 'When', placeholder: 'tomorrow at 6pm', hint: 'In your own words, like “tomorrow at 6pm”.' },
    { t: 'field', label: 'What to call it', value: 'Follow up with Hill Street Hotel' },
    { t: 'rows', items: [ { title: 'Email me 15 minutes before', toggle: true, on: false } ] },
    { t: 'section', title: 'Check it before I set it up' }
  ],
  actions: [
    { label: 'Schedule it', style: 'primary', open: 'close+toast:Scheduled for Wed 23 Dec, 9:00: Follow up with Hill Street Hotel.' },
    { label: 'Back', style: 'quiet', open: 'close+sheet:salesSchedule' }
  ]
});

BB.sheet('salesEmail', {
  title: 'Email Hill Street Hotel',
  full: true,
  body: [
    { t: 'text', text: 'Tell me what you want to say to Hill Street Hotel and I\'ll write it. Not sure where to start? Tap one of these.' },
    { t: 'chips', items: [
      'Introduce my business and ask for a quick chat',
      'Follow up after we spoke',
      'Offer to send a quote',
      'Invite them to a call this week',
      'Say thank you for their time'
    ] },
    { t: 'field', label: 'What should this email say?', placeholder: 'For example: follow up on our chat at the market, and offer to pop a sample in the post.', kind: 'area' },
    { t: 'text', muted: true, text: 'I\'ll never make up a price or a promise.' }
  ],
  actions: [
    { label: 'Write it', style: 'primary', icon: 'mail', open: 'close+sheet:salesEmailDraft' },
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesEmailDraft', {
  title: 'Email Hill Street Hotel',
  full: true,
  body: [
    { t: 'text', text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'quiet', open: 'toast:Copied' },
    { t: 'field', label: 'To', value: 'james@hillstreethotel.co.uk', kind: 'email' },
    { t: 'field', label: 'Subject', value: 'Afternoon tea cakes for the Hill Street lounge' },
    { t: 'field', label: 'Email', kind: 'area', value: 'Hi James,\n\nIt was lovely to meet you at Borough Market. As promised, here is a little more about our afternoon tea cakes: baked fresh each morning in London and delivered by 10am, on a monthly plan from £180.\n\nWould a quick call this week suit you? I would be happy to drop a sample box over too.\n\nBest wishes,\nRajesh Kumar\nBright Bakes Ltd' },
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'toast:It has gone to james@hillstreethotel.co.uk. Your email log is where you will see if it bounces.' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', open: 'toast:Copied' },
    { t: 'button', label: 'Start again', style: 'quiet', open: 'close+sheet:salesEmail' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesNotes', {
  title: 'Notes on Hill Street Hotel',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', placeholder: 'A call, a reply, a next step…', kind: 'area' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'secondary', open: 'close+sheet:salesNotes' },
    { t: 'card', title: 'Called James. He wants a tasting box before the new year menu.', text: 'Dec 18, 2026 10:24 AM',
      buttons: [
        { icon: 'pencil', label: 'Edit note', style: 'quiet', open: 'sheet:salesNoteEdit' },
        { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' }
      ] },
    { t: 'card', title: 'Met at the Borough Market stall. Runs the hotel lounge.', text: 'Dec 12, 2026 4:45 PM · edited',
      buttons: [
        { icon: 'pencil', label: 'Edit note', style: 'quiet', open: 'sheet:salesNoteEdit' },
        { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' }
      ] }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesNotesAll', {
  title: 'All notes',
  text: 'Every note across your leads, newest first. Add notes from a lead itself.',
  full: true,
  body: [
    { t: 'card', badge: { label: 'Camden Coffee Co', tone: 'brand' }, title: 'Sent the quote for 40 cakes a week. Chase on Monday.', text: 'Dec 21, 2026 11:02 AM',
      buttons: [
        { icon: 'pencil', label: 'Edit note', style: 'quiet', open: 'sheet:salesNoteEdit' },
        { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' }
      ] },
    { t: 'card', badge: { label: 'Bloom Florists', tone: 'brand' }, title: 'Sara replied: interested in cakes for their January workshop.', text: 'Dec 20, 2026 3:10 PM',
      buttons: [
        { icon: 'pencil', label: 'Edit note', style: 'quiet', open: 'sheet:salesNoteEdit' },
        { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' }
      ] },
    { t: 'card', badge: { label: 'Hill Street Hotel', tone: 'brand' }, title: 'Called James. He wants a tasting box before the new year menu.', text: 'Dec 18, 2026 10:24 AM',
      buttons: [
        { icon: 'pencil', label: 'Edit note', style: 'quiet', open: 'sheet:salesNoteEdit' },
        { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' }
      ] },
    { t: 'card', badge: { label: 'Hill Street Hotel', tone: 'brand' }, title: 'Met at the Borough Market stall. Runs the hotel lounge.', text: 'Dec 12, 2026 4:45 PM · edited',
      buttons: [
        { icon: 'pencil', label: 'Edit note', style: 'quiet', open: 'sheet:salesNoteEdit' },
        { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' }
      ] }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesNoteEdit', {
  title: 'Edit note',
  body: [
    { t: 'field', label: 'Change the words', value: 'Called James. He wants a tasting box before the new year menu.', kind: 'area' }
  ],
  actions: [
    { label: 'Save', style: 'primary', icon: 'check', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesNoteDelete', {
  title: 'Delete this note?',
  text: 'The note goes for good. The lead, and everything else you have written about them, stays.',
  actions: [
    { label: 'Delete it', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('salesUpload', {
  title: 'Upload your leads',
  text: 'Attach a spreadsheet and I’ll add everyone in it. Not sure of the shape? Grab the sample, fill in your leads, then upload it back. I’ll skip anyone you already have.',
  body: [
    { t: 'button', label: 'Download the sample', icon: 'download', style: 'secondary', open: 'toast:Opens your phone\'s share sheet with the sample file' },
    { t: 'section', title: 'Your file' },
    { t: 'rows', items: [
      { icon: 'paperclip', title: 'Choose a file', sub: 'CSV or Excel (.xlsx)', open: 'toast:Opens your phone\'s file picker' }
    ] },
    { t: 'button', label: 'Or paste a list instead', style: 'link', open: 'close+sheet:salesUploadPaste' }
  ],
  actions: [
    { label: 'Add them all', style: 'primary', icon: 'upload', open: 'close+toast:Added 12 leads.' }
  ]
});

BB.sheet('salesUploadPaste', {
  title: 'Upload your leads',
  text: 'Attach a spreadsheet and I’ll add everyone in it. Not sure of the shape? Grab the sample, fill in your leads, then upload it back. I’ll skip anyone you already have.',
  full: true,
  body: [
    { t: 'button', label: 'Download the sample', icon: 'download', style: 'secondary', open: 'toast:Opens your phone\'s share sheet with the sample file' },
    { t: 'section', title: 'Your file' },
    { t: 'rows', items: [
      { icon: 'paperclip', title: 'Choose a file', sub: 'CSV or Excel (.xlsx)', open: 'toast:Opens your phone\'s file picker' }
    ] },
    { t: 'text', text: 'A spreadsheet copied straight in, or a few lines. Put a header row on top in your own words: company, contact, email, phone, address. I\'ll skip any I already have.' },
    { t: 'field', label: 'Paste your list', placeholder: 'company, contact, email, phone', kind: 'area',
      value: 'company, contact, email, phone\nThe Tea Rooms, Ella Hart, ella@thetearooms.co.uk, 020 7946 0921\nNorth Row Gym, Sam Cole, sam@northrowgym.co.uk, ' }
  ],
  actions: [
    { label: 'Add them all', style: 'primary', icon: 'upload', open: 'close+toast:Added 2 leads.' }
  ]
});

BB.sheet('salesUploadFound', {
  title: 'Bring your list back',
  text: 'In Apollo, save the businesses you like to a list, then choose Export and CSV. Attach that file here and I\'ll add everyone in it, marked as found online. I\'ll skip anyone you already have.',
  body: [
    { t: 'section', title: 'Your file' },
    { t: 'rows', items: [
      { icon: 'paperclip', title: 'Choose a file', sub: 'CSV or Excel (.xlsx)', open: 'toast:Opens your phone\'s file picker' }
    ] }
  ],
  actions: [
    { label: 'Add them all', style: 'primary', icon: 'upload', open: 'close+toast:Added 25 leads.' }
  ]
});

BB.screen('salesKit', {
  title: 'Sales kit',
  large: true,
  body: [
    { t: 'intro', text: 'What I send for you, and what you send yourself.' },
    { t: 'card', title: 'Sales deck', text: 'Ready · made by CAI · Bright Bakes Ltd sales deck · Made 12 Dec 2026',
      rows: [ { title: 'CAI may send this', sub: 'CAI may send "Bright Bakes Ltd sales deck" to new enquiries on its own, in Auto.', toggle: true, on: true } ],
      buttons: [
        { label: 'Upload a new one', icon: 'file-up', style: 'secondary', open: 'toast:Opens your phone\'s file picker' },
        { label: 'View', icon: 'eye', style: 'secondary', open: 'screen:salesKitDoc' },
        { label: 'Make a new version with CAI', icon: 'refresh-cw', style: 'primary', open: 'toast:On it. Your deck will be ready in about a minute.' }
      ] },
    { t: 'card', title: 'Proposal', text: 'Made for one customer. · Template: CAI\'s layout',
      buttons: [
        { label: 'Upload your template', icon: 'file-up', style: 'secondary', open: 'toast:Opens your phone\'s file picker' },
        { label: 'Choose a lead', icon: 'user', style: 'primary', open: 'sheet:salesKitPickProposal' }
      ] },
    { t: 'card', title: 'Presentation', text: 'Not made yet · Slides for a meeting.',
      buttons: [
        { label: 'Upload yours', icon: 'file-up', style: 'secondary', open: 'toast:Opens your phone\'s file picker' },
        { label: 'Make one with CAI', icon: 'message-circle', style: 'primary', open: 'toast:On it. Your presentation will be ready in about a minute.' }
      ] },
    { t: 'card', title: 'Quotation', text: 'Made for one customer. · Template: yours, ready',
      buttons: [
        { label: 'Upload your template', icon: 'file-up', style: 'secondary', open: 'toast:Opens your phone\'s file picker' },
        { label: 'View template', icon: 'eye', style: 'secondary', open: 'screen:salesKitDoc' },
        { label: 'Choose a lead', icon: 'user', style: 'primary', open: 'sheet:salesKitPickQuotation' }
      ] },
    { t: 'section', title: 'Made for your leads' },
    { t: 'search', placeholder: 'Search what you made for your leads' },
    { t: 'rows', items: [
      { title: 'Camden Coffee Co', sub: 'Quotation · yours · 21 Dec', value: 'View', open: 'screen:salesKitDoc' },
      { title: 'Hill Street Hotel', sub: 'Proposal · by CAI · 19 Dec', value: 'View', open: 'screen:salesKitDoc' }
    ] }
  ]
});

BB.sheet('salesKitPickProposal', {
  title: 'Who is the proposal for?',
  body: [
    { t: 'text', muted: true, text: 'Lead' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'Riverside Deli', open: 'close' },
      { icon: 'circle-dot', title: 'Hill Street Hotel' },
      { icon: 'circle', title: 'Bloom Florists', open: 'close' },
      { icon: 'circle', title: 'Camden Coffee Co', open: 'close' }
    ] }
  ],
  actions: [
    { label: 'Upload one I made', icon: 'file-up', style: 'secondary', open: 'close+toast:Opens your phone\'s file picker' },
    { label: 'Make it with CAI', icon: 'message-circle', style: 'primary', open: 'chat' }
  ]
});

BB.sheet('salesKitPickQuotation', {
  title: 'Who is the quotation for?',
  body: [
    { t: 'text', muted: true, text: 'Lead' },
    { t: 'rows', items: [
      { icon: 'circle', title: 'Riverside Deli', open: 'close' },
      { icon: 'circle', title: 'Hill Street Hotel', open: 'close' },
      { icon: 'circle-dot', title: 'Bloom Florists' },
      { icon: 'circle', title: 'Camden Coffee Co', open: 'close' }
    ] }
  ],
  actions: [
    { label: 'Upload one I made', icon: 'file-up', style: 'secondary', open: 'close+toast:Saved as Bloom Florists\'s quotation.' },
    { label: 'Make it with CAI', icon: 'message-circle', style: 'primary', open: 'chat' }
  ]
});

BB.screen('salesKitDoc', {
  title: 'Bright Bakes Ltd sales deck',
  actions: [
    { icon: 'pencil', label: 'Make changes', open: 'chat' },
    { icon: 'mail', label: 'Send it', open: 'screen:email' }
  ],
  body: [
    { t: 'text', muted: true, text: 'PDF · 1.2 MB · 12 Dec 2026' },
    { t: 'article', title: 'Bright Bakes Ltd', text: 'Fresh afternoon tea cakes, baked in London every morning.\n\nWhat we make · Who we bake for · Monthly plans from £180 · How to order' }
  ]
});

BB.screen('salesEnquiries', {
  title: 'Enquiries',
  large: true,
  body: [
    { t: 'stats', items: [
      { label: 'Waiting for you', value: '2', tone: 'warning' },
      { label: 'Answered by CAI', value: '3', tone: 'info' },
      { label: 'Calls booked', value: '1', tone: 'success' }
    ] },
    { t: 'search', placeholder: 'Search enquiries' },
    { t: 'chips', items: ['Waiting for you', 'All', 'Answered', 'Booked', 'Closed'], sel: 0 },
    { t: 'rows', items: [
      { avatar: 'LE', title: 'Lucy Evans', sub: 'A wedding cake for 80 guests on 12 June · I need a booking app to offer her a call. · 21 Dec, 4:18pm · Website',
        badge: { label: 'Waiting for you', tone: 'warning' }, chevron: true, open: 'sheet:salesEnquiry' },
      { avatar: 'DP', title: 'Dan Price', sub: 'Weekly pastries for an office of 30 · He asked for a price, which I won\'t make up. · 20 Dec, 9:05am · By email',
        badge: { label: 'CAI replied, your turn', tone: 'info' }, chevron: true, open: 'sheet:salesEnquiry' },
      { avatar: 'JW', title: 'James Ward', sub: 'A tasting call about cakes for the hotel lounge · 18 Dec, 10:02am · Website',
        badge: { label: 'Call booked', tone: 'success' }, chevron: true, open: 'sheet:salesEnquiryBooked' }
    ] },
    { t: 'empty', icon: 'inbox', title: 'No enquiries yet', text: 'When someone emails you or writes through your website, they land here.' }
  ]
});

BB.sheet('salesEnquiry', {
  title: 'Lucy Evans',
  full: true,
  body: [
    { t: 'note', tone: 'warning', text: 'I need a booking app to offer her a call.', action: { label: 'Open Apps', open: 'close+screen:integration' } },
    { t: 'kv', items: [
      ['Status', 'Waiting for you'],
      ['From', 'Lucy Evans\nlucy.evans@example.com'],
      ['Came in', '21 Dec, 4:18pm, website'],
      ['What they want', 'A wedding cake for 80 guests on 12 June']
    ] },
    { t: 'section', title: 'What they asked' },
    { t: 'text', text: '•  Do you deliver to Greenwich?\n•  Can you do a three-tier lemon and elderflower cake?' },
    { t: 'section', title: 'The conversation' },
    { t: 'card', title: 'From them · 21 Dec, 4:18pm', text: 'Their message came in through your website.\n\nHi, we are getting married on 12 June and would love a three-tier lemon and elderflower cake for about 80 guests. Do you deliver to Greenwich?' },
    { t: 'button', label: 'Mark done', icon: 'check', style: 'primary', open: 'close+toast:Marked done.' }
  ]
});

BB.sheet('salesEnquiryBooked', {
  title: 'James Ward',
  full: true,
  body: [
    { t: 'kv', items: [
      ['Status', 'Call booked'],
      ['From', 'James Ward\njames@hillstreethotel.co.uk'],
      ['Came in', '18 Dec, 10:02am, website'],
      ['What they want', 'A tasting call about cakes for the hotel lounge'],
      ['Lead', 'Hill Street Hotel'],
      ['Booking', 'Booked through Calendly']
    ] },
    { t: 'section', title: 'The conversation' },
    { t: 'card', title: 'From them · 18 Dec, 10:02am', text: 'Their message came in through your website.\n\nCould we have a quick call about afternoon tea cakes for our lounge?' },
    { t: 'card', title: 'CAI replied · 18 Dec, 10:03am', text: 'Sent your booking link.\n\nHi James, thanks for getting in touch. Pick a time that suits you here and Rajesh will call you.',
      buttons: [ { label: 'Open the email', icon: 'mail', style: 'link', open: 'close+screen:email' } ] },
    { t: 'buttons', items: [
      { label: 'Mark done', icon: 'check', style: 'primary', open: 'close+toast:Marked done.' },
      { label: 'Take this back', icon: 'undo', style: 'secondary', open: 'close+toast:It\'s yours now. CAI has stopped on this one.' }
    ] }
  ]
});

BB.screen('salesFindCustomers', {
  hub: 'Experiment',
  title: 'Find customers',
  large: true,
  body: [
    { t: 'intro', text: 'Tell me what you sell and who buys it. I search the web, open real contact pages and business listings, and bring back five buyers with the details they publish. Every one links to the page it came from, so you can check it.' },
    { t: 'field', label: '1. What do you sell?', placeholder: 'Glass bottles, PET jars', value: 'Afternoon tea cakes, delivered fresh' },
    { t: 'field', label: '2. Who buys it?', placeholder: 'Juice makers, pharma companies, water plants', value: 'Hotels, cafes and offices' },
    { t: 'section', title: '3. Where should I look?' },
    { t: 'segmented', items: ['My city', 'My country', 'Anywhere'], sel: 0 },
    { t: 'section', title: '4. How do they buy?' },
    { t: 'segmented', items: ['Face to face', 'Online', 'Both'], sel: 2 },
    { t: 'field', label: '5. Your price (optional)', placeholder: 'Rs 12 per bottle', value: '£180 a month' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'State' },
    { t: 'field', label: 'Country', value: 'United Kingdom' },
    { t: 'button', label: 'Find 5 customers', icon: 'globe-lock', style: 'primary', open: 'toast:Searching the web for businesses that buy this' },
    { t: 'text', muted: true, text: '5 found, after 6 searches and 14 pages read.' },
    { t: 'section', title: '5 customers found' },
    { t: 'card', title: 'The Ivy Lounge', text: 'Hotel lounge serving afternoon tea daily · Claire Dunn, Events manager · events@ivylounge.example · 020 7946 0512 · Covent Garden, London',
      buttons: [
        { label: 'Source page', icon: 'external-link', style: 'quiet', open: 'toast:Opens the source page in the browser' },
        { label: 'Their website', icon: 'globe', style: 'quiet', open: 'toast:Opens their website in the browser' },
        { label: 'Save to leads', icon: 'user-plus', style: 'secondary', open: 'toast:Saved to leads' }
      ] },
    { t: 'card', title: 'Brew & Co Coffee House', text: 'Independent cafe chain with three London sites · No email published · 020 7946 0633 · Shoreditch, London',
      buttons: [
        { label: 'Source page', icon: 'external-link', style: 'quiet', open: 'toast:Opens the source page in the browser' },
        { label: 'Save to leads', icon: 'user-plus', style: 'secondary', open: 'toast:Saved to leads' }
      ] },
    { t: 'card', title: 'Kingsway Workspace', text: 'Co-working space with a members\' kitchen · Ben Lowe, Community lead · hello@kingsway.example · Holborn, London',
      buttons: [
        { label: 'Source page', icon: 'external-link', style: 'quiet', open: 'toast:Opens the source page in the browser' },
        { label: 'Their website', icon: 'globe', style: 'quiet', open: 'toast:Opens their website in the browser' },
        { label: 'Saved to leads', icon: 'check', style: 'quiet', open: 'toast:Saved to leads' }
      ] },
    { t: 'button', label: 'Find 5 more', icon: 'plus', style: 'quiet', open: 'toast:Searching the web for businesses that buy this' },
    { t: 'text', muted: true, text: 'These are the details each business publishes on the page I linked. Check them before you write, and give people a way to say no thanks.' }
  ]
});

BB.sheet('salesAddDeal', {
  title: 'Add a deal',
  text: 'A name I do not know yet becomes a customer on the spot.',
  body: [
    { t: 'field', label: 'Who with?', placeholder: 'Nilgiri Cafés', value: 'Patel Homes' },
    { t: 'field', label: 'What would you sell them?', placeholder: 'Weekly jam supply, 12 outlets', value: 'Afternoon tea cakes, monthly' },
    { t: 'field', label: 'What is it worth?', placeholder: '54000', value: '180', kind: 'money' }
  ],
  actions: [
    { label: 'Add the deal', style: 'primary', open: 'close' }
  ]
});


/* ---- customers.js ---- */
BB.screen('customers', {
  title: 'Manage customers',
  large: true,
  actions: [
    { icon: 'user-plus', label: 'Add a customer', open: 'sheet:customersAdd' },
    { icon: 'ellipsis', label: 'More', open: 'sheet:customersMore' }
  ],
  body: [
    { t: 'intro', text: 'Everyone who buys from you, with the most due first - so you always know who to chase.' },
    { t: 'stats', items: [
      { label: 'FUNDS DUE', value: '£420', tone: 'warning' },
      { label: 'FUNDS RECEIVED', value: '£360', tone: 'success' },
      { label: 'CUSTOMERS', value: '3', tone: 'brand' }
    ] },
    { t: 'note', tone: 'info', text: '2 of 3 customers have a phone number, so CAI can greet them by name when they ring. Add the rest by opening a customer and adding their phone.' },
    { t: 'search', placeholder: 'Search customers' },
    { t: 'chips', items: ['Active', 'New', 'Regular', 'Archived'], sel: 0 },
    { t: 'buttons', items: [
      { label: 'This month', icon: 'calendar-days', style: 'secondary', open: 'sheet:customersPeriod' },
      { label: 'Highest due first', icon: 'chevron-down', style: 'secondary', open: 'sheet:customersSort' },
      { label: 'Show who it is given to', icon: 'users', style: 'quiet', open: 'sheet:customersAssignee' }
    ] },
    { t: 'rows', items: [
      { avatar: 'PH', title: 'Patel Homes', sub: 'Latest INV-0001', value: '£420', open: 'screen:customersStory' },
      { icon: 'ellipsis', title: 'More for Patel Homes', open: 'sheet:customersRowMenu' }
    ] },
    { t: 'rows', items: [
      { avatar: 'GL', title: 'Green Leaf Cafe', sub: '2 invoices', value: '£0', open: 'screen:customersStoryGreenLeaf' },
      { icon: 'ellipsis', title: 'More for Green Leaf Cafe', open: 'sheet:customersRowMenuGreenLeaf' }
    ] },
    { t: 'rows', items: [
      { avatar: 'OC', title: 'Oak & Co', sub: 'Daniel Oak · daniel@oakandco.co.uk', open: 'screen:customersStoryOak' },
      { icon: 'ellipsis', title: 'More for Oak & Co', open: 'sheet:customersRowMenuOak' }
    ] }
  ]
});

BB.sheet('customersMore', {
  title: 'More',
  body: [
    { t: 'rows', items: [
      { icon: 'sticky-note', title: 'All notes (3)', open: 'sheet:customersAllNotes' },
      { icon: 'upload', title: 'Upload a list', open: 'sheet:customersUpload' }
    ] }
  ]
});

BB.sheet('customersPeriod', {
  title: 'Show money from',
  body: [
    { t: 'rows', items: [
      { title: 'Today', open: 'close' },
      { icon: 'check', title: 'This month', open: 'close' },
      { title: 'All time', open: 'close' },
      { title: 'Custom dates', open: 'toast:Opens the date picker' }
    ] }
  ]
});

BB.sheet('customersSort', {
  title: 'Sort customers',
  body: [
    { t: 'rows', items: [
      { icon: 'check', title: 'Highest due first', open: 'close' },
      { title: 'Newest first', open: 'close' },
      { title: 'Oldest first', open: 'close' },
      { title: 'Name A to Z', open: 'close' },
      { title: 'Name Z to A', open: 'close' }
    ] }
  ]
});

BB.sheet('customersAssignee', {
  title: 'Show who it is given to',
  body: [
    { t: 'rows', items: [
      { icon: 'check', title: 'All', open: 'close' },
      { title: 'Mine', open: 'close' },
      { title: 'Nobody yet', open: 'close' }
    ] }
  ]
});


BB.sheet('customersAdd', {
  title: 'Add a customer',
  body: [
    { t: 'field', label: 'Who buys from you?', placeholder: 'Company or person', value: 'Oak & Co' },
    { t: 'field', label: 'Email (optional)', placeholder: 'them@example.com', kind: 'email' },
    { t: 'field', label: 'Phone (optional)', placeholder: '+44 …', kind: 'phone' },
    { t: 'button', label: 'More details', style: 'quiet', open: 'sheet:customersAddMore' }
  ],
  actions: [
    { label: 'Add them', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersAddMore', {
  title: 'Add a customer',
  full: true,
  body: [
    { t: 'field', label: 'Who buys from you?', placeholder: 'Company or person', value: 'Oak & Co' },
    { t: 'field', label: 'Email (optional)', placeholder: 'them@example.com', kind: 'email' },
    { t: 'field', label: 'Phone (optional)', placeholder: '+44 …', kind: 'phone' },
    { t: 'field', label: 'Who you deal with there', placeholder: 'e.g. Priya, their office manager' },
    { t: 'field', label: 'Address', placeholder: 'The company\'s address' },
    { t: 'field', label: 'Anything worth remembering', placeholder: 'Pays on time, prefers WhatsApp, that kind of thing.', kind: 'area' }
  ],
  actions: [
    { label: 'Add them', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersUpload', {
  title: 'Upload your customers',
  text: 'Attach a spreadsheet and I\'ll add everyone in it. Not sure of the shape? Grab the sample, fill in your customers, then upload it back. I\'ll skip anyone you already have.',
  body: [
    { t: 'button', label: 'Download the sample', icon: 'download', style: 'secondary', open: 'toast:Opens your phone\'s share sheet' },
    { t: 'buttons', items: [
      { label: 'Choose a file', icon: 'paperclip', style: 'secondary', open: 'toast:Opens your files' }
    ] },
    { t: 'text', muted: true, text: 'CSV or Excel (.xlsx)' },
    { t: 'button', label: 'Or paste a list instead', style: 'quiet', open: 'sheet:customersUploadPaste' }
  ],
  actions: [
    { label: 'Add them all', style: 'primary', icon: 'upload', open: 'close+toast:Added 3 customers. 1 was already in your book.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersUploadPaste', {
  title: 'Upload your customers',
  full: true,
  text: 'Attach a spreadsheet and I\'ll add everyone in it. Not sure of the shape? Grab the sample, fill in your customers, then upload it back. I\'ll skip anyone you already have.',
  body: [
    { t: 'button', label: 'Download the sample', icon: 'download', style: 'secondary', open: 'toast:Opens your phone\'s share sheet' },
    { t: 'buttons', items: [
      { label: 'Choose a file', icon: 'paperclip', style: 'secondary', open: 'toast:Opens your files' }
    ] },
    { t: 'text', muted: true, text: 'CSV or Excel (.xlsx)' },
    { t: 'text', text: 'A spreadsheet copied straight in, or a few lines. Put a header row on top in your own words: name, email, phone, address.' },
    { t: 'field', label: 'Paste your list', kind: 'area', placeholder: 'name, email, phone\nAcme Offices, priya@acme.com, 07700 900123\nBlue Cafe, noor@blue.co, 07700 900124', value: 'name, email, phone\nRiverside Deli, sam@riversidedeli.co.uk, 07700 900311\nHill Street Bakery, jo@hillstreet.co.uk, 07700 900312\nThe Corner Shop, ali@cornershop.co.uk, 07700 900313' }
  ],
  actions: [
    { label: 'Add them all', style: 'primary', icon: 'upload', open: 'close+toast:Added 3 customers.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});


BB.sheet('customersAllNotes', {
  title: 'All notes',
  text: 'Every note across your customers, newest first. Add notes from a customer\'s row.',
  full: true,
  body: [
    { t: 'card', title: 'Patel Homes', text: 'Called about INV-0001 - Ravi said the payment goes out on Friday.', rows: [ { title: '20 Dec 2026', sub: 'edited' } ] },
    { t: 'card', title: 'Green Leaf Cafe', text: 'Wants the gluten-free scones added to the weekly order from January.', rows: [ { title: '19 Dec 2026' } ] },
    { t: 'card', title: 'Patel Homes', text: 'Ravi wants the January afternoon tea cakes a week early for their open house.', rows: [ { title: '18 Dec 2026' } ] }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersNotes', {
  title: 'Notes · Patel Homes',
  text: 'These are your own words, so you can fix one or take it off. What happened to them - a deal, an invoice, a payment - stays as it happened.',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', kind: 'area', placeholder: 'Add a note - a call, a reply, a next step…' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'primary', open: 'close' },
    { t: 'card', text: 'Called about INV-0001 - Ravi said the payment goes out on Friday.', rows: [ { title: '20 Dec 2026', sub: 'edited' } ], buttons: [
      { label: 'Edit note', icon: 'pencil', style: 'quiet', open: 'sheet:customersNoteEdit' },
      { label: 'Delete note', icon: 'trash-2', style: 'quiet', open: 'sheet:customersNoteDelete' }
    ] },
    { t: 'card', text: 'Ravi wants the January afternoon tea cakes a week early for their open house.', rows: [ { title: '18 Dec 2026' } ], buttons: [
      { label: 'Edit note', icon: 'pencil', style: 'quiet', open: 'sheet:customersNoteEdit' },
      { label: 'Delete note', icon: 'trash-2', style: 'quiet', open: 'sheet:customersNoteDelete' }
    ] }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersNoteEdit', {
  title: 'Edit note',
  body: [
    { t: 'field', label: 'Change the words', kind: 'area', value: 'Called about INV-0001 - Ravi said the payment goes out on Friday.' }
  ],
  actions: [
    { label: 'Save', style: 'primary', icon: 'check', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersNoteDelete', {
  title: 'Delete this note?',
  text: 'The note goes for good. The customer, and everything else about them, stays.',
  actions: [
    { label: 'Delete it', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});


BB.sheet('customersRowMenu', {
  title: 'More for Patel Homes',
  body: [
    { t: 'rows', items: [
      { icon: 'eye', title: 'View their details', open: 'sheet:customersEdit' },
      { icon: 'mail', title: 'Write them an email', open: 'sheet:customersEmail' },
      { icon: 'receipt', title: 'Open', open: 'close+screen:customersStory' },
      { icon: 'sticky-note', title: 'Add a note (2)', open: 'sheet:customersNotes' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'sheet:customersSchedule' },
      { icon: 'plus', title: 'New invoice', open: 'sheet:invoicingRaise' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contracts' },
      { icon: 'archive', title: 'Archive', open: 'sheet:customersArchive' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'sheet:customersDelete' }
    ] }
  ]
});

BB.sheet('customersEdit', {
  title: 'Edit Patel Homes',
  full: true,
  body: [
    { t: 'field', label: 'Who buys from you?', placeholder: 'Company or person', value: 'Patel Homes' },
    { t: 'field', label: 'Email', placeholder: 'them@example.com', kind: 'email', value: 'ravi@patelhomes.co.uk' },
    { t: 'field', label: 'Phone', placeholder: '+44 …', kind: 'phone', value: '020 7946 0321' },
    { t: 'field', label: 'Who you deal with there', placeholder: 'e.g. Priya, their office manager', value: 'Ravi Patel' },
    { t: 'field', label: 'Address', placeholder: 'The company\'s address', value: '14 Elm Road, London N1 4QT' },
    { t: 'field', label: 'Anything worth remembering', placeholder: 'Pays on time, prefers WhatsApp, that kind of thing.', kind: 'area', value: 'Monthly afternoon tea cakes order. Prefers a call to an email.' },
    { t: 'text', text: 'Status' },
    { t: 'chips', items: ['New', 'Regular', 'Archived'], sel: 1 }
  ],
  actions: [
    { label: 'Save changes', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersEmail', {
  title: 'Email Patel Homes',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'text', text: 'Tell me what you want to say to Patel Homes and I\'ll write it. Not sure where to start? Tap one of these.' },
    { t: 'chips', items: ['Follow up on our last order', 'Thank them for their business', 'Let them know about something new', 'Check in and see how things are', 'Offer to send a quote'] },
    { t: 'field', label: 'What should this email say?', kind: 'area', placeholder: 'For example: thank them for the June order and let them know the new menu is out.', value: 'Thank them for the December order and remind them INV-0001 is now due.' },
    { t: 'text', muted: true, text: 'I\'ll never make up a price or a promise.' },
    { t: 'button', label: 'Write it', icon: 'mail', style: 'primary', open: 'sheet:customersEmailDraft' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersEmailDraft', {
  title: 'Email Patel Homes',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'field', label: 'To', kind: 'email', value: 'ravi@patelhomes.co.uk' },
    { t: 'field', label: 'Subject', value: 'Thank you for your December order' },
    { t: 'field', label: 'Email', kind: 'area', value: 'Hi Ravi,\n\nThank you for your December order of afternoon tea cakes - we loved baking for you.\n\nA quick reminder that invoice INV-0001 for £420.00 is now due. You can pay it from the link in the invoice email.\n\nBest wishes,\nRajesh Kumar\nBright Bakes Ltd' },
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+toast:It has gone to ravi@patelhomes.co.uk. Your email log is where you will see if it bounces.' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', open: 'toast:Copied' },
    { t: 'button', label: 'Start again', icon: 'arrow-left', style: 'secondary', open: 'sheet:customersEmail' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersArchive', {
  title: 'Archive Patel Homes?',
  text: 'Archiving is a soft delete: they come off your list, but every record - their money, deals and notes - is kept, and you can restore them any time.',
  actions: [
    { label: 'Archive', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersDelete', {
  title: 'Delete Patel Homes?',
  text: 'This deletes them and everything with them - their deals, invoices, quotes and notes - and cannot be undone. Any money already in your books is reversed, not hidden. If you only want them off your list, archive them instead.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});


BB.sheet('customersSchedule', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'progress', label: 'Step 2 of 3', value: 0.66 },
    { t: 'section', title: 'The details' },
    { t: 'segmented', items: ['A lead', 'A customer'], sel: 1 },
    { t: 'field', label: 'The customer', kind: 'select', value: 'Patel Homes', open: 'sheet:customersSchedulePick' },
    { t: 'field', label: 'A note for yourself', kind: 'area', hint: 'Like “Ask about the second order”.', value: 'Ask about the January order' },
    { t: 'rows', items: [ { title: 'Draft the email for me at the time', toggle: true, on: true } ] }
  ],
  actions: [
    { label: 'Next', style: 'primary', open: 'sheet:customersScheduleWhen' },
    { label: 'Back', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersSchedulePick', {
  title: 'The customer',
  body: [
    { t: 'rows', items: [
      { icon: 'check', title: 'Patel Homes', open: 'close' },
      { title: 'Green Leaf Cafe', open: 'close' },
      { title: 'Oak & Co', open: 'close' }
    ] }
  ]
});

BB.sheet('customersScheduleWhen', {
  title: 'Schedule something',
  full: true,
  body: [
    { t: 'progress', label: 'Step 3 of 3', value: 1 },
    { t: 'section', title: 'When should it happen?' },
    { t: 'chips', items: ['Tomorrow morning', 'Next Monday 9:00', 'Every weekday 8:00'], sel: 0 },
    { t: 'button', label: 'Type it instead', style: 'quiet', open: 'sheet:customersScheduleType' },
    { t: 'rows', items: [ { title: 'Email me 15 minutes before', toggle: true, on: true } ] },
    { t: 'field', label: 'What to call it', value: 'Follow up with Patel Homes' }
  ],
  actions: [
    { label: 'Schedule it', style: 'primary', open: 'close+toast:Scheduled for tomorrow at 9am: Follow up with Patel Homes.' },
    { label: 'Back', style: 'quiet', open: 'sheet:customersSchedule' }
  ]
});

BB.sheet('customersScheduleType', {
  title: 'When',
  body: [
    { t: 'field', label: 'When', placeholder: 'tomorrow at 6pm', hint: 'In your own words, like “tomorrow at 6pm”.' }
  ],
  actions: [ { label: 'Next', style: 'primary', open: 'close' } ]
});


BB.screen('customersStory', {
  hub: 'Customer',
  title: 'Patel Homes',
  large: true,
  actions: [ { icon: 'ellipsis', label: 'More actions', open: 'sheet:customersStoryMore' } ],
  body: [
    { t: 'stats', items: [
      { label: 'Funds due from them', value: '£420.00', tone: 'warning' },
      { label: 'They have paid', value: '£0.00', tone: 'success' }
    ] },
    { t: 'card', tone: 'danger', title: 'Overdue', value: '£420.00 · 1 late' },
    { t: 'text', text: 'Ravi Patel · ravi@patelhomes.co.uk · 020 7946 0321 · 14 Elm Road, London N1 4QT' },
    { t: 'section', title: 'Deals' },
    { t: 'card', title: 'Afternoon tea cakes, monthly', value: '£180.00', badge: { label: 'They said yes', tone: 'success' } },
    { t: 'section', title: 'Invoices' },
    { t: 'card', title: 'INV-0001', text: 'Pay by 13 Dec 2026', value: '£420.00', badge: { label: 'Overdue', tone: 'danger' } },
    { t: 'section', title: 'FOLLOW-UPS', action: { label: 'Plan a follow-up', open: 'sheet:customersFollowUpPlan' } },
    { t: 'card', title: 'Call Ravi about the January order', text: 'With a customer · 23 Dec, 10:00', buttons: [
      { label: 'Done', icon: 'check', style: 'secondary', open: 'toast:Marked done. Its reminders stop.' }
    ] }
  ]
});

BB.sheet('customersStoryMore', {
  title: 'Patel Homes',
  body: [
    { t: 'rows', items: [
      { icon: 'mail', title: 'Email', open: 'sheet:customersEmail' },
      { icon: 'sticky-note', title: 'Write a note', open: 'sheet:customersNotes' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'sheet:customersSchedule' },
      { icon: 'plus', title: 'New invoice', open: 'sheet:invoicingRaise' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contracts' },
      { icon: 'pencil', title: 'Edit', open: 'sheet:customersEdit' },
      { icon: 'archive', title: 'Archive', open: 'sheet:customersArchive' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'sheet:customersDelete' }
    ] }
  ]
});

BB.sheet('customersFollowUpPlan', {
  title: 'Plan a follow-up',
  body: [
    { t: 'field', label: 'What to do', value: 'Follow up with Patel Homes' },
    { t: 'text', text: 'Day' },
    { t: 'button', label: '23 Dec 2026', icon: 'calendar', style: 'secondary', open: 'toast:Opens the date picker' },
    { t: 'text', muted: true, text: 'Time' },
    { t: 'button', label: '10:00', icon: 'clock', style: 'secondary', open: 'toast:Opens the time picker' },
    { t: 'rows', items: [ { title: 'Any time that day', toggle: true, on: false } ] }
  ],
  actions: [
    { label: 'Plan it', style: 'primary', icon: 'calendar-check', open: 'close+toast:Planned for 23 Dec 2026. It is on your calendar too.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});


BB.screen('customersStoryGreenLeaf', {
  hub: 'Customer',
  title: 'Green Leaf Cafe',
  large: true,
  actions: [ { icon: 'ellipsis', label: 'More actions', open: 'sheet:customersRowMenuGreenLeaf' } ],
  body: [
    { t: 'stats', items: [
      { label: 'Funds due from them', value: '£0.00', tone: 'warning' },
      { label: 'They have paid', value: '£360.00', tone: 'success' }
    ] },
    { t: 'card', title: 'Overdue', value: 'None' },
    { t: 'text', text: 'Mia Green · mia@greenleafcafe.co.uk · 020 7946 0458 · 3 Market Lane, London E8 2LP' },
    { t: 'section', title: 'Deals' },
    { t: 'empty', icon: 'handshake', text: 'Nothing in the pipeline with them yet.' },
    { t: 'section', title: 'Invoices' },
    { t: 'card', title: 'INV-0002', text: 'Pay by 8 Dec 2026', value: '£180.00', badge: { label: 'Paid', tone: 'success' } },
    { t: 'card', title: 'INV-0003', text: 'Pay by 15 Dec 2026', value: '£180.00', badge: { label: 'Paid', tone: 'success' } },
    { t: 'section', title: 'FOLLOW-UPS', action: { label: 'Plan a follow-up', open: 'sheet:customersFollowUpPlan' } },
    { t: 'text', muted: true, text: 'Nothing planned. Plan one and it shows here until you mark it done.' }
  ]
});

BB.sheet('customersRowMenuGreenLeaf', {
  title: 'Green Leaf Cafe',
  body: [
    { t: 'rows', items: [
      { icon: 'eye', title: 'View their details', open: 'sheet:customersEditGreenLeaf' },
      { icon: 'mail', title: 'Write them an email', open: 'sheet:customersEmailGreenLeaf' },
      { icon: 'receipt', title: 'Open', open: 'close+screen:customersStoryGreenLeaf' },
      { icon: 'sticky-note', title: 'Add a note (1)', open: 'sheet:customersNotesGreenLeaf' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'sheet:customersSchedule' },
      { icon: 'plus', title: 'New invoice', open: 'sheet:invoicingRaise' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contracts' },
      { icon: 'archive', title: 'Archive', open: 'sheet:customersArchiveGreenLeaf' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'sheet:customersDeleteGreenLeaf' }
    ] }
  ]
});

BB.sheet('customersEditGreenLeaf', {
  title: 'Edit Green Leaf Cafe',
  full: true,
  body: [
    { t: 'field', label: 'Who buys from you?', placeholder: 'Company or person', value: 'Green Leaf Cafe' },
    { t: 'field', label: 'Email', placeholder: 'them@example.com', kind: 'email', value: 'mia@greenleafcafe.co.uk' },
    { t: 'field', label: 'Phone', placeholder: '+44 …', kind: 'phone', value: '020 7946 0458' },
    { t: 'field', label: 'Who you deal with there', placeholder: 'e.g. Priya, their office manager', value: 'Mia Green' },
    { t: 'field', label: 'Address', placeholder: 'The company\'s address', value: '3 Market Lane, London E8 2LP' },
    { t: 'field', label: 'Anything worth remembering', placeholder: 'Pays on time, prefers WhatsApp, that kind of thing.', kind: 'area' },
    { t: 'text', text: 'Status' },
    { t: 'chips', items: ['New', 'Regular', 'Archived'], sel: 1 }
  ],
  actions: [
    { label: 'Save changes', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersEmailGreenLeaf', {
  title: 'Email Green Leaf Cafe',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'text', text: 'Tell me what you want to say to Green Leaf Cafe and I\'ll write it. Not sure where to start? Tap one of these.' },
    { t: 'chips', items: ['Follow up on our last order', 'Thank them for their business', 'Let them know about something new', 'Check in and see how things are', 'Offer to send a quote'] },
    { t: 'field', label: 'What should this email say?', kind: 'area', placeholder: 'For example: thank them for the June order and let them know the new menu is out.' },
    { t: 'text', muted: true, text: 'I\'ll never make up a price or a promise.' },
    { t: 'button', label: 'Write it', icon: 'mail', style: 'primary', open: 'toast:Writing it…' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersNotesGreenLeaf', {
  title: 'Notes · Green Leaf Cafe',
  text: 'These are your own words, so you can fix one or take it off. What happened to them - a deal, an invoice, a payment - stays as it happened.',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', kind: 'area', placeholder: 'Add a note - a call, a reply, a next step…' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'primary', open: 'close' },
    { t: 'card', text: 'Wants the gluten-free scones added to the weekly order from January.', rows: [ { title: '19 Dec 2026' } ], buttons: [
      { label: 'Edit note', icon: 'pencil', style: 'quiet', open: 'sheet:customersNoteEdit' },
      { label: 'Delete note', icon: 'trash-2', style: 'quiet', open: 'sheet:customersNoteDelete' }
    ] }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersArchiveGreenLeaf', {
  title: 'Archive Green Leaf Cafe?',
  text: 'Archiving is a soft delete: they come off your list, but every record - their money, deals and notes - is kept, and you can restore them any time.',
  actions: [
    { label: 'Archive', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersDeleteGreenLeaf', {
  title: 'Delete Green Leaf Cafe?',
  text: 'This deletes them and everything with them - their deals, invoices, quotes and notes - and cannot be undone. Any money already in your books is reversed, not hidden. If you only want them off your list, archive them instead.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});


BB.screen('customersStoryOak', {
  hub: 'Customer',
  title: 'Oak & Co',
  large: true,
  actions: [ { icon: 'ellipsis', label: 'More actions', open: 'sheet:customersRowMenuOak' } ],
  body: [
    { t: 'stats', items: [
      { label: 'Funds due from them', value: '£0.00', tone: 'warning' },
      { label: 'They have paid', value: '£0.00', tone: 'success' }
    ] },
    { t: 'card', title: 'Overdue', value: 'None' },
    { t: 'text', text: 'Daniel Oak · daniel@oakandco.co.uk' },
    { t: 'section', title: 'Deals' },
    { t: 'card', title: 'Office party cake order', value: '£240.00', badge: { label: 'Priced it up', tone: 'warning' } },
    { t: 'section', title: 'Invoices' },
    { t: 'empty', icon: 'receipt', text: 'Nothing billed to them yet.' },
    { t: 'section', title: 'FOLLOW-UPS', action: { label: 'Plan a follow-up', open: 'sheet:customersFollowUpPlan' } },
    { t: 'text', muted: true, text: 'Nothing planned. Plan one and it shows here until you mark it done.' }
  ]
});

BB.sheet('customersRowMenuOak', {
  title: 'Oak & Co',
  body: [
    { t: 'rows', items: [
      { icon: 'eye', title: 'View their details', open: 'sheet:customersEditOak' },
      { icon: 'mail', title: 'Write them an email', open: 'sheet:customersEmailOak' },
      { icon: 'receipt', title: 'Open', open: 'close+screen:customersStoryOak' },
      { icon: 'sticky-note', title: 'Add a note', open: 'sheet:customersNotesOak' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'sheet:customersSchedule' },
      { icon: 'plus', title: 'New invoice', open: 'sheet:invoicingRaise' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contracts' },
      { icon: 'archive', title: 'Archive', open: 'sheet:customersArchiveOak' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'sheet:customersDeleteOak' }
    ] }
  ]
});

BB.sheet('customersEditOak', {
  title: 'Edit Oak & Co',
  full: true,
  body: [
    { t: 'field', label: 'Who buys from you?', placeholder: 'Company or person', value: 'Oak & Co' },
    { t: 'field', label: 'Email', placeholder: 'them@example.com', kind: 'email', value: 'daniel@oakandco.co.uk' },
    { t: 'field', label: 'Phone', placeholder: '+44 …', kind: 'phone' },
    { t: 'field', label: 'Who you deal with there', placeholder: 'e.g. Priya, their office manager', value: 'Daniel Oak' },
    { t: 'field', label: 'Address', placeholder: 'The company\'s address' },
    { t: 'field', label: 'Anything worth remembering', placeholder: 'Pays on time, prefers WhatsApp, that kind of thing.', kind: 'area' },
    { t: 'text', text: 'Status' },
    { t: 'chips', items: ['New', 'Regular', 'Archived'], sel: 0 }
  ],
  actions: [
    { label: 'Save changes', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersEmailOak', {
  title: 'Email Oak & Co',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'text', text: 'Tell me what you want to say to Oak & Co and I\'ll write it. Not sure where to start? Tap one of these.' },
    { t: 'chips', items: ['Follow up on our last order', 'Thank them for their business', 'Let them know about something new', 'Check in and see how things are', 'Offer to send a quote'] },
    { t: 'field', label: 'What should this email say?', kind: 'area', placeholder: 'For example: thank them for the June order and let them know the new menu is out.' },
    { t: 'text', muted: true, text: 'I\'ll never make up a price or a promise.' },
    { t: 'button', label: 'Write it', icon: 'mail', style: 'primary', open: 'toast:Writing it…' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersNotesOak', {
  title: 'Notes · Oak & Co',
  text: 'These are your own words, so you can fix one or take it off. What happened to them - a deal, an invoice, a payment - stays as it happened.',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', kind: 'area', placeholder: 'Add a note - a call, a reply, a next step…' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'primary', open: 'close' },
    { t: 'text', muted: true, text: 'No notes yet. Add the first one above.' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersArchiveOak', {
  title: 'Archive Oak & Co?',
  text: 'Archiving is a soft delete: they come off your list, but every record - their money, deals and notes - is kept, and you can restore them any time.',
  actions: [
    { label: 'Archive', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersDeleteOak', {
  title: 'Delete Oak & Co?',
  text: 'This deletes them and everything with them - their deals, invoices, quotes and notes - and cannot be undone. Any money already in your books is reversed, not hidden. If you only want them off your list, archive them instead.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});


/* ---- invoicing.js ---- */
BB.screen('invoicing', {
  hub: 'Accounting Hub',
  title: 'Invoicing',
  large: true,
  actions: [
    { icon: 'landmark', label: 'Your bank details', open: 'screen:banking' },
    { icon: 'plus', label: 'Raise an invoice', open: 'sheet:invoicingRaise' }
  ],
  body: [
    { t: 'intro', text: 'Raise it, send it, get paid - and chase it in plain English when it runs late. Every invoice downloads as a PDF.' },
    {
      t: 'stats',
      items: [
        { label: 'Waiting to be paid', value: '£180.00' },
        { label: 'Overdue', value: '£420.00' },
        { label: 'Paid', value: '£96.00' }
      ]
    },
    { t: 'field', placeholder: 'Search invoices', open: 'screen:invoicingSearch' },
    {
      t: 'buttons',
      items: [
        { icon: 'users', label: 'Show who it is given to', style: 'quiet', open: 'sheet:invoicingAssignee' },
        { icon: 'calendar-days', label: 'Show invoices from', style: 'quiet', open: 'sheet:invoicingPeriod' },
        { icon: 'list-filter', label: 'Customer', style: 'quiet', open: 'sheet:invoicingCustomer' },
        { icon: 'arrow-up-down', label: 'Sort invoices', style: 'quiet', open: 'sheet:invoicingSort' }
      ]
    },
    {
      t: 'chips',
      items: ['All', 'Waiting', 'Overdue', 'Paid', 'Drafts'],
      sel: 0
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Patel Homes',
      value: '£420.00',
      text: 'INV-0001 · Afternoon tea cakes\nDue 13 Dec 2026 · 9d late',
      badge: { label: 'Overdue', tone: 'danger' },
      open: 'screen:invoicingDetail',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0001', style: 'quiet', open: 'sheet:invoicingMenu' }
      ]
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Green Leaf Cafe',
      value: '£180.00',
      text: 'INV-0002 · Afternoon tea cakes, monthly\nDue 29 Dec 2026',
      badge: { label: 'Waiting to be paid', tone: 'warning' },
      open: 'screen:invoicingDetailInv2',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0002', style: 'quiet', open: 'sheet:invoicingMenuInv2' }
      ]
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Oak & Co',
      value: '£96.00',
      text: 'INV-0003 · Celebration cake\nDue 30 Nov 2026',
      badge: { label: 'Paid', tone: 'success' },
      open: 'screen:invoicingDetailInv3',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0003', style: 'quiet', open: 'sheet:invoicingMenuInv3' }
      ]
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Oak & Co',
      value: '£180.00',
      text: 'INV-0004 · Afternoon tea cakes, monthly\nDue 5 Jan 2027',
      badge: { label: 'Draft', tone: 'info' },
      open: 'screen:invoicingDetailInv4',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0004', style: 'quiet', open: 'sheet:invoicingMenuInv4' }
      ]
    }
  ]
});

BB.sheet('invoicingAssignee', {
  title: 'Show who it is given to',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'All', open: 'close' },
        { title: 'Mine', open: 'close+screen:invoicingMine' },
        { title: 'Nobody yet', open: 'close+screen:invoicingNobody' }
      ]
    }
  ]
});

BB.screen('invoicingMine', {
  hub: 'Accounting Hub',
  title: 'Invoicing',
  large: true,
  actions: [
    { icon: 'landmark', label: 'Your bank details', open: 'screen:banking' },
    { icon: 'plus', label: 'Raise an invoice', open: 'sheet:invoicingRaise' }
  ],
  body: [
    { t: 'intro', text: 'Raise it, send it, get paid - and chase it in plain English when it runs late. Every invoice downloads as a PDF.' },
    {
      t: 'stats',
      items: [
        { label: 'Waiting to be paid', value: '£180.00' },
        { label: 'Overdue', value: '£420.00' },
        { label: 'Paid', value: '£96.00' }
      ]
    },
    { t: 'field', placeholder: 'Search invoices', open: 'screen:invoicingSearch' },
    {
      t: 'buttons',
      items: [
        { icon: 'user', label: 'Show who it is given to', style: 'quiet', open: 'sheet:invoicingAssignee' },
        { icon: 'calendar-days', label: 'Show invoices from', style: 'quiet', open: 'sheet:invoicingPeriod' },
        { icon: 'list-filter', label: 'Customer', style: 'quiet', open: 'sheet:invoicingCustomer' },
        { icon: 'arrow-up-down', label: 'Sort invoices', style: 'quiet', open: 'sheet:invoicingSort' }
      ]
    },
    {
      t: 'chips',
      items: ['All', 'Waiting', 'Overdue', 'Paid', 'Drafts'],
      sel: 0
    },
    { t: 'text', muted: true, text: 'Nothing\'s been given to you here yet.' }
  ]
});

BB.screen('invoicingNobody', {
  hub: 'Accounting Hub',
  title: 'Invoicing',
  large: true,
  actions: [
    { icon: 'landmark', label: 'Your bank details', open: 'screen:banking' },
    { icon: 'plus', label: 'Raise an invoice', open: 'sheet:invoicingRaise' }
  ],
  body: [
    { t: 'intro', text: 'Raise it, send it, get paid - and chase it in plain English when it runs late. Every invoice downloads as a PDF.' },
    {
      t: 'stats',
      items: [
        { label: 'Waiting to be paid', value: '£180.00' },
        { label: 'Overdue', value: '£420.00' },
        { label: 'Paid', value: '£96.00' }
      ]
    },
    { t: 'field', placeholder: 'Search invoices', open: 'screen:invoicingSearch' },
    {
      t: 'buttons',
      items: [
        { icon: 'user', label: 'Show who it is given to', style: 'quiet', open: 'sheet:invoicingAssignee' },
        { icon: 'calendar-days', label: 'Show invoices from', style: 'quiet', open: 'sheet:invoicingPeriod' },
        { icon: 'list-filter', label: 'Customer', style: 'quiet', open: 'sheet:invoicingCustomer' },
        { icon: 'arrow-up-down', label: 'Sort invoices', style: 'quiet', open: 'sheet:invoicingSort' }
      ]
    },
    {
      t: 'chips',
      items: ['All', 'Waiting', 'Overdue', 'Paid', 'Drafts'],
      sel: 0
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Oak & Co',
      value: '£96.00',
      text: 'INV-0003 · Celebration cake\nDue 30 Nov 2026',
      badge: { label: 'Paid', tone: 'success' },
      open: 'screen:invoicingDetailInv3',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0003', style: 'quiet', open: 'sheet:invoicingMenuInv3' }
      ]
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Oak & Co',
      value: '£180.00',
      text: 'INV-0004 · Afternoon tea cakes, monthly\nDue 5 Jan 2027',
      badge: { label: 'Draft', tone: 'info' },
      open: 'screen:invoicingDetailInv4',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0004', style: 'quiet', open: 'sheet:invoicingMenuInv4' }
      ]
    }
  ]
});

BB.sheet('invoicingPeriod', {
  title: 'Show invoices from',
  body: [
    {
      t: 'rows',
      items: [
        { title: 'Today', open: 'close' },
        { title: 'This month', open: 'close' },
        { title: 'Custom dates', open: 'close+sheet:invoicingPeriodRange' },
        { icon: 'check', title: 'All time', open: 'close' }
      ]
    }
  ]
});

BB.sheet('invoicingPeriodRange', {
  title: 'Custom dates',
  body: [
    { t: 'field', label: 'From', value: '1 Dec 2026', kind: 'date' },
    { t: 'field', label: 'To', value: '22 Dec 2026', kind: 'date' }
  ],
  actions: [
    { label: 'Save', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingCustomer', {
  title: 'Customer',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'All customers', open: 'close' },
        { title: 'Green Leaf Cafe', open: 'close' },
        { title: 'Oak & Co', open: 'close' },
        { title: 'Patel Homes', open: 'close' }
      ]
    }
  ]
});

BB.sheet('invoicingSort', {
  title: 'Sort invoices',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Newest first', open: 'close' },
        { title: 'Oldest first', open: 'close' },
        { title: 'Due soonest', open: 'close' },
        { title: 'Amount, highest first', open: 'close' },
        { title: 'Amount, lowest first', open: 'close' }
      ]
    }
  ]
});

BB.screen('invoicingSearch', {
  title: '',
  search: 'Search invoices',
  body: [
    {
      t: 'card',
      icon: 'receipt',
      title: 'Patel Homes',
      value: '£420.00',
      text: 'INV-0001 · Afternoon tea cakes\nDue 13 Dec 2026 · 9d late',
      badge: { label: 'Overdue', tone: 'danger' },
      open: 'screen:invoicingDetail',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0001', style: 'quiet', open: 'sheet:invoicingMenu' }
      ]
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Green Leaf Cafe',
      value: '£180.00',
      text: 'INV-0002 · Afternoon tea cakes, monthly\nDue 29 Dec 2026',
      badge: { label: 'Waiting to be paid', tone: 'warning' },
      open: 'screen:invoicingDetailInv2',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0002', style: 'quiet', open: 'sheet:invoicingMenuInv2' }
      ]
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Oak & Co',
      value: '£96.00',
      text: 'INV-0003 · Celebration cake\nDue 30 Nov 2026',
      badge: { label: 'Paid', tone: 'success' },
      open: 'screen:invoicingDetailInv3',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0003', style: 'quiet', open: 'sheet:invoicingMenuInv3' }
      ]
    },
    {
      t: 'card',
      icon: 'receipt',
      title: 'Oak & Co',
      value: '£180.00',
      text: 'INV-0004 · Afternoon tea cakes, monthly\nDue 5 Jan 2027',
      badge: { label: 'Draft', tone: 'info' },
      open: 'screen:invoicingDetailInv4',
      buttons: [
        { icon: 'ellipsis', label: 'More for INV-0004', style: 'quiet', open: 'sheet:invoicingMenuInv4' }
      ]
    }
  ]
});

BB.sheet('invoicingMenu', {
  title: 'More for INV-0001',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'mail', title: 'Send it again by email', open: 'close+sheet:invoicingEmail' },
        { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0001.pdf' },
        { icon: 'check', title: 'Money arrived', open: 'close+toast:Paid' },
        { icon: 'mail', title: 'Draft a chase-up', open: 'close+sheet:invoicingChase' },
        { icon: 'calendar-clock', title: 'Schedule a chase-up', open: 'close+sheet:invoicingSchedule' },
        { icon: 'book-open', title: 'Export to accounting', open: 'close+sheet:invoicingExport' }
      ]
    },
    {
      t: 'rows',
      items: [
        { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDelete' }
      ]
    }
  ]
});

BB.sheet('invoicingDelete', {
  title: 'Delete INV-0001?',
  text: 'This deletes the invoice for good and cannot be undone. It has been in your books, so those entries are reversed - your totals stay correct and the change stays on record.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('invoicingDetail', {
  title: 'Invoice',
  actions: [
    { icon: 'send', label: 'Send it again by email', open: 'sheet:invoicingEmail' },
    { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0001.pdf' }
  ],
  body: [
    { t: 'button', label: 'Money arrived', icon: 'check', style: 'secondary', open: 'toast:Paid' },
    { t: 'field', label: 'Looked after by:', value: 'Asha Shah', kind: 'select', open: 'sheet:invoicingAssign' },
    { t: 'text', muted: true, text: 'Asha Shah looks after this now.' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0001',
      body: [
        {
          t: 'kv',
          items: [
            ['BILL TO', 'Patel Homes'],
            ['DUE DATE', '13 Dec 2026']
          ]
        },
        {
          t: 'rows',
          items: [
            { title: 'Afternoon tea cakes', sub: '2 × £210.00', value: '£420.00' }
          ]
        },
        {
          t: 'kv',
          items: [
            ['Subtotal', '£420.00'],
            ['Total', '£420.00']
          ]
        }
      ]
    }
  ]
});

BB.sheet('invoicingAssign', {
  title: 'Looked after by:',
  body: [
    {
      t: 'rows',
      items: [
        { title: 'Nobody yet', open: 'close' },
        { icon: 'check', title: 'Asha Shah', open: 'close+toast:Asha Shah looks after this now.' },
        { title: 'Tom Reid', open: 'close+toast:Tom Reid looks after this now.' }
      ]
    }
  ]
});

BB.sheet('invoicingEmail', {
  title: 'Email this invoice',
  text: 'The invoice goes as a PDF on your own letterhead. It is marked sent once the email has actually gone.',
  full: true,
  body: [
    { t: 'field', label: 'To', value: 'accounts@patelhomes.co.uk', kind: 'email' },
    { t: 'field', label: 'Subject', value: 'Invoice INV-0001 from Bright Bakes Ltd' },
    {
      t: 'field',
      label: 'Email',
      value: 'Hello Patel Homes,\n\nInvoice INV-0001 from Bright Bakes Ltd is attached as a PDF.\nHere are its details.\n\nIssued: 29 Nov 2026\nDue: 13 Dec 2026\n\nAfternoon tea cakes: 2 × £210.00\n\nTotal: £420.00\n\nPlease use the invoice number as your payment reference. If you need payment details or have any questions, reply to this email.\n\nThank you\nBright Bakes Ltd',
      kind: 'area'
    },
    {
      t: 'button',
      label: 'Send it',
      icon: 'send',
      style: 'primary',
      open: 'close+toast:It has gone to your customer with the PDF attached, and the invoice is marked sent.'
    },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', open: 'toast:Copied' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingExport', {
  title: 'Export INV-0001 to accounting',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Accounting platform' },
    {
      t: 'chips',
      items: ['QuickBooks', 'Xero'],
      sel: 1
    },
    { t: 'text', text: 'Destination: Bright Bakes Ltd. Review a copy before approving the export.' },
    { t: 'text', muted: true, text: 'Accounting customer' },
    {
      t: 'chips',
      items: ['Create or reuse the record for Patel Homes', 'Patel Homes'],
      sel: 0
    },
    {
      t: 'checks',
      items: [
        { title: 'I confirm no VAT or sales tax applies to this invoice. Taxable invoices and payments are not supported by this export yet.', on: false }
      ]
    },
    { t: 'button', label: 'Review export', style: 'primary', open: 'sheet:invoicingExportReview' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingExportReview', {
  title: 'Export INV-0001 to accounting',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Accounting platform' },
    {
      t: 'chips',
      items: ['QuickBooks', 'Xero'],
      sel: 1
    },
    {
      t: 'card',
      title: 'INV-0001 → Bright Bakes Ltd',
      text: 'Customer: Patel Homes\nExisting accounting customer.\nIssued 29 Nov 2026 · Due 13 Dec 2026\nAfternoon tea cakes: 2 × £210.00\nTotal: £420.00 · No VAT'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'This creates a draft in Xero. Check its account codes and tax treatment there before approving it. The accounting platform assigns its own invoice number and keeps the BossBuddy number as a reference. BossBuddy does not request an email to the customer.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Approve export', style: 'primary', open: 'close+toast:Exported. Reference: INV-0001. BossBuddy\'s invoice status has not changed.' },
        { label: 'Change details', style: 'secondary', open: 'close' }
      ]
    }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingChase', {
  title: 'A chase-up for INV-0001',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'field', label: 'To', value: 'accounts@patelhomes.co.uk', kind: 'email' },
    { t: 'field', label: 'Subject', value: 'A reminder: invoice INV-0001 from Bright Bakes Ltd' },
    {
      t: 'field',
      label: 'Email',
      kind: 'area',
      value: 'Hello Patel Homes,\n\nI hope all is well. Invoice INV-0001 for £420.00 was due on 13 Dec 2026 and is now 9 days late. Could you let me know when it will be paid? If it has already gone, thank you, and please ignore this.\n\nThank you\nRajesh Kumar\nBright Bakes Ltd'
    },
    {
      t: 'button',
      label: 'Send it',
      icon: 'send',
      style: 'primary',
      open: 'close+toast:It has gone to accounts@patelhomes.co.uk. Your email log is where you will see if it bounces.'
    },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', open: 'toast:Copied' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingSchedule', {
  title: 'Schedule something',
  text: 'Step 2 of 3',
  body: [
    { t: 'section', title: 'The details' },
    { t: 'field', label: 'Which invoice', value: 'Patel Homes, £420.00, 9 days late', kind: 'select', open: 'toast:Which invoice' },
    { t: 'text', muted: true, text: 'How it sounds' },
    {
      t: 'segmented',
      items: ['Gentle', 'Firm'],
      sel: 0
    },
    { t: 'note', tone: 'info', icon: 'info', text: 'It stops by itself once they\'ve paid.' }
  ],
  actions: [
    { label: 'Next', style: 'primary', open: 'close+sheet:invoicingScheduleWhen' },
    { label: 'Back', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingScheduleWhen', {
  title: 'Schedule something',
  text: 'Step 3 of 3',
  body: [
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'chips',
      items: ['Tomorrow morning', 'Next Monday 9:00', 'Every 7 days until paid'],
      sel: 2
    },
    { t: 'field', label: 'When', value: 'every 7 days until paid', hint: 'In your own words, like “tomorrow at 6pm” or “every Monday at 9”.' }
  ],
  actions: [
    { label: 'Schedule it', style: 'primary', open: 'close+toast:Scheduled every 7 days: chase INV-0001.' },
    { label: 'Back', style: 'quiet', open: 'close+sheet:invoicingSchedule' }
  ]
});

BB.sheet('invoicingMenuInv2', {
  title: 'More for INV-0002',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'mail', title: 'Send it again by email', open: 'close+sheet:invoicingEmailInv2' },
        { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0002.pdf' },
        { icon: 'check', title: 'Money arrived', open: 'close+toast:Paid' },
        { icon: 'mail', title: 'Draft a chase-up', open: 'close+sheet:invoicingChaseInv2' },
        { icon: 'calendar-clock', title: 'Schedule a chase-up', open: 'close+sheet:invoicingScheduleInv2' },
        { icon: 'book-open', title: 'Export to accounting', open: 'close+sheet:invoicingExportInv2' }
      ]
    },
    {
      t: 'rows',
      items: [
        { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDeleteInv2' }
      ]
    }
  ]
});

BB.sheet('invoicingDeleteInv2', {
  title: 'Delete INV-0002?',
  text: 'This deletes the invoice for good and cannot be undone. It has been in your books, so those entries are reversed - your totals stay correct and the change stays on record.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('invoicingDetailInv2', {
  title: 'Invoice',
  actions: [
    { icon: 'send', label: 'Send it again by email', open: 'sheet:invoicingEmailInv2' },
    { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0002.pdf' }
  ],
  body: [
    { t: 'button', label: 'Money arrived', icon: 'check', style: 'secondary', open: 'toast:Paid' },
    { t: 'field', label: 'Looked after by:', value: 'Tom Reid', kind: 'select', open: 'sheet:invoicingAssignInv2' },
    { t: 'text', muted: true, text: 'Tom Reid looks after this now.' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0002',
      body: [
        {
          t: 'kv',
          items: [
            ['BILL TO', 'Green Leaf Cafe'],
            ['DUE DATE', '29 Dec 2026']
          ]
        },
        {
          t: 'rows',
          items: [
            { title: 'Afternoon tea cakes, monthly', sub: '1 × £180.00', value: '£180.00' }
          ]
        },
        {
          t: 'kv',
          items: [
            ['Subtotal', '£180.00'],
            ['Total', '£180.00']
          ]
        }
      ]
    }
  ]
});

BB.sheet('invoicingAssignInv2', {
  title: 'Looked after by:',
  body: [
    {
      t: 'rows',
      items: [
        { title: 'Nobody yet', open: 'close' },
        { title: 'Asha Shah', open: 'close+toast:Asha Shah looks after this now.' },
        { icon: 'check', title: 'Tom Reid', open: 'close+toast:Tom Reid looks after this now.' }
      ]
    }
  ]
});

BB.sheet('invoicingEmailInv2', {
  title: 'Email this invoice',
  text: 'The invoice goes as a PDF on your own letterhead. It is marked sent once the email has actually gone.',
  full: true,
  body: [
    { t: 'field', label: 'To', value: 'hello@greenleafcafe.co.uk', kind: 'email' },
    { t: 'field', label: 'Subject', value: 'Invoice INV-0002 from Bright Bakes Ltd' },
    {
      t: 'field',
      label: 'Email',
      value: 'Hello Green Leaf Cafe,\n\nInvoice INV-0002 from Bright Bakes Ltd is attached as a PDF.\nHere are its details.\n\nIssued: 15 Dec 2026\nDue: 29 Dec 2026\n\nAfternoon tea cakes, monthly: 1 × £180.00\n\nTotal: £180.00\n\nPlease use the invoice number as your payment reference. If you need payment details or have any questions, reply to this email.\n\nThank you\nBright Bakes Ltd',
      kind: 'area'
    },
    {
      t: 'button',
      label: 'Send it',
      icon: 'send',
      style: 'primary',
      open: 'close+toast:It has gone to your customer with the PDF attached, and the invoice is marked sent.'
    },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', open: 'toast:Copied' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingExportInv2', {
  title: 'Export INV-0002 to accounting',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Accounting platform' },
    {
      t: 'chips',
      items: ['QuickBooks', 'Xero'],
      sel: 1
    },
    { t: 'text', text: 'Destination: Bright Bakes Ltd. Review a copy before approving the export.' },
    { t: 'text', muted: true, text: 'Accounting customer' },
    {
      t: 'chips',
      items: ['Create or reuse the record for Green Leaf Cafe', 'Green Leaf Cafe'],
      sel: 0
    },
    {
      t: 'checks',
      items: [
        { title: 'I confirm no VAT or sales tax applies to this invoice. Taxable invoices and payments are not supported by this export yet.', on: false }
      ]
    },
    { t: 'button', label: 'Review export', style: 'primary', open: 'sheet:invoicingExportReviewInv2' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingExportReviewInv2', {
  title: 'Export INV-0002 to accounting',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Accounting platform' },
    {
      t: 'chips',
      items: ['QuickBooks', 'Xero'],
      sel: 1
    },
    {
      t: 'card',
      title: 'INV-0002 → Bright Bakes Ltd',
      text: 'Customer: Green Leaf Cafe\nExisting accounting customer.\nIssued 15 Dec 2026 · Due 29 Dec 2026\nAfternoon tea cakes, monthly: 1 × £180.00\nTotal: £180.00 · No VAT'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'This creates a draft in Xero. Check its account codes and tax treatment there before approving it. The accounting platform assigns its own invoice number and keeps the BossBuddy number as a reference. BossBuddy does not request an email to the customer.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Approve export', style: 'primary', open: 'close+toast:Exported. Reference: INV-0002. BossBuddy\'s invoice status has not changed.' },
        { label: 'Change details', style: 'secondary', open: 'close' }
      ]
    }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingChaseInv2', {
  title: 'A chase-up for INV-0002',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'field', label: 'To', value: 'hello@greenleafcafe.co.uk', kind: 'email' },
    { t: 'field', label: 'Subject', value: 'Invoice INV-0002 from Bright Bakes Ltd' },
    {
      t: 'field',
      label: 'Email',
      kind: 'area',
      value: 'Hello Green Leaf Cafe,\n\nJust a friendly note that invoice INV-0002 for £180.00 is due on 29 Dec 2026. Please use the invoice number as your payment reference.\n\nThank you\nRajesh Kumar\nBright Bakes Ltd'
    },
    {
      t: 'button',
      label: 'Send it',
      icon: 'send',
      style: 'primary',
      open: 'close+toast:It has gone to hello@greenleafcafe.co.uk. Your email log is where you will see if it bounces.'
    },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', open: 'toast:Copied' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingScheduleInv2', {
  title: 'Schedule something',
  text: 'Step 2 of 3',
  body: [
    { t: 'section', title: 'The details' },
    { t: 'field', label: 'Which invoice', value: 'Green Leaf Cafe, £180.00, not due yet', kind: 'select', open: 'toast:Which invoice' },
    { t: 'text', muted: true, text: 'How it sounds' },
    {
      t: 'segmented',
      items: ['Gentle', 'Firm'],
      sel: 0
    },
    { t: 'note', tone: 'info', icon: 'info', text: 'It stops by itself once they\'ve paid.' }
  ],
  actions: [
    { label: 'Next', style: 'primary', open: 'close+sheet:invoicingScheduleWhenInv2' },
    { label: 'Back', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingScheduleWhenInv2', {
  title: 'Schedule something',
  text: 'Step 3 of 3',
  body: [
    { t: 'section', title: 'When should it happen?' },
    {
      t: 'chips',
      items: ['Tomorrow morning', 'Next Monday 9:00', 'Every 7 days until paid'],
      sel: 2
    },
    { t: 'field', label: 'When', value: 'every 7 days until paid', hint: 'In your own words, like “tomorrow at 6pm” or “every Monday at 9”.' }
  ],
  actions: [
    { label: 'Schedule it', style: 'primary', open: 'close+toast:Scheduled every 7 days: chase INV-0002.' },
    { label: 'Back', style: 'quiet', open: 'close+sheet:invoicingScheduleInv2' }
  ]
});

BB.sheet('invoicingMenuInv3', {
  title: 'More for INV-0003',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0003.pdf' }
      ]
    },
    {
      t: 'rows',
      items: [
        { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDeleteInv3' }
      ]
    }
  ]
});

BB.sheet('invoicingDeleteInv3', {
  title: 'Delete INV-0003?',
  text: 'This deletes the invoice for good and cannot be undone. It has been in your books, so those entries are reversed - your totals stay correct and the change stays on record.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('invoicingDetailInv3', {
  title: 'Invoice',
  actions: [
    { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0003.pdf' }
  ],
  body: [
    { t: 'field', label: 'Looked after by:', value: 'Nobody yet', kind: 'select', open: 'sheet:invoicingAssignInv3' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0003',
      body: [
        {
          t: 'kv',
          items: [
            ['BILL TO', 'Oak & Co'],
            ['DUE DATE', '30 Nov 2026']
          ]
        },
        {
          t: 'rows',
          items: [
            { title: 'Celebration cake', sub: '1 × £96.00', value: '£96.00' }
          ]
        },
        {
          t: 'kv',
          items: [
            ['Subtotal', '£96.00'],
            ['Total', '£96.00']
          ]
        }
      ]
    }
  ]
});

BB.sheet('invoicingAssignInv3', {
  title: 'Looked after by:',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Nobody yet', open: 'close' },
        { title: 'Asha Shah', open: 'close+toast:Asha Shah looks after this now.' },
        { title: 'Tom Reid', open: 'close+toast:Tom Reid looks after this now.' }
      ]
    }
  ]
});

BB.sheet('invoicingMenuInv4', {
  title: 'More for INV-0004',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'mail', title: 'Send this invoice by email', open: 'close+sheet:invoicingEmailInv4' },
        { icon: 'pencil', title: 'Edit', open: 'close+sheet:invoicingEdit' },
        { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0004.pdf' },
        { icon: 'send', title: 'Mark it sent', open: 'close+toast:Waiting to be paid' },
        { icon: 'book-open', title: 'Export to accounting', open: 'close+sheet:invoicingExportInv4' }
      ]
    },
    {
      t: 'rows',
      items: [
        { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDeleteInv4' }
      ]
    }
  ]
});

BB.sheet('invoicingDeleteInv4', {
  title: 'Delete INV-0004?',
  text: 'This deletes the draft for good and cannot be undone. It has been nowhere, so nothing else changes.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('invoicingDetailInv4', {
  title: 'Invoice',
  actions: [
    { icon: 'send', label: 'Send this invoice by email', open: 'sheet:invoicingEmailInv4' },
    { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0004.pdf' }
  ],
  body: [
    { t: 'button', label: 'Edit', icon: 'pencil', style: 'primary', open: 'sheet:invoicingEdit' },
    { t: 'field', label: 'Looked after by:', value: 'Nobody yet', kind: 'select', open: 'sheet:invoicingAssignInv4' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0004',
      body: [
        {
          t: 'kv',
          items: [
            ['BILL TO', 'Oak & Co'],
            ['DUE DATE', '5 Jan 2027']
          ]
        },
        {
          t: 'rows',
          items: [
            { title: 'Afternoon tea cakes, monthly', sub: '1 × £180.00', value: '£180.00' }
          ]
        },
        {
          t: 'kv',
          items: [
            ['Subtotal', '£180.00'],
            ['Total', '£180.00']
          ]
        }
      ]
    }
  ]
});

BB.sheet('invoicingAssignInv4', {
  title: 'Looked after by:',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Nobody yet', open: 'close' },
        { title: 'Asha Shah', open: 'close+toast:Asha Shah looks after this now.' },
        { title: 'Tom Reid', open: 'close+toast:Tom Reid looks after this now.' }
      ]
    }
  ]
});

BB.sheet('invoicingEmailInv4', {
  title: 'Email this invoice',
  text: 'The invoice goes as a PDF on your own letterhead. It is marked sent once the email has actually gone.',
  full: true,
  body: [
    { t: 'field', label: 'To', value: 'office@oakandco.co.uk', kind: 'email' },
    { t: 'field', label: 'Subject', value: 'Invoice INV-0004 from Bright Bakes Ltd' },
    {
      t: 'field',
      label: 'Email',
      value: 'Hello Oak & Co,\n\nInvoice INV-0004 from Bright Bakes Ltd is attached as a PDF.\nHere are its details.\n\nDue: 5 Jan 2027\n\nAfternoon tea cakes, monthly: 1 × £180.00\n\nTotal: £180.00\n\nPlease use the invoice number as your payment reference. If you need payment details or have any questions, reply to this email.\n\nThank you\nBright Bakes Ltd',
      kind: 'area'
    },
    {
      t: 'button',
      label: 'Send it',
      icon: 'send',
      style: 'primary',
      open: 'close+toast:It has gone to your customer with the PDF attached, and the invoice is marked sent.'
    },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', open: 'toast:Copied' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingExportInv4', {
  title: 'Export INV-0004 to accounting',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Accounting platform' },
    {
      t: 'chips',
      items: ['QuickBooks', 'Xero'],
      sel: 1
    },
    { t: 'text', text: 'Destination: Bright Bakes Ltd. Review a copy before approving the export.' },
    { t: 'text', muted: true, text: 'Accounting customer' },
    {
      t: 'chips',
      items: ['Create or reuse the record for Oak & Co', 'Oak & Co'],
      sel: 0
    },
    {
      t: 'checks',
      items: [
        { title: 'I confirm no VAT or sales tax applies to this invoice. Taxable invoices and payments are not supported by this export yet.', on: false }
      ]
    },
    { t: 'button', label: 'Review export', style: 'primary', open: 'sheet:invoicingExportReviewInv4' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingExportReviewInv4', {
  title: 'Export INV-0004 to accounting',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Accounting platform' },
    {
      t: 'chips',
      items: ['QuickBooks', 'Xero'],
      sel: 1
    },
    {
      t: 'card',
      title: 'INV-0004 → Bright Bakes Ltd',
      text: 'Customer: Oak & Co\nExisting accounting customer.\nIssued 22 Dec 2026 · Due 5 Jan 2027\nAfternoon tea cakes, monthly: 1 × £180.00\nTotal: £180.00 · No VAT'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'This creates a draft in Xero. Check its account codes and tax treatment there before approving it. The accounting platform assigns its own invoice number and keeps the BossBuddy number as a reference. BossBuddy does not request an email to the customer.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Approve export', style: 'primary', open: 'close+toast:Exported. Reference: INV-0004. BossBuddy\'s invoice status has not changed.' },
        { label: 'Change details', style: 'secondary', open: 'close' }
      ]
    }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingRaise', {
  title: 'Raise an invoice',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Who is it for?' },
    {
      t: 'chips',
      items: ['Patel Homes', 'Green Leaf Cafe', 'Oak & Co'],
      sel: -1
    },
    { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'Amount', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'field', label: 'Pay by', placeholder: 'Choose a date', kind: 'date', hint: 'Two weeks, if you leave it' }
  ],
  actions: [
    { label: 'Raise it', style: 'primary', open: 'close' }
  ]
});

BB.sheet('invoicingEdit', {
  title: 'Change INV-0004',
  text: 'For Oak & Co. Raise a new invoice to bill somebody else.',
  full: true,
  body: [
    { t: 'field', label: 'What it is for', value: 'Afternoon tea cakes, monthly', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'How many', value: '1', placeholder: '1' },
    { t: 'field', label: 'Price each', value: '180', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'button', label: 'Add another line', icon: 'plus', style: 'secondary', open: 'sheet:invoicingEditTwoLines' },
    { t: 'field', label: 'Pay by', value: '5 Jan 2027', kind: 'date' },
    { t: 'field', label: 'Notes on the invoice', placeholder: 'Thank you for your custom', kind: 'area' }
  ],
  actions: [
    { label: 'Save changes', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingEditTwoLines', {
  title: 'Change INV-0004',
  text: 'For Oak & Co. Raise a new invoice to bill somebody else.',
  full: true,
  body: [
    { t: 'section', title: 'Line 1', action: { label: 'Remove', open: 'close' } },
    { t: 'field', label: 'What it is for', value: 'Afternoon tea cakes, monthly', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'How many', value: '1', placeholder: '1' },
    { t: 'field', label: 'Price each', value: '180', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'section', title: 'Line 2', action: { label: 'Remove', open: 'close' } },
    { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'How many', value: '1', placeholder: '1' },
    { t: 'field', label: 'Price each', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'button', label: 'Add another line', icon: 'plus', style: 'secondary', open: 'toast:Line 3' },
    { t: 'field', label: 'Pay by', value: '5 Jan 2027', kind: 'date' },
    { t: 'field', label: 'Notes on the invoice', placeholder: 'Thank you for your custom', kind: 'area' }
  ],
  actions: [
    { label: 'Save changes', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('invoicingPlace', {
  title: 'Where is the supply made?',
  text: 'The same state as yours means CGST and SGST; another state means IGST.',
  full: true,
  body: [
    { t: 'search', placeholder: 'Find a state' },
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'Your own state', open: 'close' },
        { title: 'Karnataka', open: 'close' },
        { title: 'Maharashtra', open: 'close' },
        { title: 'Tamil Nadu', open: 'close' }
      ]
    }
  ]
});

BB.screen('money', {
  title: 'Money',
  large: true,
  body: [
    { t: 'intro', text: 'What came in, what went out, and your funds due. Written from your own invoices.' },
    {
      t: 'stats',
      items: [
        { label: 'Came in', value: '£1,960.00' },
        { label: 'Went out', value: '£412.50' },
        { label: 'Funds due', value: '£600.00' }
      ]
    },
    { t: 'note', tone: 'warning', text: 'At 20% VAT, about £326.67 of your sales so far would be tax. An estimate at the rate you gave me, not a return.' },
    {
      t: 'card',
      title: 'Add something you paid for',
      body: [
        { t: 'field', label: 'What was it for', placeholder: 'Paint' },
        { t: 'field', label: 'Amount', placeholder: '80', kind: 'money' },
        { t: 'field', label: 'Currency', value: 'GBP', kind: 'select', open: 'sheet:moneyCurrency' },
        { t: 'field', label: 'Paid from', value: 'My own pocket', kind: 'select', open: 'sheet:moneyPaidFrom' },
        { t: 'button', label: 'Add', icon: 'plus', style: 'primary', open: 'toast:Added' }
      ]
    },
    { t: 'section', title: 'Everything, in order' },
    {
      t: 'card',
      title: 'INV-0003 paid · Oak & Co',
      text: '1 Dec 2026',
      value: '£96.00',
      buttons: [
        { label: 'Reverse', icon: 'undo', style: 'quiet', open: 'dialog:moneyReverse' }
      ]
    },
    {
      t: 'card',
      title: 'Flour and butter, Booker',
      text: '4 Dec 2026 · from your own pocket',
      value: '£86.40',
      buttons: [
        { label: 'Reverse', icon: 'undo', style: 'quiet', open: 'dialog:moneyReverse' }
      ]
    },
    {
      t: 'card',
      title: 'Cake boxes',
      text: '9 Dec 2026',
      value: '£42.10',
      buttons: [
        { label: 'Reverse', icon: 'undo', style: 'quiet', open: 'dialog:moneyReverse' }
      ]
    },
    {
      t: 'card',
      title: 'INV-0002 sent · Green Leaf Cafe',
      text: '15 Dec 2026',
      value: '£180.00',
      buttons: [
        { label: 'Reverse', icon: 'undo', style: 'quiet', open: 'dialog:moneyReverse' }
      ]
    },
    { t: 'card', title: 'Market stall fee', text: '18 Dec 2026', value: '£35.00', badge: { label: 'Reversed', tone: 'neutral' } },
    { t: 'card', title: 'Reversal: Market stall fee', text: '18 Dec 2026', value: '-£35.00', badge: { label: 'A reversal', tone: 'neutral' } },
    {
      t: 'note',
      tone: 'info',
      text: 'Simple books from your own invoices and what you tell me. BossBuddy is not an accountant. The tax figure is a running estimate at the rate you gave me, not a return.'
    }
  ]
});

BB.dialog('moneyReverse', {
  title: 'Reverse this? It stays in the books, crossed out.',
  actions: [
    { label: 'Keep it', open: 'close' },
    { label: 'Reverse', style: 'danger', open: 'close+toast:Reversed' }
  ]
});

BB.sheet('moneyCurrency', {
  title: 'Currency',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'GBP', open: 'close' },
        { title: 'EUR', open: 'close' },
        { title: 'USD', open: 'close' }
      ]
    }
  ]
});

BB.sheet('moneyPaidFrom', {
  title: 'Paid from',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'check', title: 'My own pocket', open: 'close' },
        { title: 'The business account', open: 'close' }
      ]
    }
  ]
});


/* ---- mine.js ---- */
BB.screen('banking', {
  title: 'Banking',
  hub: 'Banking',
  large: true,
  body: [
    { t: 'intro', text: 'Compare real banks, then open one at the bank itself. We point the way - you open it.' },
    { t: 'card', icon: 'landmark', title: 'Starling Bank', text: 'You told us this account is open.',
      buttons: [ { label: 'Not my bank', style: 'quiet', open: 'toast:Not my bank' } ] },
    { t: 'rows', items: [
      { icon: 'wallet', title: 'How your invoices get paid', sub: 'These go on every invoice you send from now on. An invoice you have already sent keeps the details it was sent with.', chevron: true, open: 'sheet:bankingPayTo' }
    ] },
    { t: 'gap' },
    { t: 'search', placeholder: 'Search banks - name, or what they\'re good for' },
    { t: 'chips', items: ['United Kingdom 6', 'India 5'], sel: 0 },
    { t: 'chips', items: ['Up to you', 'Business', 'Personal'], sel: 0 },
    { t: 'card', icon: 'landmark', title: 'Starling Bank', badge: { label: 'Business', tone: 'neutral' },
      text: 'A free business account run from your phone, with invoicing and tax pots built in.\nBest for sole traders and small limited companies\nOpens in about a day',
      open: 'screen:bankingBank',
      buttons: [ { label: 'Chosen. Tell CAI when the account is open.', style: 'secondary', open: 'screen:bankingBank' } ] },
    { t: 'card', icon: 'landmark', title: 'Tide', badge: { label: 'Business', tone: 'neutral' },
      text: 'A business account you open in minutes, with a free plan and paid extras.\nBest for new limited companies\nOpens in a few minutes',
      open: 'screen:bankingBankTide',
      buttons: [ { label: 'This is my bank', style: 'primary', open: 'toast:Chosen. Tell CAI when the account is open.' } ] },
    { t: 'card', icon: 'landmark', title: 'Monzo Business', badge: { label: 'Business', tone: 'neutral' },
      text: 'A simple business account with instant notifications and tax pots.\nBest for founders who like to bank on their phone\nOpens in a day or two',
      open: 'screen:bankingBankTide',
      buttons: [ { label: 'This is my bank', style: 'primary', open: 'toast:Chosen. Tell CAI when the account is open.' } ] },
    { t: 'card', icon: 'landmark', title: 'Barclays', badge: { label: 'Business', tone: 'neutral' },
      text: 'A high-street business account with branches and a relationship manager.\nBest for businesses that handle cash\nOpens in 1 to 2 weeks',
      open: 'screen:bankingBankTide',
      buttons: [ { label: 'This is my bank', style: 'primary', open: 'toast:Chosen. Tell CAI when the account is open.' } ] },
    { t: 'note', tone: 'info', icon: 'info', text: 'General information to help you compare. Confirm the details with the bank before you open an account - CAI does not open or connect anything.' }
  ]
});

BB.sheet('bankingPayTo', {
  title: 'How your invoices get paid',
  body: [
    { t: 'kv', items: [ ['Name on the account', 'Bright Bakes Ltd'], ['Sort code', '60-83-71'], ['Account number', '•••• 4821'] ] },
    { t: 'text', text: 'These go on every invoice you send from now on. An invoice you have already sent keeps the details it was sent with.' },
    { t: 'card', icon: 'landmark', title: 'This is a Starling Bank account.', text: 'Business current account. Opens in about a day. FSCS protected up to £85,000.' },
    { t: 'buttons', items: [
      { label: 'Change them', icon: 'pencil', style: 'secondary', open: 'close+sheet:bankingPayToForm' },
      { label: 'More for these details', icon: 'ellipsis', style: 'quiet', open: 'sheet:bankingPayToMore' }
    ] }
  ]
});

BB.sheet('bankingPayToMore', {
  title: 'More for these details',
  body: [
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Take them off', danger: true, open: 'close+toast:Take them off' }
    ] }
  ]
});

BB.sheet('bankingPayToForm', {
  title: 'How your invoices get paid',
  body: [
    { t: 'field', label: 'Name on the account', value: 'Bright Bakes Ltd' },
    { t: 'field', label: 'Sort code', value: '60-83-71', hint: 'Six digits, like 04-00-04' },
    { t: 'field', label: 'Account number', value: '12344821' },
    { t: 'text', muted: true, text: 'Check every digit against your bank app before you save: one wrong digit sends your money to a stranger.' },
    { t: 'text', muted: true, text: 'Locked away, and only ever shown on an invoice or quote you send.' }
  ],
  actions: [
    { label: 'Save these details', style: 'primary', open: 'close+sheet:bankingPayTo' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('bankingPayToNew', {
  title: 'How your invoices get paid',
  body: [
    { t: 'text', text: 'Put your account details in once and every invoice tells your customer how to pay you. Without them, an invoice says what is due and nothing else.' },
    { t: 'text', muted: true, text: 'They are locked away and only ever shown on an invoice or quote you send. CAI never says them out loud. Up to you, and you can add them any time.' }
  ],
  actions: [ { label: 'Add my details', style: 'primary', open: 'close+sheet:bankingPayToForm' } ]
});

BB.sheet('bankingDetails', {
  title: 'Your bank details',
  body: [
    { t: 'card', icon: 'file-text', title: 'ON YOUR INVOICE', text: 'Pay to Bright Bakes Ltd\nSort code 60-83-71 · Account 12344821' },
    { t: 'field', label: 'Name on the account', value: 'Bright Bakes Ltd' },
    { t: 'field', label: 'Sort code', value: '60-83-71' },
    { t: 'field', label: 'Account number', value: '12344821' },
    { t: 'checks', items: [ { title: 'I\'ve checked every digit against my bank app', on: true } ] },
    { t: 'text', muted: true, text: 'Private to you · Change any time' }
  ],
  actions: [
    { label: 'Save', style: 'primary', open: 'close+sheet:bankingDetailsSaved' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('bankingDetailsSaved', {
  title: 'Your bank details',
  body: [
    { t: 'empty', icon: 'check', title: 'Saved', text: 'Your invoices now end with Pay to Bright Bakes Ltd.' }
  ],
  actions: [ { label: 'Done', style: 'primary', open: 'close' } ]
});

BB.screen('bankingBank', {
  title: 'Starling Bank',
  hub: 'Banking',
  large: true,
  body: [
    { t: 'card', icon: 'landmark', title: 'Starling Bank', badge: { label: 'Business', tone: 'info' },
      text: 'Business & personal\nA free business account run from your phone, with invoicing and tax pots built in.\nGood for: sole traders and small limited companies' },
    { t: 'kv', items: [ ['Account type', 'Business'], ['How long it takes', 'Opens in about a day'], ['Who it\'s for', 'Business & personal'], ['Where', 'United Kingdom'] ] },
    { t: 'card', icon: 'shield-check', title: 'FSCS protected up to £85,000', text: 'Your money is protected by the Financial Services Compensation Scheme.' },
    { t: 'section', title: 'How to open it' },
    { t: 'steps', items: [
      { title: '1', sub: 'Download the Starling app and choose a business account.' },
      { title: '2', sub: 'Add your company number and the directors\' details.' },
      { title: '3', sub: 'Take a photo of your ID and a short video of yourself.' }
    ] },
    { t: 'section', title: 'What to bring' },
    { t: 'rows', items: [
      { icon: 'file-text', title: 'Passport or driving licence' },
      { icon: 'file-text', title: 'Your company number (15234987)' },
      { icon: 'file-text', title: 'Your home address for the last 3 years' }
    ] },
    { t: 'card', icon: 'circle-dollar-sign', title: 'Fees', text: 'No monthly fee. Free UK payments.', rows: [
      { title: 'Free UK transfers' }, { title: 'Tax pots' }, { title: 'Invoicing' } ] },
    { t: 'card', title: 'Ready to open an account?', text: 'You open it yourself on Starling Bank\'s own website. BossBuddy stays open, so you can come straight back.',
      buttons: [ { label: 'Open an account at Starling Bank', icon: 'external-link', style: 'primary', open: 'toast:Opens Starling Bank in the browser' } ] },
    { t: 'text', muted: true, text: 'Takes you to starlingbank.com' },
    { t: 'card', title: 'Already bank here, or decided?', text: 'Tell CAI this is your bank. It only notes your choice, so CAI can use it - it does not open or connect anything.' },
    { t: 'note', tone: 'success', icon: 'check', text: 'This is your bank. You told us this account is open.' },
    { t: 'note', tone: 'info', icon: 'info', text: 'General information to help you compare, checked on 1 Dec 2026. Confirm the details with the bank before you open an account - CAI does not open or connect anything.' }
  ]
});

BB.screen('bankingBankTide', {
  title: 'Tide',
  hub: 'Banking',
  large: true,
  body: [
    { t: 'card', icon: 'landmark', title: 'Tide', badge: { label: 'Business', tone: 'info' },
      text: 'Business\nA business account you open in minutes, with a free plan and paid extras.\nGood for: new limited companies' },
    { t: 'kv', items: [ ['Account type', 'Business'], ['How long it takes', 'Opens in a few minutes'], ['Who it\'s for', 'Business'], ['Where', 'United Kingdom'] ] },
    { t: 'section', title: 'How to open it' },
    { t: 'steps', items: [
      { title: '1', sub: 'Download the Tide app.' },
      { title: '2', sub: 'Add your company details and verify who you are.' }
    ] },
    { t: 'section', title: 'What to bring' },
    { t: 'rows', items: [ { icon: 'file-text', title: 'Passport or driving licence' }, { icon: 'file-text', title: 'Your company number' } ] },
    { t: 'card', icon: 'circle-dollar-sign', title: 'Fees', text: 'Free plan, or paid plans from £12.49 a month.' },
    { t: 'card', title: 'Ready to open an account?', text: 'You open it yourself on Tide\'s own website. BossBuddy stays open, so you can come straight back.',
      buttons: [ { label: 'Open an account at Tide', icon: 'external-link', style: 'primary', open: 'toast:Opens Tide in the browser' } ] },
    { t: 'text', muted: true, text: 'Takes you to tide.co' },
    { t: 'card', title: 'Already bank here, or decided?', text: 'Tell CAI this is your bank. It only notes your choice, so CAI can use it - it does not open or connect anything.',
      buttons: [ { label: 'This is my bank', icon: 'check', style: 'secondary', open: 'toast:Chosen. Tell CAI when the account is open.' } ] },
    { t: 'note', tone: 'info', icon: 'info', text: 'General information to help you compare, checked on 1 Dec 2026. Confirm the details with the bank before you open an account - CAI does not open or connect anything.' }
  ]
});

BB.screen('prices', {
  title: 'Your prices',
  hub: 'Sales Hub',
  body: [
    { t: 'text', text: 'What you sell and what it costs. CAI only ever quotes these prices.' },
    { t: 'button', label: 'Add a price', icon: 'plus', style: 'primary', open: 'sheet:pricesAdd' },
    { t: 'card', title: 'Afternoon tea cakes', value: '£180.00 a month', text: 'A box of fresh cakes delivered every week\n20% tax',
      buttons: [
        { label: 'Change', icon: 'pencil', style: 'quiet', open: 'sheet:pricesChange' },
        { label: 'Archive', icon: 'archive', style: 'quiet', open: 'sheet:pricesArchive' }
      ] },
    { t: 'card', title: 'Celebration cake', value: '£65.00 each', text: 'Two tiers, your message on top\n20% tax',
      buttons: [
        { label: 'Change', icon: 'pencil', style: 'quiet', open: 'sheet:pricesChange' },
        { label: 'Archive', icon: 'archive', style: 'quiet', open: 'sheet:pricesArchive' }
      ] },
    { t: 'card', title: 'Baking class', value: '£40.00 an hour', text: 'No tax',
      buttons: [
        { label: 'Change', icon: 'pencil', style: 'quiet', open: 'sheet:pricesChange' },
        { label: 'Archive', icon: 'archive', style: 'quiet', open: 'sheet:pricesArchive' }
      ] },
    { t: 'text', text: '1 archived price, kept for the quotes that used them.' },
    { t: 'gap' },
    { t: 'empty', icon: 'tag', title: 'No prices yet', text: 'Add what you sell and what it costs. CAI only ever quotes these prices.',
      button: { label: 'Add your first price', open: 'sheet:pricesAdd' } }
  ]
});

BB.sheet('pricesAdd', {
  title: 'Add a price',
  body: [
    { t: 'field', label: 'Name', placeholder: 'Logo design' },
    { t: 'field', label: 'What it is (optional)', kind: 'area', placeholder: 'Three ideas, two rounds of changes, every file you need' },
    { t: 'field', label: 'Price (GBP)', kind: 'money', placeholder: '80' },
    { t: 'field', label: 'Tax (%)', value: '20' },
    { t: 'text', text: 'Charged' },
    { t: 'chips', items: ['each', 'an hour', 'a day', 'a month', 'a year', 'a project'], sel: 0 }
  ],
  actions: [
    { label: 'Add it', style: 'primary', open: 'close+toast:Wedding cake is on your list.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('pricesChange', {
  title: 'Change Afternoon tea cakes',
  body: [
    { t: 'field', label: 'Name', value: 'Afternoon tea cakes' },
    { t: 'field', label: 'What it is (optional)', kind: 'area', value: 'A box of fresh cakes delivered every week' },
    { t: 'field', label: 'Price (GBP)', kind: 'money', value: '180' },
    { t: 'field', label: 'Tax (%)', value: '20' },
    { t: 'text', text: 'Charged' },
    { t: 'chips', items: ['each', 'an hour', 'a day', 'a month', 'a year', 'a project'], sel: 3 }
  ],
  actions: [
    { label: 'Save the change', style: 'primary', open: 'close+toast:Afternoon tea cakes is updated.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('pricesArchive', {
  title: 'Archive Afternoon tea cakes?',
  text: 'It leaves your price list and CAI stops quoting it. Quotes that already used it keep their own copy.',
  actions: [
    { label: 'Archive it', style: 'primary', open: 'close+toast:Afternoon tea cakes is archived. Quotes that used it are unchanged.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('contracts', {
  title: 'Contracts',
  hub: 'Sales Hub',
  large: true,
  body: [
    { t: 'intro', text: 'Say what you are selling and who it is with, and get a plain contract to agree it.' },
    { t: 'search', placeholder: 'Search contracts' },
    { t: 'chips', items: ['All', 'Services', 'Confidentiality'], sel: 0 },
    { t: 'rows', items: [
      { icon: 'file-signature', title: 'Services agreement', sub: 'For work you do for a customer: what you deliver, when, and what they pay. · Checked 1 Dec 2026', chevron: true, open: 'screen:contractsUse' },
      { icon: 'file-signature', title: 'Catering supply agreement', sub: 'Regular deliveries to a business customer, with prices and notice. · Checked 1 Dec 2026', chevron: true, open: 'screen:contractsUse' },
      { icon: 'lock', title: 'Mutual non-disclosure agreement', sub: 'Both sides keep each other\'s business secrets private. · Checked 1 Dec 2026', chevron: true, open: 'screen:contractsUse' },
      { icon: 'lock', title: 'One-way non-disclosure agreement', sub: 'The other side keeps your business secrets private. · Checked 1 Dec 2026', chevron: true, open: 'screen:contractsUse' }
    ] },
    { t: 'gap' },
    { t: 'section', title: 'Need it signed?' },
    { t: 'text', text: 'Download the contract, send it to your customer to sign online on their site, then keep the signed copy in your Documents.' },
    { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
      buttons: [ { label: 'Open Signable', icon: 'external-link', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
    { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a document to be signed online, and keep the signed copy.',
      buttons: [ { label: 'Open Zoho Sign', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] }
  ]
});

BB.screen('contractsForCustomer', {
  title: 'Contracts',
  hub: 'Sales Hub',
  large: true,
  body: [
    { t: 'intro', text: 'Say what you are selling and who it is with, and get a plain contract to agree it.' },
    { t: 'note', tone: 'brand', icon: 'file-signature', text: 'Making a contract for Patel Homes. Pick one below and their details are filled in.',
      action: { label: 'Choose someone else', open: 'screen:contracts' } },
    { t: 'search', placeholder: 'Search contracts' },
    { t: 'chips', items: ['All', 'Services', 'Confidentiality'], sel: 0 },
    { t: 'rows', items: [
      { icon: 'file-signature', title: 'Services agreement', sub: 'For work you do for a customer: what you deliver, when, and what they pay. · Checked 1 Dec 2026', chevron: true, open: 'screen:contractsUseDetails' },
      { icon: 'lock', title: 'Mutual non-disclosure agreement', sub: 'Both sides keep each other\'s business secrets private. · Checked 1 Dec 2026', chevron: true, open: 'screen:contractsUseDetails' }
    ] }
  ]
});

BB.screen('contractsUse', {
  title: 'Use this contract',
  body: [
    { t: 'intro', title: 'Services agreement', text: 'For work you do for a customer: what you deliver, when, and what they pay.' },
    { t: 'steps', items: [
      { title: '1. Who is it for?', sub: 'Now' },
      { title: '2. The details' },
      { title: '3. Read it through' }
    ] },
    { t: 'section', title: 'Who is it for?' },
    { t: 'text', text: 'Choose the customer and I\'ll fill in their name and address. Not in your list yet? Leave it and type their details next.' },
    { t: 'field', label: 'The customer', kind: 'select', value: 'Patel Homes', open: 'sheet:contractsPickCustomer' },
    { t: 'button', label: 'Add a new customer', icon: 'plus', style: 'link', open: 'sheet:contractsAddCustomer' },
    { t: 'buttons', items: [
      { label: 'Skip this step', style: 'secondary', open: 'screen:contractsUseDetails' },
      { label: 'Next: the details', style: 'primary', open: 'screen:contractsUseDetails' }
    ] },
    { t: 'gap' },
    { t: 'section', title: 'Need it signed?' },
    { t: 'text', text: 'Download the contract, send it to your customer to sign online on their site, then keep the signed copy in your Documents.' },
    { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
      buttons: [ { label: 'Open Signable', icon: 'external-link', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
    { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a document to be signed online, and keep the signed copy.',
      buttons: [ { label: 'Open Zoho Sign', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] }
  ]
});

BB.sheet('contractsPickCustomer', {
  title: 'The customer',
  body: [
    { t: 'rows', items: [
      { title: 'A customer who is not in my list yet', open: 'close' },
      { avatar: 'PH', title: 'Patel Homes', open: 'close' },
      { avatar: 'GL', title: 'Green Leaf Cafe', open: 'close' },
      { avatar: 'OC', title: 'Oak & Co', open: 'close' }
    ] }
  ]
});

BB.sheet('contractsAddCustomer', {
  title: 'Add a customer',
  body: [
    { t: 'field', label: 'Customer\'s name *', placeholder: '' },
    { t: 'field', label: 'Their address', kind: 'area' },
    { t: 'text', muted: true, text: 'If the name is blank: Give the customer a name first.' }
  ],
  actions: [
    { label: 'Add customer and create the contract', style: 'primary', open: 'close+screen:contractsUseDetails' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('contractsUseDetails', {
  title: 'Use this contract',
  body: [
    { t: 'steps', items: [
      { title: '1. Who is it for?', done: true, open: 'back' },
      { title: '2. The details', sub: 'Now' },
      { title: '3. Read it through' }
    ] },
    { t: 'section', title: 'The details' },
    { t: 'text', text: 'I\'ve filled in what I already know. Fields marked * are needed.' },
    { t: 'field', label: 'Customer name *', value: 'Patel Homes' },
    { t: 'field', label: 'Customer address *', kind: 'area', value: '14 Elm Road, London' },
    { t: 'field', label: 'What you will do *', kind: 'area', value: 'Weekly afternoon tea cakes for the show homes' },
    { t: 'field', label: 'Price *', kind: 'money', value: '£180 a month' },
    { t: 'field', label: 'Start date *', kind: 'date', value: '1 Jan 2027', placeholder: 'Pick a day' },
    { t: 'field', label: 'Payment terms', kind: 'select', value: '14 days', placeholder: 'Choose one', open: 'sheet:contractsPickTerms' },
    { t: 'section', title: 'Clauses you can leave out' },
    { t: 'text', muted: true, text: 'Each one is on to start with. Switch one off to leave it out of the contract.' },
    { t: 'rows', items: [
      { title: 'Late payment interest', sub: 'It says: “Unpaid invoices carry interest at 8% above the Bank of England base rate.”', toggle: true, on: true },
      { title: 'Ending early', sub: 'It says: “Either side can end this agreement with 30 days\' notice in writing.”', toggle: true, on: true }
    ] },
    { t: 'buttons', items: [
      { label: 'Back', style: 'secondary', open: 'back' },
      { label: 'Next: read it through', style: 'primary', open: 'screen:contractsUseRead' }
    ] },
    { t: 'text', muted: true, text: 'When a needed field is blank: Still needed: Customer name.' }
  ]
});

BB.sheet('contractsPickTerms', {
  title: 'Choose one',
  body: [ { t: 'rows', items: [
    { title: '7 days', open: 'close' }, { title: '14 days', open: 'close' }, { title: '30 days', open: 'close' } ] } ]
});

BB.screen('contractsUseRead', {
  title: 'Use this contract',
  body: [
    { t: 'steps', items: [
      { title: '1. Who is it for?', done: true },
      { title: '2. The details', done: true, open: 'back' },
      { title: '3. Read it through', sub: 'Now' }
    ] },
    { t: 'section', title: 'Read it through' },
    { t: 'card', title: 'Services agreement', text: 'This agreement is between Bright Bakes Ltd (company number 15234987) and Patel Homes, 14 Elm Road, London.',
      buttons: [ { label: 'Edit this paragraph', icon: 'pencil', style: 'quiet', open: 'sheet:contractsEditParagraph' } ] },
    { t: 'card', text: 'Bright Bakes Ltd will deliver weekly afternoon tea cakes for the show homes from 1 Jan 2027, for £180 a month, paid within 14 days of each invoice.',
      buttons: [ { label: 'Edit this paragraph', icon: 'pencil', style: 'quiet', open: 'sheet:contractsEditParagraph' } ] },
    { t: 'card', text: 'Either side can end this agreement with 30 days\' notice in writing.',
      buttons: [ { label: 'Edit this paragraph', icon: 'pencil', style: 'quiet', open: 'sheet:contractsEditParagraph' } ] },
    { t: 'note', tone: 'warning', icon: 'info', text: 'These are templates only, and not legal advice. If you want to use one, we recommend that a solicitor or lawyer approves it first.' },
    { t: 'buttons', items: [
      { label: 'Back', style: 'secondary', open: 'back' },
      { label: 'Save to Documents', icon: 'check', style: 'primary', open: 'screen:contractsSaved' }
    ] }
  ]
});

BB.sheet('contractsEditParagraph', {
  title: 'Edit this paragraph',
  body: [
    { t: 'field', label: 'This paragraph, in your own words', kind: 'area', value: 'Either side can end this agreement with 30 days\' notice in writing.' },
    { t: 'button', label: 'Use the template\'s words', style: 'link', open: 'close' }
  ],
  actions: [
    { label: 'Keep my words', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('contractsSaved', {
  title: 'Saved',
  body: [
    { t: 'note', tone: 'success', icon: 'check', text: 'Saved to your Documents as Services agreement - Patel Homes.' },
    { t: 'buttons', items: [
      { label: 'Download PDF', icon: 'download', style: 'secondary', open: 'toast:Opens Services agreement - Patel Homes.pdf' },
      { label: 'Download Word', icon: 'download', style: 'secondary', open: 'toast:Opens Services agreement - Patel Homes.docx' }
    ] },
    { t: 'buttons', items: [
      { label: 'Open Documents', icon: 'folder-open', style: 'quiet', open: 'screen:documents' },
      { label: 'Send it', icon: 'mail', style: 'primary', open: 'screen:email' }
    ] },
    { t: 'gap' },
    { t: 'section', title: 'Need it signed?' },
    { t: 'text', text: 'Download the contract, send it to your customer to sign online on their site, then keep the signed copy in your Documents.' },
    { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
      buttons: [ { label: 'Open Signable', icon: 'external-link', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
    { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a document to be signed online, and keep the signed copy.',
      buttons: [ { label: 'Open Zoho Sign', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] }
  ]
});


/* ---- xero.js ---- */
BB.screen('accountingXero', {
  title: 'Xero',
  large: true,
  actions: [ { icon: 'ellipsis', label: 'Xero', open: 'sheet:accountingXeroMenu' } ],
  body: [
    { t: 'intro', text: 'Invoices you send here appear in your Xero, and payments recorded in Xero mark them paid here.' },
    { t: 'rows', items: [
      { icon: 'book-open', title: 'Bright Bakes Ltd', sub: 'Connected to Xero · Last updated 3 min ago', value: '', open: 'toast:Refreshing from Xero…' }
    ] },
    { t: 'card', icon: 'landmark', tone: 'brand', title: 'CASH IN BANK', value: '£8,240.00', text: '2 accounts', open: 'screen:accountingXeroBank' },
    { t: 'tiles', cols: 3, items: [
      { title: 'Owed to you', text: '£1,260.00 · 1 overdue', open: 'screen:accountingXeroInvoices' },
      { title: 'Bills to pay', text: '£460.00 · 1 due this week', open: 'screen:accountingXeroBills' },
      { title: 'Profit this month', text: '£1,140.00 · Month to date', open: 'screen:accountingXeroReports' }
    ] },
    { t: 'rows', items: [
      { icon: 'file-text', title: 'Invoices', badge: { label: '1 overdue', tone: 'warning' }, chevron: true, open: 'screen:accountingXeroInvoices' },
      { icon: 'receipt', title: 'Bills', value: '1 due this week', chevron: true, open: 'screen:accountingXeroBills' },
      { icon: 'landmark', title: 'Bank', value: '2 accounts', chevron: true, open: 'screen:accountingXeroBank' },
      { icon: 'contact', title: 'Contacts', chevron: true, open: 'screen:accountingXeroContacts' },
      { icon: 'chart-bar', title: 'Reports', chevron: true, open: 'screen:accountingXeroReports' }
    ] },
    { t: 'section', title: 'Bank accounts' },
    { t: 'rows', items: [
      { icon: 'landmark', title: 'Business Current Account', sub: 'In £3,960.00 · Out £2,410.50 this month', value: '£7,450.00', badge: { label: '3 not reconciled · £214.50', tone: 'warning' }, open: 'toast:Opens Xero in the browser' },
      { icon: 'landmark', title: 'Business Savings', sub: 'No money in or out this month', value: '£790.00', badge: { label: 'All reconciled', tone: 'success' } }
    ] },
    { t: 'text', muted: true, text: 'Matching bank lines happens in Xero, so this button opens the right Xero screen.' },
    { t: 'segmented', items: ['Money in and out', 'Profit or loss'], sel: 0 },
    { t: 'text', muted: true, text: 'The last 6 months. This month is so far.' },
    { t: 'chart', kind: 'bars', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [2100, 2650, 3020, 3480, 3910, 3960], caption: 'Money in and out, by month · Money in · Money out' },
    { t: 'section', title: 'Profit or loss' },
    { t: 'stats', items: [
      { label: 'This month', value: '£1,140.00' },
      { label: 'Last month', value: '£1,385.00' },
      { label: 'This year', value: '£11,920.00' }
    ] },
    { t: 'section', title: 'Open in Xero' },
    { t: 'tiles', cols: 3, items: [
      { icon: 'check-check', title: 'Reconcile', open: 'toast:Opens Xero in the browser' },
      { icon: 'percent', title: 'VAT returns', open: 'toast:Opens Xero in the browser' },
      { icon: 'settings', title: 'Xero settings', open: 'toast:Opens Xero in the browser' }
    ] }
  ]
});

BB.sheet('accountingXeroMenu', {
  title: 'Xero',
  body: [
    { t: 'rows', items: [
      { icon: 'refresh-cw', title: 'Refresh', open: 'close+toast:Refreshing from Xero…' },
      { icon: 'external-link', title: 'Open in Xero', open: 'close+toast:Opens Xero in the browser' },
      { icon: 'settings', title: 'Settings', open: 'close+screen:accountingXeroSettings' }
    ] }
  ]
});

/* ---- Invoices and Bills ---- */

BB.screen('accountingXeroInvoices', {
  title: 'Invoices',
  actions: [ { icon: 'plus', label: 'New invoice', open: 'screen:accountingXeroNewInvoice' } ],
  body: [
    { t: 'text', text: 'Every invoice in your Xero. Make a new one here, or open one to approve it, email it or record a payment.' },
    { t: 'text', text: 'Invoicing your customers from BossBuddy? Use Invoicing, and it goes to Xero by itself.' },
    { t: 'section', title: 'Invoices owed to you' },
    { t: 'stats', items: [
      { label: 'Draft', value: '£240.00', sub: '1' },
      { label: 'Awaiting payment', value: '£840.00', sub: '2' },
      { label: 'Overdue', value: '£420.00', sub: '1', tone: 'danger' }
    ] },
    { t: 'text', muted: true, text: 'How late the money is' },
    { t: 'kv', items: [ ['Current', '£840.00'], ['1-30 days', '£420.00'], ['31-60 days', '£0.00'], ['61-90 days', '£0.00'], ['Over 90 days', '£0.00'] ] },
    { t: 'rows', title: 'Most overdue customers', items: [
      { avatar: 'PH', title: 'Patel Homes', sub: '9 days late', value: '£420.00' }
    ] },
    { t: 'chips', items: ['All 5', 'Draft 1', 'Awaiting approval 0', 'Awaiting payment 2', 'Overdue 1', 'Paid 1', 'Voided 0'], sel: 0 },
    { t: 'search', placeholder: 'Search number, reference or name' },
    { t: 'button', label: 'Dates', style: 'quiet', icon: 'calendar-days', open: 'sheet:accountingXeroDates' },
    { t: 'card', icon: 'receipt', title: 'INV-0001', text: 'Patel Homes\n13 Nov 2026 · due 13 Dec 2026 · 9 days overdue', badge: { label: 'Overdue', tone: 'danger' },
      rows: [ { title: 'Total', value: '£420.00' }, { title: 'Still due', value: '£420.00' } ], open: 'sheet:accountingXeroInvoice' },
    { t: 'card', icon: 'receipt', title: 'INV-0005', text: 'Patel Homes\n20 Dec 2026 · due 19 Jan 2027', badge: { label: 'Draft', tone: 'neutral' },
      rows: [ { title: 'Total', value: '£240.00' }, { title: 'Still due', value: '£240.00' } ], open: 'sheet:accountingXeroDraftInvoice' },
    { t: 'card', icon: 'receipt', title: 'INV-0003', text: 'Oak & Co\n10 Dec 2026 · due 9 Jan 2027', badge: { label: 'Awaiting payment', tone: 'info' },
      rows: [ { title: 'Total', value: '£660.00' }, { title: 'Still due', value: '£660.00' } ], open: 'sheet:accountingXeroInvoice' },
    { t: 'card', icon: 'receipt', title: 'INV-0002', text: 'Green Leaf Cafe\n1 Dec 2026 · due 31 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' },
      rows: [ { title: 'Total', value: '£180.00' }, { title: 'Still due', value: '£180.00' } ], open: 'sheet:accountingXeroInvoice' },
    { t: 'card', icon: 'receipt', title: 'INV-0004', text: 'Green Leaf Cafe\n1 Nov 2026 · due 1 Dec 2026', badge: { label: 'Paid', tone: 'success' },
      rows: [ { title: 'Total', value: '£180.00' }, { title: 'Still due', value: '£0.00' } ], open: 'sheet:accountingXeroInvoice' },
    { t: 'text', muted: true, text: 'No voided invoices.' }
  ]
});

BB.screen('accountingXeroBills', {
  title: 'Bills',
  actions: [ { icon: 'plus', label: 'New bill', open: 'screen:accountingXeroNewBill' } ],
  body: [
    { t: 'text', text: 'Every bill in your Xero. Add a new one here, or open one to approve it or record a payment.' },
    { t: 'section', title: 'Bills to pay' },
    { t: 'stats', items: [
      { label: 'Draft', value: '£0.00', sub: '0' },
      { label: 'Awaiting payment', value: '£460.00', sub: '2' },
      { label: 'Due this week', value: '£310.00', sub: '1', tone: 'warning' },
      { label: 'Overdue', value: '£0.00', sub: '0' }
    ] },
    { t: 'text', muted: true, text: 'How late the money is' },
    { t: 'kv', items: [ ['Current', '£460.00'], ['1-30 days', '£0.00'], ['31-60 days', '£0.00'], ['61-90 days', '£0.00'], ['Over 90 days', '£0.00'] ] },
    { t: 'chips', items: ['All 3', 'Draft 0', 'Awaiting approval 1', 'Awaiting payment 1', 'Overdue 0', 'Paid 1', 'Voided 0', 'Due this week'], sel: 0 },
    { t: 'search', placeholder: 'Search number, reference or name' },
    { t: 'button', label: 'Dates', style: 'quiet', icon: 'calendar-days', open: 'sheet:accountingXeroDates' },
    { t: 'card', icon: 'receipt', title: 'FD-2291', text: 'Flour Direct Ltd\n10 Dec 2026 · due 24 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' },
      rows: [ { title: 'Total', value: '£310.00' }, { title: 'Still due', value: '£310.00' } ], open: 'sheet:accountingXeroBill' },
    { t: 'card', icon: 'receipt', title: 'No number', text: 'Oven Care Services\n18 Dec 2026 · due 17 Jan 2027', badge: { label: 'Awaiting approval', tone: 'info' },
      rows: [ { title: 'Total', value: '£150.00' }, { title: 'Still due', value: '£150.00' } ], open: 'sheet:accountingXeroBillToApprove' },
    { t: 'card', icon: 'receipt', title: 'BT-88120', text: 'BT Business\n1 Dec 2026 · due 15 Dec 2026', badge: { label: 'Paid', tone: 'success' },
      rows: [ { title: 'Total', value: '£45.00' }, { title: 'Still due', value: '£0.00' } ], open: 'sheet:accountingXeroBill' },
    { t: 'text', muted: true, text: 'No bills due this week.' }
  ]
});

BB.sheet('accountingXeroDates', {
  title: 'Dates',
  body: [
    { t: 'field', label: 'From', kind: 'date', value: '1 Dec 2026' },
    { t: 'field', label: 'To', kind: 'date', value: 'No date' }
  ],
  actions: [ { label: 'Clear', style: 'secondary', open: 'close' } ]
});

BB.sheet('accountingXeroInvoice', {
  title: 'INV-0001 · Patel Homes',
  full: true,
  body: [
    { t: 'text', text: 'Overdue · Dated 13 Nov 2026, due 13 Dec 2026 · 9 days overdue' },
    { t: 'buttons', items: [
      { label: 'Email to customer', style: 'primary', open: 'screen:accountingXeroEmail' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingXeroInvoiceMore' }
    ] },
    { t: 'stats', items: [
      { label: 'Total', value: '£420.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£420.00' }
    ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { icon: 'receipt', title: 'Afternoon tea cakes, monthly', sub: '2 at £175.00', value: '£350.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£350.00'], ['VAT', '£70.00'], ['Total', '£420.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', title: 'History' },
    { t: 'rows', items: [
      { icon: 'history', title: 'Sent to Patel Homes', sub: '13 Nov 2026, 10:12 · Rajesh Kumar' },
      { icon: 'history', title: 'Approved', sub: '13 Nov 2026, 10:10 · Rajesh Kumar' }
    ] },
    { t: 'section', title: 'Attachments' },
    { t: 'text', text: 'Nothing attached.' }
  ]
});

BB.sheet('accountingXeroInvoiceMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Record payment', open: 'close+screen:accountingXeroRecordPayment' },
      { title: 'Add note', open: 'close+screen:accountingXeroNote' },
      { title: 'Credit note', open: 'close+screen:accountingXeroCreditNote' },
      { title: 'Attach file', open: 'close+screen:accountingXeroAttach' },
      { title: 'Download PDF', open: 'close+toast:INV-0001.pdf' },
      { title: 'Copy pay link', open: 'close+toast:Pay link copied.' },
      { title: 'Void', danger: true, open: 'close+screen:accountingXeroVoid' },
      { icon: 'arrow-up-right', title: 'Open in Xero', open: 'close+toast:Opens Xero in the browser' }
    ] }
  ]
});

BB.sheet('accountingXeroDraftInvoice', {
  title: 'INV-0005 · Patel Homes',
  full: true,
  body: [
    { t: 'text', text: 'Draft · Dated 20 Dec 2026, due 19 Jan 2027' },
    { t: 'buttons', items: [
      { label: 'Approve', style: 'primary', open: 'screen:accountingXeroApprove' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingXeroDraftMore' }
    ] },
    { t: 'stats', items: [
      { label: 'Total', value: '£240.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£240.00' }
    ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { icon: 'receipt', title: 'Birthday cake, 3 tier', sub: '1 at £200.00', value: '£200.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£200.00'], ['VAT', '£40.00'], ['Total', '£240.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', title: 'History' },
    { t: 'text', text: 'Nothing noted yet.' },
    { t: 'section', title: 'Attachments' },
    { t: 'text', text: 'Nothing attached.' }
  ]
});

BB.sheet('accountingXeroDraftMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Add note', open: 'close+screen:accountingXeroNote' },
      { title: 'Attach file', open: 'close+screen:accountingXeroAttach' },
      { title: 'Download PDF', open: 'close+toast:INV-0005.pdf' },
      { title: 'Delete', danger: true, open: 'close+screen:accountingXeroDeleteDraft' },
      { icon: 'arrow-up-right', title: 'Open in Xero', open: 'close+toast:Opens Xero in the browser' }
    ] }
  ]
});

BB.sheet('accountingXeroBill', {
  title: 'FD-2291 · Flour Direct Ltd',
  full: true,
  body: [
    { t: 'text', text: 'Awaiting payment · Dated 10 Dec 2026, due 24 Dec 2026' },
    { t: 'buttons', items: [
      { label: 'Record payment', style: 'primary', open: 'screen:accountingXeroRecordBillPayment' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingXeroBillMore' }
    ] },
    { t: 'stats', items: [
      { label: 'Total', value: '£310.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£310.00' }
    ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { icon: 'receipt', title: 'Plain flour, 25 kg sacks', sub: '10 at £25.83', value: '£258.33' } ] },
    { t: 'kv', items: [ ['Subtotal', '£258.33'], ['VAT', '£51.67'], ['Total', '£310.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', title: 'History' },
    { t: 'text', text: 'Nothing noted yet.' },
    { t: 'section', title: 'Attachments' },
    { t: 'rows', items: [ { icon: 'paperclip', title: 'flour-direct-invoice.pdf' } ] }
  ]
});

BB.sheet('accountingXeroBillMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Add note', open: 'close+screen:accountingXeroNote' },
      { title: 'Attach file', open: 'close+screen:accountingXeroAttach' },
      { title: 'Void', danger: true, open: 'close+screen:accountingXeroVoid' },
      { icon: 'arrow-up-right', title: 'Open in Xero', open: 'close+toast:Opens Xero in the browser' }
    ] }
  ]
});

BB.sheet('accountingXeroBillToApprove', {
  title: 'Oven Care Services',
  full: true,
  body: [
    { t: 'text', text: 'Awaiting approval · Dated 18 Dec 2026, due 17 Jan 2027' },
    { t: 'buttons', items: [
      { label: 'Approve', style: 'primary', open: 'screen:accountingXeroApproveBill' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingXeroBillMore' }
    ] },
    { t: 'stats', items: [
      { label: 'Total', value: '£150.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£150.00' }
    ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { icon: 'receipt', title: 'Oven service, December', sub: '1 at £125.00', value: '£125.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£125.00'], ['VAT', '£25.00'], ['Total', '£150.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', title: 'History' },
    { t: 'text', text: 'Nothing noted yet.' },
    { t: 'section', title: 'Attachments' },
    { t: 'text', text: 'Nothing attached.' }
  ]
});

/* ---- Document actions (full-screen pages on a phone) ---- */

BB.screen('accountingXeroApprove', {
  title: 'Approve',
  body: [
    { t: 'note', tone: 'info', text: 'Approve INV-0005? It becomes final in your Xero, waiting for payment.' },
    { t: 'text', text: '£240.00 for Patel Homes. Xero gives it a number if it has none yet.' }
  ],
  footer: [
    { label: 'Not yet', style: 'quiet', open: 'back' },
    { label: 'Approve it', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroApproveBill', {
  title: 'Approve',
  body: [
    { t: 'note', tone: 'info', text: 'Approve this bill? It becomes final in your Xero, ready to pay.' },
    { t: 'text', text: '£150.00 for Oven Care Services. Xero gives it a number if it has none yet.' }
  ],
  footer: [
    { label: 'Not yet', style: 'quiet', open: 'back' },
    { label: 'Approve it', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroEmail', {
  title: 'Email to customer',
  body: [
    { t: 'note', tone: 'info', text: 'Email INV-0001 to accounts@patelhomes.co.uk from your Xero?' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Send it', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroRecordPayment', {
  title: 'Record payment',
  body: [
    { t: 'text', text: '£420.00 is still due on INV-0001.' },
    { t: 'field', label: 'Amount paid', kind: 'money', value: '420.00' },
    { t: 'field', label: 'Date paid', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid into', kind: 'select', value: 'Business Current Account', placeholder: 'Choose a bank account' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s reference' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the payment', style: 'primary', open: 'screen:accountingXeroRecordPaymentCheck' }
  ]
});

BB.screen('accountingXeroRecordPaymentCheck', {
  title: 'Record payment',
  body: [
    { t: 'note', tone: 'info', text: 'Record £420.00 paid into Business Current Account on 22 Dec 2026 against INV-0001? This notes it in Xero; it does not move any money.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Record payment', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroRecordBillPayment', {
  title: 'Record payment',
  body: [
    { t: 'text', text: '£310.00 is still due on FD-2291.' },
    { t: 'field', label: 'Amount paid', kind: 'money', value: '310.00' },
    { t: 'field', label: 'Date paid', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid from', kind: 'select', value: 'Business Current Account', placeholder: 'Choose a bank account' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s reference' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the payment', style: 'primary', open: 'screen:accountingXeroRecordBillPaymentCheck' }
  ]
});

BB.screen('accountingXeroRecordBillPaymentCheck', {
  title: 'Record payment',
  body: [
    { t: 'note', tone: 'info', text: 'Record £310.00 paid from Business Current Account on 22 Dec 2026 against FD-2291? This notes it in Xero; it does not move any money.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Record payment', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroVoid', {
  title: 'Void',
  body: [
    { t: 'note', tone: 'warning', text: 'Void INV-0001? It stays in Xero, marked void, so your numbering has no gaps.' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s added to its history in Xero.' }
  ],
  footer: [
    { label: 'Keep it', style: 'quiet', open: 'back' },
    { label: 'Void it', style: 'danger', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroDeleteDraft', {
  title: 'Delete draft',
  body: [
    { t: 'note', tone: 'warning', text: 'Delete draft INV-0005 from your Xero?' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s added to its history in Xero before it goes.' }
  ],
  footer: [
    { label: 'Keep it', style: 'quiet', open: 'back' },
    { label: 'Delete it', style: 'danger', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroNote', {
  title: 'Add note',
  body: [
    { t: 'field', label: 'Note', kind: 'area', hint: 'It goes on the history of INV-0001 in Xero, word for word, where anyone in your Xero can read it.' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Add note', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroCreditNote', {
  title: 'Credit note',
  body: [
    { t: 'text', text: 'Untick what you aren\'t crediting, or lower a quantity or a price. VAT is worked out as on INV-0001.' },
    { t: 'checks', items: [ { title: 'Afternoon tea cakes, monthly', on: true } ] },
    { t: 'field', label: 'Quantity', value: '1' },
    { t: 'field', label: 'Price each', kind: 'money', value: '175.00' },
    { t: 'text', text: 'Before VAT £175.00' },
    { t: 'kv', items: [ ['Total including VAT', '£210.00'] ] },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words, like "Two hours not worked". Xero keeps it as the credit note\'s reference.' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the credit note', style: 'primary', open: 'screen:accountingXeroCreditNoteCheck' }
  ]
});

BB.screen('accountingXeroCreditNoteCheck', {
  title: 'Credit note',
  body: [
    { t: 'note', tone: 'info', text: 'Raise a credit note of £210.00 including VAT against INV-0001 in your Xero?' },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at £175.00', value: '£175.00' } ] },
    { t: 'text', text: 'Reason, kept as its reference in Xero: One month of cakes not delivered' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Raise credit note', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroAttach', {
  title: 'Attach file',
  body: [
    { t: 'text', muted: true, text: 'File' },
    { t: 'button', label: 'delivery-note-dec.pdf', style: 'secondary', icon: 'paperclip', open: 'toast:Choose a file' },
    { t: 'text', muted: true, text: 'A PDF, a PNG or a JPG, up to 10 MB.' },
    { t: 'note', tone: 'info', text: 'Attach delivery-note-dec.pdf (84 KB) to INV-0001 in your Xero?' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Attach it', style: 'primary', open: 'toast:Done' }
  ]
});

/* ---- New invoice / new bill (three steps, one page) ---- */

BB.screen('accountingXeroNewInvoice', {
  title: 'New invoice in Xero',
  body: [
    { t: 'steps', items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'search', placeholder: 'Search your customers' },
    { t: 'rows', title: 'Customer', items: [
      { title: 'Patel Homes', open: 'toast:Patel Homes' },
      { title: 'Green Leaf Cafe', open: 'toast:Green Leaf Cafe' },
      { title: 'Oak & Co', open: 'toast:Oak & Co' }
    ] },
    { t: 'button', label: 'Add a new contact', style: 'quiet', icon: 'plus', open: 'screen:accountingXeroAddContact' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a purchase order number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the invoice its number.' }
  ],
  footer: [ { label: 'Next: what it\'s for', style: 'primary', open: 'screen:accountingXeroNewInvoiceWhat' } ]
});

BB.screen('accountingXeroNewInvoiceWhat', {
  title: 'New invoice in Xero',
  body: [
    { t: 'steps', items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', sub: 'Step 2 of 3' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'What it\'s for' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Fill from an item (if it is one)', kind: 'select', placeholder: 'Choose', value: 'Afternoon tea cakes, monthly' },
    { t: 'field', label: 'Description', placeholder: 'Like Website design, or 3 hours of help', value: 'Afternoon tea cakes, monthly' },
    { t: 'field', label: 'Quantity', value: '1' },
    { t: 'field', label: 'Price each', kind: 'money', placeholder: '0.00', value: '180.00' },
    { t: 'field', label: 'Account', kind: 'select', value: '200 Sales' },
    { t: 'field', label: 'VAT rate', kind: 'select', value: '20% (Output) VAT on Income' },
    { t: 'text', text: 'Amount before VAT £180.00' },
    { t: 'button', label: 'Add a line', style: 'secondary', icon: 'plus', open: 'toast:Line 2' },
    { t: 'kv', items: [ ['Subtotal', '£180.00'], ['VAT', '£36.00'], ['Total', '£216.00'] ] }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Check the invoice', style: 'primary', open: 'screen:accountingXeroNewInvoiceCheck' }
  ]
});

BB.screen('accountingXeroNewInvoiceCheck', {
  title: 'New invoice in Xero',
  body: [
    { t: 'steps', items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', done: true },
      { title: 'Check and save', sub: 'Step 3 of 3' }
    ] },
    { t: 'section', title: 'Check the invoice' },
    { t: 'note', tone: 'info', text: 'This creates an invoice for Green Leaf Cafe, £216.00 including VAT, due 21 Jan 2027, in your Xero.' },
    { t: 'kv', items: [ ['Customer', 'Green Leaf Cafe'], ['Date', '22 Dec 2026'], ['Due', '21 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at £180.00 · 200 Sales · 20% (Output) VAT on Income', value: '£180.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£180.00'], ['VAT', '£36.00'], ['Total', '£216.00'] ] },
    { t: 'text', muted: true, text: 'Save as draft keeps it in Xero for you to finish later. Save and approve makes it final, waiting for payment.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Save as draft', style: 'secondary', open: 'toast:Done' },
    { label: 'Save and approve', style: 'primary', open: 'toast:Done' }
  ]
});

BB.screen('accountingXeroNewBill', {
  title: 'New bill in Xero',
  body: [
    { t: 'steps', items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'search', placeholder: 'Search your suppliers' },
    { t: 'rows', title: 'Supplier', items: [
      { title: 'Flour Direct Ltd', open: 'toast:Flour Direct Ltd' },
      { title: 'Oven Care Services', open: 'toast:Oven Care Services' },
      { title: 'BT Business', open: 'toast:BT Business' }
    ] },
    { t: 'button', label: 'Add a new contact', style: 'quiet', icon: 'plus', open: 'screen:accountingXeroAddContact' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like their invoice number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the bill its number.' }
  ],
  footer: [ { label: 'Next: what it\'s for', style: 'primary', open: 'screen:accountingXeroNewBillWhat' } ]
});

BB.screen('accountingXeroNewBillWhat', {
  title: 'New bill in Xero',
  body: [
    { t: 'steps', items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', sub: 'Step 2 of 3' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'What it\'s for' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Description', placeholder: 'Like Website design, or 3 hours of help', value: 'Plain flour, 25 kg sacks' },
    { t: 'field', label: 'Quantity', value: '10' },
    { t: 'field', label: 'Price each', kind: 'money', placeholder: '0.00', value: '25.00' },
    { t: 'field', label: 'Account', kind: 'select', value: '310 Cost of Goods Sold' },
    { t: 'field', label: 'VAT rate', kind: 'select', value: '20% (VAT on Expenses)' },
    { t: 'text', text: 'Amount before VAT £250.00' },
    { t: 'button', label: 'Add a line', style: 'secondary', icon: 'plus', open: 'toast:Line 2' },
    { t: 'kv', items: [ ['Subtotal', '£250.00'], ['VAT', '£50.00'], ['Total', '£300.00'] ] }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Check the bill', style: 'primary', open: 'screen:accountingXeroNewBillCheck' }
  ]
});

BB.screen('accountingXeroNewBillCheck', {
  title: 'New bill in Xero',
  body: [
    { t: 'steps', items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', done: true },
      { title: 'Check and save', sub: 'Step 3 of 3' }
    ] },
    { t: 'section', title: 'Check the bill' },
    { t: 'note', tone: 'info', text: 'This creates a bill from Flour Direct Ltd, £300.00 including VAT, due 21 Jan 2027, in your Xero.' },
    { t: 'kv', items: [ ['Supplier', 'Flour Direct Ltd'], ['Date', '22 Dec 2026'], ['Due', '21 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Plain flour, 25 kg sacks', sub: '10 at £25.00 · 310 Cost of Goods Sold · 20% (VAT on Expenses)', value: '£250.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£250.00'], ['VAT', '£50.00'], ['Total', '£300.00'] ] },
    { t: 'text', muted: true, text: 'Save as draft keeps it in Xero for you to finish later. Save and approve makes it final, ready to pay.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Save as draft', style: 'secondary', open: 'toast:Done' },
    { label: 'Save and approve', style: 'primary', open: 'toast:Done' }
  ]
});

/* ---- Bank ---- */

BB.screen('accountingXeroBank', {
  title: 'Bank',
  body: [
    { t: 'section', title: 'Bank accounts' },
    { t: 'tiles', cols: 2, items: [
      { icon: 'landmark', title: 'Business Current Account', text: '£7,450.00 · 3 not reconciled', open: 'toast:Business Current Account' },
      { icon: 'landmark', title: 'Business Savings', text: '£790.00 · All reconciled', open: 'toast:Business Savings' }
    ] },
    { t: 'button', label: 'Reconcile in Xero', style: 'secondary', icon: 'arrow-up-right', open: 'toast:Opens Xero in the browser' },
    { t: 'section', title: 'Transactions · Business Current Account', action: { label: 'Money out', open: 'screen:accountingXeroMoneyOut' } },
    { t: 'button', label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingXeroBankMore' },
    { t: 'search', placeholder: 'Search name or reference' },
    { t: 'button', label: 'Filters', style: 'quiet', icon: 'sliders-horizontal', open: 'sheet:accountingXeroBankFilters' },
    { t: 'rows', items: [
      { icon: 'arrow-down-left', title: 'Green Leaf Cafe', sub: '19 Dec 2026 · INV-0004', value: '£180.00', badge: { label: 'Not reconciled', tone: 'warning' }, open: 'toast:Opens Xero in the browser' },
      { icon: 'arrow-up-right', title: 'Flour Direct Ltd', sub: '17 Dec 2026 · FD-2270', value: '-£214.50', badge: { label: 'Not reconciled', tone: 'warning' }, open: 'toast:Opens Xero in the browser' },
      { icon: 'arrow-down-left', title: 'Oak & Co', sub: '12 Dec 2026', value: '£540.00', badge: { label: 'Reconciled', tone: 'success' }, open: 'toast:Opens Xero in the browser' },
      { icon: 'arrow-up-right', title: 'BT Business', sub: '10 Dec 2026 · BT-88120', value: '-£45.00', badge: { label: 'Reconciled', tone: 'success' }, open: 'toast:Opens Xero in the browser' },
      { icon: 'arrow-up-right', title: 'Transfer', sub: '5 Dec 2026', value: '-£500.00', badge: { label: 'Reconciled', tone: 'success' }, open: 'toast:Opens Xero in the browser' }
    ] },
    { t: 'text', muted: true, text: 'No money in or out on this account for these dates.' }
  ]
});

BB.sheet('accountingXeroBankMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [ { icon: 'arrow-down-left', title: 'Money in', open: 'close+screen:accountingXeroMoneyIn' } ] }
  ]
});

BB.sheet('accountingXeroBankFilters', {
  title: 'Filters',
  body: [
    { t: 'field', label: 'Type', kind: 'select', value: 'All types' },
    { t: 'chips', items: ['All types', 'Money out', 'Money in', 'Transfer'], sel: 0 },
    { t: 'field', label: 'Reconciled', kind: 'select', value: 'All' },
    { t: 'chips', items: ['All', 'Not reconciled', 'Reconciled'], sel: 0 },
    { t: 'field', label: 'From', kind: 'date', value: 'No date' },
    { t: 'field', label: 'To', kind: 'date', value: 'No date' }
  ],
  actions: [ { label: 'Clear', style: 'quiet', open: 'close' } ]
});

BB.screen('accountingXeroMoneyOut', {
  title: 'Money out, recorded in Xero',
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'On Business Current Account' },
    { t: 'field', label: 'Who it went to', placeholder: 'Search or type a name', value: 'Flour Direct Ltd', hint: 'A supplier, a shop, anyone you paid' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a receipt number' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Description', placeholder: 'Like Printer ink, or Payment for the stall', value: 'Caster sugar' },
    { t: 'field', label: 'Amount before VAT', kind: 'money', placeholder: '0.00', value: '40.00' },
    { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', value: '310 Cost of Goods Sold' },
    { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', value: '20% (VAT on Expenses)' },
    { t: 'button', label: 'Add a line', style: 'secondary', icon: 'plus', open: 'toast:Line 2' },
    { t: 'kv', items: [ ['Subtotal', '£40.00'], ['VAT', '£8.00'], ['Total', '£48.00'] ] }
  ],
  footer: [ { label: 'Check it', style: 'primary', open: 'screen:accountingXeroMoneyOutCheck' } ]
});

BB.screen('accountingXeroMoneyOutCheck', {
  title: 'Money out, recorded in Xero',
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'Check it' },
    { t: 'note', tone: 'info', text: 'Record £48.00 out to Flour Direct Ltd on Business Current Account, 22 Dec 2026?' },
    { t: 'kv', items: [ ['Bank account', 'Business Current Account'], ['To', 'Flour Direct Ltd'], ['Date', '22 Dec 2026'] ] },
    { t: 'rows', items: [ { title: 'Caster sugar', sub: '310 Cost of Goods Sold · 20% (VAT on Expenses)', value: '£40.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£40.00'], ['VAT', '£8.00'], ['Total', '£48.00'] ] }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Record it', style: 'primary', open: 'toast:I\'ve recorded it in your Xero.' }
  ]
});

BB.screen('accountingXeroMoneyIn', {
  title: 'Money in, recorded in Xero',
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'On Business Current Account' },
    { t: 'field', label: 'Who it came from', placeholder: 'Search or type a name', value: 'Oak & Co', hint: 'A customer, or anyone who paid you' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a receipt number' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Description', placeholder: 'Like Printer ink, or Payment for the stall', value: 'Payment for the stall' },
    { t: 'field', label: 'Amount before VAT', kind: 'money', placeholder: '0.00', value: '100.00' },
    { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', value: '200 Sales' },
    { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', value: '20% (Output) VAT on Income' },
    { t: 'button', label: 'Add a line', style: 'secondary', icon: 'plus', open: 'toast:Line 2' },
    { t: 'kv', items: [ ['Subtotal', '£100.00'], ['VAT', '£20.00'], ['Total', '£120.00'] ] }
  ],
  footer: [ { label: 'Check it', style: 'primary', open: 'screen:accountingXeroMoneyInCheck' } ]
});

BB.screen('accountingXeroMoneyInCheck', {
  title: 'Money in, recorded in Xero',
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'Check it' },
    { t: 'note', tone: 'info', text: 'Record £120.00 in from Oak & Co on Business Current Account, 22 Dec 2026?' },
    { t: 'kv', items: [ ['Bank account', 'Business Current Account'], ['From', 'Oak & Co'], ['Date', '22 Dec 2026'] ] },
    { t: 'rows', items: [ { title: 'Payment for the stall', sub: '200 Sales · 20% (Output) VAT on Income', value: '£100.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£100.00'], ['VAT', '£20.00'], ['Total', '£120.00'] ] }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Record it', style: 'primary', open: 'toast:I\'ve recorded it in your Xero.' }
  ]
});

/* ---- Contacts ---- */

BB.screen('accountingXeroContacts', {
  title: 'Contacts',
  actions: [ { icon: 'plus', label: 'Add contact', open: 'screen:accountingXeroAddContact' } ],
  body: [
    { t: 'text', text: 'Everyone in your Xero you sell to or buy from. Add someone new, or open a contact to change their details.' },
    { t: 'segmented', items: ['Customers', 'Suppliers', 'All'], sel: 2 },
    { t: 'search', placeholder: 'Search name or email' },
    { t: 'rows', items: [
      { avatar: 'PH', title: 'Patel Homes', sub: 'accounts@patelhomes.co.uk', value: 'Owed to you £420.00', badge: { label: 'Overdue £420.00', tone: 'danger' }, chevron: true, open: 'sheet:accountingXeroContact' },
      { avatar: 'GL', title: 'Green Leaf Cafe', sub: 'hello@greenleafcafe.co.uk', value: 'Owed to you £180.00', chevron: true, open: 'sheet:accountingXeroContactLinked' },
      { avatar: 'OC', title: 'Oak & Co', sub: 'finance@oakandco.co.uk', value: 'Owed to you £660.00', chevron: true, open: 'sheet:accountingXeroContact' },
      { avatar: 'FD', title: 'Flour Direct Ltd', sub: 'orders@flourdirect.co.uk · You owe £310.00', chevron: true, open: 'sheet:accountingXeroContact' },
      { avatar: 'OS', title: 'Oven Care Services', sub: 'You owe £150.00', chevron: true, open: 'sheet:accountingXeroContact' }
    ] },
    { t: 'text', muted: true, text: 'Nothing matches that. Try fewer words.' }
  ]
});

BB.sheet('accountingXeroContact', {
  title: 'Patel Homes',
  full: true,
  body: [
    { t: 'button', label: 'Edit', style: 'secondary', icon: 'pencil', open: 'close+screen:accountingXeroEditContact' },
    { t: 'kv', items: [
      ['Type', 'Customer'],
      ['Email', 'accounts@patelhomes.co.uk'],
      ['Phone', '020 7946 0321'],
      ['Address', '14 Mill Lane, London, N1 7AB, United Kingdom'],
      ['VAT number', 'GB 123 4567 89']
    ] },
    { t: 'stats', items: [
      { label: 'Owed to you', value: '£420.00' },
      { label: 'You owe', value: '£0.00' },
      { label: 'Overdue', value: '£420.00', tone: 'danger' }
    ] },
    { t: 'section', title: 'Open invoices and bills' },
    { t: 'rows', items: [
      { title: 'INV-0001', sub: '9 days overdue', badge: { label: 'Overdue', tone: 'danger' }, value: '£420.00', open: 'toast:Opens Xero in the browser' }
    ] },
    { t: 'button', label: 'Open in Xero', style: 'primary', icon: 'arrow-up-right', open: 'toast:Opens Xero in the browser' }
  ]
});

BB.sheet('accountingXeroContactLinked', {
  title: 'Green Leaf Cafe',
  full: true,
  body: [
    { t: 'note', tone: 'info', text: 'This is Green Leaf Cafe in your Customers. Change them there.' },
    { t: 'kv', items: [
      ['Type', 'Customer'],
      ['Email', 'hello@greenleafcafe.co.uk']
    ] },
    { t: 'stats', items: [
      { label: 'Owed to you', value: '£180.00' },
      { label: 'You owe', value: '£0.00' },
      { label: 'Overdue', value: '£0.00' }
    ] },
    { t: 'section', title: 'Open invoices and bills' },
    { t: 'rows', items: [
      { title: 'INV-0002', sub: 'due 31 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, value: '£180.00', open: 'toast:Opens Xero in the browser' }
    ] },
    { t: 'button', label: 'Open in Xero', style: 'primary', icon: 'arrow-up-right', open: 'toast:Opens Xero in the browser' }
  ]
});

BB.screen('accountingXeroAddContact', {
  title: 'Add a contact to Xero',
  body: [
    { t: 'field', label: 'Name', value: 'Sunrise Weddings' },
    { t: 'field', label: 'Customer or supplier', kind: 'select', value: 'Customer' },
    { t: 'text', muted: true, text: 'Xero decides this itself from the invoices and bills you raise, so a new contact shows as just a contact until then.' },
    { t: 'field', label: 'Email', kind: 'email', value: 'bookings@sunriseweddings.co.uk' },
    { t: 'field', label: 'Phone', kind: 'phone' },
    { t: 'field', label: 'VAT number' },
    { t: 'section', title: 'Address' },
    { t: 'field', label: 'Address line 1' },
    { t: 'field', label: 'Address line 2' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'Postcode' },
    { t: 'field', label: 'Country', value: 'United Kingdom' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the details', style: 'primary', open: 'screen:accountingXeroAddContactCheck' }
  ]
});

BB.screen('accountingXeroAddContactCheck', {
  title: 'Add a contact to Xero',
  body: [
    { t: 'note', tone: 'info', text: 'This is what I\'ll add to your Xero. Nothing goes until you tap Add to Xero.' },
    { t: 'rows', items: [
      { title: 'Name', sub: 'New', value: 'Sunrise Weddings' },
      { title: 'Type', sub: 'New', value: 'Customer' },
      { title: 'Email', sub: 'New', value: 'bookings@sunriseweddings.co.uk' },
      { title: 'Address', sub: 'New', value: 'London, United Kingdom' }
    ] },
    { t: 'text', muted: true, text: 'Xero shows them as a customer once you raise the first invoice for them.' }
  ],
  footer: [
    { label: 'Change the details', style: 'quiet', open: 'back' },
    { label: 'Add to Xero', style: 'primary', open: 'toast:I\'ve added Sunrise Weddings to your Xero.' }
  ]
});

BB.screen('accountingXeroEditContact', {
  title: 'Edit Patel Homes',
  body: [
    { t: 'field', label: 'Name', value: 'Patel Homes' },
    { t: 'field', label: 'Customer or supplier', kind: 'select', value: 'Customer' },
    { t: 'text', muted: true, text: 'Xero decides this itself from the invoices and bills you raise, so a new contact shows as just a contact until then.' },
    { t: 'field', label: 'Email', kind: 'email', value: 'accounts@patelhomes.co.uk' },
    { t: 'field', label: 'Phone', kind: 'phone', value: '020 7946 0321' },
    { t: 'field', label: 'VAT number', value: 'GB 123 4567 89' },
    { t: 'section', title: 'Address' },
    { t: 'field', label: 'Address line 1', value: '14 Mill Lane' },
    { t: 'field', label: 'Address line 2' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'Postcode', value: 'N1 7AB' },
    { t: 'field', label: 'Country', value: 'United Kingdom' },
    { t: 'text', muted: true, text: 'Nothing has changed yet. Change a detail, then check it.' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the details', style: 'primary', open: 'screen:accountingXeroEditContactCheck' }
  ]
});

BB.screen('accountingXeroEditContactCheck', {
  title: 'Edit Patel Homes',
  body: [
    { t: 'note', tone: 'info', text: 'This is what I\'ll change in your Xero. Nothing changes until you tap Save changes.' },
    { t: 'rows', items: [
      { title: 'Email', sub: 'Was accounts@patelhomes.co.uk', value: 'finance@patelhomes.co.uk' }
    ] }
  ],
  footer: [
    { label: 'Change the details', style: 'quiet', open: 'back' },
    { label: 'Save changes', style: 'primary', open: 'toast:I\'ve updated Patel Homes in your Xero.' }
  ]
});

/* ---- Reports ---- */

BB.screen('accountingXeroReports', {
  title: 'Reports',
  body: [
    { t: 'chips', items: ['Profit and loss', 'Balance sheet', 'Who owes you', 'What you owe'], sel: 0 },
    { t: 'text', muted: true, text: 'VAT returns and payroll stay in Xero.' },
    { t: 'chips', items: ['This month', 'Last month', 'This quarter', 'This year', 'Choose dates'], sel: 0 },
    { t: 'text', text: '1 Dec 2026 – 31 Dec 2026' },
    { t: 'field', label: 'Compare with', kind: 'select', value: 'No comparison' },
    { t: 'buttons', items: [
      { label: 'Update', style: 'primary', open: 'toast:Update' },
      { label: 'Download PDF', style: 'quiet', icon: 'download', open: 'sheet:accountingXeroReportDownload' }
    ] },
    { t: 'card', title: 'Profit and loss', rows: [
      { title: 'Sales', value: '£3,960.00' },
      { title: 'Total income', value: '£3,960.00' },
      { title: 'Cost of goods sold', value: '£1,710.00' },
      { title: 'Gross profit', value: '£2,250.00' },
      { title: 'Rent', value: '£850.00' },
      { title: 'Telephone and internet', value: '£45.00' },
      { title: 'Bank fees', value: '£15.00' },
      { title: 'Total operating expenses', value: '£910.00' },
      { title: 'Net profit', value: '£1,340.00' }
    ] },
    { t: 'text', muted: true, text: 'From Xero at 09:42 on 22 December 2026' },
    { t: 'text', muted: true, text: 'Nothing to report for these dates.' }
  ]
});

BB.sheet('accountingXeroReportDownload', {
  title: 'Download PDF',
  body: [
    { t: 'rows', items: [
      { icon: 'download', title: 'Download PDF', open: 'close+toast:Profit and loss.pdf' },
      { icon: 'download', title: 'Download CSV', open: 'close+toast:Profit and loss.csv' }
    ] }
  ]
});

/* ---- Settings (a page of its own on a phone) ---- */

BB.screen('accountingXeroSettings', {
  title: 'Settings',
  body: [
    { t: 'card', icon: 'book-open', title: 'Xero organisation', text: 'Connected to Bright Bakes Ltd',
      buttons: [
        { label: 'Change organisation', style: 'secondary', open: 'sheet:accountingXeroPickOrg' },
        { label: 'Disconnect', style: 'secondary', open: 'dialog:accountingXeroDisconnect' }
      ] },
    { t: 'section', title: 'Accounts and tax' },
    { t: 'text', text: 'Where your invoices land in Xero, and how your VAT matches Xero’s.' },
    { t: 'button', label: 'Reload from Xero', style: 'quiet', icon: 'refresh-cw', open: 'toast:Reading your Xero' },
    { t: 'field', label: 'Sales account in Xero', kind: 'select', value: '200 Sales' },
    { t: 'field', label: 'Invoice theme', kind: 'select', value: 'Xero’s default' },
    { t: 'field', label: 'Put this in front of your invoice numbers (optional)', placeholder: 'For example CB-', value: 'CB-', hint: 'Use one if Xero already has invoice numbers like INV-0001.' },
    { t: 'text', muted: true, text: 'VAT in Xero' },
    { t: 'field', label: 'Standard rate, 20%', kind: 'select', value: '20% (VAT on Income) (OUTPUT2)' },
    { t: 'field', label: 'Reduced rate, 5%', kind: 'select', value: '5% (VAT on Income) (RROUTPUT)' },
    { t: 'field', label: 'Zero rate, 0%', kind: 'select', value: 'Zero Rated Income (ZERORATEDOUTPUT)' },
    { t: 'field', label: 'Exempt', kind: 'select', value: 'Exempt Income (EXEMPTOUTPUT)' },
    { t: 'field', label: 'Outside the scope of VAT', kind: 'select', placeholder: 'Choose a tax rate' },
    { t: 'button', label: 'Save changes', style: 'primary', open: 'toast:Saved. Invoices go to Xero this way from now on.' },
    { t: 'text', muted: true, text: 'Last checked against Xero at 09:40.' },
    { t: 'rows', items: [
      { icon: 'send', title: 'Send invoices to Xero', sub: 'On. Each invoice you send now goes to Xero as well, and a payment recorded there marks it paid here.', toggle: true, on: true, open: 'dialog:accountingXeroSendingOff' }
    ] },
    { t: 'section', title: 'Sync health' },
    { t: 'text', text: 'Invoices in Xero, and anything that needs you.' },
    { t: 'stats', items: [
      { label: 'In Xero', value: '5' },
      { label: 'On the way', value: '0' },
      { label: 'Failed', value: '1', tone: 'danger' },
      { label: 'Mismatch', value: '0' }
    ] },
    { t: 'card', title: 'Invoice INV-0006', badge: { label: 'Refused', tone: 'danger' },
      text: 'Sending it to Xero\nThe contact Sunrise Weddings is archived in Xero.\nTried 3 times, last at 21 Dec 2026, 18:05',
      buttons: [ { label: 'Try again', style: 'secondary', open: 'toast:Trying again now.' } ] },
    { t: 'section', title: 'Xero activity' },
    { t: 'text', text: 'Everything done to your Xero from BossBuddy.' },
    { t: 'rows', items: [
      { icon: 'history', title: 'Sent invoice INV-0005 to Xero', sub: '20 December 2026, 14:05 · Rajesh Kumar' },
      { icon: 'history', title: 'Saved accounts and tax', sub: '18 December 2026, 11:20 · Rajesh Kumar' },
      { icon: 'history', title: 'Turned on sending to Xero', sub: '18 December 2026, 11:21 · Rajesh Kumar' },
      { icon: 'history', title: 'Connected Bright Bakes Ltd', sub: '18 December 2026, 11:02 · Rajesh Kumar' }
    ] }
  ]
});

BB.screen('accountingXeroNotConnected', {
  title: 'Settings',
  body: [
    { t: 'card', icon: 'book-open', title: 'Xero organisation', text: 'Not connected',
      buttons: [ { label: 'Connect Xero', style: 'primary', open: 'toast:Opens Xero in the browser' } ] },
    { t: 'text', text: 'Connect your Xero and each invoice you send here can go there too, with payments coming back. You choose what goes, and nothing is sent until you turn it on.' },
    { t: 'section', title: 'Xero activity' },
    { t: 'text', text: 'Everything done to your Xero from BossBuddy.' },
    { t: 'empty', icon: 'history', title: 'Xero activity', text: 'Nothing yet. Anything done to your Xero from here will show up in this list.' }
  ]
});

BB.sheet('accountingXeroConnect', {
  title: 'Connect Xero to see your books here',
  text: 'Your bank balances, invoices, bills and profit, all in one place. Connecting only lets me read.',
  body: [],
  actions: [ { label: 'Go to Settings', style: 'primary', open: 'close+screen:accountingXeroNotConnected' } ]
});

BB.sheet('accountingXeroPickOrg', {
  title: 'Which Xero organisation should I use?',
  text: 'Your Xero sign-in can see more than one. Invoices go to the one you choose.',
  body: [
    { t: 'rows', items: [
      { icon: 'circle-dot', title: 'Bright Bakes Ltd' },
      { icon: 'circle', title: 'Bright Bakes Events Ltd', open: 'toast:Bright Bakes Events Ltd' }
    ] }
  ],
  actions: [
    { label: 'Use this organisation', style: 'primary', open: 'dialog:accountingXeroSwitchOrg' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.dialog('accountingXeroSwitchOrg', {
  title: 'Switch Xero organisation?',
  text: 'The 5 invoices already in Bright Bakes Ltd stay there and stop updating here. Your settings are cleared and sending turns off until you set it up for Bright Bakes Events Ltd.',
  actions: [
    { label: 'Cancel', open: 'close' },
    { label: 'Switch organisation', style: 'danger', open: 'close+toast:Bright Bakes Events Ltd' }
  ]
});

BB.dialog('accountingXeroDisconnect', {
  title: 'Disconnect Xero?',
  text: 'Invoices already in Xero stop updating here, and you record their payments here again. Your settings are kept, so reconnecting the same organisation picks up where it left off.',
  actions: [
    { label: 'Keep it', open: 'close' },
    { label: 'Disconnect', style: 'danger', open: 'close+screen:accountingXeroNotConnected' }
  ]
});

BB.dialog('accountingXeroSendingOff', {
  title: 'Turn off sending to Xero?',
  text: 'Invoices you send from now on stay here and do not go to Xero. Invoices already in Xero are not changed.',
  actions: [
    { label: 'Keep it on', open: 'close' },
    { label: 'Turn off', style: 'danger', open: 'close' }
  ]
});

BB.dialog('accountingXeroSendingOn', {
  title: 'Turn on sending to Xero?',
  text: 'Each invoice you send from now on is copied to Xero, and a payment recorded there marks it paid here. Invoices you have already sent are not sent.',
  actions: [
    { label: 'Keep it off', open: 'close' },
    { label: 'Turn on', style: 'primary', open: 'close' }
  ]
});


/* ---- zoho.js ---- */
BB.screen('accountingZohoBooks', {
  title: 'Zoho Books',
  actions: [ { icon: 'plus', label: 'New invoice', open: 'screen:accountingZohoBooksNewInvoice' } ],
  tabs: [
    { label: 'Overview', body: [
      { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
      { t: 'note', icon: 'clock', tone: 'info', text: 'Last updated 4 min ago', action: { label: 'Refresh', open: 'toast:Refreshing from Zoho Books…' } },
      { t: 'stats', items: [
        { label: 'Cash in bank', value: '₹248,350.00', sub: '2 accounts' },
        { label: 'Owed to you', value: '₹1,620.00', sub: '₹420.00 overdue · 3 invoices' },
        { label: 'Bills to pay', value: '₹38,400.00', sub: '1 overdue · 2 this week' },
        { label: 'Net profit', value: '₹64,200.00', sub: 'December to date · +₹8,150.00 on November', tone: 'success' }
      ] },
      { t: 'section', title: 'Bank accounts' },
      { t: 'rows', items: [
        { icon: 'landmark', title: 'HDFC Current', sub: 'Ending 4821 · In ₹92,400.00 · Out ₹41,250.00 this month', value: '₹231,900.00', badge: { label: '3 to match', tone: 'warning' }, chevron: true, open: 'screen:accountingZohoBooksBank' },
        { icon: 'landmark', title: 'Petty cash', sub: 'Ending 0001 · No money in or out this month', value: '₹16,450.00', badge: { label: 'All matched', tone: 'success' } }
      ] },
      { t: 'section', title: 'Invoices owed to you' },
      { t: 'stats', items: [
        { label: 'Draft', value: '1', sub: '₹750.00' },
        { label: 'Awaiting payment', value: '2', sub: '₹1,200.00' },
        { label: 'Overdue', value: '1', sub: '₹420.00', tone: 'danger' }
      ] },
      { t: 'text', muted: true, text: 'How late the money is' },
      { t: 'kv', items: [ ['Current', '₹1,200.00'], ['1-30 days', '₹420.00'], ['31-60 days', '₹0.00'], ['61-90 days', '₹0.00'], ['Over 90 days', '₹0.00'] ] },
      { t: 'rows', title: 'Most overdue customers', items: [
        { title: 'Patel Homes', sub: '9 days late', value: '₹420.00', chevron: true, open: 'screen:accountingZohoBooksContact' }
      ] },
      { t: 'section', title: 'Bills to pay' },
      { t: 'stats', items: [
        { label: 'Awaiting payment', value: '3', sub: '₹38,400.00' },
        { label: 'Due this week', value: '2', sub: '₹22,000.00', tone: 'warning' },
        { label: 'Overdue', value: '1', sub: '₹6,400.00', tone: 'danger' }
      ] },
      { t: 'text', muted: true, text: 'How late the money is' },
      { t: 'kv', items: [ ['Current', '₹32,000.00'], ['1-30 days', '₹6,400.00'], ['31-60 days', '₹0.00'], ['61-90 days', '₹0.00'], ['Over 90 days', '₹0.00'] ] },
      { t: 'rows', title: 'Most overdue suppliers', items: [
        { title: 'Mumbai Flour Mills', sub: '5 days late', value: '₹6,400.00', chevron: true, open: 'screen:accountingZohoBooksContactSupplier' }
      ] },
      { t: 'section', title: 'Money in and out' },
      { t: 'text', muted: true, text: 'Last 6 months · from Zoho Books · this month so far' },
      { t: 'chart', kind: 'bars', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [61, 74, 70, 88, 95, 92], caption: 'Money in and out, by month' },
      { t: 'section', title: 'Profit or loss' },
      { t: 'stats', items: [
        { label: 'This month', value: '₹64,200.00', tone: 'success' },
        { label: 'Last month', value: '₹56,050.00' },
        { label: 'This year', value: '₹412,800.00' }
      ] },
      { t: 'chart', kind: 'bars', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [48, 52, 50, 61, 56, 64], caption: 'Income and expenses, by month' },
      { t: 'section', title: 'Profit this month' },
      { t: 'kv', items: [ ['Income', '₹118,600.00'], ['Expenses', '₹54,400.00'], ['Net profit', '₹64,200.00'] ] },
      { t: 'text', muted: true, text: 'Margin 54% · last month 51%' },
      { t: 'section', title: 'Accounts to watch', action: { label: 'Choose accounts', open: 'sheet:accountingZohoBooksWatchPick' } },
      { t: 'rows', items: [
        { title: 'Sales', sub: 'Income · Last month ₹112,300.00', value: '₹118,600.00' },
        { title: 'Ingredients', sub: 'Expense · Last month ₹21,900.00', value: '₹24,750.00' },
        { title: 'HDFC Current', sub: 'Bank · Last month ₹198,400.00', value: '₹231,900.00' }
      ] }
    ] },
    { label: 'Invoices', body: [
      { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
      { t: 'intro', text: 'Every invoice in your Zoho Books, with its GST and e-invoice. Open one to see it in full.' },
      { t: 'chips', items: ['All', 'Draft 1', 'Awaiting payment 2', 'Overdue 1', 'Paid 6'], sel: 0 },
      { t: 'search', placeholder: 'Search number, reference or name' },
      { t: 'rows', items: [
        { icon: 'file-text', title: 'INV-0001', sub: 'Patel Homes · Still due ₹420.00 · 9 days overdue', badge: { label: 'Overdue', tone: 'danger' }, chevron: true, open: 'screen:accountingZohoBooksInvoice' },
        { icon: 'file-text', title: 'INV-0002', sub: 'Green Leaf Cafe · Still due ₹1,200.00 · due 30 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, chevron: true, open: 'screen:accountingZohoBooksInvoice' },
        { icon: 'file-text', title: 'INV-0003', sub: 'Oak & Co · Still due ₹750.00 · due 5 Jan 2027', badge: { label: 'Draft' }, chevron: true, open: 'screen:accountingZohoBooksInvoiceDraft' },
        { icon: 'file-text', title: 'INV-0000', sub: 'Green Leaf Cafe · Still due ₹0.00', badge: { label: 'Paid', tone: 'success' }, chevron: true, open: 'screen:accountingZohoBooksInvoice' }
      ] },
      { t: 'buttons', items: [ { label: 'Previous', style: 'secondary', open: 'toast:Page 1' }, { label: 'Next', style: 'secondary', open: 'toast:Page 2' } ] },
      { t: 'text', muted: true, text: 'Page 1' }
    ] },
    { label: 'Bills', body: [
      { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
      { t: 'intro', text: 'Every bill from your suppliers in Zoho Books, and when each is due. Open one to see it in full.' },
      { t: 'chips', items: ['All', 'Draft 0', 'Awaiting payment 3', 'Overdue 1', 'Paid 9'], sel: 0 },
      { t: 'search', placeholder: 'Search number, reference or name' },
      { t: 'rows', items: [
        { icon: 'file-text', title: 'MFM-2291', sub: 'Mumbai Flour Mills · Still due ₹6,400.00 · 5 days overdue', badge: { label: 'Overdue', tone: 'danger' }, chevron: true, open: 'screen:accountingZohoBooksBill' },
        { icon: 'file-text', title: 'PK-118', sub: 'Pack & Ship Co · Still due ₹12,000.00 · due 24 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, chevron: true, open: 'screen:accountingZohoBooksBill' },
        { icon: 'file-text', title: 'DD-0412', sub: 'Dairy Direct · Still due ₹10,000.00 · due 26 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, chevron: true, open: 'screen:accountingZohoBooksBill' }
      ] },
      { t: 'text', muted: true, text: 'No draft bills.' },
      { t: 'buttons', items: [ { label: 'Previous', style: 'secondary', open: 'toast:Page 1' }, { label: 'Next', style: 'secondary', open: 'toast:Page 2' } ] }
    ] },
    { label: 'Bank accounts', body: [
      { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
      { t: 'intro', text: 'Your bank accounts in Zoho Books. Match each line to an invoice or bill, or say what it was.' },
      { t: 'section', title: 'Your accounts' },
      { t: 'card', icon: 'landmark', title: 'HDFC Current', text: 'Bank account · ••4821', value: '₹231,900.00',
        rows: [ { title: 'In this month', value: '₹92,400.00' }, { title: 'Out this month', value: '₹41,250.00' } ],
        badge: { label: '3 to match', tone: 'warning' }, open: 'toast:Lines in HDFC Current' },
      { t: 'card', icon: 'landmark', title: 'Petty cash', text: 'Cash', value: '₹16,450.00',
        rows: [ { title: 'In this month', value: '₹0.00' }, { title: 'Out this month', value: '₹0.00' } ],
        badge: { label: 'All matched', tone: 'success' }, open: 'toast:Lines in Petty cash' },
      { t: 'section', title: 'Lines in HDFC Current' },
      { t: 'chips', items: ['To match', 'Matched', 'All'], sel: 0 },
      { t: 'rows', items: [
        { title: 'NEFT PATEL HOMES', sub: '21 Dec 2026 · Money in ₹420.00 · Match or categorise', badge: { label: 'To match', tone: 'warning' }, chevron: true, open: 'screen:accountingZohoBooksBankLine' },
        { title: 'UPI GREEN LEAF CAFE', sub: '20 Dec 2026 · Money in ₹1,200.00 · Match or categorise', badge: { label: 'To match', tone: 'warning' }, chevron: true, open: 'screen:accountingZohoBooksBankLine' },
        { title: 'NEFT MUMBAI FLOUR MILLS', sub: '19 Dec 2026 · Money out ₹6,400.00 · Match or categorise', badge: { label: 'To match', tone: 'warning' }, chevron: true, open: 'screen:accountingZohoBooksBankLineOut' }
      ] },
      { t: 'buttons', items: [ { label: 'Previous', style: 'secondary', open: 'toast:Page 1' }, { label: 'Next', style: 'secondary', open: 'toast:Page 2' } ] }
    ] },
    { label: 'Contacts', body: [
      { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
      { t: 'intro', text: 'Everyone in your Zoho Books you sell to or buy from, with their GST details. Open a contact to see what is still open with them.' },
      { t: 'button', label: 'Add contact', style: 'secondary', icon: 'plus', open: 'screen:accountingZohoBooksContactAdd' },
      { t: 'segmented', items: ['Customers', 'Suppliers', 'All'], sel: 0 },
      { t: 'search', placeholder: 'Search name, company, email or GSTIN' },
      { t: 'card', title: 'Patel Homes', text: 'accounts@patelhomes.in\nGSTIN 27AAKCP4821L1Z5', rows: [ { title: 'They owe', value: '₹420.00' }, { title: 'You owe', value: '₹0.00' } ], open: 'screen:accountingZohoBooksContact' },
      { t: 'card', title: 'Green Leaf Cafe', text: 'hello@greenleafcafe.in\nGSTIN Open to see', rows: [ { title: 'They owe', value: '₹1,200.00' }, { title: 'You owe', value: '₹0.00' } ], open: 'screen:accountingZohoBooksContact' },
      { t: 'card', title: 'Oak & Co', text: 'GSTIN None', rows: [ { title: 'They owe', value: '₹0.00' }, { title: 'You owe', value: '₹0.00' } ], open: 'screen:accountingZohoBooksContact' },
      { t: 'buttons', items: [ { label: 'Previous', style: 'secondary', open: 'toast:Page 1' }, { label: 'Next', style: 'secondary', open: 'toast:Page 2' } ] }
    ] },
    { label: 'Reports', body: [
      { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
      { t: 'chips', items: ['Profit and loss', 'Balance sheet', 'Who owes you', 'What you owe', 'GST summary', 'TDS receivable'], sel: 0 },
      { t: 'section', title: 'Profit and loss' },
      { t: 'text', muted: true, text: '1 Dec 2026 to 22 Dec 2026' },
      { t: 'buttons', items: [
        { label: 'Download CSV', style: 'secondary', icon: 'download', open: 'toast:Profit-and-loss.csv downloaded' },
        { label: 'Download PDF', style: 'secondary', icon: 'download', open: 'toast:Profit-and-loss.pdf downloaded' }
      ] },
      { t: 'field', label: 'Period', kind: 'select', value: 'This month', open: 'sheet:accountingZohoBooksReportPeriod' },
      { t: 'checks', items: [ { title: 'Compare with the previous period', on: false } ] },
      { t: 'button', label: 'Update', style: 'secondary', open: 'toast:Reading your Zoho Books' },
      { t: 'kv', items: [
        ['Operating income', ''],
        ['Sales', '₹118,600.00'],
        ['Total operating income', '₹118,600.00'],
        ['Cost of goods sold', ''],
        ['Ingredients', '₹24,750.00'],
        ['Packaging', '₹8,200.00'],
        ['Operating expenses', ''],
        ['Rent', '₹15,000.00'],
        ['Utilities', '₹6,450.00'],
        ['Net profit', '₹64,200.00']
      ] },
      { t: 'text', muted: true, text: 'From Zoho Books at 10:42 on 22 Dec 2026' }
    ] },
    { label: 'Settings', body: [
      { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
      { t: 'card', icon: 'book-open', title: 'Zoho Books connection',
        rows: [
          { title: 'Organisation', value: 'Bright Bakes Ltd' },
          { title: 'Data centre', value: 'India (books.zoho.in)' },
          { title: 'Zoho plan', value: 'Standard · 2,000 requests a day' },
          { title: 'Connected by', value: 'Rajesh Kumar' }
        ],
        buttons: [
          { label: 'Change organisation', style: 'secondary', open: 'screen:accountingZohoBooksChangeOrg' },
          { label: 'Disconnect', style: 'secondary', open: 'sheet:accountingZohoBooksDisconnect' }
        ] },
      { t: 'section', title: 'GST, SAC and accounts', action: { label: 'Refresh from Zoho', open: 'toast:Reading your Zoho Books' } },
      { t: 'text', text: 'How invoices from BossBuddy are written in Zoho Books. Saving checks each choice against Zoho.' },
      { t: 'note', tone: 'success', icon: 'circle-check', text: 'Invoices you send go to Zoho Books too. Sending began on 3 Dec 2026.' },
      { t: 'text', muted: true, text: 'Last checked against Zoho at 22 Dec 2026, 10:40.' },
      { t: 'field', label: 'Where the money from your invoices is recorded', kind: 'select', value: 'Sales', hint: 'Zoho calls this your income account. Sales is the usual one.', open: 'sheet:accountingZohoBooksPickIncome' },
      { t: 'field', label: 'Where tax your customers deduct at source is recorded (optional)', kind: 'select', value: 'TDS Receivable', hint: 'Zoho calls this your TDS receivable account. Leave it empty if no customer takes TDS off what they pay you.', open: 'sheet:accountingZohoBooksPickTds' },
      { t: 'field', label: 'The GST you usually charge', kind: 'select', value: '18%', hint: 'Your default GST rate. Its two taxes below are the ones that must be filled in.', open: 'sheet:accountingZohoBooksPickRate' },
      { t: 'field', label: 'The state your GST is registered in', kind: 'select', value: 'Maharashtra', hint: 'Your GST state. I\'ve taken it from your GSTIN, and it decides which tax each sale carries.', open: 'sheet:accountingZohoBooksPickState' },
      { t: 'field', label: 'Who you usually sell to', kind: 'select', value: 'Business, registered for GST', hint: 'Zoho calls this the GST treatment. A customer\'s own details still win on their invoice.', open: 'sheet:accountingZohoBooksPickTreatment' },
      { t: 'section', title: 'The Zoho tax for each GST rate' },
      { t: 'text', muted: true, text: 'A sale within your state carries CGST and SGST. A sale to another state carries IGST. Zoho calls these tax rates and tax groups.' },
      { t: 'rows', title: '0% GST', items: [
        { title: 'Within your state (CGST + SGST)', value: 'GST0 [0%]', chevron: true, open: 'sheet:accountingZohoBooksPickTax' },
        { title: 'To another state (IGST)', value: 'IGST0 [0%]', chevron: true, open: 'sheet:accountingZohoBooksPickTax' } ] },
      { t: 'rows', title: '5% GST', items: [
        { title: 'Within your state (CGST + SGST)', value: 'GST5 [5%]', chevron: true, open: 'sheet:accountingZohoBooksPickTax' },
        { title: 'To another state (IGST)', value: 'IGST5 [5%]', chevron: true, open: 'sheet:accountingZohoBooksPickTax' } ] },
      { t: 'rows', title: '12% GST', items: [
        { title: 'Within your state (CGST + SGST)', value: 'Not used', chevron: true, open: 'sheet:accountingZohoBooksPickTax' },
        { title: 'To another state (IGST)', value: 'Not used', chevron: true, open: 'sheet:accountingZohoBooksPickTax' } ] },
      { t: 'rows', title: '18% GST', items: [
        { title: 'Within your state (CGST + SGST)', value: 'GST18 [18%]', badge: { label: 'Needed', tone: 'info' }, chevron: true, open: 'sheet:accountingZohoBooksPickTax' },
        { title: 'To another state (IGST)', value: 'IGST18 [18%]', badge: { label: 'Needed', tone: 'info' }, chevron: true, open: 'sheet:accountingZohoBooksPickTax' } ] },
      { t: 'rows', title: '28% GST', items: [
        { title: 'Within your state (CGST + SGST)', value: 'Not used', chevron: true, open: 'sheet:accountingZohoBooksPickTax' },
        { title: 'To another state (IGST)', value: 'Not used', chevron: true, open: 'sheet:accountingZohoBooksPickTax' } ] },
      { t: 'rows', title: 'No GST (exempt)', items: [
        { title: 'Within your state (CGST + SGST)', value: 'Exempt', chevron: true, open: 'sheet:accountingZohoBooksPickTax' },
        { title: 'To another state (IGST)', value: 'Exempt', chevron: true, open: 'sheet:accountingZohoBooksPickTax' } ] },
      { t: 'rows', items: [ { title: 'Invoices are under reverse charge', sub: 'Your customer pays the GST to the government instead of you. Most businesses leave this off. Check with your accountant if you\'re unsure.', toggle: true, on: false } ] },
      { t: 'field', label: 'The code for what you sell (optional)', value: '1905', placeholder: 'For example 998314', hint: 'Your SAC code for a service, or HSN code for goods: 4 to 8 digits. It goes on any line that has no code of its own.' },
      { t: 'field', label: 'The Zoho item each line is written as (optional)', kind: 'select', value: 'None', hint: 'Leave it empty and each line keeps its own description.', open: 'sheet:accountingZohoBooksPickItem' },
      { t: 'button', label: 'Save changes', style: 'primary', open: 'toast:Saved. Invoices you send from now on go to Zoho Books this way.' },
      { t: 'section', title: 'Sync health', action: { label: 'More actions', open: 'sheet:accountingZohoBooksSyncMore' } },
      { t: 'kv', items: [
        ['Invoices sent', '6 in Zoho · 0 waiting · 1 need you'],
        ['Payments', 'Checked every 15 minutes, last at 22 Dec 2026, 10:30'],
        ['Requests today', '142 of 2,000'],
        ['Instant updates', 'Off']
      ] },
      { t: 'text', text: 'Payments show up within 15 minutes. Set up instant updates to see them in seconds.' },
      { t: 'section', title: 'Invoices that need you' },
      { t: 'card', icon: 'triangle-alert', tone: 'warning', title: 'Invoice INV-0004', text: 'Zoho said no · Tried 3 times, last at 21 Dec 2026, 16:05\nThe GST tax for 18% is not set in Zoho Books.', badge: { label: 'Zoho said no', tone: 'danger' },
        buttons: [ { label: 'Try again', style: 'secondary', open: 'toast:Sending it to Zoho Books again now.' } ] }
    ] }
  ]
});

BB.screen('accountingZohoBooksNotConnected', {
  title: 'Zoho Books',
  body: [
    { t: 'text', muted: true, text: 'Your Zoho Books organisation: invoices, bills, GST and bank accounts, here.' },
    { t: 'empty', icon: 'book-open', title: 'Connect Zoho Books to see your books here', text: 'Bank balances, invoices, bills, GST and reports from your Zoho organisation, without leaving BossBuddy.', button: { label: 'Connect Zoho Books', open: 'screen:accountingZohoBooksChooseOrg' } }
  ]
});

BB.screen('accountingZohoBooksReconnect', {
  title: 'Zoho Books',
  body: [
    { t: 'text', muted: true, text: 'Your Zoho Books organisation: invoices, bills, GST and bank accounts, here.' },
    { t: 'empty', icon: 'book-open', title: 'The Zoho Books sign-in stopped working', text: 'Nothing is lost. Reconnect with the same Zoho account and your settings are picked up again.', button: { label: 'Reconnect Zoho Books', open: 'toast:Opens Zoho in the browser' } }
  ]
});

BB.screen('accountingZohoBooksCountry', {
  title: 'Zoho Books',
  body: [
    { t: 'text', muted: true, text: 'Your Zoho Books organisation: invoices, bills, GST and bank accounts, here.' },
    { t: 'empty', icon: 'book-open', title: 'Your accounting app is in Apps', text: 'Zoho Books is what BossBuddy uses for companies in India. Where your company is based, BossBuddy works with a different app, and it\'s ready for you in Apps.', button: { label: 'Open Apps', open: 'screen:integration' } }
  ]
});

BB.screen('accountingZohoBooksChooseOrg', {
  title: 'Zoho Books',
  body: [
    { t: 'text', muted: true, text: 'Your Zoho Books organisation: invoices, bills, GST and bank accounts, here.' },
    { t: 'card', icon: 'book-open', title: 'Your Zoho login has 2 organisations', text: 'Choose the one to use. You can change it later in Settings.' },
    { t: 'button', label: 'Bright Bakes Ltd · Standard', style: 'secondary', open: 'screen:accountingZohoBooks' },
    { t: 'button', label: 'Bright Bakes Catering · Free', style: 'secondary', open: 'screen:accountingZohoBooks' }
  ]
});

BB.screen('accountingZohoBooksChangeOrg', {
  title: 'Zoho Books',
  body: [
    { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } },
    { t: 'card', icon: 'book-open', title: 'Your Zoho login has 2 organisations', text: 'Choose the one to use. You can change it later in Settings.' },
    { t: 'button', label: 'Bright Bakes Ltd · Standard', style: 'secondary', open: 'back' },
    { t: 'button', label: 'Bright Bakes Catering · Free', style: 'secondary', open: 'back' },
    { t: 'button', label: 'Keep the current one', style: 'quiet', open: 'back' }
  ]
});

BB.sheet('accountingZohoBooksDisconnect', {
  title: 'Disconnect Zoho Books?',
  text: 'Nothing goes to Zoho until you connect again. Your organisation and settings are kept.',
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+screen:accountingZohoBooksNotConnected' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('accountingZohoBooksWatchPick', {
  title: 'Accounts to watch',
  full: true,
  body: [
    { t: 'text', muted: true, text: '3 of 5 chosen.' },
    { t: 'checks', items: [
      { title: 'INCOME', sub: '' },
      { title: 'Sales', on: true },
      { title: 'Other income', on: false },
      { title: 'EXPENSES', sub: '' },
      { title: 'Ingredients', on: true },
      { title: 'Packaging', on: false },
      { title: 'Rent', on: false },
      { title: 'BANK', sub: '' },
      { title: 'HDFC Current', on: true },
      { title: 'Petty cash', on: false }
    ] }
  ],
  actions: [
    { label: 'Save accounts', style: 'primary', open: 'close+toast:Saved. I\'m watching 3 accounts for you.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('accountingZohoBooksInvoice', {
  title: 'INV-0001 · Patel Homes',
  body: [
    { t: 'text', text: 'Dated 13 Nov 2026, due 13 Dec 2026 · 9 days overdue' },
    { t: 'card', badge: { label: 'Overdue', tone: 'danger' }, title: 'INV-0001',
      buttons: [ { label: 'Email to customer', style: 'primary', open: 'screen:accountingZohoBooksEmail' }, { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingZohoBooksInvoiceMore' } ] },
    { t: 'card', text: 'This one came from your Invoicing. Change it there.' },
    { t: 'stats', items: [
      { label: 'Total', value: '₹420.00' },
      { label: 'Paid', value: '₹0.00' },
      { label: 'Still due', value: '₹420.00', tone: 'danger' }
    ] },
    { t: 'kv', items: [ ['Customer\'s GSTIN', '27AAKCP4821L1Z5'], ['Place of supply', 'Maharashtra (MH)'], ['Made in', 'BossBuddy'] ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [
      { title: 'Afternoon tea cakes, monthly', sub: '1 at ₹355.93 · HSN 1905 · GST18 at 18%', value: '₹355.93' }
    ] },
    { t: 'kv', items: [ ['Subtotal', '₹355.93'], ['CGST', '₹32.03'], ['SGST', '₹32.04'], ['Total', '₹420.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', muted: true, text: 'No payments yet.' },
    { t: 'section', title: 'e-Invoice' },
    { t: 'kv', items: [ ['e-Invoice', 'Not needed'] ] }
  ]
});

BB.sheet('accountingZohoBooksInvoiceMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Send reminder', chevron: true, open: 'close+screen:accountingZohoBooksReminder' },
      { title: 'Record payment', chevron: true, open: 'close+screen:accountingZohoBooksPayment' },
      { title: 'Void', danger: true, open: 'close+screen:accountingZohoBooksVoid' },
      { title: 'Download PDF', chevron: true, open: 'close+toast:INV-0001.pdf downloaded' },
      { title: 'Generate e-invoice', chevron: true, open: 'close+screen:accountingZohoBooksEInvoice' },
      { icon: 'arrow-up-right', title: 'Open in Zoho', open: 'close+toast:Opens Zoho Books in the browser' }
    ] }
  ]
});

BB.screen('accountingZohoBooksInvoiceDraft', {
  title: 'INV-0003 · Oak & Co',
  body: [
    { t: 'text', text: 'Dated 22 Dec 2026, due 5 Jan 2027' },
    { t: 'card', badge: { label: 'Draft' }, title: 'INV-0003',
      buttons: [ { label: 'Approve', style: 'primary', open: 'screen:accountingZohoBooksApprove' }, { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingZohoBooksDraftMore' } ] },
    { t: 'stats', items: [
      { label: 'Total', value: '₹750.00' },
      { label: 'Paid', value: '₹0.00' },
      { label: 'Still due', value: '₹750.00' }
    ] },
    { t: 'kv', items: [ ['Customer\'s GSTIN', 'None given'], ['Place of supply', 'Maharashtra (MH)'], ['Made in', 'Zoho Books'] ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Celebration cake, 2 kg', sub: '1 at ₹635.59 · HSN 1905 · GST18 at 18%', value: '₹635.59' } ] },
    { t: 'kv', items: [ ['Subtotal', '₹635.59'], ['CGST', '₹57.20'], ['SGST', '₹57.21'], ['Total', '₹750.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', muted: true, text: 'No payments yet.' }
  ]
});

BB.sheet('accountingZohoBooksDraftMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Void', danger: true, open: 'close+screen:accountingZohoBooksVoid' },
      { title: 'Download PDF', chevron: true, open: 'close+toast:INV-0003.pdf downloaded' },
      { icon: 'arrow-up-right', title: 'Open in Zoho', open: 'close+toast:Opens Zoho Books in the browser' }
    ] }
  ]
});

BB.screen('accountingZohoBooksBill', {
  title: 'MFM-2291 · Mumbai Flour Mills',
  body: [
    { t: 'text', text: 'Dated 7 Dec 2026, due 17 Dec 2026 · 5 days overdue' },
    { t: 'card', badge: { label: 'Overdue', tone: 'danger' }, title: 'MFM-2291',
      buttons: [ { label: 'Pay bill', style: 'primary', open: 'screen:accountingZohoBooksPayBill' }, { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'sheet:accountingZohoBooksBillMore' } ] },
    { t: 'stats', items: [
      { label: 'Total', value: '₹6,400.00' },
      { label: 'Paid', value: '₹0.00' },
      { label: 'Still due', value: '₹6,400.00', tone: 'danger' }
    ] },
    { t: 'kv', items: [ ['Supplier\'s GSTIN', '27AABCM7712K1Z3'], ['Place of supply', 'Maharashtra (MH)'] ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Maida flour, 50 kg', sub: '4 at ₹1,523.81 · HSN 1101 · GST5 at 5%', value: '₹6,095.24' } ] },
    { t: 'kv', items: [ ['Subtotal', '₹6,095.24'], ['CGST', '₹152.38'], ['SGST', '₹152.38'], ['Total', '₹6,400.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', muted: true, text: 'No payments yet.' }
  ]
});

BB.sheet('accountingZohoBooksBillMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Void', danger: true, open: 'close+screen:accountingZohoBooksVoidBill' },
      { icon: 'arrow-up-right', title: 'Open in Zoho', open: 'close+toast:Opens Zoho Books in the browser' }
    ] }
  ]
});

BB.screen('accountingZohoBooksApprove', {
  title: 'Approve',
  body: [
    { t: 'intro', text: 'Approve INV-0003? It becomes final in your Zoho Books, waiting for payment.' },
    { t: 'text', text: '₹750.00 for Oak & Co. It isn\'t emailed to anyone; you can send it next.' }
  ],
  footer: [
    { label: 'Not yet', style: 'quiet', open: 'back' },
    { label: 'Approve it', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksEmail', {
  title: 'Email to customer',
  body: [
    { t: 'intro', text: 'Email INV-0001 to accounts@patelhomes.in from your Zoho Books?' },
    { t: 'button', label: 'Check who it goes to again', style: 'secondary', open: 'toast:Checking who it goes to in Zoho Books' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Send it', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksReminder', {
  title: 'Send reminder',
  body: [
    { t: 'intro', text: 'Email a reminder about INV-0001 to accounts@patelhomes.in from your Zoho Books?' },
    { t: 'button', label: 'Check who it goes to again', style: 'secondary', open: 'toast:Checking who it goes to in Zoho Books' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Send it', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksPayment', {
  title: 'Record payment',
  body: [
    { t: 'intro', text: '₹420.00 is still due on INV-0001.' },
    { t: 'field', label: 'Amount received', kind: 'money', value: '420.00' },
    { t: 'field', label: 'TDS withheld (if any)', kind: 'money', placeholder: '0.00' },
    { t: 'text', muted: true, text: 'TDS is what your customer kept back for the tax office. It settles the invoice too, but it isn\'t cash.' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid into', kind: 'select', value: 'HDFC Current ••4821', open: 'sheet:accountingZohoBooksPickBankAccount' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s UTR' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the payment', style: 'primary', open: 'screen:accountingZohoBooksPaymentCheck' }
  ]
});

BB.sheet('accountingZohoBooksPickBankAccount', {
  title: 'Paid into',
  body: [
    { t: 'rows', items: [
      { title: 'Choose an account', open: 'close' },
      { title: 'HDFC Current ••4821', open: 'close' },
      { title: 'Petty cash', open: 'close' }
    ] }
  ]
});

BB.screen('accountingZohoBooksPaymentCheck', {
  title: 'Record payment',
  body: [
    { t: 'intro', text: 'Record ₹420.00 received on INV-0001? This notes it in Zoho Books; it moves no money.' },
    { t: 'text', text: 'Paid into HDFC Current ••4821 on 22 Dec 2026.' },
    { t: 'text', muted: true, text: 'Reference: UTR 3521 8890 4412.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Record payment', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksPayBill', {
  title: 'Pay bill',
  body: [
    { t: 'intro', text: '₹6,400.00 is still due on MFM-2291. Pay it from your bank as you usually do, then note it here.' },
    { t: 'field', label: 'Amount paid', kind: 'money', value: '6400.00' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid from', kind: 'select', value: 'HDFC Current ••4821', open: 'sheet:accountingZohoBooksPickBankAccount' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s UTR' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the payment', style: 'primary', open: 'screen:accountingZohoBooksPayBillCheck' }
  ]
});

BB.screen('accountingZohoBooksPayBillCheck', {
  title: 'Pay bill',
  body: [
    { t: 'intro', text: 'Record ₹6,400.00 paid to Mumbai Flour Mills on MFM-2291? This notes it in Zoho Books; it moves no money.' },
    { t: 'text', text: 'Paid from HDFC Current ••4821 on 22 Dec 2026.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Record payment', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksVoid', {
  title: 'Void',
  body: [
    { t: 'intro', text: 'Void INV-0001? It stays in your Zoho Books, marked void, so your numbering has no gaps. Its ₹420.00 no longer counts as owed.' },
    { t: 'field', label: 'Why', kind: 'area', placeholder: '', hint: 'A few words is plenty, like "Raised twice". It\'s kept with it in Zoho Books.' }
  ],
  footer: [
    { label: 'Keep it', style: 'quiet', open: 'back' },
    { label: 'Void it', style: 'danger', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksVoidBill', {
  title: 'Void',
  body: [
    { t: 'intro', text: 'Void MFM-2291? It stays in your Zoho Books, marked void, so your numbering has no gaps. Its ₹6,400.00 no longer counts as owed.' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s kept with it in Zoho Books.' }
  ],
  footer: [
    { label: 'Keep it', style: 'quiet', open: 'back' },
    { label: 'Void it', style: 'danger', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksEInvoice', {
  title: 'Generate e-invoice',
  body: [
    { t: 'intro', text: 'Generate the e-invoice for INV-0001? Zoho Books sends it to the government\'s e-invoice portal, which gives it an IRN.' },
    { t: 'note', tone: 'warning', icon: 'triangle-alert', text: 'Check Patel Homes\'s GSTIN and the lines first. Once generated, an e-invoice can only be cancelled within 24 hours.' }
  ],
  footer: [
    { label: 'Not yet', style: 'quiet', open: 'back' },
    { label: 'Generate it', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksDone', {
  title: 'Zoho Books',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Done in your Zoho Books.' },
    { t: 'button', label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }
  ],
  footer: [ { label: 'Done', style: 'primary', open: 'back' } ]
});

BB.screen('accountingZohoBooksNewInvoice', {
  title: 'New invoice',
  body: [
    { t: 'field', label: 'Customer', kind: 'select', value: 'Patel Homes', hint: 'GSTIN 27AAKCP4821L1Z5', open: 'sheet:accountingZohoBooksPickCustomer' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due', kind: 'date', value: '5 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like their order number' },
    { t: 'section', title: 'What it\'s for' },
    { t: 'text', muted: true, text: 'Amounts are before GST. Zoho Books adds CGST and SGST, or IGST.' },
    { t: 'text', muted: true, text: 'Line 1' },
    { t: 'field', label: 'Description', value: 'Afternoon tea cakes, monthly', placeholder: 'Like Website design, October' },
    { t: 'field', label: 'Quantity', value: '1' },
    { t: 'field', label: 'Rate', kind: 'money', value: '180.00', placeholder: '0.00' },
    { t: 'field', label: 'GST rate', kind: 'select', value: 'GST18 (18%)', open: 'sheet:accountingZohoBooksPickGstRate' },
    { t: 'field', label: 'SAC (or HSN)', value: '1905', placeholder: '998314' },
    { t: 'text', muted: true, text: 'Before GST ₹180.00' },
    { t: 'button', label: 'Remove', style: 'quiet', open: 'toast:Remove line 1' },
    { t: 'button', label: 'Add a line', style: 'secondary', icon: 'plus', open: 'toast:Add a line' },
    { t: 'kv', items: [ ['Total before GST', '₹180.00'] ] }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Save as draft', style: 'secondary', open: 'screen:accountingZohoBooksNewInvoiceDraft' },
    { label: 'Approve and email', style: 'primary', open: 'screen:accountingZohoBooksNewInvoiceSend' }
  ]
});

BB.sheet('accountingZohoBooksPickCustomer', {
  title: 'Customer',
  text: 'Everyone you bill in your Zoho Books.',
  body: [
    { t: 'rows', items: [
      { title: 'Choose a customer', open: 'close' },
      { title: 'Patel Homes', open: 'close' },
      { title: 'Green Leaf Cafe', open: 'close' },
      { title: 'Oak & Co', open: 'close' }
    ] }
  ]
});

BB.sheet('accountingZohoBooksPickGstRate', {
  title: 'GST rate',
  body: [
    { t: 'rows', items: [
      { title: 'No GST', open: 'close' },
      { title: 'GST5 (5%)', open: 'close' },
      { title: 'GST12 (12%)', open: 'close' },
      { title: 'GST18 (18%)', open: 'close' },
      { title: 'IGST18 (18%)', open: 'close' }
    ] }
  ]
});

BB.screen('accountingZohoBooksNewInvoiceSend', {
  title: 'New invoice',
  body: [
    { t: 'intro', text: 'Make this invoice for Patel Homes, approve it, and email it to accounts@patelhomes.in?' },
    { t: 'kv', items: [ ['Customer\'s GSTIN', '27AAKCP4821L1Z5'], ['Reference', 'None'], ['Date', '22 Dec 2026'], ['Due', '5 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at ₹180.00 · GST18 at 18% · SAC 1905', value: '₹180.00' } ] },
    { t: 'kv', items: [ ['Total before GST', '₹180.00'] ] },
    { t: 'text', muted: true, text: 'Zoho Books adds CGST and SGST, or IGST, on top.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Approve and email', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksNewInvoiceDraft', {
  title: 'New invoice',
  body: [
    { t: 'intro', text: 'Save this invoice for Patel Homes as a draft in your Zoho Books? Nobody is emailed.' },
    { t: 'kv', items: [ ['Customer\'s GSTIN', '27AAKCP4821L1Z5'], ['Reference', 'None'], ['Date', '22 Dec 2026'], ['Due', '5 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at ₹180.00 · GST18 at 18% · SAC 1905', value: '₹180.00' } ] },
    { t: 'kv', items: [ ['Total before GST', '₹180.00'] ] },
    { t: 'text', muted: true, text: 'Zoho Books adds CGST and SGST, or IGST, on top.' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Save as draft', style: 'primary', open: 'screen:accountingZohoBooksDone' }
  ]
});

BB.screen('accountingZohoBooksContact', {
  title: 'Patel Homes',
  body: [
    { t: 'kv', items: [
      ['Type', 'Customer'],
      ['Company', 'Patel Homes Pvt Ltd'],
      ['GST treatment', 'Registered business'],
      ['GSTIN', '27AAKCP4821L1Z5'],
      ['State', 'Maharashtra'],
      ['Email', 'accounts@patelhomes.in'],
      ['Phone', '+91 98200 41821'],
      ['Address', '14 Hill Road, Bandra West, Mumbai 400050']
    ] },
    { t: 'stats', items: [
      { label: 'They owe', value: '₹420.00' },
      { label: 'You owe', value: '₹0.00' }
    ] },
    { t: 'section', title: 'Open invoices' },
    { t: 'rows', items: [
      { title: 'INV-0001', sub: '9 days overdue', value: '₹420.00', chevron: true, open: 'screen:accountingZohoBooksInvoice' }
    ] },
    { t: 'button', label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }
  ]
});

BB.screen('accountingZohoBooksContactSupplier', {
  title: 'Mumbai Flour Mills',
  body: [
    { t: 'kv', items: [
      ['Type', 'Supplier'],
      ['GST treatment', 'Registered business'],
      ['GSTIN', '27AABCM7712K1Z3'],
      ['State', 'Maharashtra'],
      ['Email', 'billing@mumbaiflour.in']
    ] },
    { t: 'stats', items: [
      { label: 'They owe', value: '₹0.00' },
      { label: 'You owe', value: '₹6,400.00' }
    ] },
    { t: 'section', title: 'Open bills' },
    { t: 'rows', items: [
      { title: 'MFM-2291', sub: '5 days overdue', value: '₹6,400.00', chevron: true, open: 'screen:accountingZohoBooksBill' }
    ] },
    { t: 'button', label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }
  ]
});

BB.screen('accountingZohoBooksContactAdd', {
  title: 'Add a contact to Zoho Books',
  body: [
    { t: 'field', label: 'Name', value: 'Green Leaf Cafe' },
    { t: 'field', label: 'Customer or supplier', kind: 'select', value: 'Customer', open: 'sheet:accountingZohoBooksPickContactType' },
    { t: 'field', label: 'Email', kind: 'email', value: 'hello@greenleafcafe.in' },
    { t: 'field', label: 'Phone', kind: 'phone', value: '+91 98330 12077' },
    { t: 'field', label: 'GST treatment', kind: 'select', value: 'Registered business', hint: 'A registered business has a GSTIN. Pick Consumer for a person buying for themselves.', open: 'sheet:accountingZohoBooksPickContactTreatment' },
    { t: 'field', label: 'GSTIN', value: '27AAGCG5530M1Z8', hint: 'It\'s on any invoice they\'ve sent you. I\'ll fill in the state from it.' },
    { t: 'field', label: 'State', kind: 'select', value: 'Maharashtra', open: 'sheet:accountingZohoBooksPickContactState' },
    { t: 'section', title: 'Address' },
    { t: 'field', label: 'Street address', value: '22 Linking Road' },
    { t: 'field', label: 'City', value: 'Mumbai' },
    { t: 'field', label: 'PIN code', value: '400054' }
  ],
  footer: [
    { label: 'Cancel', style: 'quiet', open: 'back' },
    { label: 'Check the details', style: 'primary', open: 'screen:accountingZohoBooksContactAddCheck' }
  ]
});

BB.sheet('accountingZohoBooksPickContactType', {
  title: 'Customer or supplier',
  body: [ { t: 'rows', items: [ { title: 'Customer', open: 'close' }, { title: 'Supplier', open: 'close' } ] } ]
});

BB.sheet('accountingZohoBooksPickContactTreatment', {
  title: 'GST treatment',
  body: [ { t: 'rows', items: [
    { title: 'Registered business', open: 'close' },
    { title: 'Business not registered for GST', open: 'close' },
    { title: 'Consumer', open: 'close' },
    { title: 'Outside India', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksPickContactState', {
  title: 'State',
  full: true,
  body: [ { t: 'rows', items: [
    { title: 'Choose their state', open: 'close' },
    { title: 'Delhi', open: 'close' },
    { title: 'Gujarat', open: 'close' },
    { title: 'Karnataka', open: 'close' },
    { title: 'Kerala', open: 'close' },
    { title: 'Maharashtra', open: 'close' },
    { title: 'Tamil Nadu', open: 'close' },
    { title: 'Telangana', open: 'close' },
    { title: 'Uttar Pradesh', open: 'close' },
    { title: 'West Bengal', open: 'close' }
  ] } ]
});

BB.screen('accountingZohoBooksContactAddCheck', {
  title: 'Add a contact to Zoho Books',
  body: [
    { t: 'intro', text: 'This is what I\'ll add to your Zoho Books. Nothing goes until you tap Add to Zoho Books.' },
    { t: 'kv', items: [
      ['Name', 'Green Leaf Cafe'],
      ['Type', 'Customer'],
      ['Email', 'hello@greenleafcafe.in'],
      ['Phone', '+91 98330 12077'],
      ['GST treatment', 'Registered business'],
      ['GSTIN', '27AAGCG5530M1Z8'],
      ['State', 'Maharashtra'],
      ['Address', '22 Linking Road'],
      ['City', 'Mumbai'],
      ['PIN code', '400054']
    ] }
  ],
  footer: [
    { label: 'Change the details', style: 'quiet', open: 'back' },
    { label: 'Add to Zoho Books', style: 'primary', open: 'screen:accountingZohoBooksContactAdded' }
  ]
});

BB.screen('accountingZohoBooksContactAdded', {
  title: 'Add a contact to Zoho Books',
  body: [
    { t: 'note', tone: 'success', icon: 'check', text: 'I\'ve added Green Leaf Cafe to your Zoho Books.' },
    { t: 'button', label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }
  ],
  footer: [ { label: 'Done', style: 'primary', open: 'screen:accountingZohoBooks' } ]
});

BB.screen('accountingZohoBooksBank', {
  title: 'Zoho Books',
  body: [
    { t: 'intro', text: 'Your bank accounts in Zoho Books. Match each line to an invoice or bill, or say what it was.' },
    { t: 'section', title: 'Lines in HDFC Current' },
    { t: 'chips', items: ['To match', 'Matched', 'All'], sel: 0 },
    { t: 'rows', items: [
      { title: 'NEFT PATEL HOMES', sub: '21 Dec 2026 · Money in ₹420.00 · Match or categorise', badge: { label: 'To match', tone: 'warning' }, chevron: true, open: 'screen:accountingZohoBooksBankLine' },
      { title: 'UPI GREEN LEAF CAFE', sub: '20 Dec 2026 · Money in ₹1,200.00 · Match or categorise', badge: { label: 'To match', tone: 'warning' }, chevron: true, open: 'screen:accountingZohoBooksBankLine' },
      { title: 'NEFT MUMBAI FLOUR MILLS', sub: '19 Dec 2026 · Money out ₹6,400.00 · Match or categorise', badge: { label: 'To match', tone: 'warning' }, chevron: true, open: 'screen:accountingZohoBooksBankLineOut' }
    ] }
  ]
});

BB.screen('accountingZohoBooksBankLine', {
  title: 'Money in',
  tabs: [
    { label: 'Match', body: [
      { t: 'card', title: 'NEFT PATEL HOMES', text: '21 Dec 2026 · HDFC Current', value: 'Money in ₹420.00' },
      { t: 'section', title: 'What Zoho Books suggests' },
      { t: 'text', text: 'Tick the invoices this line pays, and how much goes to each.' },
      { t: 'card', title: 'INV-0001', text: 'Patel Homes · Still due ₹420.00', badge: { label: 'Best match', tone: 'brand' },
        rows: [ { title: 'Amount from this line', value: '420.00' }, { title: 'TDS withheld', value: '0.00' } ] },
      { t: 'card', title: 'INV-0002', text: 'Green Leaf Cafe · Still due ₹1,200.00' },
      { t: 'note', tone: 'success', icon: 'circle-check', text: 'They add up: ₹420.00 of ₹420.00.' },
      { t: 'text', muted: true, text: 'TDS isn\'t in the sum: your customer kept it back, so it never reached the bank.' },
      { t: 'field', label: 'A note for Zoho Books (optional)', placeholder: '' },
      { t: 'button', label: 'Match', style: 'primary', open: 'screen:accountingZohoBooksBankLineCheck' }
    ] },
    { label: 'Categorise', body: [
      { t: 'card', title: 'NEFT PATEL HOMES', text: '21 Dec 2026 · HDFC Current', value: 'Money in ₹420.00' },
      { t: 'section', title: 'What was it?' },
      { t: 'rows', items: [
        { icon: 'circle-dot', title: 'A customer payment' },
        { icon: 'circle', title: 'A transfer between my accounts' }
      ] },
      { t: 'field', label: 'Which customer paid you', kind: 'select', value: 'Patel Homes', open: 'sheet:accountingZohoBooksBankPickContact' },
      { t: 'field', label: 'A note for Zoho Books (optional)' },
      { t: 'button', label: 'Categorise', style: 'primary', open: 'screen:accountingZohoBooksBankLineCatCheck' }
    ] }
  ]
});

BB.screen('accountingZohoBooksBankLineOut', {
  title: 'Money out',
  tabs: [
    { label: 'Match', body: [
      { t: 'card', title: 'NEFT MUMBAI FLOUR MILLS', text: '19 Dec 2026 · HDFC Current', value: 'Money out ₹6,400.00' },
      { t: 'section', title: 'What Zoho Books suggests' },
      { t: 'text', text: 'Tick the bills this line pays, and how much goes to each.' },
      { t: 'card', title: 'MFM-2291', text: 'Mumbai Flour Mills · Still due ₹6,400.00', badge: { label: 'Best match', tone: 'brand' },
        rows: [ { title: 'Amount from this line', value: '6400.00' } ] },
      { t: 'note', tone: 'success', icon: 'circle-check', text: 'They add up: ₹6,400.00 of ₹6,400.00.' },
      { t: 'field', label: 'A note for Zoho Books (optional)' },
      { t: 'button', label: 'Match', style: 'primary', open: 'screen:accountingZohoBooksBankLineCheck' }
    ] },
    { label: 'Categorise', body: [
      { t: 'card', title: 'NEFT MUMBAI FLOUR MILLS', text: '19 Dec 2026 · HDFC Current', value: 'Money out ₹6,400.00' },
      { t: 'section', title: 'What was it?' },
      { t: 'rows', items: [
        { icon: 'circle', title: 'A supplier payment' },
        { icon: 'circle-dot', title: 'An expense' },
        { icon: 'circle', title: 'A transfer between my accounts' }
      ] },
      { t: 'field', label: 'Which expense account', kind: 'select', value: 'Ingredients', open: 'sheet:accountingZohoBooksBankPickExpense' },
      { t: 'field', label: 'Which supplier you paid (if there was one)', kind: 'select', value: 'Mumbai Flour Mills', open: 'sheet:accountingZohoBooksBankPickSupplier' },
      { t: 'field', label: 'A note for Zoho Books (optional)' },
      { t: 'button', label: 'Categorise', style: 'primary', open: 'screen:accountingZohoBooksBankLineCatCheck' }
    ] }
  ]
});

BB.sheet('accountingZohoBooksBankPickContact', {
  title: 'Which customer paid you',
  body: [
    { t: 'search', placeholder: 'Search your customers' },
    { t: 'rows', items: [
      { icon: 'circle-dot', title: 'Patel Homes', open: 'close' },
      { icon: 'circle', title: 'Green Leaf Cafe', open: 'close' },
      { icon: 'circle', title: 'Oak & Co', open: 'close' }
    ] }
  ]
});

BB.sheet('accountingZohoBooksBankPickSupplier', {
  title: 'Which supplier you paid (if there was one)',
  body: [
    { t: 'search', placeholder: 'Search your suppliers' },
    { t: 'rows', items: [
      { icon: 'circle-dot', title: 'Mumbai Flour Mills', open: 'close' },
      { icon: 'circle', title: 'Pack & Ship Co', open: 'close' },
      { icon: 'circle', title: 'Dairy Direct', open: 'close' }
    ] }
  ]
});

BB.sheet('accountingZohoBooksBankPickExpense', {
  title: 'Which expense account',
  body: [ { t: 'rows', items: [
    { title: 'Choose an account', open: 'close' },
    { title: 'Ingredients', open: 'close' },
    { title: 'Packaging', open: 'close' },
    { title: 'Rent', open: 'close' },
    { title: 'Utilities', open: 'close' }
  ] } ]
});

BB.screen('accountingZohoBooksBankLineCheck', {
  title: 'Money in',
  body: [
    { t: 'card', title: 'NEFT PATEL HOMES', text: '21 Dec 2026 · HDFC Current', value: 'Money in ₹420.00' },
    { t: 'section', title: 'Check it before it goes to Zoho Books' },
    { t: 'text', text: 'I\'ll match the ₹420.00 line from 21 Dec 2026 and record in your Zoho Books:' },
    { t: 'rows', items: [ { title: '₹420.00 received on INV-0001 (Patel Homes)' } ] },
    { t: 'text', muted: true, text: 'This notes it in Zoho Books; it moves no money.' }
  ],
  footer: [
    { label: 'Back to change it', style: 'quiet', open: 'back' },
    { label: 'Yes, match it', style: 'primary', open: 'screen:accountingZohoBooksBankLineDone' }
  ]
});

BB.screen('accountingZohoBooksBankLineCatCheck', {
  title: 'Money in',
  body: [
    { t: 'card', title: 'NEFT PATEL HOMES', text: '21 Dec 2026 · HDFC Current', value: 'Money in ₹420.00' },
    { t: 'section', title: 'Check it before it goes to Zoho Books' },
    { t: 'text', text: 'I\'ll record the whole line from 21 Dec 2026 in your Zoho Books as a customer payment:' },
    { t: 'rows', items: [ { title: '₹420.00 received from Patel Homes into HDFC Current' } ] },
    { t: 'text', muted: true, text: 'This notes it in Zoho Books; it moves no money.' }
  ],
  footer: [
    { label: 'Back to change it', style: 'quiet', open: 'back' },
    { label: 'Yes, record it', style: 'primary', open: 'screen:accountingZohoBooksBankLineDone' }
  ]
});

BB.screen('accountingZohoBooksBankLineDone', {
  title: 'Money in',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Matched in your Zoho Books.' },
    { t: 'buttons', items: [
      { label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' },
      { label: 'Back to the lines', style: 'primary', open: 'back' }
    ] }
  ]
});

BB.sheet('accountingZohoBooksReportPeriod', {
  title: 'Period',
  body: [
    { t: 'rows', items: [
      { title: 'This month', open: 'close' },
      { title: 'Last month', open: 'close' },
      { title: 'This quarter', open: 'close' },
      { title: 'This financial year', open: 'close' },
      { title: 'Choose dates', open: 'close' }
    ] },
    { t: 'field', label: 'From', kind: 'date', value: '1 Dec 2026' },
    { t: 'field', label: 'To', kind: 'date', value: '22 Dec 2026' }
  ]
});

BB.sheet('accountingZohoBooksPickIncome', {
  title: 'Where the money from your invoices is recorded',
  body: [ { t: 'rows', items: [
    { title: 'Choose an account', open: 'close' },
    { title: 'Sales', open: 'close' },
    { title: 'Other income', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksPickTds', {
  title: 'Where tax your customers deduct at source is recorded (optional)',
  body: [ { t: 'rows', items: [
    { title: 'None', open: 'close' },
    { title: 'TDS Receivable', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksPickRate', {
  title: 'The GST you usually charge',
  body: [ { t: 'rows', items: [
    { title: '0%', open: 'close' },
    { title: '5%', open: 'close' },
    { title: '12%', open: 'close' },
    { title: '18%', open: 'close' },
    { title: '28%', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksPickState', {
  title: 'The state your GST is registered in',
  full: true,
  body: [ { t: 'rows', items: [
    { title: 'Choose your state', open: 'close' },
    { title: 'Delhi', open: 'close' },
    { title: 'Gujarat', open: 'close' },
    { title: 'Karnataka', open: 'close' },
    { title: 'Maharashtra', open: 'close' },
    { title: 'Tamil Nadu', open: 'close' },
    { title: 'Telangana', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksPickTreatment', {
  title: 'Who you usually sell to',
  body: [ { t: 'rows', items: [
    { title: 'Business, registered for GST', open: 'close' },
    { title: 'Business, not registered for GST', open: 'close' },
    { title: 'Consumer', open: 'close' },
    { title: 'Customer outside India', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksPickTax', {
  title: 'Within your state (CGST + SGST)',
  body: [ { t: 'rows', items: [
    { title: 'Choose a tax', open: 'close' },
    { title: 'Not used', open: 'close' },
    { title: 'GST5 [5%]', open: 'close' },
    { title: 'GST18 [18%]', open: 'close' },
    { title: 'IGST18 [18%]', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksPickItem', {
  title: 'The Zoho item each line is written as (optional)',
  body: [ { t: 'rows', items: [
    { title: 'None', open: 'close' },
    { title: 'Afternoon tea cakes (1905)', open: 'close' },
    { title: 'Celebration cake (1905)', open: 'close' }
  ] } ]
});

BB.sheet('accountingZohoBooksGstConfirm', {
  title: 'Start sending invoices to Zoho Books?',
  text: 'Saving these settings is your yes to send invoices to Zoho Books. Only invoices you send after you save go there. Ones you\'ve already sent are not copied.',
  actions: [
    { label: 'Save and start sending', style: 'primary', open: 'close+toast:Saved. Invoices you send from now on go to Zoho Books this way.' },
    { label: 'Not yet', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('accountingZohoBooksSyncMore', {
  title: 'More actions',
  body: [ { t: 'rows', items: [
    { title: 'Set up instant updates', chevron: true, open: 'close+screen:accountingZohoBooksInstant' },
    { title: 'View sync log', chevron: true, open: 'close+screen:accountingZohoBooksSyncLog' }
  ] } ]
});

BB.screen('accountingZohoBooksSyncLog', {
  title: 'Sync log',
  body: [
    { t: 'intro', text: 'Everything we asked Zoho Books in the last 90 days, newest first.' },
    { t: 'rows', items: [
      { title: 'Check payments', sub: '22 Dec 2026, 10:30 · Done · 1 second' },
      { title: 'Send invoice INV-0004', sub: '21 Dec 2026, 16:05 · Zoho said no · 2 seconds' },
      { title: 'Check payments', sub: '21 Dec 2026, 16:00 · Done · 1 second' },
      { title: 'Send invoice INV-0002', sub: '20 Dec 2026, 11:12 · Done · 3 seconds' },
      { title: 'Check payments', sub: '20 Dec 2026, 09:45 · Zoho asked us to wait · 1 second' }
    ] },
    { t: 'buttons', items: [
      { label: 'Newer', style: 'secondary', open: 'toast:Reading the log' },
      { label: 'Older', style: 'secondary', open: 'toast:Reading the log' }
    ] }
  ]
});

BB.screen('accountingZohoBooksInstant', {
  title: 'Set up instant updates',
  body: [
    { t: 'intro', text: 'Add a webhook in Zoho Books and payments show here within seconds. If one is ever missed, the regular check still picks it up.' },
    { t: 'field', label: 'Link', value: 'https://api.bossbuddy.app/hooks/zoho/7f3c9a', open: 'toast:Copied' },
    { t: 'field', label: 'Secret', kind: 'password', value: '••••••••••••', hint: 'Zoho calls this the X-Webhook-Secret header.', open: 'toast:Copied' },
    { t: 'steps', items: [
      { title: 'In Zoho Books, open Settings (the gear at the top right). Under Automation, choose Workflow Actions, then Webhooks, and click New Webhook.' },
      { title: 'Give it a name you\'ll recognise, such as "Payments to BossBuddy", and set Module to Invoices.' },
      { title: 'Under URL and Parameters, choose POST and paste the link above.' },
      { title: 'Under HTTP Headers, click New Header. Type X-Webhook-Secret as the name, and paste the secret above as the value.' },
      { title: 'Under Body, choose Default Payload. Leave the security settings as they are, and click Save.' },
      { title: 'Make a second webhook the same way, with Module set to Customer Payments.' },
      { title: 'Back in Settings, open Workflow Rules and click New Workflow Rule. Choose Invoices, Event Based, when an invoice is Created or Edited, and When any field is updated.' },
      { title: 'Under Actions, set Type to Webhooks, pick the Invoices webhook you made, and click Save.' },
      { title: 'Add one more rule the same way for Customer Payments, with the Customer Payments webhook, and save it.' }
    ] },
    { t: 'section', title: 'Test it' },
    { t: 'note', tone: 'info', icon: 'clock', text: 'Waiting for Zoho Books to reach us' },
    { t: 'text', text: 'Record a test payment on an invoice in Zoho Books, then tap Test it. This turns green when Zoho reaches us.' },
    { t: 'button', label: 'Test it', style: 'primary', open: 'toast:Working. Zoho Books has reached us.' },
    { t: 'text', muted: true, text: 'Think someone else has seen the secret? Make a new link and paste it into Zoho again.' },
    { t: 'button', label: 'Make a new link', style: 'secondary', open: 'sheet:accountingZohoBooksNewLink' }
  ]
});

BB.sheet('accountingZohoBooksNewLink', {
  title: 'Make a new link?',
  text: 'The old link stops working. Paste the new link and secret into both webhooks in Zoho Books.',
  actions: [
    { label: 'Make a new link', style: 'primary', open: 'close+toast:Getting your link ready' },
    { label: 'Keep this one', style: 'quiet', open: 'close' }
  ]
});


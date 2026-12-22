/* money: copied from APP lib/features/money, sales, banking, accounting (Xero, Zoho Books), hr/contracts_screen + use_template_screen (contract), prospect on 22 Dec 2026 */

/* ---- sales.js ---- */
(function () {
  // One card per lead (leads_tab.dart LeadRow._phoneCard, blocks/money.js leadCard): initials, name, person, phone
  // line, the grey four-bar stage track at the top right, the email line;
  // footer = newest note's date (opens the notes), Write them an email, and the ⋯ menu (CPopupMenuButton).
  var riverside = { t: 'leadCard', avatar: 'RD', title: 'Riverside Deli', person: 'Maya Collins', phone: '020 7946 0182', email: 'maya@riversidedeli.co.uk',
    stage: { label: 'New', step: 0 }, open: 'sheet:salesLead',
    note: { label: 'Add a note', open: 'sheet:salesNotes' },
    actions: [
      { icon: 'mail', label: 'Write an email to Riverside Deli', open: 'sheet:salesEmail' },
      { icon: 'ellipsis', label: 'More for Riverside Deli', open: 'popup:salesLeadMenu' }
    ] };
  var hill = { t: 'leadCard', avatar: 'HS', title: 'Hill Street Hotel', person: 'James Ward', phone: '020 7946 0347', email: 'james@hillstreethotel.co.uk',
    stage: { label: 'In touch', step: 1 }, open: 'sheet:salesLead',
    note: { label: 'Dec 18, 2026 10:24 AM', open: 'sheet:salesNotes' },
    actions: [
      { icon: 'mail', label: 'Write an email to Hill Street Hotel', open: 'sheet:salesEmail' },
      { icon: 'ellipsis', label: 'More for Hill Street Hotel', open: 'popup:salesLeadMenu' }
    ] };
  var bloom = { t: 'leadCard', avatar: 'BF', title: 'Bloom Florists', person: 'Sara Ahmed', phone: '07700 900412', email: 'sara@bloomflorists.co.uk',
    stage: { label: 'Interested', step: 2 }, open: 'sheet:salesLead',
    note: { label: 'Dec 20, 2026 3:10 PM · Added by CAI', open: 'sheet:salesNotes' },
    actions: [
      { icon: 'mail', label: 'Write an email to Bloom Florists', open: 'sheet:salesEmail' },
      { icon: 'ellipsis', label: 'More for Bloom Florists', open: 'popup:salesLeadMenu' }
    ] };
  var camden = { t: 'leadCard', avatar: 'CC', title: 'Camden Coffee Co', person: 'Leo Grant', phone: 'No phone number', email: 'leo@camdencoffee.co.uk',
    stage: { label: 'Quote sent', step: 3 }, open: 'sheet:salesLead',
    note: { label: 'Dec 21, 2026 11:02 AM', open: 'sheet:salesNotes' },
    actions: [
      { icon: 'mail', label: 'Write an email to Camden Coffee Co', open: 'sheet:salesEmail' },
      { icon: 'ellipsis', label: 'More for Camden Coffee Co', open: 'popup:salesLeadMenu' }
    ] };

  BB.screen('sales', {
    title: 'Find customers',
    large: true,
    // Phone: LeadsBarActions — Enquiries door, Add a lead, and a ⋯ pop-up menu.
    actions: [
      { icon: 'inbox', label: 'Enquiries, 2 waiting for you', open: 'screen:salesEnquiries' },
      { icon: 'user-plus', label: 'Add a lead', open: 'sheet:salesAdd' },
      { icon: 'ellipsis', label: 'More actions', open: 'popup:salesMoreMenu' }
    ],
    body: [
      { t: 'intro', text: 'Everyone you want to sell to, in one book. Add them as you find them, and I\'ll write the first email for you to send.' },
      // CGlanceStrip: counts the list the filter shows (Active = the four below).
      { t: 'stats', strip: true, items: [
        { label: 'Not contacted', value: '1' },
        { label: 'In touch', value: '3' },
        { label: 'Leads', value: '4' }
      ] },
      // Phone toolbar: search, then the assignee glyph and the sort glyph (both pop-up menus), then the status pills.
      { t: 'search', placeholder: 'Search leads', tools: [
        { icon: 'users', label: 'Show who it is given to', open: 'popup:salesAssigneeMenu' },
        { icon: 'arrow-up-down', label: 'Sort leads', open: 'popup:salesSortMenu' }
      ] },
      { t: 'chips', items: ['Active', 'New', 'In touch', 'Interested', 'Quote sent', 'Customer', 'Archived'], sel: 0,
        bodies: [
          [riverside, hill, bloom, camden],
          [riverside],
          [hill],
          [bloom],
          [camden],
          [{ t: 'text', text: 'No lead has become a customer yet.' }],
          [{ t: 'text', text: 'You have not archived anybody.' }]
        ] }
    ]
  });
})();

/* The bar's ⋯ (LeadsBarActions, a CPopupMenuButton): All notes, Want more customers?, Upload a list, Sales kit. */
BB.popup('salesMoreMenu', { items: [
  { icon: 'sticky-note', label: 'All notes (4)', open: 'sheet:salesNotesAll' },
  { icon: 'user-search', label: 'Want more customers?', open: 'sheet:salesRoads' },
  { icon: 'upload', label: 'Upload a list', open: 'sheet:salesUpload' },
  { icon: 'briefcase', label: 'Sales kit', open: 'screen:salesKit' }
] });

/* CAssigneeFilter on a phone: a person glyph opening the three choices, the chosen one ticked. */
BB.popup('salesAssigneeMenu', { items: [
  { label: 'All', check: true },
  { label: 'Mine' },
  { label: 'Nobody yet' }
] });

/* CSortSelect on a phone: the swap glyph opening the sorts, the chosen one ticked. */
BB.popup('salesSortMenu', { items: [
  { label: 'Newest first', check: true },
  { label: 'Oldest first' },
  { label: 'Company A to Z' },
  { label: 'Company Z to A' }
] });

/* A lead card's ⋯ (_RowMenu): Make a customer, Notes, Schedule a follow-up, Archive, then Delete under a hairline. */
BB.popup('salesLeadMenu', { items: [
  { icon: 'arrow-right', label: 'Make a customer' },
  { icon: 'sticky-note', label: 'Notes (2)', open: 'sheet:salesNotes' },
  { icon: 'calendar-clock', label: 'Schedule a follow-up', open: 'sheet:salesSchedule' },
  { icon: 'archive', label: 'Archive', open: 'sheet:salesLeadArchive' },
  '-',
  { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:salesLeadDelete' }
] });

/* Kept for old links; the phone now opens popup:salesMoreMenu. */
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

/* Kept for old links; the phone now opens popup:salesSortMenu. */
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
    { t: 'field', label: 'Phone', placeholder: 'Their number', kind: 'phone' },
    // "More details" opens the last two fields in place (add_lead_sheet.dart _more).
    { t: 'fold', title: 'More details', body: [
      { t: 'field', label: 'Address', placeholder: 'The company\'s address' },
      { t: 'field', label: 'Anything worth remembering', placeholder: 'Where you met, what they\'re after, that kind of thing.', kind: 'area' }
    ] }
  ],
  actions: [
    { label: 'Add the lead', style: 'primary', open: 'close' }
  ]
});

/* Kept for old links; "More details" now opens in place inside salesAdd. */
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

/* Kept for old links; a lead card's ⋯ now opens popup:salesLeadMenu. */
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

/* Schedule something (scheduler/schedule_flow.dart): the one Schedule popup, opened on step 2 with this one already chosen.
   Back on step 2 reaches step 1 (What); each quick pick on step 3 changes the step in place (one sheet per state here). */
BB.sheet('salesScheduleWhat', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Step 1 of 3",
          done: false
        },
        {
          title: "Details",
          sub: "",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "What should I do?"
    },
    {
      t: "rows",
      title: "SEND",
      items: [
        {
          icon: "mail",
          title: "Schedule an email",
          sub: "One email to one person, sent at the time you pick, exactly as you read it.",
          open: "close+sheet:automationsNewEmail"
        }
      ]
    },
    {
      t: "rows",
      title: "SHARE",
      items: [
        {
          icon: "megaphone",
          title: "Schedule a social media post",
          sub: "A reminder at post time with your words ready to copy, then you mark it posted.",
          open: "close+sheet:automationsNewPost"
        }
      ]
    },
    {
      t: "rows",
      title: "CUSTOMERS",
      items: [
        {
          icon: "user-check",
          title: "Schedule a follow-up with someone",
          sub: "A follow-up on your calendar, and a reminder at the time. I can draft the email for you then.",
          open: "close+sheet:salesSchedule"
        }
      ]
    },
    {
      t: "rows",
      title: "MONEY",
      items: [
        {
          icon: "receipt",
          title: "Schedule a payment reminder",
          sub: "A polite reminder about one unpaid invoice. A repeat stops by itself once it is paid.",
          open: "close+sheet:automationsNewRemind"
        },
        {
          icon: "repeat",
          title: "Schedule a repeating invoice",
          sub: "The same invoice raised for a customer at the time you pick, every week or month.",
          open: "close+sheet:automationsNewInvoice"
        }
      ]
    },
    {
      t: "rows",
      title: "REPORTS",
      items: [
        {
          icon: "file-text",
          title: "Schedule a report",
          sub: "Your sales, funds due, customers or the full summary, emailed to you with the PDF.",
          open: "close+sheet:automationsNewReport"
        },
        {
          icon: "sun",
          title: "Schedule the morning brief",
          sub: "What needs you today and what is coming up, emailed first thing.",
          open: "close+sheet:automationsNewBrief"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:salesSchedule"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('salesScheduleLeadMenu', {
  items: [
    {
      label: "Riverside Deli",
      check: false
    },
    {
      label: "Hill Street Hotel",
      check: true
    },
    {
      label: "Bloom Florists",
      check: false
    },
    {
      label: "Camden Coffee Co",
      check: false
    }
  ]
});

BB.popup('salesScheduleCustomerMenu', {
  items: [
    {
      label: "Patel Homes",
      check: false
    },
    {
      label: "Green Leaf Cafe",
      check: false
    },
    {
      label: "Oak & Co",
      check: false
    }
  ]
});

BB.sheet('salesSchedule', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Step 2 of 3",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "Schedule a follow-up with someone"
    },
    {
      t: "text",
      muted: true,
      text: "Who"
    },
    {
      t: "segmented",
      items: [
        "A lead",
        "A customer"
      ],
      sel: 0,
      bodies: [
        [
          {
            t: "field",
            label: "The lead",
            kind: "select",
            value: "Hill Street Hotel",
            open: "popup:salesScheduleLeadMenu"
          }
        ],
        [
          {
            t: "field",
            label: "The customer",
            kind: "select",
            value: "Choose…",
            open: "popup:salesScheduleCustomerMenu"
          }
        ]
      ]
    },
    {
      t: "field",
      label: "A note for yourself",
      kind: "area",
      placeholder: "",
      hint: "Like “Ask about the second order”."
    },
    {
      t: "rows",
      items: [
        {
          title: "Draft the email for me at the time",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "section",
      title: "HOW IT WILL LOOK"
    },
    {
      t: "card",
      icon: "user-check",
      text: "A follow-up with Hill Street Hotel on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:salesScheduleWhat"
    },
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:salesScheduleWhen"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('salesScheduleWhen', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:salesScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:salesScheduleWhenMonday"
        }
      ],
      sel: -1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Hill Street Hotel"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "text",
      muted: true,
      text: "Tell me when, and I'll show you exactly what happens."
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:salesSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      disabled: true
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('salesScheduleWhenTomorrow', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "tomorrow at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:salesScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:salesScheduleWhenMonday"
        }
      ],
      sel: 0
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Hill Street Hotel"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Hill Street Hotel",
      text: "A follow-up with Hill Street Hotel on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nWednesday 23 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:salesSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for tomorrow at 9:00 am: Follow up with Hill Street Hotel."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('salesScheduleWhenMonday', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "next monday at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:salesScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:salesScheduleWhenMonday"
        }
      ],
      sel: 1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Hill Street Hotel"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Hill Street Hotel",
      text: "A follow-up with Hill Street Hotel on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nMonday 28 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:salesSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for Monday 28 December at 9:00 am: Follow up with Hill Street Hotel."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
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
    ], sel: -1 },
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
    { t: 'field', label: 'To', value: 'james@hillstreethotel.co.uk', kind: 'email' },
    { t: 'field', label: 'Subject', value: 'Afternoon tea cakes for the Hill Street lounge' },
    { t: 'field', label: 'Email', kind: 'area', value: 'Hi James,\n\nIt was lovely to meet you at Borough Market. As promised, here is a little more about our afternoon tea cakes: baked fresh each morning in London and delivered by 10am, on a monthly plan from £180.\n\nWould a quick call this week suit you? I would be happy to drop a sample box over too.\n\nBest wishes,\nRajesh Kumar\nBright Bakes Ltd' },
    // Send swaps the fields for what happened, in the same sheet (MoneyEmailSend).
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:salesEmailSent' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'button', label: 'Start again', style: 'quiet', open: 'close+sheet:salesEmail' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

/* The same sheet once the email has gone: the notice, Copy it, and the stage line. */
BB.sheet('salesEmailSent', {
  title: 'Email Hill Street Hotel',
  full: true,
  body: [
    { t: 'text', text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.' },
    { t: 'note', tone: 'info', text: 'It has gone to james@hillstreethotel.co.uk. Your email log is where you will see if it bounces.' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'text', muted: true, text: 'I have moved them to In touch on your list.' }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

/* Notes on one lead (lead_notes_sheet.dart). Each note card (note_card.dart) edits in place: the pencil turns the
   words into a box with Save / Cancel; the bin asks first. The card shows the medium date and "edited". */
BB.sheet('salesNotes', {
  title: 'Notes on Hill Street Hotel',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', placeholder: 'A call, a reply, a next step…', kind: 'area' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'secondary', disabled: true },
    { t: 'card', body: [
        { t: 'inline', question: 'Change the words', value: 'Called James. He wants a tasting box before the new year menu.', kind: 'area' },
        { t: 'text', muted: true, text: 'Dec 18, 2026' }
      ],
      buttons: [ { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' } ] },
    { t: 'card', body: [
        { t: 'inline', question: 'Change the words', value: 'Met at the Borough Market stall. Runs the hotel lounge.', kind: 'area' },
        { t: 'text', muted: true, text: 'Dec 12, 2026\nedited' }
      ],
      buttons: [ { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' } ] }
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
    { t: 'card', title: 'Camden Coffee Co', body: [
        { t: 'inline', question: 'Change the words', value: 'Sent the quote for 40 cakes a week. Chase on Monday.', kind: 'area' },
        { t: 'text', muted: true, text: 'Dec 21, 2026' }
      ],
      buttons: [ { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' } ] },
    { t: 'card', title: 'Bloom Florists', body: [
        { t: 'inline', question: 'Change the words', value: 'Sara replied: interested in cakes for their January workshop.', kind: 'area' },
        { t: 'text', muted: true, text: 'Dec 20, 2026' }
      ],
      buttons: [ { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' } ] },
    { t: 'card', title: 'Hill Street Hotel', body: [
        { t: 'inline', question: 'Change the words', value: 'Called James. He wants a tasting box before the new year menu.', kind: 'area' },
        { t: 'text', muted: true, text: 'Dec 18, 2026' }
      ],
      buttons: [ { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' } ] },
    { t: 'card', title: 'Hill Street Hotel', body: [
        { t: 'inline', question: 'Change the words', value: 'Met at the Borough Market stall. Runs the hotel lounge.', kind: 'area' },
        { t: 'text', muted: true, text: 'Dec 12, 2026\nedited' }
      ],
      buttons: [ { icon: 'trash-2', label: 'Delete note', style: 'quiet', open: 'sheet:salesNoteDelete' } ] }
  ],
  actions: [
    { label: 'Close', style: 'quiet', open: 'close' }
  ]
});

/* Kept for old links; a note now edits in place inside its card (t:'inline'). */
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
    // "Or paste a list instead" opens the paste box in place (upload_leads_sheet.dart _pasting).
    { t: 'fold', title: 'Or paste a list instead', body: [
      { t: 'text', text: 'A spreadsheet copied straight in, or a few lines. Put a header row on top in your own words: company, contact, email, phone, address. I\'ll skip any I already have.' },
      { t: 'field', label: 'Paste your list', placeholder: 'company, contact, email, phone', kind: 'area' }
    ] }
  ],
  actions: [
    { label: 'Add them all', style: 'primary', icon: 'upload', open: 'close+toast:Added 12 leads.' }
  ]
});

/* Kept for old links; the paste box now opens in place inside salesUpload. */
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
    { t: 'card', title: 'Sales deck', text: 'Ready · made by CAI\nBright Bakes Ltd sales deck\nMade 12 Dec 2026',
      rows: [ { title: 'CAI may send this', sub: 'CAI may send "Bright Bakes Ltd sales deck" to new enquiries on its own, in Auto.', toggle: true, on: true } ],
      buttons: [
        { label: 'Upload a new one', icon: 'file-up', style: 'secondary', open: 'toast:That file is now your sales deck.' },
        { label: 'View', icon: 'eye', style: 'secondary', open: 'screen:salesKitDoc' },
        { label: 'Make a new version with CAI', icon: 'refresh-cw', style: 'primary', open: 'toast:Your sales deck is ready.' }
      ] },
    { t: 'card', title: 'Proposal', text: 'Made for one customer.\nTemplate: CAI\'s layout',
      buttons: [
        { label: 'Upload your template', icon: 'file-up', style: 'secondary', open: 'toast:That file is now your proposal template.' },
        { label: 'Choose a lead', icon: 'user', style: 'primary', open: 'sheet:salesKitPickProposal' }
      ] },
    { t: 'card', title: 'Presentation', text: 'Not made yet\nSlides for a meeting.',
      buttons: [
        { label: 'Upload yours', icon: 'file-up', style: 'secondary', open: 'toast:That file is now your presentation.' },
        { label: 'Make one with CAI', icon: 'message-circle', style: 'primary', open: 'toast:Your presentation is ready.' }
      ] },
    { t: 'card', title: 'Quotation', text: 'Made for one customer.\nTemplate: yours, ready',
      buttons: [
        { label: 'Upload your template', icon: 'file-up', style: 'secondary', open: 'toast:That file is now your quotation template.' },
        { label: 'View template', icon: 'eye', style: 'secondary', open: 'screen:salesKitDoc' },
        { label: 'Choose a lead', icon: 'user', style: 'primary', open: 'sheet:salesKitPickQuotation' }
      ] },
    // _MadeForLeads: each paper a row with a small secondary View button at its end (not a 'View' value).
    { t: 'section', title: 'Made for your leads' },
    { t: 'search', placeholder: 'Search what you made for your leads' },
    { t: 'rows', items: [
      { title: 'Camden Coffee Co', sub: 'Quotation · yours · 21 Dec', tool: { label: 'View', icon: 'eye', style: 'secondary', size: 'sm', open: 'screen:salesKitDoc' }, open: 'screen:salesKitDoc' },
      { title: 'Hill Street Hotel', sub: 'Proposal · by CAI · 19 Dec', tool: { label: 'View', icon: 'eye', style: 'secondary', size: 'sm', open: 'screen:salesKitDoc' }, open: 'screen:salesKitDoc' }
    ] }
  ]
});

/* The lead picker (sales_kit_screen.dart _LeadPicker): tapping a lead only picks it (the radio moves); the two buttons go. */
BB.sheet('salesKitPickProposal', {
  title: 'Who is the proposal for?',
  body: [
    { t: 'text', muted: true, text: 'Lead' },
    { t: 'chips', items: ['Riverside Deli', 'Hill Street Hotel', 'Bloom Florists', 'Camden Coffee Co'], sel: 1 }
  ],
  actions: [
    { label: 'Upload one I made', icon: 'file-up', style: 'secondary', open: 'close+toast:Saved as Hill Street Hotel\'s proposal.' },
    { label: 'Make it with CAI', icon: 'message-circle', style: 'primary', open: 'close+back+chat' }
  ]
});

BB.sheet('salesKitPickQuotation', {
  title: 'Who is the quotation for?',
  body: [
    { t: 'text', muted: true, text: 'Lead' },
    { t: 'chips', items: ['Riverside Deli', 'Hill Street Hotel', 'Bloom Florists', 'Camden Coffee Co'], sel: 2 }
  ],
  actions: [
    { label: 'Upload one I made', icon: 'file-up', style: 'secondary', open: 'close+toast:Saved as Bloom Florists\'s quotation.' },
    { label: 'Make it with CAI', icon: 'message-circle', style: 'primary', open: 'close+back+chat' }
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

(function () {
  /* Phone rows: avatar, name (500), what they want, the why line, then the status chip with the time and source beside it
     (badgeInline: the badge sits on that last line, not at the row's end). */
  var lucy = { avatar: 'LE', title: 'Lucy Evans', sub: 'A wedding cake for 80 guests on 12 June\nI need a booking app to offer her a call.\n21 Dec, 4:18pm · Website',
    badge: { label: 'Waiting for you', tone: 'warning' }, badgeInline: true, chevron: true, open: 'sheet:salesEnquiry' };
  var dan = { avatar: 'DP', title: 'Dan Price', sub: 'Weekly pastries for an office of 30\nHe asked for a price, which I won\'t make up.\n20 Dec, 9:05am · By email',
    badge: { label: 'CAI replied, your turn', tone: 'info' }, badgeInline: true, chevron: true, open: 'sheet:salesEnquiry' };
  var james = { avatar: 'JW', title: 'James Ward', sub: 'A tasting call about cakes for the hotel lounge\n18 Dec, 10:02am · Website',
    badge: { label: 'Call booked', tone: 'success' }, badgeInline: true, chevron: true, open: 'sheet:salesEnquiryBooked' };
  var none = { t: 'text', text: 'Nothing here right now. Choose All to see every enquiry.' };

  BB.screen('salesEnquiries', {
    title: 'Enquiries',
    large: true,
    body: [
      // CGlanceRow: three tinted tiles (warning, info, success grounds), label in small caps over the figure.
      { t: 'stats', strip: true, items: [
        { label: 'Waiting for you', value: '2', ground: 'warning' },
        { label: 'Answered by CAI', value: '0', ground: 'info' },
        { label: 'Calls booked', value: '1', ground: 'success' }
      ] },
      // CListToolbar: the search box, then the pills under it.
      { t: 'search', placeholder: 'Search enquiries' },
      // CPillTabs: each pill narrows the list in place. "Waiting for you" holds both waiting and "CAI replied, your turn".
      { t: 'chips', items: ['Waiting for you', 'All', 'Answered', 'Booked', 'Closed'], sel: 0,
        bodies: [
          [{ t: 'rows', items: [lucy, dan] }],
          [{ t: 'rows', items: [lucy, dan, james] }],
          [none],
          [{ t: 'rows', items: [james] }],
          [none]
        ] }
    ]
  });
})();

BB.sheet('salesEnquiry', {
  title: 'Lucy Evans',
  full: true,
  body: [
    // EnquiryWaitingWhy: a sunken box with the words and a link button, not an amber note.
    { t: 'note', tone: 'neutral', text: 'I need a booking app to offer her a call.', action: { label: 'Open Apps', open: 'screen:integration' } },
    // The facts, each label over its words (the status as its chip), not a two-column list.
    { t: 'text', muted: true, text: 'Status' },
    { t: 'text', badge: { label: 'Waiting for you', tone: 'warning' }, text: '' },
    { t: 'text', muted: true, text: 'From' },
    { t: 'text', text: 'Lucy Evans\nlucy.evans@example.com' },
    { t: 'text', muted: true, text: 'Came in' },
    { t: 'text', text: '21 Dec, 4:18pm, website' },
    { t: 'text', muted: true, text: 'What they want' },
    { t: 'text', text: 'A wedding cake for 80 guests on 12 June' },
    { t: 'text', muted: true, text: 'What they asked' },
    { t: 'text', text: '•  Do you deliver to Greenwich?\n•  Can you do a three-tier lemon and elderflower cake?' },
    { t: 'section', title: 'The conversation' },
    { t: 'card', title: 'From them · 21 Dec, 4:18pm', text: 'Their message came in through your website.\n\nHi, we are getting married on 12 June and would love a three-tier lemon and elderflower cake for about 80 guests. Do you deliver to Greenwich?' },
    // Mark done toasts, the sheet stays open and is re-read, and the button goes (closed has no Mark done).
    { t: 'button', label: 'Mark done', icon: 'check', style: 'primary', inline: true, open: 'remove+toast:Marked done.' }
  ]
});

BB.sheet('salesEnquiryBooked', {
  title: 'James Ward',
  full: true,
  body: [
    // The facts, each label over its words (the status as its chip), not a two-column list.
    { t: 'text', muted: true, text: 'Status' },
    { t: 'text', badge: { label: 'Call booked', tone: 'success' }, text: '' },
    { t: 'text', muted: true, text: 'From' },
    { t: 'text', text: 'James Ward\njames@hillstreethotel.co.uk' },
    { t: 'text', muted: true, text: 'Came in' },
    { t: 'text', text: '18 Dec, 10:02am, website' },
    { t: 'text', muted: true, text: 'What they want' },
    { t: 'text', text: 'A tasting call about cakes for the hotel lounge' },
    { t: 'text', muted: true, text: 'Lead' },
    { t: 'text', text: 'Hill Street Hotel' },
    { t: 'text', muted: true, text: 'Booking' },
    { t: 'text', text: 'Booked through Calendly' },
    { t: 'section', title: 'The conversation' },
    { t: 'card', title: 'From them · 18 Dec, 10:02am', text: 'Their message came in through your website.\n\nCould we have a quick call about afternoon tea cakes for our lounge?' },
    { t: 'card', title: 'CAI replied · 18 Dec, 10:03am', text: 'Sent your booking link.\n\nHi James, thanks for getting in touch. Pick a time that suits you here and Rajesh will call you.',
      buttons: [ { label: 'Open the email', icon: 'mail', style: 'link', open: 'screen:email' } ] },
    // Mark done closes it: both buttons go. Take this back sends it to Waiting for you, where only Mark done stays.
    { t: 'buttons', items: [
      { label: 'Mark done', icon: 'check', style: 'primary', open: 'remove+toast:Marked done.' },
      { label: 'Take this back', icon: 'undo', style: 'secondary', open: 'toast:It\'s yours now. CAI has stopped on this one.' }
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
    // _Choices: a small label, then the options as buttons (primary when chosen), not a segmented control.
    { t: 'text', muted: true, text: '3. Where should I look?' },
    { t: 'chips', look: 'buttons', items: ['My city', 'My country', 'Anywhere'], sel: 0 },
    // _Choices: a small label, then the options as buttons (primary when chosen), not a segmented control.
    { t: 'text', muted: true, text: '4. How do they buy?' },
    { t: 'chips', look: 'buttons', items: ['Face to face', 'Online', 'Both'], sel: 2 },
    { t: 'field', label: '5. Your price (optional)', placeholder: 'Rs 12 per bottle', value: '£180 a month' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'State' },
    { t: 'field', label: 'Country', value: 'United Kingdom' },
    { t: 'button', label: 'Find 5 customers', icon: 'globe-lock', style: 'primary', open: 'toast:Searching the web for businesses that buy this - 0 seconds so far. A look usually takes one to two minutes.' },
    { t: 'text', muted: true, text: '5 found, after 6 searches and 14 pages read.' },
    // _Found: one card per business - its name as a heading, then why, who, email, phone and where, each on its own line.
    { t: 'section', title: '5 customers found' },
    { t: 'card', title: 'The Ivy Lounge', text: 'Hotel lounge serving afternoon tea daily\nClaire Dunn, Events manager\nevents@ivylounge.example\n020 7946 0512\nCovent Garden, London',
      buttons: [
        { label: 'Source page', icon: 'external-link', style: 'quiet', open: 'toast:Opens the source page in the browser' },
        { label: 'Their website', icon: 'globe', style: 'quiet', open: 'toast:Opens their website in the browser' },
        { label: 'Save to leads', icon: 'user-plus', style: 'secondary', flip: { label: 'Saved to leads', icon: 'check', style: 'quiet' } }
      ] },
    { t: 'card', title: 'Brew & Co Coffee House', text: 'Independent cafe chain with three London sites\nNo email published\n020 7946 0633\nShoreditch, London',
      buttons: [
        { label: 'Source page', icon: 'external-link', style: 'quiet', open: 'toast:Opens the source page in the browser' },
        { label: 'Save to leads', icon: 'user-plus', style: 'secondary', flip: { label: 'Saved to leads', icon: 'check', style: 'quiet' } }
      ] },
    { t: 'card', title: 'Kingsway Workspace', text: 'Co-working space with a members\' kitchen\nBen Lowe, Community lead\nhello@kingsway.example\nHolborn, London',
      buttons: [
        { label: 'Source page', icon: 'external-link', style: 'quiet', open: 'toast:Opens the source page in the browser' },
        { label: 'Their website', icon: 'globe', style: 'quiet', open: 'toast:Opens their website in the browser' },
        { label: 'Saved to leads', icon: 'check', style: 'quiet', disabled: true }
      ] },
    { t: 'button', label: 'Find 5 more', icon: 'plus', style: 'quiet', open: 'toast:Searching the web for businesses that buy this - 0 seconds so far. A look usually takes one to two minutes.' },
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
/* Manage customers on a phone (MoneyScreen asModule, tab customers): the pill bar carries
   Add a customer (user-plus) and a ⋯ pop-up menu (All notes, Upload a list). The book opens
   on Today (MoneyCubit.openPage), so no invoice falls in the period and every row shows how
   to reach the customer instead of an invoice. */
BB.screen('customers', {
  title: 'Manage customers',
  large: true,
  actions: [
    { icon: 'user-plus', label: 'Add a customer', open: 'sheet:customersAdd' },
    { icon: 'ellipsis', label: 'More', open: 'popup:customersMorePopup' }
  ],
  body: [
    { t: 'intro', text: 'Everyone who buys from you, with the most due first - so you always know who to chase.' },
    { t: 'stats', strip: true, items: [
      { label: 'FUNDS DUE', value: '£0' },
      { label: 'FUNDS RECEIVED', value: '£0' },
      { label: 'CUSTOMERS', value: '3' }
    ] },
    { t: 'note', text: '2 of 3 customers have a phone number, so CAI can greet them by name when they ring. Add the rest by opening a customer and adding their phone.' },
    // On a phone, a person glyph at the end of the search row.
    { t: 'search', placeholder: 'Search customers', tools: [ { icon: 'users', label: 'Show who it is given to', open: 'popup:customersAssigneePopup' } ] },
    { t: 'chips', items: ['Active', 'New', 'Regular', 'Archived'], sel: 0, bodies: [
      [
        { t: 'buttons', items: [
          { label: 'Today', icon: 'calendar-days', style: 'secondary', open: 'popup:customersPeriodPopup' },
          { label: 'Highest due first', icon: 'arrow-up-down', style: 'secondary', open: 'popup:customersSortPopup' }
        ] },
        { t: 'customerCard', avatar: 'PH', title: 'Patel Homes', sub: 'Ravi Patel · ravi@patelhomes.co.uk', open: 'screen:customersStory', hold: 'popup:customersRowPopup', actions: [ { icon: 'ellipsis', label: 'More for Patel Homes', open: 'popup:customersRowPopup' } ] },
        { t: 'customerCard', avatar: 'GL', title: 'Green Leaf Cafe', sub: 'Mia Green · mia@greenleafcafe.co.uk', open: 'screen:customersStoryGreenLeaf', hold: 'popup:customersRowPopupGreenLeaf', actions: [ { icon: 'ellipsis', label: 'More for Green Leaf Cafe', open: 'popup:customersRowPopupGreenLeaf' } ] },
        { t: 'customerCard', avatar: 'OC', title: 'Oak & Co', sub: 'Daniel Oak · daniel@oakandco.co.uk', open: 'screen:customersStoryOak', hold: 'popup:customersRowPopupOak', actions: [ { icon: 'ellipsis', label: 'More for Oak & Co', open: 'popup:customersRowPopupOak' } ] }
      ],
      [
        { t: 'buttons', items: [
          { label: 'Today', icon: 'calendar-days', style: 'secondary', open: 'popup:customersPeriodPopup' },
          { label: 'Highest due first', icon: 'arrow-up-down', style: 'secondary', open: 'popup:customersSortPopup' }
        ] },
        { t: 'customerCard', avatar: 'OC', title: 'Oak & Co', sub: 'Daniel Oak · daniel@oakandco.co.uk', open: 'screen:customersStoryOak', hold: 'popup:customersRowPopupOak', actions: [ { icon: 'ellipsis', label: 'More for Oak & Co', open: 'popup:customersRowPopupOak' } ] }
      ],
      [
        { t: 'buttons', items: [
          { label: 'Today', icon: 'calendar-days', style: 'secondary', open: 'popup:customersPeriodPopup' },
          { label: 'Highest due first', icon: 'arrow-up-down', style: 'secondary', open: 'popup:customersSortPopup' }
        ] },
        { t: 'customerCard', avatar: 'PH', title: 'Patel Homes', sub: 'Ravi Patel · ravi@patelhomes.co.uk', open: 'screen:customersStory', hold: 'popup:customersRowPopup', actions: [ { icon: 'ellipsis', label: 'More for Patel Homes', open: 'popup:customersRowPopup' } ] },
        { t: 'customerCard', avatar: 'GL', title: 'Green Leaf Cafe', sub: 'Mia Green · mia@greenleafcafe.co.uk', open: 'screen:customersStoryGreenLeaf', hold: 'popup:customersRowPopupGreenLeaf', actions: [ { icon: 'ellipsis', label: 'More for Green Leaf Cafe', open: 'popup:customersRowPopupGreenLeaf' } ] }
      ],
      [
        { t: 'buttons', items: [
          { label: 'Today', icon: 'calendar-days', style: 'secondary', open: 'popup:customersPeriodPopup' },
          { label: 'Highest due first', icon: 'arrow-up-down', style: 'secondary', open: 'popup:customersSortPopup' }
        ] },
        { t: 'text', muted: true, text: 'No archived customers.' }
      ]
    ] }
  ]
});

/* The bar's ⋯ (CustomersBarActions: CPopupMenuButton). */
BB.popup('customersMorePopup', { items: [
  { icon: 'sticky-note', label: 'All notes (3)', open: 'sheet:customersAllNotes' },
  { icon: 'upload', label: 'Upload a list', open: 'sheet:customersUpload' }
] });

/* PeriodPicker(asPill): Today · This month · Custom dates · All time, the chosen one ticked. */
BB.popup('customersPeriodPopup', { items: [
  { label: 'Today', check: true },
  { label: 'This month' },
  { label: 'Custom dates', open: 'toast:Opens the date picker' },
  { label: 'All time' }
] });

/* CSortSelect(asPill). */
BB.popup('customersSortPopup', { items: [
  { label: 'Highest due first', check: true },
  { label: 'Newest first' },
  { label: 'Oldest first' },
  { label: 'Name A to Z' },
  { label: 'Name Z to A' }
] });

/* CAssigneeFilter on a phone: a person glyph at the end of the search row. */
BB.popup('customersAssigneePopup', { items: [
  { label: 'All', check: true },
  { label: 'Mine' },
  { label: 'Nobody yet' }
] });

/* A row's ⋯ (_RowMenu with lookAndWrite: the phone row has no eye or envelope beside it). */
BB.popup('customersRowPopup', { items: [
  { icon: 'eye', label: 'View their details', open: 'sheet:customersEdit' },
  { icon: 'mail', label: 'Write them an email', open: 'sheet:customersEmail' },
  { icon: 'receipt', label: 'Open', open: 'screen:customersStory' },
  { icon: 'sticky-note', label: 'Add a note (2)', open: 'sheet:customersNotes' },
  { icon: 'calendar-clock', label: 'Schedule a follow-up', open: 'sheet:customersSchedule' },
  { icon: 'plus', label: 'New invoice', open: 'sheet:invoicingRaisePatel' },
  { icon: 'file-signature', label: 'Create contract', open: 'screen:contractsForCustomer' },
  { icon: 'archive', label: 'Archive', open: 'sheet:customersArchive' },
  '-',
  { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:customersDelete' }
] });

BB.popup('customersRowPopupGreenLeaf', { items: [
  { icon: 'eye', label: 'View their details', open: 'sheet:customersEditGreenLeaf' },
  { icon: 'mail', label: 'Write them an email', open: 'sheet:customersEmailGreenLeaf' },
  { icon: 'receipt', label: 'Open', open: 'screen:customersStoryGreenLeaf' },
  { icon: 'sticky-note', label: 'Add a note (1)', open: 'sheet:customersNotesGreenLeaf' },
  { icon: 'calendar-clock', label: 'Schedule a follow-up', open: 'sheet:customersScheduleGreenLeaf' },
  { icon: 'plus', label: 'New invoice', open: 'sheet:invoicingRaiseGreenLeaf' },
  { icon: 'file-signature', label: 'Create contract', open: 'screen:contractsForCustomer' },
  { icon: 'archive', label: 'Archive', open: 'sheet:customersArchiveGreenLeaf' },
  '-',
  { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:customersDeleteGreenLeaf' }
] });

BB.popup('customersRowPopupOak', { items: [
  { icon: 'eye', label: 'View their details', open: 'sheet:customersEditOak' },
  { icon: 'mail', label: 'Write them an email', open: 'sheet:customersEmailOak' },
  { icon: 'receipt', label: 'Open', open: 'screen:customersStoryOak' },
  { icon: 'sticky-note', label: 'Add a note', open: 'sheet:customersNotesOak' },
  { icon: 'calendar-clock', label: 'Schedule a follow-up', open: 'sheet:customersScheduleOak' },
  { icon: 'plus', label: 'New invoice', open: 'sheet:invoicingRaiseOak' },
  { icon: 'file-signature', label: 'Create contract', open: 'screen:contractsForCustomer' },
  { icon: 'archive', label: 'Archive', open: 'sheet:customersArchiveOak' },
  '-',
  { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:customersDeleteOak' }
] });

/* Unused since the bar's ⋯ became a pop-up menu (customersMorePopup); kept so the id stays. */
BB.sheet('customersMore', {
  title: 'More',
  body: [
    { t: 'rows', items: [
      { icon: 'sticky-note', title: 'All notes (3)', open: 'sheet:customersAllNotes' },
      { icon: 'upload', title: 'Upload a list', open: 'sheet:customersUpload' }
    ] }
  ]
});

/* Unused since the period pill became a pop-up menu (customersPeriodPopup); kept so the id stays. */
BB.sheet('customersPeriod', {
  title: 'Show money from',
  body: [
    { t: 'rows', items: [
      { icon: 'check', title: 'Today', open: 'close' },
      { title: 'This month', open: 'close' },
      { title: 'Custom dates', open: 'toast:Opens the date picker' },
      { title: 'All time', open: 'close' }
    ] }
  ]
});

/* Unused since the sort pill became a pop-up menu (customersSortPopup); kept so the id stays. */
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

/* Unused since the person glyph became a pop-up menu (customersAssigneePopup); kept so the id stays. */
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


/* AddCustomerSheet: "More details" opens the other three fields in place. */
BB.sheet('customersAdd', {
  title: 'Add a customer',
  body: [
    { t: 'field', label: 'Who buys from you?', placeholder: 'Company or person', value: 'Oak & Co' },
    { t: 'field', label: 'Email (optional)', placeholder: 'them@example.com', kind: 'email' },
    { t: 'field', label: 'Phone (optional)', placeholder: '+44 …', kind: 'phone' },
    { t: 'fold', title: 'More details', body: [
      { t: 'field', label: 'Who you deal with there', placeholder: 'e.g. Priya, their office manager' },
      { t: 'field', label: 'Address', placeholder: 'The company\'s address' },
      { t: 'field', label: 'Anything worth remembering', placeholder: 'Pays on time, prefers WhatsApp, that kind of thing.', kind: 'area' }
    ] }
  ],
  actions: [
    { label: 'Add them', style: 'primary', icon: 'plus', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* Unused since "More details" became a fold in customersAdd; kept so the id stays. */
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
    { label: 'Add them', style: 'primary', icon: 'plus', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* UploadCustomersSheet: "Or paste a list instead" opens the paste box in place. On success the
   sheet closes and the page shows one line under the toolbar (here a toast with those words). */
BB.sheet('customersUpload', {
  title: 'Upload your customers',
  text: 'Attach a spreadsheet and I\'ll add everyone in it. Not sure of the shape? Grab the sample, fill in your customers, then upload it back. I\'ll skip anyone you already have.',
  full: true,
  body: [
    { t: 'button', label: 'Download the sample', icon: 'download', style: 'secondary', open: 'toast:Opens your phone\'s share sheet' },
    { t: 'button', label: 'Choose a file', icon: 'paperclip', style: 'secondary', open: 'toast:Opens your files' },
    { t: 'text', muted: true, text: 'CSV or Excel (.xlsx)' },
    { t: 'fold', title: 'Or paste a list instead', body: [
      { t: 'text', muted: true, text: 'A spreadsheet copied straight in, or a few lines. Put a header row on top in your own words: name, email, phone, address.' },
      { t: 'field', label: 'Paste your list', kind: 'area', placeholder: 'name, email, phone\nAcme Offices, priya@acme.com, 07700 900123\nBlue Cafe, noor@blue.co, 07700 900124', value: 'name, email, phone\nRiverside Deli, sam@riversidedeli.co.uk, 07700 900311\nHill Street Bakery, jo@hillstreet.co.uk, 07700 900312\nThe Corner Shop, ali@cornershop.co.uk, 07700 900313' }
    ] }
  ],
  actions: [
    { label: 'Add them all', style: 'primary', icon: 'upload', open: 'close+toast:Added 3 customers.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* Unused since the paste box became a fold in customersUpload; kept so the id stays. */
BB.sheet('customersUploadPaste', {
  title: 'Upload your customers',
  full: true,
  text: 'Attach a spreadsheet and I\'ll add everyone in it. Not sure of the shape? Grab the sample, fill in your customers, then upload it back. I\'ll skip anyone you already have.',
  body: [
    { t: 'button', label: 'Download the sample', icon: 'download', style: 'secondary', open: 'toast:Opens your phone\'s share sheet' },
    { t: 'button', label: 'Choose a file', icon: 'paperclip', style: 'secondary', open: 'toast:Opens your files' },
    { t: 'text', muted: true, text: 'CSV or Excel (.xlsx)' },
    { t: 'text', muted: true, text: 'A spreadsheet copied straight in, or a few lines. Put a header row on top in your own words: name, email, phone, address.' },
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

/* CustomerNotesSheet: Add note adds it to the list in this same sheet (the box clears); the
   pencil edits a note in place (MoneyNoteCard), the bin asks first (confirmAction sheet). */
BB.sheet('customersNotes', {
  title: 'Notes · Patel Homes',
  text: 'These are your own words, so you can fix one or take it off. What happened to them - a deal, an invoice, a payment - stays as it happened.',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', kind: 'area', placeholder: 'Add a note - a call, a reply, a next step…' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'primary', disabled: true },
    { t: 'card', body: [
      { t: 'inline', value: 'Called about INV-0001 - Ravi said the payment goes out on Friday.', kind: 'area', hint: '20 Dec 2026 · edited', save: 'Save' }
    ], buttons: [
      { label: 'Delete note', icon: 'trash-2', style: 'quiet', open: 'sheet:customersNoteDelete' }
    ] },
    { t: 'card', body: [
      { t: 'inline', value: 'Ravi wants the January afternoon tea cakes a week early for their open house.', kind: 'area', hint: '18 Dec 2026', save: 'Save' }
    ], buttons: [
      { label: 'Delete note', icon: 'trash-2', style: 'quiet', open: 'sheet:customersNoteDelete' }
    ] }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

/* Unused since a note is edited in place (t:'inline' in the notes sheets); kept so the id stays. */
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


/* Unused since the row's ⋯ became a pop-up menu (customersRowPopup); kept so the id stays. */
BB.sheet('customersRowMenu', {
  title: 'More for Patel Homes',
  body: [
    { t: 'rows', items: [
      { icon: 'eye', title: 'View their details', open: 'sheet:customersEdit' },
      { icon: 'mail', title: 'Write them an email', open: 'sheet:customersEmail' },
      { icon: 'receipt', title: 'Open', open: 'close+screen:customersStory' },
      { icon: 'sticky-note', title: 'Add a note (2)', open: 'sheet:customersNotes' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'sheet:customersSchedule' },
      { icon: 'plus', title: 'New invoice', open: 'sheet:invoicingRaisePatel' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contractsForCustomer' },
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

/* CustomerEmailSheet: one sheet whose body changes in place - the ask, then "Writing it…", then
   the draft, then the sent line. Each step is drawn as the same sheet re-opened. */
BB.sheet('customersEmail', {
  title: 'Email Patel Homes',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'text', text: 'Tell me what you want to say to Patel Homes and I\'ll write it. Not sure where to start? Tap one of these.' },
    { t: 'chips', items: ['Follow up on our last order', 'Thank them for their business', 'Let them know about something new', 'Check in and see how things are', 'Offer to send a quote'], sel: -1 },
    { t: 'field', label: 'What should this email say?', kind: 'area', placeholder: 'For example: thank them for the June order and let them know the new menu is out.', value: 'Thank them for the December order and remind them INV-0001 is now due.' },
    { t: 'text', muted: true, text: 'I\'ll never make up a price or a promise.' },
    { t: 'button', label: 'Write it', icon: 'mail', style: 'primary', open: 'close+sheet:customersEmailDraft' }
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
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:customersEmailSent' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'button', label: 'Start again', icon: 'arrow-left', style: 'secondary', open: 'close+sheet:customersEmail' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersEmailSent', {
  title: 'Email Patel Homes',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'note', text: 'It has gone to ravi@patelhomes.co.uk. Your email log is where you will see if it bounces.' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'button', label: 'Start again', icon: 'arrow-left', style: 'secondary', open: 'close+sheet:customersEmail' }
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


/* Schedule something (scheduler/schedule_flow.dart): the one Schedule popup, opened on step 2 with this one already chosen.
   Back on step 2 reaches step 1 (What); each quick pick on step 3 changes the step in place (one sheet per state here). */
BB.sheet('customersScheduleWhat', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Step 1 of 3",
          done: false
        },
        {
          title: "Details",
          sub: "",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "What should I do?"
    },
    {
      t: "rows",
      title: "SEND",
      items: [
        {
          icon: "mail",
          title: "Schedule an email",
          sub: "One email to one person, sent at the time you pick, exactly as you read it.",
          open: "close+sheet:automationsNewEmail"
        }
      ]
    },
    {
      t: "rows",
      title: "SHARE",
      items: [
        {
          icon: "megaphone",
          title: "Schedule a social media post",
          sub: "A reminder at post time with your words ready to copy, then you mark it posted.",
          open: "close+sheet:automationsNewPost"
        }
      ]
    },
    {
      t: "rows",
      title: "CUSTOMERS",
      items: [
        {
          icon: "user-check",
          title: "Schedule a follow-up with someone",
          sub: "A follow-up on your calendar, and a reminder at the time. I can draft the email for you then.",
          open: "close+sheet:customersSchedule"
        }
      ]
    },
    {
      t: "rows",
      title: "MONEY",
      items: [
        {
          icon: "receipt",
          title: "Schedule a payment reminder",
          sub: "A polite reminder about one unpaid invoice. A repeat stops by itself once it is paid.",
          open: "close+sheet:automationsNewRemind"
        },
        {
          icon: "repeat",
          title: "Schedule a repeating invoice",
          sub: "The same invoice raised for a customer at the time you pick, every week or month.",
          open: "close+sheet:automationsNewInvoice"
        }
      ]
    },
    {
      t: "rows",
      title: "REPORTS",
      items: [
        {
          icon: "file-text",
          title: "Schedule a report",
          sub: "Your sales, funds due, customers or the full summary, emailed to you with the PDF.",
          open: "close+sheet:automationsNewReport"
        },
        {
          icon: "sun",
          title: "Schedule the morning brief",
          sub: "What needs you today and what is coming up, emailed first thing.",
          open: "close+sheet:automationsNewBrief"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:customersSchedule"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('customersScheduleLeadMenu', {
  items: [
    {
      label: "Riverside Deli",
      check: false
    },
    {
      label: "Hill Street Hotel",
      check: false
    },
    {
      label: "Bloom Florists",
      check: false
    },
    {
      label: "Camden Coffee Co",
      check: false
    }
  ]
});

BB.popup('customersScheduleCustomerMenu', {
  items: [
    {
      label: "Patel Homes",
      check: true
    },
    {
      label: "Green Leaf Cafe",
      check: false
    },
    {
      label: "Oak & Co",
      check: false
    }
  ]
});

BB.sheet('customersSchedule', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Step 2 of 3",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "Schedule a follow-up with someone"
    },
    {
      t: "text",
      muted: true,
      text: "Who"
    },
    {
      t: "segmented",
      items: [
        "A lead",
        "A customer"
      ],
      sel: 1,
      bodies: [
        [
          {
            t: "field",
            label: "The lead",
            kind: "select",
            value: "Choose…",
            open: "popup:customersScheduleLeadMenu"
          }
        ],
        [
          {
            t: "field",
            label: "The customer",
            kind: "select",
            value: "Patel Homes",
            open: "popup:customersScheduleCustomerMenu"
          }
        ]
      ]
    },
    {
      t: "field",
      label: "A note for yourself",
      kind: "area",
      placeholder: "",
      hint: "Like “Ask about the second order”."
    },
    {
      t: "rows",
      items: [
        {
          title: "Draft the email for me at the time",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "section",
      title: "HOW IT WILL LOOK"
    },
    {
      t: "card",
      icon: "user-check",
      text: "A follow-up with Patel Homes on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleWhat"
    },
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:customersScheduleWhen"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleWhen', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleWhenMonday"
        }
      ],
      sel: -1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "text",
      muted: true,
      text: "Tell me when, and I'll show you exactly what happens."
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      disabled: true
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleWhenTomorrow', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "tomorrow at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleWhenMonday"
        }
      ],
      sel: 0
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Patel Homes",
      text: "A follow-up with Patel Homes on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nWednesday 23 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for tomorrow at 9:00 am: Follow up with Patel Homes."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleWhenMonday', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "next monday at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleWhenMonday"
        }
      ],
      sel: 1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Patel Homes",
      text: "A follow-up with Patel Homes on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nMonday 28 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for Monday 28 December at 9:00 am: Follow up with Patel Homes."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

/* Schedule something (scheduler/schedule_flow.dart): the one Schedule popup, opened on step 2 with this one already chosen.
   Back on step 2 reaches step 1 (What); each quick pick on step 3 changes the step in place (one sheet per state here). */
BB.sheet('customersScheduleWhatGreenLeaf', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Step 1 of 3",
          done: false
        },
        {
          title: "Details",
          sub: "",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "What should I do?"
    },
    {
      t: "rows",
      title: "SEND",
      items: [
        {
          icon: "mail",
          title: "Schedule an email",
          sub: "One email to one person, sent at the time you pick, exactly as you read it.",
          open: "close+sheet:automationsNewEmail"
        }
      ]
    },
    {
      t: "rows",
      title: "SHARE",
      items: [
        {
          icon: "megaphone",
          title: "Schedule a social media post",
          sub: "A reminder at post time with your words ready to copy, then you mark it posted.",
          open: "close+sheet:automationsNewPost"
        }
      ]
    },
    {
      t: "rows",
      title: "CUSTOMERS",
      items: [
        {
          icon: "user-check",
          title: "Schedule a follow-up with someone",
          sub: "A follow-up on your calendar, and a reminder at the time. I can draft the email for you then.",
          open: "close+sheet:customersScheduleGreenLeaf"
        }
      ]
    },
    {
      t: "rows",
      title: "MONEY",
      items: [
        {
          icon: "receipt",
          title: "Schedule a payment reminder",
          sub: "A polite reminder about one unpaid invoice. A repeat stops by itself once it is paid.",
          open: "close+sheet:automationsNewRemind"
        },
        {
          icon: "repeat",
          title: "Schedule a repeating invoice",
          sub: "The same invoice raised for a customer at the time you pick, every week or month.",
          open: "close+sheet:automationsNewInvoice"
        }
      ]
    },
    {
      t: "rows",
      title: "REPORTS",
      items: [
        {
          icon: "file-text",
          title: "Schedule a report",
          sub: "Your sales, funds due, customers or the full summary, emailed to you with the PDF.",
          open: "close+sheet:automationsNewReport"
        },
        {
          icon: "sun",
          title: "Schedule the morning brief",
          sub: "What needs you today and what is coming up, emailed first thing.",
          open: "close+sheet:automationsNewBrief"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:customersScheduleGreenLeaf"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('customersScheduleGreenLeafLeadMenu', {
  items: [
    {
      label: "Riverside Deli",
      check: false
    },
    {
      label: "Hill Street Hotel",
      check: false
    },
    {
      label: "Bloom Florists",
      check: false
    },
    {
      label: "Camden Coffee Co",
      check: false
    }
  ]
});

BB.popup('customersScheduleGreenLeafCustomerMenu', {
  items: [
    {
      label: "Patel Homes",
      check: false
    },
    {
      label: "Green Leaf Cafe",
      check: true
    },
    {
      label: "Oak & Co",
      check: false
    }
  ]
});

BB.sheet('customersScheduleGreenLeaf', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Step 2 of 3",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "Schedule a follow-up with someone"
    },
    {
      t: "text",
      muted: true,
      text: "Who"
    },
    {
      t: "segmented",
      items: [
        "A lead",
        "A customer"
      ],
      sel: 1,
      bodies: [
        [
          {
            t: "field",
            label: "The lead",
            kind: "select",
            value: "Choose…",
            open: "popup:customersScheduleGreenLeafLeadMenu"
          }
        ],
        [
          {
            t: "field",
            label: "The customer",
            kind: "select",
            value: "Green Leaf Cafe",
            open: "popup:customersScheduleGreenLeafCustomerMenu"
          }
        ]
      ]
    },
    {
      t: "field",
      label: "A note for yourself",
      kind: "area",
      placeholder: "",
      hint: "Like “Ask about the second order”."
    },
    {
      t: "rows",
      items: [
        {
          title: "Draft the email for me at the time",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "section",
      title: "HOW IT WILL LOOK"
    },
    {
      t: "card",
      icon: "user-check",
      text: "A follow-up with Green Leaf Cafe on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleWhatGreenLeaf"
    },
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:customersScheduleWhenGreenLeaf"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleWhenGreenLeaf', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleGreenLeafWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleGreenLeafWhenMonday"
        }
      ],
      sel: -1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "text",
      muted: true,
      text: "Tell me when, and I'll show you exactly what happens."
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleGreenLeaf"
    },
    {
      label: "Schedule it",
      style: "primary",
      disabled: true
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleGreenLeafWhenTomorrow', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "tomorrow at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleGreenLeafWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleGreenLeafWhenMonday"
        }
      ],
      sel: 0
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Green Leaf Cafe",
      text: "A follow-up with Green Leaf Cafe on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nWednesday 23 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleGreenLeaf"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for tomorrow at 9:00 am: Follow up with Green Leaf Cafe."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleGreenLeafWhenMonday', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "next monday at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleGreenLeafWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleGreenLeafWhenMonday"
        }
      ],
      sel: 1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Green Leaf Cafe",
      text: "A follow-up with Green Leaf Cafe on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nMonday 28 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleGreenLeaf"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for Monday 28 December at 9:00 am: Follow up with Green Leaf Cafe."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

/* Schedule something (scheduler/schedule_flow.dart): the one Schedule popup, opened on step 2 with this one already chosen.
   Back on step 2 reaches step 1 (What); each quick pick on step 3 changes the step in place (one sheet per state here). */
BB.sheet('customersScheduleWhatOak', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Step 1 of 3",
          done: false
        },
        {
          title: "Details",
          sub: "",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "What should I do?"
    },
    {
      t: "rows",
      title: "SEND",
      items: [
        {
          icon: "mail",
          title: "Schedule an email",
          sub: "One email to one person, sent at the time you pick, exactly as you read it.",
          open: "close+sheet:automationsNewEmail"
        }
      ]
    },
    {
      t: "rows",
      title: "SHARE",
      items: [
        {
          icon: "megaphone",
          title: "Schedule a social media post",
          sub: "A reminder at post time with your words ready to copy, then you mark it posted.",
          open: "close+sheet:automationsNewPost"
        }
      ]
    },
    {
      t: "rows",
      title: "CUSTOMERS",
      items: [
        {
          icon: "user-check",
          title: "Schedule a follow-up with someone",
          sub: "A follow-up on your calendar, and a reminder at the time. I can draft the email for you then.",
          open: "close+sheet:customersScheduleOak"
        }
      ]
    },
    {
      t: "rows",
      title: "MONEY",
      items: [
        {
          icon: "receipt",
          title: "Schedule a payment reminder",
          sub: "A polite reminder about one unpaid invoice. A repeat stops by itself once it is paid.",
          open: "close+sheet:automationsNewRemind"
        },
        {
          icon: "repeat",
          title: "Schedule a repeating invoice",
          sub: "The same invoice raised for a customer at the time you pick, every week or month.",
          open: "close+sheet:automationsNewInvoice"
        }
      ]
    },
    {
      t: "rows",
      title: "REPORTS",
      items: [
        {
          icon: "file-text",
          title: "Schedule a report",
          sub: "Your sales, funds due, customers or the full summary, emailed to you with the PDF.",
          open: "close+sheet:automationsNewReport"
        },
        {
          icon: "sun",
          title: "Schedule the morning brief",
          sub: "What needs you today and what is coming up, emailed first thing.",
          open: "close+sheet:automationsNewBrief"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:customersScheduleOak"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('customersScheduleOakLeadMenu', {
  items: [
    {
      label: "Riverside Deli",
      check: false
    },
    {
      label: "Hill Street Hotel",
      check: false
    },
    {
      label: "Bloom Florists",
      check: false
    },
    {
      label: "Camden Coffee Co",
      check: false
    }
  ]
});

BB.popup('customersScheduleOakCustomerMenu', {
  items: [
    {
      label: "Patel Homes",
      check: false
    },
    {
      label: "Green Leaf Cafe",
      check: false
    },
    {
      label: "Oak & Co",
      check: true
    }
  ]
});

BB.sheet('customersScheduleOak', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Step 2 of 3",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "Schedule a follow-up with someone"
    },
    {
      t: "text",
      muted: true,
      text: "Who"
    },
    {
      t: "segmented",
      items: [
        "A lead",
        "A customer"
      ],
      sel: 1,
      bodies: [
        [
          {
            t: "field",
            label: "The lead",
            kind: "select",
            value: "Choose…",
            open: "popup:customersScheduleOakLeadMenu"
          }
        ],
        [
          {
            t: "field",
            label: "The customer",
            kind: "select",
            value: "Oak & Co",
            open: "popup:customersScheduleOakCustomerMenu"
          }
        ]
      ]
    },
    {
      t: "field",
      label: "A note for yourself",
      kind: "area",
      placeholder: "",
      hint: "Like “Ask about the second order”."
    },
    {
      t: "rows",
      items: [
        {
          title: "Draft the email for me at the time",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "section",
      title: "HOW IT WILL LOOK"
    },
    {
      t: "card",
      icon: "user-check",
      text: "A follow-up with Oak & Co on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleWhatOak"
    },
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:customersScheduleWhenOak"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleWhenOak', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleOakWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleOakWhenMonday"
        }
      ],
      sel: -1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Oak & Co"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "text",
      muted: true,
      text: "Tell me when, and I'll show you exactly what happens."
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleOak"
    },
    {
      label: "Schedule it",
      style: "primary",
      disabled: true
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleOakWhenTomorrow', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "tomorrow at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleOakWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleOakWhenMonday"
        }
      ],
      sel: 0
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Oak & Co"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Oak & Co",
      text: "A follow-up with Oak & Co on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nWednesday 23 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleOak"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for tomorrow at 9:00 am: Follow up with Oak & Co."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('customersScheduleOakWhenMonday', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "next monday at 9am",
      placeholder: "tomorrow at 6pm",
      hint: "In your own words, like “tomorrow at 6pm”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:customersScheduleOakWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:customersScheduleOakWhenMonday"
        }
      ],
      sel: 1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Follow up with Oak & Co"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "user-check",
      title: "Follow up with Oak & Co",
      text: "A follow-up with Oak & Co on your calendar.\nAt the time I'll remind you and draft the email for you to read.\n\nReaches: You\n\nMonday 28 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:customersScheduleOak"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for Monday 28 December at 9:00 am: Follow up with Oak & Co."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

/* Kept for old links: the customer picker is now a pop-up (customersScheduleCustomerMenu) and typing is the When field itself. */
BB.sheet('customersSchedulePick', { title: 'The customer', body: [ { t: 'rows', items: [ { icon: 'check', title: 'Patel Homes', open: 'close' }, { title: 'Green Leaf Cafe', open: 'close' }, { title: 'Oak & Co', open: 'close' } ] } ] });

BB.sheet('customersScheduleType', { title: 'When', body: [ { t: 'field', label: 'When', placeholder: 'tomorrow at 6pm', hint: 'In your own words, like “tomorrow at 6pm”.' } ], actions: [ { label: 'Next', style: 'primary', open: 'close' } ] });


/* CustomerStoryScreen. Its ⋯ opens a real bottom sheet (showCereberaSheet with _ActionsSheet):
   picking a row closes it, then opens the next thing. Delete, once confirmed, leaves the page. */
BB.screen('customersStory', {
  hub: 'Customer',
  title: 'Patel Homes',
  large: true,
  actions: [ { icon: 'ellipsis', label: 'More actions', open: 'sheet:customersStoryMore' } ],
  body: [
    { t: 'stats', items: [
      { label: 'Funds due from them', value: '£420.00', ground: 'warning' },
      { label: 'They have paid', value: '£0.00', ground: 'success' }
    ] },
    { t: 'card', tone: 'danger', title: 'Overdue', value: '£420.00 · 1 late' },
    { t: 'text', text: 'Ravi Patel · ravi@patelhomes.co.uk · 020 7946 0321 · 14 Elm Road, London N1 4QT' },
    { t: 'section', title: 'DEALS' },
    { t: 'card', title: 'Afternoon tea cakes, monthly', value: '£180.00', badge: { label: 'They said yes', tone: 'success' } },
    { t: 'section', title: 'INVOICES' },
    { t: 'card', title: 'INV-0001', text: 'Pay by 13 Dec 2026', value: '£420.00', badge: { label: 'Overdue', tone: 'danger' } },
    { t: 'section', title: 'FOLLOW-UPS', action: { label: 'Plan a follow-up', open: 'sheet:customersFollowUpPlan' } },
    { t: 'card', title: 'Call Ravi about the January order', text: 'With a customer · 23 Dec, 10:00', buttons: [
      { label: 'Done', icon: 'check', style: 'secondary', open: 'remove+toast:Marked done. Its reminders stop.' }
    ] }
  ]
});

BB.sheet('customersStoryMore', {
  title: 'Patel Homes',
  body: [
    { t: 'rows', items: [
      { icon: 'mail', title: 'Email', open: 'close+sheet:customersEmail' },
      { icon: 'sticky-note', title: 'Write a note', open: 'close+sheet:customersNotes' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'close+sheet:customersSchedule' },
      { icon: 'plus', title: 'New invoice', open: 'close+sheet:invoicingRaisePatel' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contractsForCustomer' },
      { icon: 'pencil', title: 'Edit', open: 'close+sheet:customersEdit' },
      { icon: 'archive', title: 'Archive', open: 'close+sheet:customersArchive' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:customersStoryDelete' }
    ] }
  ]
});

/* Delete from their own page: the confirm closes, then the page goes back to the book. */
BB.sheet('customersStoryDelete', {
  title: 'Delete Patel Homes?',
  text: 'This deletes them and everything with them - their deals, invoices, quotes and notes - and cannot be undone. Any money already in your books is reversed, not hidden. If you only want them off your list, archive them instead.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+back' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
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
  actions: [ { icon: 'ellipsis', label: 'More actions', open: 'sheet:customersStoryMoreGreenLeaf' } ],
  body: [
    { t: 'stats', items: [
      { label: 'Funds due from them', value: '£0.00', ground: 'warning' },
      { label: 'They have paid', value: '£360.00', ground: 'success' }
    ] },
    { t: 'card', title: 'Overdue', value: 'None' },
    { t: 'text', text: 'Mia Green · mia@greenleafcafe.co.uk · 020 7946 0458 · 3 Market Lane, London E8 2LP' },
    { t: 'section', title: 'DEALS' },
    { t: 'empty', icon: 'handshake', text: 'Nothing in the pipeline with them yet.' },
    { t: 'section', title: 'INVOICES' },
    { t: 'card', title: 'INV-0002', text: 'Pay by 8 Dec 2026', value: '£180.00', badge: { label: 'Paid', tone: 'success' } },
    { t: 'card', title: 'INV-0003', text: 'Pay by 15 Dec 2026', value: '£180.00', badge: { label: 'Paid', tone: 'success' } },
    { t: 'section', title: 'FOLLOW-UPS', action: { label: 'Plan a follow-up', open: 'sheet:customersFollowUpPlanGreenLeaf' } },
    { t: 'text', muted: true, text: 'Nothing planned. Plan one and it shows here until you mark it done.' }
  ]
});

BB.sheet('customersStoryMoreGreenLeaf', {
  title: 'Green Leaf Cafe',
  body: [
    { t: 'rows', items: [
      { icon: 'mail', title: 'Email', open: 'close+sheet:customersEmailGreenLeaf' },
      { icon: 'sticky-note', title: 'Write a note', open: 'close+sheet:customersNotesGreenLeaf' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'close+sheet:customersScheduleGreenLeaf' },
      { icon: 'plus', title: 'New invoice', open: 'close+sheet:invoicingRaiseGreenLeaf' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contractsForCustomer' },
      { icon: 'pencil', title: 'Edit', open: 'close+sheet:customersEditGreenLeaf' },
      { icon: 'archive', title: 'Archive', open: 'close+sheet:customersArchiveGreenLeaf' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:customersStoryDeleteGreenLeaf' }
    ] }
  ]
});

BB.sheet('customersStoryDeleteGreenLeaf', {
  title: 'Delete Green Leaf Cafe?',
  text: 'This deletes them and everything with them - their deals, invoices, quotes and notes - and cannot be undone. Any money already in your books is reversed, not hidden. If you only want them off your list, archive them instead.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+back' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersFollowUpPlanGreenLeaf', {
  title: 'Plan a follow-up',
  body: [
    { t: 'field', label: 'What to do', value: 'Follow up with Green Leaf Cafe' },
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

/* Unused since the row's ⋯ became a pop-up menu (customersRowPopupGreenLeaf) and the page's ⋯
   opens customersStoryMoreGreenLeaf; kept so the id stays. */
BB.sheet('customersRowMenuGreenLeaf', {
  title: 'Green Leaf Cafe',
  body: [
    { t: 'rows', items: [
      { icon: 'eye', title: 'View their details', open: 'sheet:customersEditGreenLeaf' },
      { icon: 'mail', title: 'Write them an email', open: 'sheet:customersEmailGreenLeaf' },
      { icon: 'receipt', title: 'Open', open: 'close+screen:customersStoryGreenLeaf' },
      { icon: 'sticky-note', title: 'Add a note (1)', open: 'sheet:customersNotesGreenLeaf' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'sheet:customersScheduleGreenLeaf' },
      { icon: 'plus', title: 'New invoice', open: 'sheet:invoicingRaiseGreenLeaf' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contractsForCustomer' },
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
    { t: 'chips', items: ['Follow up on our last order', 'Thank them for their business', 'Let them know about something new', 'Check in and see how things are', 'Offer to send a quote'], sel: -1 },
    { t: 'field', label: 'What should this email say?', kind: 'area', placeholder: 'For example: thank them for the June order and let them know the new menu is out.', value: 'Thank them for their business' },
    { t: 'text', muted: true, text: 'I\'ll never make up a price or a promise.' },
    { t: 'button', label: 'Write it', icon: 'mail', style: 'primary', open: 'close+sheet:customersEmailDraftGreenLeaf' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersEmailDraftGreenLeaf', {
  title: 'Email Green Leaf Cafe',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'field', label: 'To', kind: 'email', value: 'mia@greenleafcafe.co.uk' },
    { t: 'field', label: 'Subject', value: 'Thank you from Bright Bakes' },
    { t: 'field', label: 'Email', kind: 'area', value: 'Hi Mia,\n\nThank you for your business this year - it has been a joy baking for Green Leaf Cafe.\n\nBest wishes,\nRajesh Kumar\nBright Bakes Ltd' },
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:customersEmailSentGreenLeaf' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'button', label: 'Start again', icon: 'arrow-left', style: 'secondary', open: 'close+sheet:customersEmailGreenLeaf' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersEmailSentGreenLeaf', {
  title: 'Email Green Leaf Cafe',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'note', text: 'It has gone to mia@greenleafcafe.co.uk. Your email log is where you will see if it bounces.' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'button', label: 'Start again', icon: 'arrow-left', style: 'secondary', open: 'close+sheet:customersEmailGreenLeaf' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersNotesGreenLeaf', {
  title: 'Notes · Green Leaf Cafe',
  text: 'These are your own words, so you can fix one or take it off. What happened to them - a deal, an invoice, a payment - stays as it happened.',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', kind: 'area', placeholder: 'Add a note - a call, a reply, a next step…' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'primary', disabled: true },
    { t: 'card', body: [
      { t: 'inline', value: 'Wants the gluten-free scones added to the weekly order from January.', kind: 'area', hint: '19 Dec 2026', save: 'Save' }
    ], buttons: [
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
  actions: [ { icon: 'ellipsis', label: 'More actions', open: 'sheet:customersStoryMoreOak' } ],
  body: [
    { t: 'stats', items: [
      { label: 'Funds due from them', value: '£0.00', ground: 'warning' },
      { label: 'They have paid', value: '£0.00', ground: 'success' }
    ] },
    { t: 'card', title: 'Overdue', value: 'None' },
    { t: 'text', text: 'Daniel Oak · daniel@oakandco.co.uk' },
    { t: 'section', title: 'DEALS' },
    { t: 'card', title: 'Office party cake order', value: '£240.00', badge: { label: 'Priced it up', tone: 'warning' } },
    { t: 'section', title: 'INVOICES' },
    { t: 'empty', icon: 'receipt', text: 'Nothing billed to them yet.' },
    { t: 'section', title: 'FOLLOW-UPS', action: { label: 'Plan a follow-up', open: 'sheet:customersFollowUpPlanOak' } },
    { t: 'text', muted: true, text: 'Nothing planned. Plan one and it shows here until you mark it done.' }
  ]
});

BB.sheet('customersStoryMoreOak', {
  title: 'Oak & Co',
  body: [
    { t: 'rows', items: [
      { icon: 'mail', title: 'Email', open: 'close+sheet:customersEmailOak' },
      { icon: 'sticky-note', title: 'Write a note', open: 'close+sheet:customersNotesOak' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'close+sheet:customersScheduleOak' },
      { icon: 'plus', title: 'New invoice', open: 'close+sheet:invoicingRaiseOak' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contractsForCustomer' },
      { icon: 'pencil', title: 'Edit', open: 'close+sheet:customersEditOak' },
      { icon: 'archive', title: 'Archive', open: 'close+sheet:customersArchiveOak' }
    ] },
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:customersStoryDeleteOak' }
    ] }
  ]
});

BB.sheet('customersStoryDeleteOak', {
  title: 'Delete Oak & Co?',
  text: 'This deletes them and everything with them - their deals, invoices, quotes and notes - and cannot be undone. Any money already in your books is reversed, not hidden. If you only want them off your list, archive them instead.',
  actions: [
    { label: 'Delete', style: 'danger', open: 'close+back' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('customersFollowUpPlanOak', {
  title: 'Plan a follow-up',
  body: [
    { t: 'field', label: 'What to do', value: 'Follow up with Oak & Co' },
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

/* Unused since the row's ⋯ became a pop-up menu (customersRowPopupOak) and the page's ⋯
   opens customersStoryMoreOak; kept so the id stays. */
BB.sheet('customersRowMenuOak', {
  title: 'Oak & Co',
  body: [
    { t: 'rows', items: [
      { icon: 'eye', title: 'View their details', open: 'sheet:customersEditOak' },
      { icon: 'mail', title: 'Write them an email', open: 'sheet:customersEmailOak' },
      { icon: 'receipt', title: 'Open', open: 'close+screen:customersStoryOak' },
      { icon: 'sticky-note', title: 'Add a note', open: 'sheet:customersNotesOak' },
      { icon: 'calendar-clock', title: 'Schedule a follow-up', open: 'sheet:customersScheduleOak' },
      { icon: 'plus', title: 'New invoice', open: 'sheet:invoicingRaiseOak' },
      { icon: 'file-signature', title: 'Create contract', open: 'close+screen:contractsForCustomer' },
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
    { t: 'chips', items: ['Follow up on our last order', 'Thank them for their business', 'Let them know about something new', 'Check in and see how things are', 'Offer to send a quote'], sel: -1 },
    { t: 'field', label: 'What should this email say?', kind: 'area', placeholder: 'For example: thank them for the June order and let them know the new menu is out.', value: 'Offer to send a quote' },
    { t: 'text', muted: true, text: 'I\'ll never make up a price or a promise.' },
    { t: 'button', label: 'Write it', icon: 'mail', style: 'primary', open: 'close+sheet:customersEmailDraftOak' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersEmailDraftOak', {
  title: 'Email Oak & Co',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'field', label: 'To', kind: 'email', value: 'daniel@oakandco.co.uk' },
    { t: 'field', label: 'Subject', value: 'Your office party cakes' },
    { t: 'field', label: 'Email', kind: 'area', value: 'Hi Daniel,\n\nThank you for asking about cakes for your office party. I would be glad to send you a quote - just tell me the date and how many people.\n\nBest wishes,\nRajesh Kumar\nBright Bakes Ltd' },
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:customersEmailSentOak' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'button', label: 'Start again', icon: 'arrow-left', style: 'secondary', open: 'close+sheet:customersEmailOak' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersEmailSentOak', {
  title: 'Email Oak & Co',
  text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
  full: true,
  body: [
    { t: 'note', text: 'It has gone to daniel@oakandco.co.uk. Your email log is where you will see if it bounces.' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } },
    { t: 'button', label: 'Start again', icon: 'arrow-left', style: 'secondary', open: 'close+sheet:customersEmailOak' }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

BB.sheet('customersNotesOak', {
  title: 'Notes · Oak & Co',
  text: 'These are your own words, so you can fix one or take it off. What happened to them - a deal, an invoice, a payment - stays as it happened.',
  full: true,
  body: [
    { t: 'field', label: 'Add a note', kind: 'area', placeholder: 'Add a note - a call, a reply, a next step…' },
    { t: 'button', label: 'Add note', icon: 'plus', style: 'primary', disabled: true },
    { t: 'text', text: 'No notes yet. Add the first one above.' }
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
/* Invoicing (phone): money_screen.dart _raiseInBar, invoices_tab.dart, invoice_screen.dart,
   invoice_search_screen.dart and their sheets. Books (`money`): books_screen.dart.
   Pop-up menus (CPopupMenuButton, DropdownButton) are BB.popup; the status pills switch the list in place. */
(function () {
  var LEAD = 'Raise it, send it, get paid - and chase it in plain English when it runs late. Every invoice downloads as a PDF.';
  var INV = {
    '': { no: 'INV-0001', who: 'Patel Homes', value: '£420.00', text: 'INV-0001 · Afternoon tea cakes\nDue 13 Dec 2026 · 9d late', badge: { label: 'Overdue', tone: 'danger' } },
    Inv2: { no: 'INV-0002', who: 'Green Leaf Cafe', value: '£180.00', text: 'INV-0002 · Afternoon tea cakes, monthly\nDue 29 Dec 2026', badge: { label: 'Waiting to be paid', tone: 'warning' } },
    Inv3: { no: 'INV-0003', who: 'Oak & Co', value: '£96.00', text: 'INV-0003 · Celebration cake\nDue 30 Nov 2026', badge: { label: 'Paid', tone: 'success' } },
    Inv4: { no: 'INV-0004', who: 'Oak & Co', value: '£180.00', text: 'INV-0004 · Afternoon tea cakes, monthly\nDue 5 Jan 2027', badge: { label: 'Draft', tone: 'info' } }
  };

  // InvoiceCard._phoneCard (blocks/money.js invoiceCard): the grey receipt mark, the name with the amount on the
  // same line, the meta line, then "Due …" with "9d late" in red and the badge and ⋯ at the end. The whole card
  // opens the invoice; the ⋯ is the row's pop-up menu.
  function card(k) {
    var i = INV[k], ln = i.text.split('\n'), due = ln[1].split(' · ');
    return {
      t: 'invoiceCard', who: i.who, value: i.value, meta: ln[0], due: due[0], late: due[1] || '', badge: i.badge,
      open: 'screen:invoicingDetail' + k,
      actions: [ { icon: 'ellipsis', label: 'More for ' + i.no, open: 'popup:invoicingRowMenu' + k } ]
    };
  }
  function line(words) { return [ { t: 'text', muted: true, text: words } ]; }

  // _Toolbar on a phone: the search field (opens the search page), then the assignee, period,
  // customer and sort icons (each a pop-up menu), then the status pills, which re-filter in place.
  function toolbar(bodies) {
    return [
      { t: 'search', placeholder: 'Search invoices', open: 'screen:invoicingSearch', tools: [
        { icon: 'users', label: 'Show who it is given to', open: 'popup:invoicingAssigneeMenu' },
        { icon: 'calendar-days', label: 'Show invoices from', open: 'popup:invoicingPeriodMenu' },
        { icon: 'list-filter', label: 'Customer', open: 'popup:invoicingCustomerMenu' },
        { icon: 'arrow-up-down', label: 'Sort invoices', open: 'popup:invoicingSortMenu' }
      ] },
      { t: 'chips', items: ['All', 'Waiting', 'Overdue', 'Paid', 'Drafts'], sel: 0, bodies: bodies }
    ];
  }
  function book(bodies) {
    return {
      hub: 'Accounting Hub',
      title: 'Invoicing',
      large: true,
      // _raiseInBar: Your bank details (the pay-to sheet, /banking#pay-to) and Raise an invoice, as icons.
      actions: [
        { icon: 'landmark', label: 'Your bank details', open: 'sheet:bankingDetails' },
        { icon: 'plus', label: 'Raise an invoice', open: 'sheet:invoicingRaise' }
      ],
      body: [
        { t: 'intro', text: LEAD },
        {
          t: 'stats', strip: true,
          items: [
            { label: 'Waiting to be paid', value: '£180.00' },
            { label: 'Overdue', value: '£420.00' },
            { label: 'Paid', value: '£96.00' }
          ]
        }
      ].concat(toolbar(bodies))
    };
  }

  BB.screen('invoicing', book([
    [ card(''), card('Inv2'), card('Inv3'), card('Inv4') ],
    [ card('Inv2') ],
    [ card('') ],
    [ card('Inv3') ],
    [ card('Inv4') ]
  ]));

  // "Mine" and "Nobody yet" are the same page with the assignee filter changed (the app changes the
  // list in place; these two pages are kept only as the filtered states).
  var MINE = line('Nothing\'s been given to you here yet.');
  BB.screen('invoicingMine', book([ MINE, MINE, MINE, MINE, MINE ]));
  var NONE = line('Everything here has someone looking after it.');
  BB.screen('invoicingNobody', book([ [ card('Inv3'), card('Inv4') ], NONE, NONE, [ card('Inv3') ], [ card('Inv4') ] ]));

  /* ---- the toolbar's pop-up menus ---- */
  BB.popup('invoicingAssigneeMenu', { items: [
    { label: 'All', check: true }, { label: 'Mine' }, { label: 'Nobody yet' }
  ] });
  BB.popup('invoicingPeriodMenu', { items: [
    { label: 'Today' }, { label: 'This month' },
    { label: 'Custom dates', open: 'sheet:invoicingPeriodRange' },
    { label: 'All time', check: true }
  ] });
  BB.popup('invoicingCustomerMenu', { items: [
    { label: 'All customers', check: true }, { label: 'Green Leaf Cafe' }, { label: 'Oak & Co' }, { label: 'Patel Homes' }
  ] });
  BB.popup('invoicingSortMenu', { items: [
    { label: 'Newest first', check: true }, { label: 'Oldest first' }, { label: 'Due soonest' },
    { label: 'Amount, highest first' }, { label: 'Amount, lowest first' }
  ] });

  /* ---- each invoice's ⋯ menu (_CardMenu) ---- */
  function outstanding(k) {
    var i = INV[k];
    return { items: [
      { icon: 'mail', label: 'Send it again by email', open: 'sheet:invoicingEmail' + k },
      { icon: 'download', label: 'Download PDF', open: 'toast:Opens ' + i.no + '.pdf' },
      { icon: 'check', label: 'Money arrived' },
      { icon: 'mail', label: 'Draft a chase-up', open: 'sheet:invoicingChase' + k },
      { icon: 'calendar-clock', label: 'Schedule a chase-up', open: 'sheet:invoicingSchedule' + k },
      { icon: 'book-open', label: 'Export to accounting', open: 'sheet:invoicingExport' + k },
      '-',
      { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:invoicingDelete' + k }
    ] };
  }
  BB.popup('invoicingRowMenu', outstanding(''));
  BB.popup('invoicingRowMenuInv2', outstanding('Inv2'));
  BB.popup('invoicingRowMenuInv3', { items: [
    { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0003.pdf' },
    '-',
    { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:invoicingDeleteInv3' }
  ] });
  BB.popup('invoicingRowMenuInv4', { items: [
    { icon: 'mail', label: 'Send this invoice by email', open: 'sheet:invoicingEmailInv4' },
    { icon: 'pencil', label: 'Edit', open: 'sheet:invoicingEdit' },
    { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0004.pdf' },
    { icon: 'send', label: 'Mark it sent' },
    { icon: 'book-open', label: 'Export to accounting', open: 'sheet:invoicingExportInv4' },
    '-',
    { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:invoicingDeleteInv4' }
  ] });

  /* ---- "Looked after by:" (a DropdownButton) on each invoice page ---- */
  function people(who) {
    return { items: [
      { label: 'Nobody yet', check: who === 'Nobody yet' },
      { label: 'Asha Shah', check: who === 'Asha Shah' },
      { label: 'Tom Reid', check: who === 'Tom Reid' }
    ] };
  }
  BB.popup('invoicingAssignMenu', people('Asha Shah'));
  BB.popup('invoicingAssignMenuInv2', people('Tom Reid'));
  BB.popup('invoicingAssignMenuInv3', people('Nobody yet'));
  BB.popup('invoicingAssignMenuInv4', people('Nobody yet'));

  /* ---- after Send it: the form gives way to the result, in the same sheet ---- */
  function emailSent(k) {
    return {
      title: 'Email this invoice',
      text: 'The invoice goes as a PDF on your own letterhead. It is marked sent once the email has actually gone.',
      full: true,
      body: [
        { t: 'card', text: 'It has gone to your customer with the PDF attached, and the invoice is marked sent.' },
        { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } }
      ],
      actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
    };
  }
  BB.sheet('invoicingEmailSent', emailSent(''));
  BB.sheet('invoicingEmailSentInv2', emailSent('Inv2'));
  BB.sheet('invoicingEmailSentInv4', emailSent('Inv4'));
  function chaseSent(no, to) {
    return {
      title: 'A chase-up for ' + no,
      text: 'Read it, change anything you like, then send it. It goes from your own business email, on your letterhead.',
      full: true,
      body: [
        { t: 'card', text: 'It has gone to ' + to + '. Your email log is where you will see if it bounces.' },
        { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } }
      ],
      actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
    };
  }
  BB.sheet('invoicingChaseSent', chaseSent('INV-0001', 'accounts@patelhomes.co.uk'));
  BB.sheet('invoicingChaseSentInv2', chaseSent('INV-0002', 'hello@greenleafcafe.co.uk'));

  /* ---- Export to accounting: one sheet whose body changes (form → review → exported) ---- */
  var XERO_NOTE = 'This creates a draft in Xero. Check its account codes and tax treatment there before approving it. The accounting platform assigns its own invoice number and keeps the BossBuddy number as a reference. BossBuddy does not request an email to the customer.';
  function exportForm(k) {
    var i = INV[k];
    return {
      title: 'Export ' + i.no + ' to accounting',
      full: true,
      body: [
        { t: 'text', muted: true, text: 'Accounting platform' },
        {
          t: 'chips',
          items: ['QuickBooks', 'Xero'],
          sel: 0,
          bodies: [
            [ { t: 'text', text: 'Connect this platform and choose your company in Integrations before exporting.' } ],
            [
              { t: 'text', text: 'Destination: Bright Bakes Ltd. Review a copy before approving the export.' },
              { t: 'text', muted: true, text: 'Accounting customer' },
              { t: 'chips', items: ['Create or reuse the record for ' + i.who, i.who], sel: 0 },
              { t: 'checks', items: [ { title: 'I confirm no VAT or sales tax applies to this invoice. Taxable invoices and payments are not supported by this export yet.', on: false } ] },
              { t: 'button', label: 'Review export', style: 'primary', open: 'close+sheet:invoicingExportReview' + k }
            ]
          ]
        }
      ],
      actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
    };
  }
  function receipt(k, issued, due, lines) {
    var i = INV[k];
    return { t: 'card', title: i.no + ' → Bright Bakes Ltd', text: 'Customer: ' + i.who + '\nExisting accounting customer.\nIssued ' + issued + ' · Due ' + due + '\n' + lines + '\nTotal: ' + i.value + ' · No VAT' };
  }
  function exportReview(k, issued, due, lines, done) {
    var i = INV[k];
    return {
      title: 'Export ' + i.no + ' to accounting',
      full: true,
      body: [
        { t: 'text', muted: true, text: 'Accounting platform' },
        { t: 'chips', items: ['QuickBooks', 'Xero'], sel: 1 },
        receipt(k, issued, due, lines),
        { t: 'text', text: XERO_NOTE },
        done
          ? { t: 'text', text: 'Exported. Reference: ' + i.no + '. BossBuddy\'s invoice status has not changed.' }
          : {
              t: 'buttons',
              items: [
                { label: 'Approve export', style: 'primary', open: 'close+sheet:invoicingExportDone' + k },
                { label: 'Change details', style: 'secondary', open: 'close+sheet:invoicingExport' + k }
              ]
            }
      ],
      actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
    };
  }
  var LINES = {
    '': ['29 Nov 2026', '13 Dec 2026', 'Afternoon tea cakes: 2 × £210.00'],
    Inv2: ['15 Dec 2026', '29 Dec 2026', 'Afternoon tea cakes, monthly: 1 × £180.00'],
    Inv4: ['22 Dec 2026', '5 Jan 2027', 'Afternoon tea cakes, monthly: 1 × £180.00']
  };
  ['', 'Inv2', 'Inv4'].forEach(function (k) {
    var d = LINES[k];
    BB.sheet('invoicingExport' + k, exportForm(k));
    BB.sheet('invoicingExportReview' + k, exportReview(k, d[0], d[1], d[2], false));
    BB.sheet('invoicingExportDone' + k, exportReview(k, d[0], d[1], d[2], true));
  });
})();

/* ---- the old bottom-sheet versions of the pop-up menus (no longer linked; kept so ids stay stable) ---- */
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

// "Custom dates": the phone's own date-range picker (showDateRangePicker).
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

// InvoiceSearchScreen: back arrow + the search field, then the same cards.
BB.screen('invoicingSearch', {
  title: '',
  search: 'Search invoices',
  body: [
    {
      t: 'invoiceCard', who: 'Patel Homes', value: '£420.00', meta: 'INV-0001 · Afternoon tea cakes', due: 'Due 13 Dec 2026', late: '9d late',
      badge: { label: 'Overdue', tone: 'danger' },
      open: 'screen:invoicingDetail',
      actions: [ { icon: 'ellipsis', label: 'More for INV-0001', open: 'popup:invoicingRowMenu' } ]
    },
    {
      t: 'invoiceCard', who: 'Green Leaf Cafe', value: '£180.00', meta: 'INV-0002 · Afternoon tea cakes, monthly', due: 'Due 29 Dec 2026',
      badge: { label: 'Waiting to be paid', tone: 'warning' },
      open: 'screen:invoicingDetailInv2',
      actions: [ { icon: 'ellipsis', label: 'More for INV-0002', open: 'popup:invoicingRowMenuInv2' } ]
    },
    {
      t: 'invoiceCard', who: 'Oak & Co', value: '£96.00', meta: 'INV-0003 · Celebration cake', due: 'Due 30 Nov 2026',
      badge: { label: 'Paid', tone: 'success' },
      open: 'screen:invoicingDetailInv3',
      actions: [ { icon: 'ellipsis', label: 'More for INV-0003', open: 'popup:invoicingRowMenuInv3' } ]
    },
    {
      t: 'invoiceCard', who: 'Oak & Co', value: '£180.00', meta: 'INV-0004 · Afternoon tea cakes, monthly', due: 'Due 5 Jan 2027',
      badge: { label: 'Draft', tone: 'info' },
      open: 'screen:invoicingDetailInv4',
      actions: [ { icon: 'ellipsis', label: 'More for INV-0004', open: 'popup:invoicingRowMenuInv4' } ]
    }
  ]
});

/* ---- INV-0001 (overdue) ---- */
BB.sheet('invoicingMenu', {
  title: 'More for INV-0001',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'mail', title: 'Send it again by email', open: 'close+sheet:invoicingEmail' },
        { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0001.pdf' },
        { icon: 'check', title: 'Money arrived', open: 'close' },
        { icon: 'mail', title: 'Draft a chase-up', open: 'close+sheet:invoicingChase' },
        { icon: 'calendar-clock', title: 'Schedule a chase-up', open: 'close+sheet:invoicingSchedule' },
        { icon: 'book-open', title: 'Export to accounting', open: 'close+sheet:invoicingExport' }
      ]
    },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDelete' } ] }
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
    { t: 'button', label: 'Money arrived', icon: 'check', style: 'secondary', open: 'replace:invoicingDetailPaid' },
    { t: 'field', label: 'Looked after by:', value: 'Asha Shah', kind: 'select', open: 'popup:invoicingAssignMenu' },
    { t: 'text', muted: true, text: 'Asha Shah looks after this now.' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0001',
      body: [
        { t: 'text', muted: true, text: 'BILL TO' }, { t: 'text', text: 'Patel Homes' }, { t: 'text', muted: true, text: 'DUE DATE' }, { t: 'text', text: '13 Dec 2026' },
        { t: 'rows', items: [ { title: 'Afternoon tea cakes', sub: '2 × £210.00', value: '£420.00' } ] },
        { t: 'kv', items: [ ['Subtotal', '£420.00'], ['Total', '£420.00'] ] }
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
        { icon: 'check', title: 'Asha Shah', open: 'close' },
        { title: 'Tom Reid', open: 'close' }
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
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:invoicingEmailSent' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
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
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:invoicingChaseSent' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

/* Schedule something (scheduler/schedule_flow.dart): the one Schedule popup, opened on step 2 with this one already chosen.
   Back on step 2 reaches step 1 (What); each quick pick on step 3 changes the step in place (one sheet per state here). */
BB.sheet('invoicingScheduleWhat', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Step 1 of 3",
          done: false
        },
        {
          title: "Details",
          sub: "",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "What should I do?"
    },
    {
      t: "rows",
      title: "SEND",
      items: [
        {
          icon: "mail",
          title: "Schedule an email",
          sub: "One email to one person, sent at the time you pick, exactly as you read it.",
          open: "close+sheet:automationsNewEmail"
        }
      ]
    },
    {
      t: "rows",
      title: "SHARE",
      items: [
        {
          icon: "megaphone",
          title: "Schedule a social media post",
          sub: "A reminder at post time with your words ready to copy, then you mark it posted.",
          open: "close+sheet:automationsNewPost"
        }
      ]
    },
    {
      t: "rows",
      title: "CUSTOMERS",
      items: [
        {
          icon: "user-check",
          title: "Schedule a follow-up with someone",
          sub: "A follow-up on your calendar, and a reminder at the time. I can draft the email for you then.",
          open: "close+sheet:automationsNewFollow"
        }
      ]
    },
    {
      t: "rows",
      title: "MONEY",
      items: [
        {
          icon: "receipt",
          title: "Schedule a payment reminder",
          sub: "A polite reminder about one unpaid invoice. A repeat stops by itself once it is paid.",
          open: "close+sheet:invoicingSchedule"
        },
        {
          icon: "repeat",
          title: "Schedule a repeating invoice",
          sub: "The same invoice raised for a customer at the time you pick, every week or month.",
          open: "close+sheet:automationsNewInvoice"
        }
      ]
    },
    {
      t: "rows",
      title: "REPORTS",
      items: [
        {
          icon: "file-text",
          title: "Schedule a report",
          sub: "Your sales, funds due, customers or the full summary, emailed to you with the PDF.",
          open: "close+sheet:automationsNewReport"
        },
        {
          icon: "sun",
          title: "Schedule the morning brief",
          sub: "What needs you today and what is coming up, emailed first thing.",
          open: "close+sheet:automationsNewBrief"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:invoicingSchedule"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('invoicingScheduleInvoiceMenu', {
  items: [
    {
      label: "Patel Homes, £420.00, 9 days late",
      check: true
    },
    {
      label: "Green Leaf Cafe, £180.00, not due yet",
      check: false
    }
  ]
});

BB.sheet('invoicingSchedule', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Step 2 of 3",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "Schedule a payment reminder"
    },
    {
      t: "field",
      label: "Which invoice",
      kind: "select",
      value: "Patel Homes, £420.00, 9 days late",
      open: "popup:invoicingScheduleInvoiceMenu"
    },
    {
      t: "text",
      muted: true,
      text: "How it sounds"
    },
    {
      t: "segmented",
      items: [
        "Gentle",
        "Firm"
      ],
      sel: 0
    },
    {
      t: "text",
      muted: true,
      text: "It stops by itself once they've paid."
    },
    {
      t: "section",
      title: "HOW IT WILL LOOK"
    },
    {
      t: "card",
      icon: "receipt",
      text: "A reminder about INV-0001, emailed to Patel Homes.\n\nTo Patel Homes (accounts@patelhomes.co.uk)\nA reminder about INV-0001\nHi Patel Homes, just a friendly reminder that INV-0001 for £420.00 is now 9 days late. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Patel Homes (accounts@patelhomes.co.uk)"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingScheduleWhat"
    },
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:invoicingScheduleWhen"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('invoicingScheduleRepeatsDaily', {
  items: [
    {
      label: "Daily",
      check: true
    },
    {
      label: "Every weekday",
      check: false
    },
    {
      label: "Weekly",
      check: false
    },
    {
      label: "Monthly",
      check: false
    }
  ]
});

BB.popup('invoicingScheduleRepeatsWeekly', {
  items: [
    {
      label: "Daily",
      check: false
    },
    {
      label: "Every weekday",
      check: false
    },
    {
      label: "Weekly",
      check: true
    },
    {
      label: "Monthly",
      check: false
    }
  ]
});

BB.popup('invoicingScheduleEnds', {
  items: [
    {
      label: "No end",
      check: true
    },
    {
      label: "On a date",
      check: false
    },
    {
      label: "After a number of runs",
      check: false
    }
  ]
});

BB.sheet('invoicingScheduleWhen', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "",
      placeholder: "every Monday at 9",
      hint: "In your own words, like “tomorrow at 6pm” or “every Monday at 9”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleWhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleWhenUntilPaid"
        },
        {
          label: "Repeat",
          open: "close+sheet:invoicingScheduleWhenRepeat"
        }
      ],
      sel: -1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "text",
      muted: true,
      text: "Tell me when, and I'll show you exactly what happens."
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      disabled: true
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleWhenTomorrow', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "tomorrow at 9am",
      placeholder: "every Monday at 9",
      hint: "In your own words, like “tomorrow at 6pm” or “every Monday at 9”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleWhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleWhenUntilPaid"
        },
        {
          label: "Repeat",
          open: "close+sheet:invoicingScheduleWhenRepeat"
        }
      ],
      sel: 0
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Patel Homes",
      text: "A reminder about INV-0001, emailed to Patel Homes.\n\nTo Patel Homes (accounts@patelhomes.co.uk)\nA reminder about INV-0001\nHi Patel Homes, just a friendly reminder that INV-0001 for £420.00 is now 9 days late. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Patel Homes (accounts@patelhomes.co.uk)\n\nWednesday 23 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for tomorrow at 9:00 am: Payment reminder to Patel Homes."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleWhenMonday', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "next monday at 9am",
      placeholder: "every Monday at 9",
      hint: "In your own words, like “tomorrow at 6pm” or “every Monday at 9”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleWhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleWhenUntilPaid"
        },
        {
          label: "Repeat",
          open: "close+sheet:invoicingScheduleWhenRepeat"
        }
      ],
      sel: 1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Patel Homes",
      text: "A reminder about INV-0001, emailed to Patel Homes.\n\nTo Patel Homes (accounts@patelhomes.co.uk)\nA reminder about INV-0001\nHi Patel Homes, just a friendly reminder that INV-0001 for £420.00 is now 9 days late. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Patel Homes (accounts@patelhomes.co.uk)\n\nMonday 28 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for Monday 28 December at 9:00 am: Payment reminder to Patel Homes."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleWhenUntilPaid', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "Repeats",
      kind: "select",
      value: "Daily",
      open: "popup:invoicingScheduleRepeatsDaily"
    },
    {
      t: "text",
      muted: true,
      text: "At"
    },
    {
      t: "button",
      label: "9:00 am",
      icon: "clock",
      style: "secondary",
      open: "toast:9:00 am"
    },
    {
      t: "kv",
      items: [
        [
          "Every",
          "7 days"
        ]
      ]
    },
    {
      t: "buttons",
      items: [
        {
          label: "Less often",
          icon: "minus",
          style: "secondary",
          open: "toast:6 days"
        },
        {
          label: "More often",
          icon: "plus",
          style: "secondary",
          open: "toast:8 days"
        }
      ]
    },
    {
      t: "text",
      muted: true,
      text: "Skip these dates"
    },
    {
      t: "button",
      label: "Add a date to skip",
      icon: "plus",
      style: "quiet",
      open: "toast:Add a date to skip"
    },
    {
      t: "field",
      label: "Ends",
      kind: "select",
      value: "No end",
      open: "popup:invoicingScheduleEnds"
    },
    {
      t: "text",
      muted: true,
      text: "Runs at this time where you are, and keeps it when the clocks change. I'll show the exact next run once it is set."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleWhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleWhenUntilPaid"
        },
        {
          label: "Type it instead",
          open: "close+sheet:invoicingScheduleWhen"
        }
      ],
      sel: 2
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Patel Homes",
      text: "A reminder about INV-0001, emailed to Patel Homes.\n\nTo Patel Homes (accounts@patelhomes.co.uk)\nA reminder about INV-0001\nHi Patel Homes, just a friendly reminder that INV-0001 for £420.00 is now 9 days late. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Patel Homes (accounts@patelhomes.co.uk)\n\nEvery 7 days at 9:00 am"
    },
    {
      t: "rows",
      title: "The next runs:",
      items: [
        {
          title: "Wednesday 23 December at 9:00 am"
        },
        {
          title: "Wednesday 30 December at 9:00 am"
        },
        {
          title: "Wednesday 6 January at 9:00 am"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled every 7 days at 9:00 am: Payment reminder to Patel Homes."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleWhenRepeat', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "Repeats",
      kind: "select",
      value: "Weekly",
      open: "popup:invoicingScheduleRepeatsWeekly"
    },
    {
      t: "text",
      muted: true,
      text: "At"
    },
    {
      t: "button",
      label: "8:00 am",
      icon: "clock",
      style: "secondary",
      open: "toast:8:00 am"
    },
    {
      t: "kv",
      items: [
        [
          "Every",
          "1 week"
        ]
      ]
    },
    {
      t: "buttons",
      items: [
        {
          label: "Less often",
          icon: "minus",
          style: "secondary",
          open: "toast:1 week"
        },
        {
          label: "More often",
          icon: "plus",
          style: "secondary",
          open: "toast:2 weeks"
        }
      ]
    },
    {
      t: "text",
      muted: true,
      text: "On these days"
    },
    {
      t: "checks",
      items: [
        {
          title: "Mon",
          on: true
        },
        {
          title: "Tue",
          on: true
        },
        {
          title: "Wed",
          on: true
        },
        {
          title: "Thu",
          on: true
        },
        {
          title: "Fri",
          on: true
        },
        {
          title: "Sat",
          on: false
        },
        {
          title: "Sun",
          on: false
        }
      ]
    },
    {
      t: "text",
      muted: true,
      text: "Skip these dates"
    },
    {
      t: "button",
      label: "Add a date to skip",
      icon: "plus",
      style: "quiet",
      open: "toast:Add a date to skip"
    },
    {
      t: "field",
      label: "Ends",
      kind: "select",
      value: "No end",
      open: "popup:invoicingScheduleEnds"
    },
    {
      t: "text",
      muted: true,
      text: "Runs at this time where you are, and keeps it when the clocks change. I'll show the exact next run once it is set."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleWhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleWhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleWhenUntilPaid"
        },
        {
          label: "Type it instead",
          open: "close+sheet:invoicingScheduleWhen"
        }
      ],
      sel: 3
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Patel Homes"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Patel Homes",
      text: "A reminder about INV-0001, emailed to Patel Homes.\n\nTo Patel Homes (accounts@patelhomes.co.uk)\nA reminder about INV-0001\nHi Patel Homes, just a friendly reminder that INV-0001 for £420.00 is now 9 days late. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Patel Homes (accounts@patelhomes.co.uk)\n\nEvery weekday at 8:00 am"
    },
    {
      t: "rows",
      title: "The next runs:",
      items: [
        {
          title: "Wednesday 23 December at 8:00 am"
        },
        {
          title: "Thursday 24 December at 8:00 am"
        },
        {
          title: "Friday 25 December at 8:00 am"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingSchedule"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled every weekday at 8:00 am: Payment reminder to Patel Homes."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});



/* ---- INV-0002 (waiting to be paid) ---- */
BB.sheet('invoicingMenuInv2', {
  title: 'More for INV-0002',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'mail', title: 'Send it again by email', open: 'close+sheet:invoicingEmailInv2' },
        { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0002.pdf' },
        { icon: 'check', title: 'Money arrived', open: 'close' },
        { icon: 'mail', title: 'Draft a chase-up', open: 'close+sheet:invoicingChaseInv2' },
        { icon: 'calendar-clock', title: 'Schedule a chase-up', open: 'close+sheet:invoicingScheduleInv2' },
        { icon: 'book-open', title: 'Export to accounting', open: 'close+sheet:invoicingExportInv2' }
      ]
    },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDeleteInv2' } ] }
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
    { t: 'button', label: 'Money arrived', icon: 'check', style: 'secondary', open: 'replace:invoicingDetailInv2Paid' },
    { t: 'field', label: 'Looked after by:', value: 'Tom Reid', kind: 'select', open: 'popup:invoicingAssignMenuInv2' },
    { t: 'text', muted: true, text: 'Tom Reid looks after this now.' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0002',
      body: [
        { t: 'text', muted: true, text: 'BILL TO' }, { t: 'text', text: 'Green Leaf Cafe' }, { t: 'text', muted: true, text: 'DUE DATE' }, { t: 'text', text: '29 Dec 2026' },
        { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 × £180.00', value: '£180.00' } ] },
        { t: 'kv', items: [ ['Subtotal', '£180.00'], ['Total', '£180.00'] ] }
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
        { title: 'Asha Shah', open: 'close' },
        { icon: 'check', title: 'Tom Reid', open: 'close' }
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
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:invoicingEmailSentInv2' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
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
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:invoicingChaseSentInv2' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

/* Schedule something (scheduler/schedule_flow.dart): the one Schedule popup, opened on step 2 with this one already chosen.
   Back on step 2 reaches step 1 (What); each quick pick on step 3 changes the step in place (one sheet per state here). */
BB.sheet('invoicingScheduleWhatInv2', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Step 1 of 3",
          done: false
        },
        {
          title: "Details",
          sub: "",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "What should I do?"
    },
    {
      t: "rows",
      title: "SEND",
      items: [
        {
          icon: "mail",
          title: "Schedule an email",
          sub: "One email to one person, sent at the time you pick, exactly as you read it.",
          open: "close+sheet:automationsNewEmail"
        }
      ]
    },
    {
      t: "rows",
      title: "SHARE",
      items: [
        {
          icon: "megaphone",
          title: "Schedule a social media post",
          sub: "A reminder at post time with your words ready to copy, then you mark it posted.",
          open: "close+sheet:automationsNewPost"
        }
      ]
    },
    {
      t: "rows",
      title: "CUSTOMERS",
      items: [
        {
          icon: "user-check",
          title: "Schedule a follow-up with someone",
          sub: "A follow-up on your calendar, and a reminder at the time. I can draft the email for you then.",
          open: "close+sheet:automationsNewFollow"
        }
      ]
    },
    {
      t: "rows",
      title: "MONEY",
      items: [
        {
          icon: "receipt",
          title: "Schedule a payment reminder",
          sub: "A polite reminder about one unpaid invoice. A repeat stops by itself once it is paid.",
          open: "close+sheet:invoicingScheduleInv2"
        },
        {
          icon: "repeat",
          title: "Schedule a repeating invoice",
          sub: "The same invoice raised for a customer at the time you pick, every week or month.",
          open: "close+sheet:automationsNewInvoice"
        }
      ]
    },
    {
      t: "rows",
      title: "REPORTS",
      items: [
        {
          icon: "file-text",
          title: "Schedule a report",
          sub: "Your sales, funds due, customers or the full summary, emailed to you with the PDF.",
          open: "close+sheet:automationsNewReport"
        },
        {
          icon: "sun",
          title: "Schedule the morning brief",
          sub: "What needs you today and what is coming up, emailed first thing.",
          open: "close+sheet:automationsNewBrief"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:invoicingScheduleInv2"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('invoicingScheduleInv2InvoiceMenu', {
  items: [
    {
      label: "Patel Homes, £420.00, 9 days late",
      check: false
    },
    {
      label: "Green Leaf Cafe, £180.00, not due yet",
      check: true
    }
  ]
});

BB.sheet('invoicingScheduleInv2', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Step 2 of 3",
          done: false
        },
        {
          title: "When",
          sub: "",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "Schedule a payment reminder"
    },
    {
      t: "field",
      label: "Which invoice",
      kind: "select",
      value: "Green Leaf Cafe, £180.00, not due yet",
      open: "popup:invoicingScheduleInv2InvoiceMenu"
    },
    {
      t: "text",
      muted: true,
      text: "How it sounds"
    },
    {
      t: "segmented",
      items: [
        "Gentle",
        "Firm"
      ],
      sel: 0
    },
    {
      t: "text",
      muted: true,
      text: "It stops by itself once they've paid."
    },
    {
      t: "section",
      title: "HOW IT WILL LOOK"
    },
    {
      t: "card",
      icon: "receipt",
      text: "A reminder about INV-0002, emailed to Green Leaf Cafe.\n\nTo Green Leaf Cafe (hello@greenleafcafe.co.uk)\nA reminder about INV-0002\nHi Green Leaf Cafe, just a friendly reminder that INV-0002 for £180.00 is due on 29 December. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Green Leaf Cafe (hello@greenleafcafe.co.uk)"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingScheduleWhatInv2"
    },
    {
      label: "Next",
      style: "primary",
      open: "close+sheet:invoicingScheduleWhenInv2"
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.popup('invoicingScheduleInv2RepeatsDaily', {
  items: [
    {
      label: "Daily",
      check: true
    },
    {
      label: "Every weekday",
      check: false
    },
    {
      label: "Weekly",
      check: false
    },
    {
      label: "Monthly",
      check: false
    }
  ]
});

BB.popup('invoicingScheduleInv2RepeatsWeekly', {
  items: [
    {
      label: "Daily",
      check: false
    },
    {
      label: "Every weekday",
      check: false
    },
    {
      label: "Weekly",
      check: true
    },
    {
      label: "Monthly",
      check: false
    }
  ]
});

BB.popup('invoicingScheduleInv2Ends', {
  items: [
    {
      label: "No end",
      check: true
    },
    {
      label: "On a date",
      check: false
    },
    {
      label: "After a number of runs",
      check: false
    }
  ]
});

BB.sheet('invoicingScheduleWhenInv2', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "",
      placeholder: "every Monday at 9",
      hint: "In your own words, like “tomorrow at 6pm” or “every Monday at 9”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleInv2WhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleInv2WhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleInv2WhenUntilPaid"
        },
        {
          label: "Repeat",
          open: "close+sheet:invoicingScheduleInv2WhenRepeat"
        }
      ],
      sel: -1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "text",
      muted: true,
      text: "Tell me when, and I'll show you exactly what happens."
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingScheduleInv2"
    },
    {
      label: "Schedule it",
      style: "primary",
      disabled: true
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleInv2WhenTomorrow', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "tomorrow at 9am",
      placeholder: "every Monday at 9",
      hint: "In your own words, like “tomorrow at 6pm” or “every Monday at 9”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleInv2WhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleInv2WhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleInv2WhenUntilPaid"
        },
        {
          label: "Repeat",
          open: "close+sheet:invoicingScheduleInv2WhenRepeat"
        }
      ],
      sel: 0
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Green Leaf Cafe",
      text: "A reminder about INV-0002, emailed to Green Leaf Cafe.\n\nTo Green Leaf Cafe (hello@greenleafcafe.co.uk)\nA reminder about INV-0002\nHi Green Leaf Cafe, just a friendly reminder that INV-0002 for £180.00 is due on 29 December. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Green Leaf Cafe (hello@greenleafcafe.co.uk)\n\nWednesday 23 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingScheduleInv2"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for tomorrow at 9:00 am: Payment reminder to Green Leaf Cafe."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleInv2WhenMonday', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "When",
      value: "next monday at 9am",
      placeholder: "every Monday at 9",
      hint: "In your own words, like “tomorrow at 6pm” or “every Monday at 9”."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleInv2WhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleInv2WhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleInv2WhenUntilPaid"
        },
        {
          label: "Repeat",
          open: "close+sheet:invoicingScheduleInv2WhenRepeat"
        }
      ],
      sel: 1
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Green Leaf Cafe",
      text: "A reminder about INV-0002, emailed to Green Leaf Cafe.\n\nTo Green Leaf Cafe (hello@greenleafcafe.co.uk)\nA reminder about INV-0002\nHi Green Leaf Cafe, just a friendly reminder that INV-0002 for £180.00 is due on 29 December. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Green Leaf Cafe (hello@greenleafcafe.co.uk)\n\nMonday 28 December at 9:00 am"
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingScheduleInv2"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled for Monday 28 December at 9:00 am: Payment reminder to Green Leaf Cafe."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleInv2WhenUntilPaid', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "Repeats",
      kind: "select",
      value: "Daily",
      open: "popup:invoicingScheduleInv2RepeatsDaily"
    },
    {
      t: "text",
      muted: true,
      text: "At"
    },
    {
      t: "button",
      label: "9:00 am",
      icon: "clock",
      style: "secondary",
      open: "toast:9:00 am"
    },
    {
      t: "kv",
      items: [
        [
          "Every",
          "7 days"
        ]
      ]
    },
    {
      t: "buttons",
      items: [
        {
          label: "Less often",
          icon: "minus",
          style: "secondary",
          open: "toast:6 days"
        },
        {
          label: "More often",
          icon: "plus",
          style: "secondary",
          open: "toast:8 days"
        }
      ]
    },
    {
      t: "text",
      muted: true,
      text: "Skip these dates"
    },
    {
      t: "button",
      label: "Add a date to skip",
      icon: "plus",
      style: "quiet",
      open: "toast:Add a date to skip"
    },
    {
      t: "field",
      label: "Ends",
      kind: "select",
      value: "No end",
      open: "popup:invoicingScheduleInv2Ends"
    },
    {
      t: "text",
      muted: true,
      text: "Runs at this time where you are, and keeps it when the clocks change. I'll show the exact next run once it is set."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleInv2WhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleInv2WhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleInv2WhenUntilPaid"
        },
        {
          label: "Type it instead",
          open: "close+sheet:invoicingScheduleWhenInv2"
        }
      ],
      sel: 2
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Green Leaf Cafe",
      text: "A reminder about INV-0002, emailed to Green Leaf Cafe.\n\nTo Green Leaf Cafe (hello@greenleafcafe.co.uk)\nA reminder about INV-0002\nHi Green Leaf Cafe, just a friendly reminder that INV-0002 for £180.00 is due on 29 December. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Green Leaf Cafe (hello@greenleafcafe.co.uk)\n\nEvery 7 days at 9:00 am"
    },
    {
      t: "rows",
      title: "The next runs:",
      items: [
        {
          title: "Wednesday 23 December at 9:00 am"
        },
        {
          title: "Wednesday 30 December at 9:00 am"
        },
        {
          title: "Wednesday 6 January at 9:00 am"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingScheduleInv2"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled every 7 days at 9:00 am: Payment reminder to Green Leaf Cafe."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});

BB.sheet('invoicingScheduleInv2WhenRepeat', {
  title: "Schedule something",
  full: true,
  body: [
    {
      t: "moneySteps",
      // schedule_flow _Steps (blocks/money.js moneySteps): numbered circles in one row joined by a line, the word under each.
      items: [
        {
          title: "What",
          sub: "Done",
          done: true
        },
        {
          title: "Details",
          sub: "Done",
          done: true
        },
        {
          title: "When",
          sub: "Step 3 of 3",
          done: false
        }
      ]
    },
    {
      t: "section",
      title: "When should it happen?"
    },
    {
      t: "field",
      label: "Repeats",
      kind: "select",
      value: "Weekly",
      open: "popup:invoicingScheduleInv2RepeatsWeekly"
    },
    {
      t: "text",
      muted: true,
      text: "At"
    },
    {
      t: "button",
      label: "8:00 am",
      icon: "clock",
      style: "secondary",
      open: "toast:8:00 am"
    },
    {
      t: "kv",
      items: [
        [
          "Every",
          "1 week"
        ]
      ]
    },
    {
      t: "buttons",
      items: [
        {
          label: "Less often",
          icon: "minus",
          style: "secondary",
          open: "toast:1 week"
        },
        {
          label: "More often",
          icon: "plus",
          style: "secondary",
          open: "toast:2 weeks"
        }
      ]
    },
    {
      t: "text",
      muted: true,
      text: "On these days"
    },
    {
      t: "checks",
      items: [
        {
          title: "Mon",
          on: true
        },
        {
          title: "Tue",
          on: true
        },
        {
          title: "Wed",
          on: true
        },
        {
          title: "Thu",
          on: true
        },
        {
          title: "Fri",
          on: true
        },
        {
          title: "Sat",
          on: false
        },
        {
          title: "Sun",
          on: false
        }
      ]
    },
    {
      t: "text",
      muted: true,
      text: "Skip these dates"
    },
    {
      t: "button",
      label: "Add a date to skip",
      icon: "plus",
      style: "quiet",
      open: "toast:Add a date to skip"
    },
    {
      t: "field",
      label: "Ends",
      kind: "select",
      value: "No end",
      open: "popup:invoicingScheduleInv2Ends"
    },
    {
      t: "text",
      muted: true,
      text: "Runs at this time where you are, and keeps it when the clocks change. I'll show the exact next run once it is set."
    },
    {
      t: "chips",
      items: [
        {
          label: "Tomorrow morning",
          open: "close+sheet:invoicingScheduleInv2WhenTomorrow"
        },
        {
          label: "Next Monday 9:00",
          open: "close+sheet:invoicingScheduleInv2WhenMonday"
        },
        {
          label: "Every 7 days until paid",
          open: "close+sheet:invoicingScheduleInv2WhenUntilPaid"
        },
        {
          label: "Type it instead",
          open: "close+sheet:invoicingScheduleWhenInv2"
        }
      ],
      sel: 3
    },
    {
      t: "rows",
      items: [
        {
          title: "Email me 15 minutes before",
          toggle: true,
          on: true
        }
      ]
    },
    {
      t: "field",
      label: "What to call it",
      value: "Payment reminder to Green Leaf Cafe"
    },
    {
      t: "section",
      title: "CHECK IT BEFORE I SET IT UP"
    },
    {
      t: "card",
      icon: "receipt",
      title: "Payment reminder to Green Leaf Cafe",
      text: "A reminder about INV-0002, emailed to Green Leaf Cafe.\n\nTo Green Leaf Cafe (hello@greenleafcafe.co.uk)\nA reminder about INV-0002\nHi Green Leaf Cafe, just a friendly reminder that INV-0002 for £180.00 is due on 29 December. You can pay it from the link in the invoice. Thank you, Rajesh\n\nReaches: Green Leaf Cafe (hello@greenleafcafe.co.uk)\n\nEvery weekday at 8:00 am"
    },
    {
      t: "rows",
      title: "The next runs:",
      items: [
        {
          title: "Wednesday 23 December at 8:00 am"
        },
        {
          title: "Thursday 24 December at 8:00 am"
        },
        {
          title: "Friday 25 December at 8:00 am"
        }
      ]
    }
  ],
  actions: [
    {
      label: "Back",
      style: "secondary",
      open: "close+sheet:invoicingScheduleInv2"
    },
    {
      label: "Schedule it",
      style: "primary",
      open: "close+toast:Scheduled every weekday at 8:00 am: Payment reminder to Green Leaf Cafe."
    }
  ],
  // Back (secondary) on the left, Next or Save on the right, one row with a gap between.
  actionsRow: "spread"
});



/* ---- INV-0003 (paid) ---- */
BB.sheet('invoicingMenuInv3', {
  title: 'More for INV-0003',
  body: [
    { t: 'rows', items: [ { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0003.pdf' } ] },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDeleteInv3' } ] }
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
    { t: 'field', label: 'Looked after by:', value: 'Nobody yet', kind: 'select', open: 'popup:invoicingAssignMenuInv3' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0003',
      body: [
        { t: 'text', muted: true, text: 'BILL TO' }, { t: 'text', text: 'Oak & Co' }, { t: 'text', muted: true, text: 'DUE DATE' }, { t: 'text', text: '30 Nov 2026' },
        { t: 'rows', items: [ { title: 'Celebration cake', sub: '1 × £96.00', value: '£96.00' } ] },
        { t: 'kv', items: [ ['Subtotal', '£96.00'], ['Total', '£96.00'] ] }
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
        { title: 'Asha Shah', open: 'close' },
        { title: 'Tom Reid', open: 'close' }
      ]
    }
  ]
});

/* ---- INV-0004 (draft) ---- */
BB.sheet('invoicingMenuInv4', {
  title: 'More for INV-0004',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'mail', title: 'Send this invoice by email', open: 'close+sheet:invoicingEmailInv4' },
        { icon: 'pencil', title: 'Edit', open: 'close+sheet:invoicingEdit' },
        { icon: 'download', title: 'Download PDF', open: 'close+toast:Opens INV-0004.pdf' },
        { icon: 'send', title: 'Mark it sent', open: 'close' },
        { icon: 'book-open', title: 'Export to accounting', open: 'close+sheet:invoicingExportInv4' }
      ]
    },
    { t: 'rows', items: [ { icon: 'trash-2', title: 'Delete', danger: true, open: 'close+sheet:invoicingDeleteInv4' } ] }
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
    { t: 'field', label: 'Looked after by:', value: 'Nobody yet', kind: 'select', open: 'popup:invoicingAssignMenuInv4' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0004',
      body: [
        { t: 'text', muted: true, text: 'BILL TO' }, { t: 'text', text: 'Oak & Co' }, { t: 'text', muted: true, text: 'DUE DATE' }, { t: 'text', text: '5 Jan 2027' },
        { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 × £180.00', value: '£180.00' } ] },
        { t: 'kv', items: [ ['Subtotal', '£180.00'], ['Total', '£180.00'] ] }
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
        { title: 'Asha Shah', open: 'close' },
        { title: 'Tom Reid', open: 'close' }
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
    { t: 'button', label: 'Send it', icon: 'send', style: 'primary', open: 'close+sheet:invoicingEmailSentInv4' },
    { t: 'button', label: 'Copy it', icon: 'copy', style: 'secondary', flip: { label: 'Copied', icon: 'check' } }
  ],
  actions: [ { label: 'Close', style: 'quiet', open: 'close' } ]
});

/* ---- Raise an invoice (RaiseInvoiceSheet) ---- */
BB.sheet('invoicingRaise', {
  title: 'Raise an invoice',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Who is it for?' },
    { t: 'chips', items: ['Patel Homes', 'Green Leaf Cafe', 'Oak & Co'], sel: -1 },
    { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'Amount', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'field', label: 'Pay by', placeholder: 'Choose a date', kind: 'date', hint: 'Two weeks, if you leave it' }
  ],
  actions: [
    { label: 'Raise it', style: 'primary', open: 'close' }
  ]
});

/* Raise an invoice from one customer's ⋯ (RaiseInvoiceSheet with a list of one): that customer is the only choice, already picked. */
BB.sheet('invoicingRaisePatel', {
  title: 'Raise an invoice',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Who is it for?' },
    { t: 'chips', items: ['Patel Homes'], sel: 0 },
    { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'Amount', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'field', label: 'Pay by', placeholder: 'Choose a date', kind: 'date', hint: 'Two weeks, if you leave it' }
  ],
  actions: [
    { label: 'Raise it', style: 'primary', open: 'close' }
  ]
});
BB.sheet('invoicingRaiseGreenLeaf', {
  title: 'Raise an invoice',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Who is it for?' },
    { t: 'chips', items: ['Green Leaf Cafe'], sel: 0 },
    { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'Amount', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'field', label: 'Pay by', placeholder: 'Choose a date', kind: 'date', hint: 'Two weeks, if you leave it' }
  ],
  actions: [
    { label: 'Raise it', style: 'primary', open: 'close' }
  ]
});
BB.sheet('invoicingRaiseOak', {
  title: 'Raise an invoice',
  full: true,
  body: [
    { t: 'text', muted: true, text: 'Who is it for?' },
    { t: 'chips', items: ['Oak & Co'], sel: 0 },
    { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'Amount', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'field', label: 'Pay by', placeholder: 'Choose a date', kind: 'date', hint: 'Two weeks, if you leave it' }
  ],
  actions: [
    { label: 'Raise it', style: 'primary', open: 'close' }
  ]
});

/* ---- Change a draft (EditInvoiceSheet). "Add another line" adds a line in the same sheet;
   with two or more lines each is headed "Line N" with a Remove. ---- */
BB.sheet('invoicingEdit', {
  title: 'Change INV-0004',
  text: 'For Oak & Co. Raise a new invoice to bill somebody else.',
  full: true,
  body: [
    { t: 'field', label: 'What it is for', value: 'Afternoon tea cakes, monthly', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'How many', value: '1', placeholder: '1' },
    { t: 'field', label: 'Price each', value: '180', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'button', label: 'Add another line', icon: 'plus', style: 'secondary', open: 'close+sheet:invoicingEditTwoLines' },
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
    { t: 'section', title: 'Line 1', action: { label: 'Remove', open: 'close+sheet:invoicingEdit' } },
    { t: 'field', label: 'What it is for', value: 'Afternoon tea cakes, monthly', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'How many', value: '1', placeholder: '1' },
    { t: 'field', label: 'Price each', value: '180', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    { t: 'section', title: 'Line 2', action: { label: 'Remove', open: 'close+sheet:invoicingEdit' } },
    { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
    { t: 'field', label: 'How many', value: '1', placeholder: '1' },
    { t: 'field', label: 'Price each', placeholder: '48000', kind: 'money' },
    { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' },
    {
      t: 'fold',
      title: 'Add another line',
      body: [
        { t: 'section', title: 'Line 3' },
        { t: 'button', label: 'Remove', style: 'quiet', open: 'fold:close' },
        { t: 'field', label: 'What it is for', placeholder: 'Breakfast preserves, monthly' },
        { t: 'field', label: 'How many', value: '1', placeholder: '1' },
        { t: 'field', label: 'Price each', placeholder: '48000', kind: 'money' },
        { t: 'field', label: 'Tax, as a percentage', placeholder: '18', hint: '18 for GST, 20 for VAT. Leave it empty if you do not charge tax.' }
      ]
    },
    { t: 'field', label: 'Pay by', value: '5 Jan 2027', kind: 'date' },
    { t: 'field', label: 'Notes on the invoice', placeholder: 'Thank you for your custom', kind: 'area' }
  ],
  actions: [
    { label: 'Save changes', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* India (GST) only: the place-of-supply picker the raise and change sheets open. Not reachable in the UK sample. */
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

/* ---- Money = Books (books_screen.dart, website /money) ---- */
(function () {
  // Each state of the one Books page. Add and Reverse change the page in place (replace:, no stacking):
  // 'money' as it opens, 'moneyAdded' after Add, 'moneyReversed1'..'4' after reversing that entry.
  var ENTRIES = [
    { title: 'INV-0003 paid · Oak & Co', text: '1 Dec 2026', value: '£96.00', minus: '-£96.00' },
    { title: 'Flour and butter, Booker', text: '4 Dec 2026 · from your own pocket', value: '£86.40', minus: '-£86.40' },
    { title: 'Cake boxes', text: '9 Dec 2026', value: '£42.10', minus: '-£42.10' },
    { title: 'INV-0002 sent · Green Leaf Cafe', text: '15 Dec 2026', value: '£180.00', minus: '-£180.00' }
  ];
  var TOTALS = {
    money: ['£1,960.00', '£412.50', '£600.00'],
    moneyAdded: ['£1,960.00', '£492.50', '£600.00'],
    moneyReversed1: ['£1,864.00', '£412.50', '£600.00'],
    moneyReversed2: ['£1,960.00', '£326.10', '£600.00'],
    moneyReversed3: ['£1,960.00', '£370.40', '£600.00'],
    moneyReversed4: ['£1,960.00', '£412.50', '£420.00'],
    moneyAddedReversed: ['£1,960.00', '£412.50', '£600.00']
  };
  // _EntryRow: "Reverse" opens the question inside the entry's own card, with Reverse and Keep it.
  function reversible(e, n) {
    return {
      t: 'card', title: e.title, text: e.text, value: e.value,
      body: [
        {
          t: 'fold',
          // The app's Reverse is a small ghost button at the end of the entry's line, not a disclosure row.
          look: 'ghost',
          title: 'Reverse',
          body: [
            { t: 'text', muted: true, text: 'Reverse this? It stays in the books, crossed out.' },
            {
              t: 'buttons',
              items: [
                { label: 'Reverse', style: 'danger', open: n === 5 ? 'replace:moneyAddedReversed' : 'replace:moneyReversed' + n },
                { label: 'Keep it', style: 'ghost', open: 'fold:close' }
              ]
            }
          ]
        }
      ]
    };
  }
  function books(id, reversed, added) {
    var t = TOTALS[id];
    var list = [];
    ENTRIES.forEach(function (e, i) {
      list.push(reversed === i + 1
        ? { t: 'card', title: e.title, text: e.text, value: e.value, badge: { label: 'Reversed', tone: 'neutral' }, dim: true }
        : reversible(e, i + 1));
    });
    list.push({ t: 'card', title: 'Market stall fee', text: '18 Dec 2026', value: '£35.00', badge: { label: 'Reversed', tone: 'neutral' }, dim: true });
    list.push({ t: 'card', title: 'Reversal: Market stall fee', text: '18 Dec 2026', value: '-£35.00', badge: { label: 'A reversal', tone: 'neutral' } });
    if (reversed && reversed < 5) {
      var r = ENTRIES[reversed - 1];
      list.push({ t: 'card', title: 'Reversal: ' + r.title, text: '22 Dec 2026', value: r.minus, badge: { label: 'A reversal', tone: 'neutral' } });
    }
    if (added) {
      var paint = { title: 'Paint', text: '22 Dec 2026 · from your own pocket', value: '£80.00' };
      if (reversed === 5) {
        list.push({ t: 'card', title: paint.title, text: paint.text, value: paint.value, badge: { label: 'Reversed', tone: 'neutral' }, dim: true });
        list.push({ t: 'card', title: 'Reversal: Paint', text: '22 Dec 2026', value: '-£80.00', badge: { label: 'A reversal', tone: 'neutral' } });
      } else list.push(reversible(paint, 5));
    }
    BB.screen(id, {
      title: 'Money',
      large: true,
      body: [
        { t: 'intro', text: 'What came in, what went out, and your funds due. Written from your own invoices.' },
        // _Tiles: CGlanceRow, three neutral tinted tiles.
        {
          t: 'stats',
          strip: true,
          items: [
            { label: 'Came in', value: t[0], ground: 'neutral' },
            { label: 'Went out', value: t[1], ground: 'neutral' },
            { label: 'Funds due', value: t[2], ground: 'neutral' }
          ]
        },
        { t: 'note', tone: 'warning', text: 'At 20% VAT, about £326.67 of your sales so far would be tax. An estimate at the rate you gave me, not a return.' },
        {
          t: 'card',
          title: 'Add something you paid for',
          body: [
            { t: 'field', label: 'What was it for', placeholder: 'Paint' },
            // Amount and Currency share one row, half each.
            { t: 'field', label: 'Amount', placeholder: '80', kind: 'money', half: true },
            { t: 'field', label: 'Currency', value: 'GBP', kind: 'select', half: true, open: 'popup:moneyCurrencyMenu' },
            { t: 'field', label: 'Paid from', value: 'My own pocket', kind: 'select', open: 'popup:moneyPaidFromMenu' },
            { t: 'button', label: 'Add', icon: 'plus', style: 'primary', inline: true, open: 'replace:moneyAdded' }
          ]
        },
        { t: 'section', title: 'Everything, in order' }
      ].concat(list, [
        { t: 'card', text: 'Simple books from your own invoices and what you tell me. BossBuddy is not an accountant. The tax figure is a running estimate at the rate you gave me, not a return.' }
      ])
    });
  }
  books('money', 0, false);
  books('moneyAdded', 0, true);
  books('moneyAddedReversed', 5, true);
  [1, 2, 3, 4].forEach(function (n) { books('moneyReversed' + n, n, false); });

  // Currency and Paid from are drop-downs (CSelect → DropdownButton).
  BB.popup('moneyCurrencyMenu', { items: [ { label: 'GBP', check: true }, { label: 'EUR' }, { label: 'USD' } ] });
  BB.popup('moneyPaidFromMenu', { items: [ { label: 'My own pocket', check: true }, { label: 'The business account' } ] });
})();

/* The old dialog and sheet versions of the above (no longer linked; kept so ids stay stable). */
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


/* The invoice page after "Money arrived": the same page, now paid (no send, no Money arrived). Reached by replace:. */
BB.screen('invoicingDetailPaid', {
  title: 'Invoice',
  actions: [ { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0001.pdf' } ],
  body: [
    { t: 'field', label: 'Looked after by:', value: 'Asha Shah', kind: 'select', open: 'popup:invoicingAssignMenu' },
    { t: 'text', muted: true, text: 'Asha Shah looks after this now.' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0001',
      body: [
        { t: 'text', muted: true, text: 'BILL TO' }, { t: 'text', text: 'Patel Homes' }, { t: 'text', muted: true, text: 'DUE DATE' }, { t: 'text', text: '13 Dec 2026' },
        { t: 'rows', items: [ { title: 'Afternoon tea cakes', sub: '2 × £210.00', value: '£420.00' } ] },
        { t: 'kv', items: [ ['Subtotal', '£420.00'], ['Total', '£420.00'] ] }
      ]
    }
  ]
});

BB.screen('invoicingDetailInv2Paid', {
  title: 'Invoice',
  actions: [ { icon: 'download', label: 'Download PDF', open: 'toast:Opens INV-0002.pdf' } ],
  body: [
    { t: 'field', label: 'Looked after by:', value: 'Tom Reid', kind: 'select', open: 'popup:invoicingAssignMenuInv2' },
    { t: 'text', muted: true, text: 'Tom Reid looks after this now.' },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      text: 'INVOICE\nINV-0002',
      body: [
        { t: 'text', muted: true, text: 'BILL TO' }, { t: 'text', text: 'Green Leaf Cafe' }, { t: 'text', muted: true, text: 'DUE DATE' }, { t: 'text', text: '29 Dec 2026' },
        { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 × £180.00', value: '£180.00' } ] },
        { t: 'kv', items: [ ['Subtotal', '£180.00'], ['Total', '£180.00'] ] }
      ]
    }
  ]
});
/* ---- mine.js ---- */
/* Banking, Your prices, Contracts. Audited against the app 22 Dec 2026 (phone layout). */
(function () {

/* ---------- Banking ---------- */

var LIST_FOOT = { t: 'note', tone: 'info', icon: 'info', text: 'General information to help you compare. Confirm the details with the bank before you open an account - CAI does not open or connect anything.' };
// The phone's bank card: the choose button spans the card (CButton expand: true), so it sits in the body, not the button row.
var CHOOSE = { t: 'button', label: 'This is my bank', style: 'primary', flip: { label: 'Chosen. Tell CAI when the account is open.', style: 'secondary' } };

var STARLING = { t: 'card', icon: 'landmark', title: 'Starling Bank', badge: { label: 'Business', tone: 'neutral' },
  text: 'A free business account run from your phone, with invoicing and tax pots built in.\nBest for sole traders and small limited companies\nOpens in about a day',
  open: 'screen:bankingBank',
  // Starling is the chosen bank: the app's greyed-out "chosen" button, no tap.
  body: [ { t: 'button', label: 'Chosen. Tell CAI when the account is open.', style: 'secondary', disabled: true } ] };
var TIDE = { t: 'card', icon: 'landmark', title: 'Tide', badge: { label: 'Business', tone: 'neutral' },
  text: 'A business account you open in minutes, with a free plan and paid extras.\nBest for new limited companies\nOpens in a few minutes',
  open: 'screen:bankingBankTide', body: [ CHOOSE ] };
var MONZO = { t: 'card', icon: 'landmark', title: 'Monzo Business', badge: { label: 'Business', tone: 'neutral' },
  text: 'A simple business account with instant notifications and tax pots.\nBest for founders who like to bank on their phone\nOpens in a day or two',
  open: 'screen:bankingBankTide', body: [ CHOOSE ] };
var BARCLAYS = { t: 'card', icon: 'landmark', title: 'Barclays', badge: { label: 'Business', tone: 'neutral' },
  text: 'A high-street business account with branches and a relationship manager.\nBest for businesses that handle cash\nOpens in 1 to 2 weeks',
  open: 'screen:bankingBankTide', body: [ CHOOSE ] };
var HDFC = { t: 'card', icon: 'landmark', title: 'HDFC Bank', badge: { label: 'Business', tone: 'neutral' },
  text: 'A current account for a private limited company, with net banking and UPI.\nBest for companies that bill in rupees\nOpens in 2 to 3 days',
  open: 'screen:bankingBankHdfc', body: [ CHOOSE ] };

BB.screen('banking', {
  title: 'Banking',
  hub: 'Banking',
  large: true,
  body: [
    { t: 'intro', text: 'Compare real banks, then open one at the bank itself. We point the way - you open it.' },
    // The chosen bank. Its account is open, so only "Not my bank" shows: it clears the choice and the card goes, no toast.
    { t: 'card', icon: 'landmark', title: 'Starling Bank', text: 'You told us this account is open.',
      buttons: [ { label: 'Not my bank', style: 'quiet', open: 'remove' } ] },
    // Phone: one door row that opens "How your invoices get paid" in a bottom sheet.
    { t: 'rows', items: [
      { icon: 'wallet', title: 'How your invoices get paid', sub: 'These go on every invoice you send from now on. An invoice you have already sent keeps the details it was sent with.', chevron: true, open: 'sheet:bankingPayTo' }
    ] },
    { t: 'gap' },
    { t: 'search', placeholder: 'Search banks - name, or what they\'re good for' },
    // Phone: the country is underline tabs (which list), the kind stays chips (narrows it). Both switch the list in place.
    { t: 'moneyTabs', items: [ { label: 'United Kingdom', badge: '4' }, { label: 'India', badge: '1' } ], sel: 0, bodies: [
      [ { t: 'chips', items: ['Up to you', 'Business', 'Personal'], sel: 0, bodies: [
        [ STARLING, TIDE, MONZO, BARCLAYS, LIST_FOOT ],
        [ STARLING, TIDE, MONZO, BARCLAYS, LIST_FOOT ],
        [ STARLING, LIST_FOOT ]
      ] } ],
      [ { t: 'chips', items: ['Up to you', 'Business', 'Personal'], sel: 0, bodies: [
        [ HDFC, LIST_FOOT ],
        [ HDFC, LIST_FOOT ],
        [ HDFC, LIST_FOOT ]
      ] } ]
    ] }
  ]
});

/* The pay-to card in its sheet (PayToDoor → PayToCard, headed: false): what is on record. */
BB.sheet('bankingPayTo', {
  title: 'How your invoices get paid',
  body: [
    { t: 'kv', items: [ ['Name on the account', 'Bright Bakes Ltd'], ['Sort code', '60-83-71'], ['Account number', '12344821'] ] },
    { t: 'text', text: 'These go on every invoice you send from now on. An invoice you have already sent keeps the details it was sent with.' },
    { t: 'text', text: 'This is a Starling Bank account.\nBusiness. Opens in about a day. FSCS protected up to £85,000.' },
    // Change them on the left, the ⋯ menu pushed to the far end (Spacer).
    { t: 'buttons', spread: true, items: [
      { label: 'Change them', style: 'secondary', open: 'close+sheet:bankingPayToForm' },
      { label: '', icon: 'ellipsis', style: 'ghost', open: 'popup:bankingPayToMoreMenu' }
    ] }
  ]
});

/* The "⋯" menu (CPopupMenuButton). Take them off clears the details; the card goes back to its offer. No toast. */
BB.popup('bankingPayToMoreMenu', { items: [
  { icon: 'trash-2', label: 'Take them off', danger: true, open: 'close+sheet:bankingPayToNew' }
] });

/* Kept for old links; the app opens a pop-up menu (bankingPayToMoreMenu), not a sheet. */
BB.sheet('bankingPayToMore', {
  title: 'More for these details',
  body: [
    { t: 'rows', items: [
      { icon: 'trash-2', title: 'Take them off', danger: true, open: 'close+sheet:bankingPayToNew' }
    ] }
  ]
});

/* The card's form, opened from "Change them": holds what is saved. Save and Not now both fold back to the saved view. */
BB.sheet('bankingPayToForm', {
  title: 'How your invoices get paid',
  body: [
    { t: 'field', label: 'Name on the account', value: 'Bright Bakes Ltd' },
    { t: 'field', label: 'Sort code', value: '60-83-71', hint: 'Six digits, like 04-00-04' },
    { t: 'field', label: 'Account number', value: '12344821', hint: 'Check every digit against your bank app before you save: one wrong digit sends your money to a stranger.' },
    { t: 'text', text: 'Locked away, and only ever shown on an invoice or quote you send.' },
    // The form's Save and Not now are small inline buttons at its end, not the sheet's pinned actions.
    { t: 'buttons', items: [ { label: 'Save these details', style: 'primary', size: 'sm', open: 'close+sheet:bankingPayTo' }, { label: 'Not now', style: 'ghost', size: 'sm', open: 'close+sheet:bankingPayTo' } ] }
  ]
});

/* The same form opened from the offer ("Add my details"): empty, and Not now folds back to the offer. */
BB.sheet('bankingPayToFormNew', {
  title: 'How your invoices get paid',
  body: [
    { t: 'field', label: 'Name on the account' },
    { t: 'field', label: 'Sort code', hint: 'Six digits, like 04-00-04' },
    { t: 'field', label: 'Account number', hint: 'Check every digit against your bank app before you save: one wrong digit sends your money to a stranger.' },
    { t: 'text', text: 'Locked away, and only ever shown on an invoice or quote you send.' },
    // The form's Save and Not now are small inline buttons at its end, not the sheet's pinned actions.
    { t: 'buttons', items: [ { label: 'Save these details', style: 'primary', size: 'sm', open: 'close+sheet:bankingPayTo' }, { label: 'Not now', style: 'ghost', size: 'sm', open: 'close+sheet:bankingPayToNew' } ] }
  ]
});

/* The pay-to card before any details are saved (the offer). */
BB.sheet('bankingPayToNew', {
  title: 'How your invoices get paid',
  body: [
    { t: 'text', text: 'Put your account details in once and every invoice tells your customer how to pay you. Without them, an invoice says what is due and nothing else.' },
    { t: 'text', text: 'They are locked away and only ever shown on an invoice or quote you send. CAI never says them out loud. Up to you, and you can add them any time.' },
    { t: 'button', label: 'Add my details', style: 'secondary', size: 'sm', inline: true, open: 'close+sheet:bankingPayToFormNew' }
  ]
});

/* showPayToSheet: the bank details form alone, over the chat or Invoicing (design B). */
BB.sheet('bankingDetails', {
  title: 'Your bank details',
  body: [
    { t: 'card', icon: 'file-text', title: 'On your invoice', text: 'Pay to Bright Bakes Ltd\nSort code 60-83-71 · Account 12344821' },
    { t: 'field', label: 'Name on the account', value: 'Bright Bakes Ltd' },
    { t: 'field', label: 'Sort code', value: '60-83-71' },
    { t: 'field', label: 'Account number', value: '12344821' },
    { t: 'checks', items: [ { title: 'I\'ve checked every digit against my bank app', on: false } ] },
    { t: 'text', muted: true, text: 'Private to you · Change any time' }
  ],
  actions: [
    { label: 'Not now', style: 'quiet', open: 'close' },
    { label: 'Save', style: 'primary', open: 'close+sheet:bankingDetailsSaved' }
  ]
});

/* The saved view stands alone: no heading. */
BB.sheet('bankingDetailsSaved', {
  body: [
    { t: 'empty', icon: 'check', title: 'Saved', text: 'Your invoices now end with Pay to Bright Bakes Ltd.' }
  ],
  actions: [ { label: 'Done', style: 'primary', open: 'close' } ]
});

var DETAIL_FOOT = { t: 'note', tone: 'info', icon: 'info', text: 'General information to help you compare, checked on December 1, 2026. Confirm the details with the bank before you open an account - CAI does not open or connect anything.' };
var ALREADY = 'Already bank here, or decided?';
var ALREADY_LINE = 'Tell CAI this is your bank. It only notes your choice, so CAI can use it - it does not open or connect anything.';

BB.screen('bankingBank', {
  title: 'Starling Bank',
  hub: 'Banking',
  large: true,
  body: [
    // _Head: the type (info) and who it is for (neutral) as two badges, then the summary and "Good for".
    { t: 'card', icon: 'landmark', title: 'Starling Bank', badge: { label: 'Business', tone: 'info' }, badges: [ { label: 'Business & personal', tone: 'neutral' } ],
      text: 'A free business account run from your phone, with invoicing and tax pots built in.\nGood for: sole traders and small limited companies' },
    { t: 'stats', cols: 2, items: [
      { label: 'Account type', value: 'Business' }, { label: 'How long it takes', value: 'Opens in about a day' },
      { label: 'Who it\'s for', value: 'Business & personal' }, { label: 'Where', value: 'United Kingdom' } ] },
    { t: 'card', icon: 'shield-check', title: 'FSCS protected up to £85,000', text: 'Your money is protected by the Financial Services Compensation Scheme.' },
    // _Steps: a card with an icon and heading, numbered brand circles inside (not a section and a list).
    { t: 'card', icon: 'building-2', title: 'How to open it', body: [ { t: 'steps', items: [
      { title: 'Download the Starling app and choose a business account.' },
      { title: 'Add your company number and the directors\' details.' },
      { title: 'Take a photo of your ID and a short video of yourself.' }
    ] } ] },
    // What to bring: the same card, bulleted.
    { t: 'card', icon: 'file-text', title: 'What to bring', text: '•  Passport or driving licence\n•  Your company number (15234987)\n•  Your home address for the last 3 years' },
    { t: 'card', icon: 'circle-dollar-sign', title: 'Fees', text: 'No monthly fee. Free UK payments.', badges: [ { label: 'Free UK transfers', tone: 'neutral' }, { label: 'Tax pots', tone: 'neutral' }, { label: 'Invoicing', tone: 'neutral' } ] },
    { t: 'card', title: 'Ready to open an account?', text: 'You open it yourself on Starling Bank\'s own website. BossBuddy stays open, so you can come straight back.',
      buttons: [ { label: 'Open an account at Starling Bank', icon: 'external-link', style: 'primary', open: 'toast:Opens Starling Bank in the browser' } ] },
    { t: 'text', muted: true, text: 'Takes you to starlingbank.com' },
    // Their bank: the app shows "This is your bank." and their own words in place of the button.
    { t: 'card', title: ALREADY, text: ALREADY_LINE + '\n\nThis is your bank.\nYou told us this account is open.' },
    DETAIL_FOOT
  ]
});

BB.screen('bankingBankTide', {
  title: 'Tide',
  hub: 'Banking',
  large: true,
  body: [
    // _Head: the type (info) and who it is for (neutral) as two badges, then the summary and "Good for".
    { t: 'card', icon: 'landmark', title: 'Tide', badge: { label: 'Business', tone: 'info' }, badges: [ { label: 'Business', tone: 'neutral' } ],
      text: 'A business account you open in minutes, with a free plan and paid extras.\nGood for: new limited companies' },
    { t: 'stats', cols: 2, items: [
      { label: 'Account type', value: 'Business' }, { label: 'How long it takes', value: 'Opens in a few minutes' },
      { label: 'Who it\'s for', value: 'Business' }, { label: 'Where', value: 'United Kingdom' } ] },
    // _Steps: a card with an icon and heading, numbered brand circles inside (not a section and a list).
    { t: 'card', icon: 'building-2', title: 'How to open it', body: [ { t: 'steps', items: [
      { title: 'Download the Tide app.' },
      { title: 'Add your company details and verify who you are.' }
    ] } ] },
    // What to bring: the same card, bulleted.
    { t: 'card', icon: 'file-text', title: 'What to bring', text: '•  Passport or driving licence\n•  Your company number' },
    { t: 'card', icon: 'circle-dollar-sign', title: 'Fees', text: 'Free plan, or paid plans from £12.49 a month.' },
    { t: 'card', title: 'Ready to open an account?', text: 'You open it yourself on Tide\'s own website. BossBuddy stays open, so you can come straight back.',
      buttons: [ { label: 'Open an account at Tide', icon: 'external-link', style: 'primary', open: 'toast:Opens Tide in the browser' } ] },
    { t: 'text', muted: true, text: 'Takes you to tide.co' },
    { t: 'card', title: ALREADY, text: ALREADY_LINE,
      buttons: [ { label: 'This is my bank', style: 'secondary', flip: { label: 'This is your bank. Chosen. Tell CAI when the account is open.', style: 'quiet' } } ] },
    DETAIL_FOOT
  ]
});

BB.screen('bankingBankHdfc', {
  title: 'HDFC Bank',
  hub: 'Banking',
  large: true,
  body: [
    // _Head: the type (info) and who it is for (neutral) as two badges, then the summary and "Good for".
    { t: 'card', icon: 'landmark', title: 'HDFC Bank', badge: { label: 'Business', tone: 'info' }, badges: [ { label: 'Business & personal', tone: 'neutral' } ],
      text: 'A current account for a private limited company, with net banking and UPI.\nGood for: companies that bill in rupees' },
    { t: 'stats', cols: 2, items: [
      { label: 'Account type', value: 'Business' }, { label: 'How long it takes', value: 'Opens in 2 to 3 days' },
      { label: 'Who it\'s for', value: 'Business & personal' }, { label: 'Where', value: 'India' } ] },
    // _Steps: a card with an icon and heading, numbered brand circles inside (not a section and a list).
    { t: 'card', icon: 'building-2', title: 'How to open it', body: [ { t: 'steps', items: [
      { title: 'Apply online and book a visit, or walk into a branch.' },
      { title: 'Share your company papers and the directors\' KYC.' }
    ] } ] },
    // What to bring: the same card, bulleted.
    { t: 'card', icon: 'file-text', title: 'What to bring', text: '•  Certificate of incorporation\n•  Company PAN\n•  Directors\' PAN and Aadhaar' },
    { t: 'card', title: 'Ready to open an account?', text: 'You open it yourself on HDFC Bank\'s own website. BossBuddy stays open, so you can come straight back.',
      buttons: [ { label: 'Open an account at HDFC Bank', icon: 'external-link', style: 'primary', open: 'toast:Opens HDFC Bank in the browser' } ] },
    { t: 'text', muted: true, text: 'Takes you to hdfcbank.com' },
    { t: 'card', title: ALREADY, text: ALREADY_LINE,
      buttons: [ { label: 'This is my bank', style: 'secondary', flip: { label: 'This is your bank. Chosen. Tell CAI when the account is open.', style: 'quiet' } } ] },
    DETAIL_FOOT
  ]
});

/* ---------- Your prices ---------- */

// _PriceCard: two small buttons, Change (secondary) and Archive (ghost).
var PRICE_BTNS = [
  { label: 'Change', icon: 'pencil', style: 'secondary', size: 'sm', open: 'sheet:pricesChange' },
  { label: 'Archive', icon: 'archive', style: 'ghost', size: 'sm', open: 'sheet:pricesArchive' }
];

BB.screen('prices', {
  title: 'Your prices',
  hub: 'Sales Hub',
  body: [
    { t: 'text', text: 'What you sell and what it costs. CAI only ever quotes these prices.' },
    { t: 'button', label: 'Add a price', icon: 'plus', style: 'primary', inline: true, open: 'sheet:pricesAdd' },
    { t: 'card', title: 'Afternoon tea cakes', value: '£180.00 a month', text: 'A box of fresh cakes delivered every week\n20% tax', buttons: PRICE_BTNS },
    { t: 'card', title: 'Celebration cake', value: '£65.00 each', text: 'Two tiers, your message on top\n20% tax', buttons: PRICE_BTNS },
    { t: 'card', title: 'Baking class', value: '£40.00 an hour', text: 'No tax', buttons: PRICE_BTNS },
    { t: 'text', text: '1 archived price, kept for the quotes that used them.' }
    // With nothing on the list the app shows only CEmptyState ("No prices yet", "Add your first price"),
    // never beside the cards, so it is not drawn on this filled page.
  ]
});

BB.sheet('pricesAdd', {
  title: 'Add a price',
  body: [
    { t: 'field', label: 'Name', placeholder: 'Logo design' },
    { t: 'field', label: 'What it is (optional)', kind: 'area', placeholder: 'Three ideas, two rounds of changes, every file you need' },
    { t: 'field', label: 'Price (GBP)', kind: 'money', placeholder: '450' },
    { t: 'field', label: 'Tax (%)', placeholder: '0' },
    { t: 'text', muted: true, text: 'Charged' },
    { t: 'chips', items: ['each', 'an hour', 'a day', 'a month', 'a year', 'a project'], sel: 0 }
  ],
  // _PriceForm: Cancel and Add side by side, each half the width.
  actionsRow: 'split',
  actions: [
    { label: 'Cancel', style: 'secondary', open: 'close' },
    { label: 'Add it', style: 'primary', open: 'close+toast:Wedding cake is on your list.' }
  ]
});

BB.sheet('pricesChange', {
  title: 'Change Afternoon tea cakes',
  body: [
    { t: 'field', label: 'Name', value: 'Afternoon tea cakes' },
    { t: 'field', label: 'What it is (optional)', kind: 'area', value: 'A box of fresh cakes delivered every week' },
    { t: 'field', label: 'Price (GBP)', kind: 'money', value: '180.00' },
    { t: 'field', label: 'Tax (%)', value: '20' },
    { t: 'text', muted: true, text: 'Charged' },
    { t: 'chips', items: ['each', 'an hour', 'a day', 'a month', 'a year', 'a project'], sel: 3 }
  ],
  // _PriceForm: Cancel and Add side by side, each half the width.
  actionsRow: 'split',
  actions: [
    { label: 'Cancel', style: 'secondary', open: 'close' },
    { label: 'Save the change', style: 'primary', open: 'close+toast:Afternoon tea cakes is updated.' }
  ]
});

/* confirmAction: a confirm bottom sheet, not red. */
BB.sheet('pricesArchive', {
  title: 'Archive Afternoon tea cakes?',
  text: 'It leaves your price list and CAI stops quoting it. Quotes that already used it keep their own copy.',
  actions: [
    { label: 'Archive it', style: 'primary', open: 'close+toast:Afternoon tea cakes is archived. Quotes that used it are unchanged.' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

/* ---------- Contracts ---------- */

var DISCLAIMER = { t: 'note', tone: 'info', icon: 'info', text: 'These are templates only, and not legal advice. If you want to use one, we recommend that a solicitor or lawyer approves it first.' };

function contractRows(useId) {
  var r = {
    services: { icon: 'file-signature', title: 'Services agreement', sub: 'Services\nFor work you do for a customer: what you deliver, when, and what they pay.\nChecked 1 Dec 2026', chevron: true, open: 'screen:' + useId },
    catering: { icon: 'file-signature', title: 'Catering supply agreement', sub: 'Services\nRegular deliveries to a business customer, with prices and notice.\nChecked 1 Dec 2026', chevron: true, open: 'screen:' + useId },
    mutual: { icon: 'lock', title: 'Mutual non-disclosure agreement', sub: 'Confidentiality\nBoth sides keep each other\'s business secrets private.\nChecked 1 Dec 2026', chevron: true, open: 'screen:' + useId },
    oneWay: { icon: 'lock', title: 'One-way non-disclosure agreement', sub: 'Confidentiality\nThe other side keeps your business secrets private.\nChecked 1 Dec 2026', chevron: true, open: 'screen:' + useId }
  };
  // _ContractCard: one bordered card per contract (cardGap between), never one grouped list.
  function one(x) { return { t: 'rows', items: [ x ] }; }
  // The kind tabs narrow the list in place.
  return { t: 'chips', items: ['All', 'Services', 'Confidentiality'], sel: 0, bodies: [
    [ one(r.services), one(r.catering), one(r.mutual), one(r.oneWay) ],
    [ one(r.services), one(r.catering) ],
    [ one(r.mutual), one(r.oneWay) ]
  ] };
}

/* The Contracts list's partner block (slim): a heading, one line, a small card each, then the fee line. */
var SIGN_SLIM = [
  { t: 'gap' },
  { t: 'section', title: 'Need it signed?' },
  { t: 'text', text: 'Download the contract, send it to your customer to sign online on their site, then keep the signed copy in your Documents.' },
  { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.',
    buttons: [ { label: 'Open Signable', icon: 'arrow-up-right', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
  { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a document to be signed online, and keep the signed copy.',
    buttons: [ { label: 'Open Zoho Sign', icon: 'arrow-up-right', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] },
  { t: 'text', muted: true, text: 'Signable is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you. Zoho Sign is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.' }
];

/* The use-a-contract page's partner block (full): each card carries its own fee line. */
var SIGN_FULL = [
  { t: 'gap' },
  { t: 'section', title: 'Need it signed?' },
  { t: 'text', text: 'Download the contract, send it to your customer to sign online on their site, then keep the signed copy in your Documents.' },
  { t: 'card', title: 'Signable', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a contract, a letter or a form to be signed online, and keep the signed copy. A UK service.\n\nSignable is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.',
    buttons: [ { label: 'Open Signable', icon: 'external-link', style: 'secondary', open: 'toast:Opens Signable in the browser' } ] },
  { t: 'card', title: 'Zoho Sign', badge: { label: 'Our partner', tone: 'info' }, text: 'Send a document to be signed online, and keep the signed copy.\n\nZoho Sign is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.',
    buttons: [ { label: 'Open Zoho Sign', icon: 'external-link', style: 'secondary', open: 'toast:Opens Zoho Sign in the browser' } ] }
];

BB.screen('contracts', {
  title: 'Contracts',
  large: true,
  body: [
    { t: 'intro', text: 'Say what you are selling and who it is with, and get a plain contract to agree it.' },
    DISCLAIMER,
    { t: 'search', placeholder: 'Search contracts' },
    contractRows('contractsUse')
  ].concat(SIGN_SLIM)
});

BB.screen('contractsForCustomer', {
  title: 'Contracts',
  large: true,
  body: [
    { t: 'intro', text: 'Say what you are selling and who it is with, and get a plain contract to agree it.' },
    // "Choose someone else" drops the customer in place: the page becomes the plain Contracts list.
    { t: 'note', tone: 'brand', icon: 'file-signature', text: 'Making a contract for Patel Homes. Pick one below and their details are filled in.',
      action: { label: 'Choose someone else', open: 'replace:contracts' } },
    DISCLAIMER,
    { t: 'search', placeholder: 'Search contracts' },
    // Opened for a customer, a contract starts on "The details" with their name and address filled in.
    contractRows('contractsUseDetails')
  ].concat(SIGN_SLIM)
});

/* The step words in a row: the current one in the label style (black), the others muted (use_template_screen _Form). */
function STEPS_AT(at) {
  return { t: 'moneySteps', words: ['1. Who is it for?', '2. The details', '3. Read it through'], at: at };
}

/* Step 1. The steps change in place on one page: each step swaps the page (replace), so Back leaves the contract. */
BB.screen('contractsUse', {
  title: 'Services agreement',
  large: true,
  body: [
    { t: 'intro', text: 'For work you do for a customer: what you deliver, when, and what they pay.' },
    STEPS_AT(0),
    // _Who: the step sits in one card - its heading, the line, the picker, then Next and Skip full width.
    { t: 'card', title: 'Who is it for?', body: [
      { t: 'text', text: 'Choose the customer and I\'ll fill in their name and address. Not in your list yet? Leave it and type their details next.' },
      { t: 'field', label: 'The customer', kind: 'select', value: 'Patel Homes', open: 'popup:contractsPickCustomerMenu' },
      { t: 'button', label: 'Add a new customer', icon: 'user-plus', style: 'secondary', inline: true, open: 'sheet:contractsAddCustomer' },
      { t: 'button', label: 'Next: the details', style: 'primary', expand: true, open: 'replace:contractsUseDetails' },
      { t: 'button', label: 'Skip this step', style: 'secondary', expand: true, open: 'replace:contractsUseDetails' }
    ] }
  ].concat(SIGN_FULL)
});

/* The customer box is a drop-down (CSelect): it changes the choice in place. */
BB.popup('contractsPickCustomerMenu', { items: [
  { label: 'A customer who is not in my list yet' },
  { label: 'Patel Homes', check: true },
  { label: 'Green Leaf Cafe' },
  { label: 'Oak & Co' }
] });

/* Kept for old links; the app uses the drop-down contractsPickCustomerMenu. */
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

/* Phone: the add-a-customer form in a sheet. Adding moves straight on to the details. */
BB.sheet('contractsAddCustomer', {
  title: 'Add a customer',
  body: [
    { t: 'field', label: 'Customer\'s name *' },
    { t: 'field', label: 'Their address' }
  ],
  actions: [
    { label: 'Add customer and create the contract', style: 'primary', open: 'close+replace:contractsUseDetails' }
  ]
});

BB.screen('contractsUseDetails', {
  title: 'Services agreement',
  large: true,
  body: [
    { t: 'intro', text: 'For work you do for a customer: what you deliver, when, and what they pay.' },
    STEPS_AT(1),
    // _Details: the step sits in one card; Back and Next at its two ends.
    { t: 'card', title: 'The details', body: [
      { t: 'text', text: 'I\'ve filled in what I already know. Fields marked * are needed.' },
      { t: 'field', label: 'Customer name *', value: 'Patel Homes' },
      { t: 'field', label: 'Customer address *', kind: 'area', value: '14 Elm Road, London' },
      { t: 'field', label: 'What you will do *', kind: 'area', value: 'Weekly afternoon tea cakes for the show homes' },
      { t: 'field', label: 'Price *', kind: 'money', value: '180' },
      { t: 'field', label: 'Start date *', kind: 'date', value: 'January 1, 2027', placeholder: 'Pick a day' },
      { t: 'field', label: 'Payment terms', kind: 'select', value: '14 days', placeholder: 'Choose one', open: 'popup:contractsPickTermsMenu' },
      { t: 'text', muted: true, text: 'Clauses you can leave out' },
      { t: 'text', text: 'Each one is on to start with. Switch one off to leave it out of the contract.' },
      { t: 'rows', items: [
        { title: 'Late payment interest', sub: 'It says: “Unpaid invoices carry interest at 8% above the Bank of England base rate.”', toggle: true, on: true },
        { title: 'Ending early', sub: 'It says: “Either side can end this agreement with 30 days\' notice in writing.”', toggle: true, on: true }
      ] },
      { t: 'buttons', spread: true, items: [
        { label: 'Back', style: 'secondary', open: 'replace:contractsUse' },
        { label: 'Next: read it through', style: 'primary', open: 'replace:contractsUseRead' }
      ] }
    ] }
  ].concat(SIGN_FULL)
});

BB.popup('contractsPickTermsMenu', { items: [
  { label: 'Choose one' },
  { label: '7 days' },
  { label: '14 days', check: true },
  { label: '30 days' }
] });

/* Kept for old links; the app uses the drop-down contractsPickTermsMenu. */
BB.sheet('contractsPickTerms', {
  title: 'Choose one',
  body: [ { t: 'rows', items: [
    { title: '7 days', open: 'close' }, { title: '14 days', open: 'close' }, { title: '30 days', open: 'close' } ] } ]
});

/* Step 3, "Read it through". Paragraph editing changes the page in place: each state is a replace. */
var PARAS = [
  'This agreement is between Bright Bakes Ltd (company number 15234987) and Patel Homes, 14 Elm Road, London.',
  'Bright Bakes Ltd will deliver weekly afternoon tea cakes for the show homes from January 1, 2027, for £180 a month, paid within 14 days of each invoice.',
  'Either side can end this agreement with 30 days\' notice in writing.'
];
var MY_WORDS = 'Either side can end this agreement with 60 days\' notice in writing.';

/* edited: paragraph 3 holds the founder's own words. editing: which paragraph (0-2) is open, or -1. */
function readBody(edited, editing) {
  var here = edited ? 'contractsUseReadEdited' : 'contractsUseRead';
  var body = [
    { t: 'intro', text: 'For work you do for a customer: what you deliver, when, and what they pay.' },
    STEPS_AT(2),
    { t: 'section', title: 'Read it through' }
  ];
  if (edited) body.push({ t: 'note', tone: 'warning', icon: 'info', text: 'You\'ve changed the template\'s wording. Worth a solicitor\'s eye before it\'s signed.' });
  // _Read: the paragraphs sit on one bordered paper (blocks/money.js docBox); the disclaimer stays outside it.
  var paper = [];
  PARAS.forEach(function (words, i) {
    var mine = edited && i === 2;
    if (mine) words = MY_WORDS;
    if (i === editing) {
      var btns = [
        { label: 'Keep my words', style: 'primary', open: 'replace:contractsUseReadEdited' },
        { label: 'Cancel', style: 'secondary', open: 'replace:' + here }
      ];
      if (mine) btns.push({ label: 'Use the template\'s words', style: 'quiet', open: 'replace:contractsUseRead' });
      paper.push({ t: 'field', label: 'This paragraph, in your own words', kind: 'area', value: words });
      paper.push({ t: 'buttons', items: btns });
    } else {
      paper.push({ t: 'text', text: words });
      // CButton ghost, size sm.
      paper.push({ t: 'button', label: 'Edit this paragraph', icon: 'pencil', style: 'ghost', size: 'sm',
        open: 'replace:' + (edited ? (i === 2 ? 'contractsUseReadEditedEdit' : 'contractsUseReadEdit' + (i + 1)) : 'contractsUseReadEdit' + (i + 1)) });
    }
  });
  body.push({ t: 'docBox', title: 'Services agreement', body: paper });
  body.push(DISCLAIMER);
  body.push({ t: 'buttons', spread: true, items: [
    { label: 'Back', style: 'secondary', open: 'replace:contractsUseDetails' },
    { label: 'Save to Documents', icon: 'check', style: 'primary', open: 'replace:contractsSaved' }
  ] });
  return body.concat(SIGN_FULL);
}

BB.screen('contractsUseRead', { title: 'Services agreement', large: true, body: readBody(false, -1) });
BB.screen('contractsUseReadEdit1', { title: 'Services agreement', large: true, body: readBody(false, 0) });
BB.screen('contractsUseReadEdit2', { title: 'Services agreement', large: true, body: readBody(false, 1) });
BB.screen('contractsUseReadEdit3', { title: 'Services agreement', large: true, body: readBody(false, 2) });
BB.screen('contractsUseReadEdited', { title: 'Services agreement', large: true, body: readBody(true, -1) });
BB.screen('contractsUseReadEditedEdit', { title: 'Services agreement', large: true, body: readBody(true, 2) });

/* Kept for old links; the app edits a paragraph in place (t:'inline' on contractsUseRead). */
BB.sheet('contractsEditParagraph', {
  title: 'Edit this paragraph',
  body: [
    { t: 'field', label: 'This paragraph, in your own words', kind: 'area', value: 'Either side can end this agreement with 30 days\' notice in writing.' }
  ],
  actions: [
    { label: 'Keep my words', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'secondary', open: 'close' }
  ]
});

BB.screen('contractsSaved', {
  title: 'Saved',
  large: true,
  body: [
    { t: 'card', text: 'Saved to your Documents as Services agreement - Patel Homes.', buttons: [
      { label: 'Download PDF', icon: 'download', style: 'secondary', open: 'toast:Downloaded. Opening it now.' },
      { label: 'Download Word', icon: 'download', style: 'secondary', open: 'toast:Downloaded. Opening it now.' },
      { label: 'Open Documents', icon: 'folder-open', style: 'secondary', open: 'screen:documents' },
      { label: 'Send it', icon: 'mail', style: 'secondary', open: 'sheet:emailCompose' }
    ] }
  ].concat(SIGN_FULL)
});

})();

/* ---- xero.js ---- */
BB.screen('accountingXero', {
  title: 'Xero',
  large: true,
  actions: [ { icon: 'ellipsis', label: 'Xero', open: 'popup:accountingXeroMenuPopup' } ],
  body: [
    { t: 'intro', text: 'Invoices you send here appear in your Xero, and payments recorded in Xero mark them paid here.' },
    // _PhoneHeader: Xero logo, the company, "Connected to Xero", the freshness line, and a round refresh button at the end.
    { t: 'rows', items: [
      { icon: 'book-open', logo: 'xero', title: 'Bright Bakes Ltd', sub: 'Connected to Xero\nLast updated 3 min ago', value: '', flip: { sub: 'Connected to Xero\nRefreshing from Xero…' },
        tool: { icon: 'refresh-cw', label: 'Refresh', open: 'toast:Refreshing from Xero…' } }
    ] },
    // _PhoneTiles: the brand-solid cash hero, then three small tiles (Owed to you on an amber ground while anything is overdue).
    { t: 'card', hero: true, title: 'CASH IN BANK', value: '£8,240.00', text: '2 accounts', open: 'screen:accountingXeroBank' },
    { t: 'stats', cols: 3, items: [
      { label: 'Owed to you', value: '£1,260.00', sub: '1 overdue', ground: 'warning', open: 'screen:accountingXeroInvoices' },
      { label: 'Bills to pay', value: '£460.00', sub: '1 due this week', open: 'screen:accountingXeroBills' },
      { label: 'Profit this month', value: '£1,140.00', sub: 'Month to date', open: 'screen:accountingXeroReports' }
    ] },
    // _GoTo: one card, each door's icon on its own tint (brand, success, warning, info, danger).
    { t: 'rows', items: [
      { icon: 'file-text', tone: 'brand', title: 'Invoices', badge: { label: '1 overdue', tone: 'warning' }, chevron: true, open: 'screen:accountingXeroInvoices' },
      { icon: 'receipt', tone: 'success', title: 'Bills', value: '1 due this week', chevron: true, open: 'screen:accountingXeroBills' },
      { icon: 'landmark', tone: 'warning', title: 'Bank', value: '2 accounts', chevron: true, open: 'screen:accountingXeroBank' },
      { icon: 'contact', tone: 'info', title: 'Contacts', chevron: true, open: 'screen:accountingXeroContacts' },
      { icon: 'chart-bar', tone: 'danger', title: 'Reports', chevron: true, open: 'screen:accountingXeroReports' }
    ] },
    { t: 'section', title: 'Bank accounts' },
    // _PhoneBankAccounts: name, the movement line and the balance on the row; the reconcile chip and a small
    // "Reconcile" button sit on a second line under it (foot), indented to the words. The row itself is not a tap.
    { t: 'rows', items: [
      { icon: 'landmark', tone: 'brand', title: 'Business Current Account', sub: 'In £3,960.00 · Out £2,410.50 this month', value: '£7,450.00', chevron: false,
        foot: { badge: { label: '3 not reconciled · £214.50', tone: 'warning' }, button: { label: 'Reconcile', icon: 'arrow-up-right', style: 'secondary', size: 'sm', open: 'toast:Opens Xero in the browser' } } },
      { icon: 'landmark', tone: 'success', title: 'Business Savings', sub: 'No money in or out this month', value: '£790.00', chevron: false,
        foot: { badge: { label: 'All reconciled', tone: 'success', icon: 'check' } } }
    ] },
    { t: 'text', muted: true, text: 'Matching bank lines happens in Xero, so this button opens the right Xero screen.' },
    { t: 'segmented', items: ['Money in and out', 'Profit or loss'], sel: 0, bodies: [
      [
        { t: 'text', muted: true, text: 'The last 6 months. This month is so far.' },
        { t: 'chart', kind: 'bars', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [2100, 2650, 3020, 3480, 3910, 3960], caption: 'Money in and out, by month · Money in · Money out' }
      ],
      [
        { t: 'chart', kind: 'bars', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [1820, 2240, 2610, 2950, 3380, 3960], caption: 'Income and expenses, by month · Income · Expenses' }
      ]
    ] },
    // Profit or loss: three figures side by side in one card, hairlines between.
    { t: 'stats', cols: 3, joined: true, items: [
      { label: 'This month', value: '£1,140.00' },
      { label: 'Last month', value: '£1,385.00' },
      { label: 'This year', value: '£11,920.00' }
    ] },
    { t: 'text', muted: true, text: 'OPEN IN XERO' },
    { t: 'tiles', cols: 3, items: [
      { icon: 'check-check', title: 'Reconcile', open: 'toast:Opens Xero in the browser' },
      { icon: 'percent', title: 'VAT returns', open: 'toast:Opens Xero in the browser' },
      { icon: 'settings', title: 'Xero settings', open: 'toast:Opens Xero in the browser' }
    ] }
  ]
});

// The top bar's ⋯ (a CPopupMenuButton in the app).
BB.popup('accountingXeroMenuPopup', { items: [
  { icon: 'refresh-cw', label: 'Refresh', open: 'toast:Refreshing from Xero…' },
  { icon: 'external-link', label: 'Open in Xero', open: 'toast:Opens Xero in the browser' },
  { icon: 'settings', label: 'Settings', open: 'screen:accountingXeroSettings' }
] });

// No longer opened (the ⋯ is the popup above); kept so the id stays stable.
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
    // _PhoneLedger: one card, the tallies side by side with hairlines between; Overdue on a red ground while any are late.
    { t: 'stats', cols: 3, joined: true, items: [
      { label: 'Draft', value: '1', sub: '£240.00' },
      { label: 'Awaiting payment', value: '2', sub: '£840.00' },
      { label: 'Overdue', value: '1', sub: '£420.00', tone: 'danger', ground: 'danger' }
    ] },
    { t: 'text', muted: true, text: 'HOW LATE THE MONEY IS' },
    { t: 'kv', aged: true, items: [ ['Current', '£840.00'], ['1-30 days', '£420.00'], ['31-60 days', '£0.00'], ['61-90 days', '£0.00'], ['Over 90 days', '£0.00'] ] },
    { t: 'rows', title: 'MOST OVERDUE CUSTOMERS', items: [
      { avatar: 'PH', title: 'Patel Homes', sub: '9 days late', value: '£420.00' }
    ] },
    { t: 'chips', items: ['All 5', 'Draft 1', 'Awaiting approval 0', 'Awaiting payment 2', 'Overdue 1', 'Paid 1', 'Voided 0'], sel: 0, bodies: [
      [ // All
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0001', text: 'Patel Homes\n13 Nov 2026 · due 13 Dec 2026 · 9 days overdue', badge: { label: 'Overdue', tone: 'danger' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£420.00' }, { label: 'Still due', value: '£420.00' } ] } ], open: 'sheet:accountingXeroInvoice' },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0005', text: 'Patel Homes\n20 Dec 2026 · due 19 Jan 2027', badge: { label: 'Draft', tone: 'neutral' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£240.00' }, { label: 'Still due', value: '£240.00' } ] } ], open: 'sheet:accountingXeroDraftInvoice' },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0003', text: 'Oak & Co\n10 Dec 2026 · due 9 Jan 2027', badge: { label: 'Awaiting payment', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£660.00' }, { label: 'Still due', value: '£660.00' } ] } ], open: 'sheet:accountingXeroInvoice' },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0002', text: 'Green Leaf Cafe\n1 Dec 2026 · due 31 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£180.00' }, { label: 'Still due', value: '£180.00' } ] } ], open: 'sheet:accountingXeroInvoice' },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0004', text: 'Green Leaf Cafe\n1 Nov 2026 · due 1 Dec 2026', badge: { label: 'Paid', tone: 'success' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£180.00' }, { label: 'Still due', value: '£0.00' } ] } ], open: 'sheet:accountingXeroInvoice' }
      ],
      [ // Draft
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0005', text: 'Patel Homes\n20 Dec 2026 · due 19 Jan 2027', badge: { label: 'Draft', tone: 'neutral' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£240.00' }, { label: 'Still due', value: '£240.00' } ] } ], open: 'sheet:accountingXeroDraftInvoice' }
      ],
      [ // Awaiting approval
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'text', text: 'No awaiting approval invoices.' }
      ],
      [ // Awaiting payment
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0003', text: 'Oak & Co\n10 Dec 2026 · due 9 Jan 2027', badge: { label: 'Awaiting payment', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£660.00' }, { label: 'Still due', value: '£660.00' } ] } ], open: 'sheet:accountingXeroInvoice' },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0002', text: 'Green Leaf Cafe\n1 Dec 2026 · due 31 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£180.00' }, { label: 'Still due', value: '£180.00' } ] } ], open: 'sheet:accountingXeroInvoice' }
      ],
      [ // Overdue
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0001', text: 'Patel Homes\n13 Nov 2026 · due 13 Dec 2026 · 9 days overdue', badge: { label: 'Overdue', tone: 'danger' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£420.00' }, { label: 'Still due', value: '£420.00' } ] } ], open: 'sheet:accountingXeroInvoice' }
      ],
      [ // Paid
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'INV-0004', text: 'Green Leaf Cafe\n1 Nov 2026 · due 1 Dec 2026', badge: { label: 'Paid', tone: 'success' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£180.00' }, { label: 'Still due', value: '£0.00' } ] } ], open: 'sheet:accountingXeroInvoice' }
      ],
      [ // Voided
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'text', text: 'No voided invoices.' }
      ]
    ] }
  ]
});

BB.screen('accountingXeroBills', {
  title: 'Bills',
  actions: [ { icon: 'plus', label: 'New bill', open: 'screen:accountingXeroNewBill' } ],
  body: [
    { t: 'text', text: 'Every bill in your Xero. Add a new one here, or open one to approve it or record a payment.' },
    { t: 'section', title: 'Bills to pay' },
    { t: 'stats', cols: 4, joined: true, items: [
      { label: 'Draft', value: '0', sub: '£0.00' },
      { label: 'Awaiting payment', value: '2', sub: '£460.00' },
      { label: 'Due this week', value: '1', sub: '£310.00', tone: 'warning' },
      { label: 'Overdue', value: '0', sub: '£0.00' }
    ] },
    { t: 'text', muted: true, text: 'HOW LATE THE MONEY IS' },
    { t: 'kv', aged: true, items: [ ['Current', '£460.00'], ['1-30 days', '£0.00'], ['31-60 days', '£0.00'], ['61-90 days', '£0.00'], ['Over 90 days', '£0.00'] ] },
    { t: 'chips', items: ['All 3', 'Draft 0', 'Awaiting approval 1', 'Awaiting payment 1', 'Overdue 0', 'Paid 1', 'Voided 0', 'Due this week'], sel: 0, bodies: [
      [ // All
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'FD-2291', text: 'Flour Direct Ltd\n10 Dec 2026 · due 24 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£310.00' }, { label: 'Still due', value: '£310.00' } ] } ], open: 'sheet:accountingXeroBill' },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'No number', text: 'Oven Care Services\n18 Dec 2026 · due 17 Jan 2027', badge: { label: 'Awaiting approval', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£150.00' }, { label: 'Still due', value: '£150.00' } ] } ], open: 'sheet:accountingXeroBillToApprove' },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'BT-88120', text: 'BT Business\n1 Dec 2026 · due 15 Dec 2026', badge: { label: 'Paid', tone: 'success' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£45.00' }, { label: 'Still due', value: '£0.00' } ] } ], open: 'sheet:accountingXeroBill' }
      ],
      [ // Draft
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'text', text: 'No draft bills.' }
      ],
      [ // Awaiting approval
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'No number', text: 'Oven Care Services\n18 Dec 2026 · due 17 Jan 2027', badge: { label: 'Awaiting approval', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£150.00' }, { label: 'Still due', value: '£150.00' } ] } ], open: 'sheet:accountingXeroBillToApprove' }
      ],
      [ // Awaiting payment
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'FD-2291', text: 'Flour Direct Ltd\n10 Dec 2026 · due 24 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£310.00' }, { label: 'Still due', value: '£310.00' } ] } ], open: 'sheet:accountingXeroBill' }
      ],
      [ // Overdue
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'text', text: 'No overdue bills.' }
      ],
      [ // Paid
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'BT-88120', text: 'BT Business\n1 Dec 2026 · due 15 Dec 2026', badge: { label: 'Paid', tone: 'success' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£45.00' }, { label: 'Still due', value: '£0.00' } ] } ], open: 'sheet:accountingXeroBill' }
      ],
      [ // Voided
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'text', text: 'No voided bills.' }
      ],
      [ // Due this week
        { t: 'search', placeholder: 'Search number, reference or name', tools: [ { icon: 'calendar-days', label: 'Dates', open: 'sheet:accountingXeroDates' } ] },
        { t: 'card', icon: 'receipt', tone: 'neutral', title: 'FD-2291', text: 'Flour Direct Ltd\n10 Dec 2026 · due 24 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' },
          body: [ { t: 'stats', plain: true, items: [ { label: 'Total', value: '£310.00' }, { label: 'Still due', value: '£310.00' } ] } ], open: 'sheet:accountingXeroBill' }
      ]
    ] }
  ]
});

// From and To; each change applies at once. Clear shows only once a date is set.
BB.sheet('accountingXeroDates', {
  title: 'Dates',
  body: [
    { t: 'field', label: 'From', kind: 'date', value: 'No date' },
    { t: 'field', label: 'To', kind: 'date', value: 'No date' }
  ]
});

BB.sheet('accountingXeroInvoice', {
  title: 'INV-0001 · Patel Homes',
  full: true,
  body: [
    { t: 'text', badge: { label: 'Overdue', tone: 'danger' }, text: 'Dated 13 Nov 2026, due 13 Dec 2026 · 9 days overdue' },
    { t: 'buttons', items: [
      { label: 'Email to customer', style: 'primary', open: 'screen:accountingXeroEmail' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'popup:accountingXeroInvoiceActions' }
    ] },
    { t: 'stats', cols: 3, sunken: true, items: [
      { label: 'Total', value: '£420.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£420.00' }
    ] },
    { t: 'section', icon: 'receipt', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '2 at £175.00', value: '£350.00' } ] },
    { t: 'kv', plain: true, items: [ ['Subtotal', '£350.00'], ['VAT', '£70.00'], ['Total', '£420.00'] ] },
    { t: 'section', icon: 'banknote', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', icon: 'history', title: 'History' },
    { t: 'rows', items: [
      { title: 'Sent to Patel Homes', sub: '13 Nov 2026, 10:12 · Rajesh Kumar' },
      { title: 'Approved', sub: '13 Nov 2026, 10:10 · Rajesh Kumar' }
    ] },
    { t: 'section', icon: 'paperclip', title: 'Attachments' },
    { t: 'text', text: 'Nothing attached.' }
  ]
});

// The ⋯ beside the first action: the server's other actions in the app's order, Void in red, then Open in Xero.
BB.popup('accountingXeroInvoiceActions', { items: [
  { label: 'Record payment', open: 'screen:accountingXeroRecordPayment' },
  { label: 'Void', danger: true, open: 'screen:accountingXeroVoid' },
  { label: 'Add note', open: 'screen:accountingXeroNote' },
  { label: 'Credit note', open: 'screen:accountingXeroCreditNote' },
  { label: 'Attach file', open: 'screen:accountingXeroAttach' },
  { label: 'Download PDF', open: 'toast:INV-0001.pdf' },
  { label: 'Copy pay link', open: 'toast:Pay link copied.' },
  { icon: 'arrow-up-right', label: 'Open in Xero', open: 'toast:Opens Xero in the browser' }
] });

// No longer opened (now the popup above); kept so the id stays stable.
BB.sheet('accountingXeroInvoiceMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Record payment', open: 'close+screen:accountingXeroRecordPayment' },
      { title: 'Void', danger: true, open: 'close+screen:accountingXeroVoid' },
      { title: 'Add note', open: 'close+screen:accountingXeroNote' },
      { title: 'Credit note', open: 'close+screen:accountingXeroCreditNote' },
      { title: 'Attach file', open: 'close+screen:accountingXeroAttach' },
      { title: 'Download PDF', open: 'close+toast:INV-0001.pdf' },
      { title: 'Copy pay link', open: 'close+toast:Pay link copied.' },
      { icon: 'arrow-up-right', title: 'Open in Xero', open: 'close+toast:Opens Xero in the browser' }
    ] }
  ]
});

BB.sheet('accountingXeroDraftInvoice', {
  title: 'INV-0005 · Patel Homes',
  full: true,
  body: [
    { t: 'text', badge: { label: 'Draft', tone: 'neutral' }, text: 'Dated 20 Dec 2026, due 19 Jan 2027' },
    { t: 'buttons', items: [
      { label: 'Approve', style: 'primary', open: 'screen:accountingXeroApprove' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'popup:accountingXeroDraftActions' }
    ] },
    { t: 'stats', cols: 3, sunken: true, items: [
      { label: 'Total', value: '£240.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£240.00' }
    ] },
    { t: 'section', icon: 'receipt', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Birthday cake, 3 tier', sub: '1 at £200.00', value: '£200.00' } ] },
    { t: 'kv', plain: true, items: [ ['Subtotal', '£200.00'], ['VAT', '£40.00'], ['Total', '£240.00'] ] },
    { t: 'section', icon: 'banknote', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', icon: 'history', title: 'History' },
    { t: 'text', text: 'Nothing noted yet.' },
    { t: 'section', icon: 'paperclip', title: 'Attachments' },
    { t: 'text', text: 'Nothing attached.' }
  ]
});

BB.popup('accountingXeroDraftActions', { items: [
  { label: 'Delete', danger: true, open: 'screen:accountingXeroDeleteDraft' },
  { label: 'Add note', open: 'screen:accountingXeroNote' },
  { label: 'Attach file', open: 'screen:accountingXeroAttach' },
  { label: 'Download PDF', open: 'toast:INV-0005.pdf' },
  { icon: 'arrow-up-right', label: 'Open in Xero', open: 'toast:Opens Xero in the browser' }
] });

// No longer opened (now the popup above); kept so the id stays stable.
BB.sheet('accountingXeroDraftMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Delete', danger: true, open: 'close+screen:accountingXeroDeleteDraft' },
      { title: 'Add note', open: 'close+screen:accountingXeroNote' },
      { title: 'Attach file', open: 'close+screen:accountingXeroAttach' },
      { title: 'Download PDF', open: 'close+toast:INV-0005.pdf' },
      { icon: 'arrow-up-right', title: 'Open in Xero', open: 'close+toast:Opens Xero in the browser' }
    ] }
  ]
});

BB.sheet('accountingXeroBill', {
  title: 'FD-2291 · Flour Direct Ltd',
  full: true,
  body: [
    { t: 'text', badge: { label: 'Awaiting payment', tone: 'info' }, text: 'Dated 10 Dec 2026, due 24 Dec 2026' },
    { t: 'buttons', items: [
      { label: 'Record payment', style: 'primary', open: 'screen:accountingXeroRecordBillPayment' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'popup:accountingXeroBillActions' }
    ] },
    { t: 'stats', cols: 3, sunken: true, items: [
      { label: 'Total', value: '£310.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£310.00' }
    ] },
    { t: 'section', icon: 'receipt', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Plain flour, 25 kg sacks', sub: '10 at £25.83', value: '£258.33' } ] },
    { t: 'kv', plain: true, items: [ ['Subtotal', '£258.33'], ['VAT', '£51.67'], ['Total', '£310.00'] ] },
    { t: 'section', icon: 'banknote', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', icon: 'history', title: 'History' },
    { t: 'text', text: 'Nothing noted yet.' },
    { t: 'section', icon: 'paperclip', title: 'Attachments' },
    { t: 'rows', items: [ { title: 'flour-direct-invoice.pdf' } ] }
  ]
});

BB.popup('accountingXeroBillActions', { items: [
  { label: 'Void', danger: true, open: 'screen:accountingXeroVoidBill' },
  { label: 'Add note', open: 'screen:accountingXeroNoteBill' },
  { label: 'Attach file', open: 'screen:accountingXeroAttachBill' },
  { icon: 'arrow-up-right', label: 'Open in Xero', open: 'toast:Opens Xero in the browser' }
] });

// No longer opened (now the popups); kept so the id stays stable.
BB.sheet('accountingXeroBillMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [
      { title: 'Void', danger: true, open: 'close+screen:accountingXeroVoidBill' },
      { title: 'Add note', open: 'close+screen:accountingXeroNoteBill' },
      { title: 'Attach file', open: 'close+screen:accountingXeroAttachBill' },
      { icon: 'arrow-up-right', title: 'Open in Xero', open: 'close+toast:Opens Xero in the browser' }
    ] }
  ]
});

BB.sheet('accountingXeroBillToApprove', {
  title: 'Oven Care Services',
  full: true,
  body: [
    { t: 'text', badge: { label: 'Awaiting approval', tone: 'info' }, text: 'Dated 18 Dec 2026, due 17 Jan 2027' },
    { t: 'buttons', items: [
      { label: 'Approve', style: 'primary', open: 'screen:accountingXeroApproveBill' },
      { label: 'More actions', style: 'quiet', icon: 'ellipsis', open: 'popup:accountingXeroBillToApproveActions' }
    ] },
    { t: 'stats', cols: 3, sunken: true, items: [
      { label: 'Total', value: '£150.00' },
      { label: 'Paid', value: '£0.00' },
      { label: 'Still due', value: '£150.00' }
    ] },
    { t: 'section', icon: 'receipt', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Oven service, December', sub: '1 at £125.00', value: '£125.00' } ] },
    { t: 'kv', plain: true, items: [ ['Subtotal', '£125.00'], ['VAT', '£25.00'], ['Total', '£150.00'] ] },
    { t: 'section', icon: 'banknote', title: 'Payments' },
    { t: 'text', text: 'No payments yet.' },
    { t: 'section', icon: 'history', title: 'History' },
    { t: 'text', text: 'Nothing noted yet.' },
    { t: 'section', icon: 'paperclip', title: 'Attachments' },
    { t: 'text', text: 'Nothing attached.' }
  ]
});

BB.popup('accountingXeroBillToApproveActions', { items: [
  { label: 'Delete', danger: true, open: 'screen:accountingXeroDeleteBill' },
  { label: 'Add note', open: 'screen:accountingXeroNoteBill' },
  { label: 'Attach file', open: 'screen:accountingXeroAttachBill' },
  { icon: 'arrow-up-right', label: 'Open in Xero', open: 'toast:Opens Xero in the browser' }
] });

/* ---- Document actions (full-screen pages on a phone) ---- */

BB.screen('accountingXeroApprove', {
  title: 'Approve',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Approve INV-0005? It becomes final in your Xero, waiting for payment.' },
    { t: 'text', text: '£240.00 for Patel Homes. Xero gives it a number if it has none yet.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Not yet', style: 'ghost', open: 'back' }, { label: 'Approve it', style: 'primary', open: 'replace:accountingXeroApproveDone' } ] }
  ]
});

BB.screen('accountingXeroApproveBill', {
  title: 'Approve',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Approve this bill? It becomes final in your Xero, ready to pay.' },
    { t: 'text', text: '£150.00 for Oven Care Services. Xero gives it a number if it has none yet.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Not yet', style: 'ghost', open: 'back' }, { label: 'Approve it', style: 'primary', open: 'replace:accountingXeroApproveBillDone' } ] }
  ]
});

BB.screen('accountingXeroEmail', {
  title: 'Email to customer',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Email INV-0001 to accounts@patelhomes.co.uk from your Xero?' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Send it', style: 'primary', open: 'replace:accountingXeroEmailDone' } ] }
  ]
});

BB.screen('accountingXeroRecordPayment', {
  title: 'Record payment',
  large: true,
  body: [
    { t: 'text', text: '£420.00 is still due on INV-0001.' },
    { t: 'field', label: 'Amount paid', kind: 'money', value: '420.00' },
    { t: 'field', label: 'Date paid', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid into', kind: 'select', value: 'Business Current Account', placeholder: 'Choose a bank account', open: 'popup:accountingXeroPickBank' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s reference' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Check the payment', style: 'primary', open: 'replace:accountingXeroRecordPaymentCheck' } ] }
  ]
});

// The bank-account dropdown (a DropdownButton in the app).
BB.popup('accountingXeroPickBank', { items: [
  { label: 'Choose a bank account' },
  { label: 'Business Current Account', check: true },
  { label: 'Business Savings' }
] });

BB.screen('accountingXeroRecordPaymentCheck', {
  title: 'Record payment',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Record £420.00 paid into Business Current Account on 22 Dec 2026 against INV-0001? This notes it in Xero; it does not move any money.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroRecordPayment' }, { label: 'Record payment', style: 'primary', open: 'replace:accountingXeroRecordPaymentDone' } ] }
  ]
});

BB.screen('accountingXeroRecordBillPayment', {
  title: 'Record payment',
  large: true,
  body: [
    { t: 'text', text: '£310.00 is still due on FD-2291.' },
    { t: 'field', label: 'Amount paid', kind: 'money', value: '310.00' },
    { t: 'field', label: 'Date paid', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid from', kind: 'select', value: 'Business Current Account', placeholder: 'Choose a bank account', open: 'popup:accountingXeroPickBank' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s reference' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Check the payment', style: 'primary', open: 'replace:accountingXeroRecordBillPaymentCheck' } ] }
  ]
});

BB.screen('accountingXeroRecordBillPaymentCheck', {
  title: 'Record payment',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Record £310.00 paid from Business Current Account on 22 Dec 2026 against FD-2291? This notes it in Xero; it does not move any money.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroRecordBillPayment' }, { label: 'Record payment', style: 'primary', open: 'replace:accountingXeroRecordBillPaymentDone' } ] }
  ]
});

BB.screen('accountingXeroVoid', {
  title: 'Void',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Void INV-0001? It stays in Xero, marked void, so your numbering has no gaps.' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s added to its history in Xero.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Keep it', style: 'ghost', open: 'back' }, { label: 'Void it', style: 'danger', open: 'replace:accountingXeroVoidDone' } ] }
  ]
});

BB.screen('accountingXeroVoidBill', {
  title: 'Void',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Void FD-2291? It stays in Xero, marked void, so your numbering has no gaps.' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s added to its history in Xero.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Keep it', style: 'ghost', open: 'back' }, { label: 'Void it', style: 'danger', open: 'replace:accountingXeroVoidBillDone' } ] }
  ]
});

BB.screen('accountingXeroDeleteDraft', {
  title: 'Delete draft',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Delete draft INV-0005 from your Xero?' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s added to its history in Xero before it goes.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Keep it', style: 'ghost', open: 'back' }, { label: 'Delete it', style: 'danger', open: 'replace:accountingXeroDeleteDraftDone' } ] }
  ]
});

// The bill awaiting approval has no number, so the app asks about "this draft".
BB.screen('accountingXeroDeleteBill', {
  title: 'Delete draft',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Delete this draft from your Xero?' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s added to its history in Xero before it goes.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Keep it', style: 'ghost', open: 'back' }, { label: 'Delete it', style: 'danger', open: 'replace:accountingXeroDeleteBillDone' } ] }
  ]
});

BB.screen('accountingXeroNote', {
  title: 'Add note',
  large: true,
  body: [
    { t: 'field', label: 'Note', kind: 'area', hint: 'It goes on the history of INV-0001 in Xero, word for word, where anyone in your Xero can read it.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Add note', style: 'primary', open: 'replace:accountingXeroNoteDone' } ] }
  ]
});

BB.screen('accountingXeroNoteBill', {
  title: 'Add note',
  large: true,
  body: [
    { t: 'field', label: 'Note', kind: 'area', hint: 'It goes on the history of FD-2291 in Xero, word for word, where anyone in your Xero can read it.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Add note', style: 'primary', open: 'replace:accountingXeroNoteBillDone' } ] }
  ]
});

BB.screen('accountingXeroCreditNote', {
  title: 'Credit note',
  large: true,
  body: [
    { t: 'text', text: 'Untick what you aren\'t crediting, or lower a quantity or a price. VAT is worked out as on INV-0001.' },
    { t: 'checks', items: [ { title: 'Afternoon tea cakes, monthly', on: true } ] },
    { t: 'field', label: 'Quantity', value: '1' },
    { t: 'field', label: 'Price each', kind: 'money', value: '175.00' },
    { t: 'text', text: 'Before VAT £175.00' },
    { t: 'kv', items: [ ['Total including VAT', '£210.00'] ] },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words, like "Two hours not worked". Xero keeps it as the credit note\'s reference.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Check the credit note', style: 'primary', open: 'replace:accountingXeroCreditNoteCheck' } ] }
  ]
});

BB.screen('accountingXeroCreditNoteCheck', {
  title: 'Credit note',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Raise a credit note of £210.00 including VAT against INV-0001 in your Xero?' },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at £175.00', value: '£175.00' } ] },
    { t: 'text', text: 'Reason, kept as its reference in Xero: One month of cakes not delivered' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroCreditNote' }, { label: 'Raise credit note', style: 'primary', open: 'replace:accountingXeroCreditNoteDone' } ] }
  ]
});

BB.screen('accountingXeroAttach', {
  title: 'Attach file',
  large: true,
  body: [
    { t: 'text', muted: true, text: 'File' },
    { t: 'button', label: 'delivery-note-dec.pdf', style: 'secondary', icon: 'paperclip', open: 'toast:Choose a file' },
    { t: 'text', muted: true, text: 'A PDF, a PNG or a JPG, up to 10 MB.' },
    { t: 'text', ask: true, text: 'Attach delivery-note-dec.pdf (84 KB) to INV-0001 in your Xero?' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Attach it', style: 'primary', open: 'replace:accountingXeroAttachDone' } ] }
  ]
});

BB.screen('accountingXeroAttachBill', {
  title: 'Attach file',
  large: true,
  body: [
    { t: 'text', muted: true, text: 'File' },
    { t: 'button', label: 'Choose a file', style: 'secondary', icon: 'paperclip', open: 'toast:Choose a file' },
    { t: 'text', muted: true, text: 'A PDF, a PNG or a JPG, up to 10 MB.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Attach it', style: 'primary', open: 'toast:Choose a file to attach.' } ] }
  ]
});

/* ---- New invoice / new bill (three steps, one page) ---- */

BB.screen('accountingXeroNewInvoice', {
  title: 'New invoice in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Customer' },
    { t: 'search', placeholder: 'Search your customers' },
    { t: 'rows', items: [
      { title: 'Patel Homes', open: 'replace:accountingXeroNewInvoiceChosenPatelHomes' },
      { title: 'Green Leaf Cafe', open: 'replace:accountingXeroNewInvoiceChosenGreenLeaf' },
      { title: 'Oak & Co', open: 'replace:accountingXeroNewInvoiceChosenOakCo' }
    ] },
    { t: 'button', label: 'Add a new contact', style: 'quiet', icon: 'plus', open: 'screen:accountingXeroAddContact' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a purchase order number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the invoice its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'toast:Choose who it is for.' } ] }
  ]
});

BB.screen('accountingXeroNewInvoiceWhat', {
  title: 'New invoice in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', sub: 'Step 2 of 3' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'What it\'s for' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Fill from an item (if it is one)', kind: 'select', placeholder: 'Choose', value: 'Choose', open: 'popup:accountingXeroPickItem' },
    { t: 'field', label: 'Description', placeholder: 'Like Website design, or 3 hours of help', value: 'Afternoon tea cakes, monthly' },
    { t: 'field', label: 'Quantity', value: '1' },
    { t: 'field', label: 'Price each', kind: 'money', placeholder: '0.00', value: '180.00' },
    { t: 'field', label: 'Account', kind: 'select', value: '200 Sales', open: 'popup:accountingXeroPickIncomeAccount' },
    { t: 'field', label: 'VAT rate', kind: 'select', value: '20% (Output) VAT on Income', open: 'popup:accountingXeroPickSalesVat' },
    { t: 'text', text: 'Amount before VAT £180.00' },
    { t: 'fold', title: 'Add a line', body: [
      { t: 'section', title: 'Line 2' },
      { t: 'field', label: 'Fill from an item (if it is one)', kind: 'select', placeholder: 'Choose', value: 'Choose', open: 'popup:accountingXeroPickItem' },
      { t: 'field', label: 'Description', placeholder: 'Like Website design, or 3 hours of help' },
      { t: 'field', label: 'Quantity', value: '1' },
      { t: 'field', label: 'Price each', kind: 'money', placeholder: '0.00' },
      { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickIncomeAccount' },
      { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickSalesVat' },
      { t: 'text', text: 'Amount before VAT -' }
    ] },
    { t: 'kv', items: [ ['Subtotal', '£180.00'], ['VAT', '£36.00'], ['Total', '£216.00'] ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroNewInvoiceChosenGreenLeaf' }, { label: 'Check the invoice', style: 'primary', open: 'replace:accountingXeroNewInvoiceCheck' } ] }
  ]
});

// Dropdowns on a line (DropdownButton in the app). Picking one changes the box in place.
BB.popup('accountingXeroPickItem', { items: [
  { label: 'Choose', check: true },
  { label: 'Afternoon tea cakes, monthly' },
  { label: 'Birthday cake, 3 tier' }
] });
BB.popup('accountingXeroPickIncomeAccount', { items: [
  { label: 'Choose' },
  { label: '200 Sales', check: true },
  { label: '260 Other Revenue' }
] });
BB.popup('accountingXeroPickSalesVat', { items: [
  { label: 'Choose' },
  { label: '20% (Output) VAT on Income', check: true },
  { label: '5% (VAT on Income)' },
  { label: 'Zero Rated Income' },
  { label: 'Exempt Income' },
  { label: 'No VAT' }
] });
BB.popup('accountingXeroPickExpenseAccount', { items: [
  { label: 'Choose' },
  { label: '310 Cost of Goods Sold', check: true },
  { label: '429 General Expenses' },
  { label: '469 Rent' }
] });
BB.popup('accountingXeroPickPurchaseVat', { items: [
  { label: 'Choose' },
  { label: '20% (VAT on Expenses)', check: true },
  { label: '5% (VAT on Expenses)' },
  { label: 'Zero Rated Expenses' },
  { label: 'Exempt Expenses' },
  { label: 'No VAT' }
] });

BB.screen('accountingXeroNewInvoiceCheck', {
  title: 'New invoice in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', done: true },
      { title: 'Check and save', sub: 'Step 3 of 3' }
    ] },
    { t: 'section', title: 'Check the invoice' },
    { t: 'text', ask: true, text: 'This creates an invoice for Green Leaf Cafe, £216.00 including VAT, due 21 Jan 2027, in your Xero.' },
    { t: 'kv', items: [ ['Customer', 'Green Leaf Cafe'], ['Date', '22 Dec 2026'], ['Due', '21 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at £180.00 · 200 Sales · 20% (Output) VAT on Income', value: '£180.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£180.00'], ['VAT', '£36.00'], ['Total', '£216.00'] ] },
    { t: 'text', muted: true, text: 'Save as draft keeps it in Xero for you to finish later. Save and approve makes it final, waiting for payment.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroNewInvoiceWhat' }, { label: 'Save as draft', style: 'secondary', open: 'replace:accountingXeroNewInvoiceDone' }, { label: 'Save and approve', style: 'primary', open: 'replace:accountingXeroNewInvoiceDone' } ] }
  ]
});

BB.screen('accountingXeroNewBill', {
  title: 'New bill in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Supplier' },
    { t: 'search', placeholder: 'Search your suppliers' },
    { t: 'rows', items: [
      { title: 'Flour Direct Ltd', open: 'replace:accountingXeroNewBillChosenFlourDirect' },
      { title: 'Oven Care Services', open: 'replace:accountingXeroNewBillChosenOvenCare' },
      { title: 'BT Business', open: 'replace:accountingXeroNewBillChosenBtBusiness' }
    ] },
    { t: 'button', label: 'Add a new contact', style: 'quiet', icon: 'plus', open: 'screen:accountingXeroAddContact' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like their invoice number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the bill its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'toast:Choose who it is for.' } ] }
  ]
});

BB.screen('accountingXeroNewBillWhat', {
  title: 'New bill in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', sub: 'Step 2 of 3' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'What it\'s for' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Fill from an item (if it is one)', kind: 'select', placeholder: 'Choose', value: 'Choose', open: 'popup:accountingXeroPickItem' },
    { t: 'field', label: 'Description', placeholder: 'Like Website design, or 3 hours of help', value: 'Plain flour, 25 kg sacks' },
    { t: 'field', label: 'Quantity', value: '10' },
    { t: 'field', label: 'Price each', kind: 'money', placeholder: '0.00', value: '25.00' },
    { t: 'field', label: 'Account', kind: 'select', value: '310 Cost of Goods Sold', open: 'popup:accountingXeroPickExpenseAccount' },
    { t: 'field', label: 'VAT rate', kind: 'select', value: '20% (VAT on Expenses)', open: 'popup:accountingXeroPickPurchaseVat' },
    { t: 'text', text: 'Amount before VAT £250.00' },
    { t: 'fold', title: 'Add a line', body: [
      { t: 'section', title: 'Line 2' },
      { t: 'field', label: 'Fill from an item (if it is one)', kind: 'select', placeholder: 'Choose', value: 'Choose', open: 'popup:accountingXeroPickItem' },
      { t: 'field', label: 'Description', placeholder: 'Like Website design, or 3 hours of help' },
      { t: 'field', label: 'Quantity', value: '1' },
      { t: 'field', label: 'Price each', kind: 'money', placeholder: '0.00' },
      { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickExpenseAccount' },
      { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickPurchaseVat' },
      { t: 'text', text: 'Amount before VAT -' }
    ] },
    { t: 'kv', items: [ ['Subtotal', '£250.00'], ['VAT', '£50.00'], ['Total', '£300.00'] ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroNewBillChosenFlourDirect' }, { label: 'Check the bill', style: 'primary', open: 'replace:accountingXeroNewBillCheck' } ] }
  ]
});

BB.screen('accountingXeroNewBillCheck', {
  title: 'New bill in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', done: true },
      { title: 'What it\'s for', done: true },
      { title: 'Check and save', sub: 'Step 3 of 3' }
    ] },
    { t: 'section', title: 'Check the bill' },
    { t: 'text', ask: true, text: 'This creates a bill from Flour Direct Ltd, £300.00 including VAT, due 21 Jan 2027, in your Xero.' },
    { t: 'kv', items: [ ['Supplier', 'Flour Direct Ltd'], ['Date', '22 Dec 2026'], ['Due', '21 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Plain flour, 25 kg sacks', sub: '10 at £25.00 · 310 Cost of Goods Sold · 20% (VAT on Expenses)', value: '£250.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£250.00'], ['VAT', '£50.00'], ['Total', '£300.00'] ] },
    { t: 'text', muted: true, text: 'Save as draft keeps it in Xero for you to finish later. Save and approve makes it final, ready to pay.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroNewBillWhat' }, { label: 'Save as draft', style: 'secondary', open: 'replace:accountingXeroNewBillDone' }, { label: 'Save and approve', style: 'primary', open: 'replace:accountingXeroNewBillDone' } ] }
  ]
});

/* ---- Bank ---- */

// Tapping an account card in the strip switches the transactions below in place.
BB.screen('accountingXeroBank', {
  title: 'Bank',
  body: [
    { t: 'section', title: 'Bank accounts' },
    // _PhoneAccountStrip: account cards side by side (72% wide, scrolling sideways), the chosen one marked; tapping one
    // switches the transactions below in place. Then "Reconcile in Xero" as a link button.
    { t: 'accountCards', items: [
      { label: 'Business Current Account', value: '£7,450.00', sub: '3 not reconciled', subTone: 'warning' },
      { label: 'Business Savings', value: '£790.00', sub: 'All reconciled', subTone: 'success' }
    ], sel: 0, bodies: [
      [
        { t: 'button', label: 'Reconcile in Xero', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Xero in the browser' },
        { t: 'section', title: 'Transactions · Business Current Account' },
        { t: 'buttons', items: [
          { label: 'Money out', style: 'primary', size: 'sm', icon: 'arrow-up-right', open: 'screen:accountingXeroMoneyOut' },
          { label: '', style: 'ghost', icon: 'ellipsis', open: 'popup:accountingXeroBankMoneyIn' }
        ] },
        { t: 'search', placeholder: 'Search name or reference', tools: [ { icon: 'sliders-horizontal', label: 'Filters', open: 'sheet:accountingXeroBankFilters' } ] },
        { t: 'rows', items: [
          { icon: 'arrow-down-left', tone: 'success', round: true, title: 'Green Leaf Cafe', sub: '19 Dec 2026 · INV-0004', value: '£180.00', valueSub: 'Not reconciled', valueSubTone: 'warning', open: 'toast:Opens Xero in the browser' },
          { icon: 'arrow-up-right', tone: 'danger', round: true, title: 'Flour Direct Ltd', sub: '17 Dec 2026 · FD-2270', value: '-£214.50', valueTone: 'danger', valueSub: 'Not reconciled', valueSubTone: 'warning', open: 'toast:Opens Xero in the browser' },
          { icon: 'arrow-down-left', tone: 'success', round: true, title: 'Oak & Co', sub: '12 Dec 2026', value: '£540.00', valueSub: 'Reconciled', open: 'toast:Opens Xero in the browser' },
          { icon: 'arrow-up-right', tone: 'danger', round: true, title: 'BT Business', sub: '10 Dec 2026 · BT-88120', value: '-£45.00', valueTone: 'danger', valueSub: 'Reconciled', open: 'toast:Opens Xero in the browser' },
          { icon: 'arrow-up-right', tone: 'danger', round: true, title: 'Transfer', sub: '5 Dec 2026', value: '-£500.00', valueTone: 'danger', valueSub: 'Reconciled', open: 'toast:Opens Xero in the browser' }
        ] }
      ],
      [
        { t: 'button', label: 'Reconcile in Xero', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Xero in the browser' },
        { t: 'section', title: 'Transactions · Business Savings' },
        { t: 'buttons', items: [
          { label: 'Money out', style: 'primary', size: 'sm', icon: 'arrow-up-right', open: 'screen:accountingXeroMoneyOut' },
          { label: '', style: 'ghost', icon: 'ellipsis', open: 'popup:accountingXeroBankMoneyIn' }
        ] },
        { t: 'search', placeholder: 'Search name or reference', tools: [ { icon: 'sliders-horizontal', label: 'Filters', open: 'sheet:accountingXeroBankFilters' } ] },
        { t: 'text', text: 'No money in or out on this account for these dates.' }
      ]
    ] }
  ]
});

// The ⋯ beside Money out (a CPopupMenuButton in the app).
BB.popup('accountingXeroBankMoneyIn', { items: [
  { icon: 'arrow-down-left', label: 'Money in', open: 'screen:accountingXeroMoneyIn' }
] });

// No longer opened (now the popup above); kept so the id stays stable.
BB.sheet('accountingXeroBankMore', {
  title: 'More actions',
  body: [
    { t: 'rows', items: [ { icon: 'arrow-down-left', title: 'Money in', open: 'close+screen:accountingXeroMoneyIn' } ] }
  ]
});

// Each change applies at once; Clear shows only once a filter is on.
BB.sheet('accountingXeroBankFilters', {
  title: 'Filters',
  body: [
    { t: 'field', label: 'Type', kind: 'select', value: 'All types', open: 'popup:accountingXeroPickBankType' },
    { t: 'field', label: 'Reconciled', kind: 'select', value: 'All', open: 'popup:accountingXeroPickReconciled' },
    { t: 'field', label: 'From', kind: 'date', value: 'No date' },
    { t: 'field', label: 'To', kind: 'date', value: 'No date' }
  ]
});

BB.popup('accountingXeroPickBankType', { items: [
  { label: 'All types', check: true },
  { label: 'Money out' },
  { label: 'Money in' },
  { label: 'Transfer' }
] });
BB.popup('accountingXeroPickReconciled', { items: [
  { label: 'All', check: true },
  { label: 'Not reconciled' },
  { label: 'Reconciled' }
] });

BB.screen('accountingXeroMoneyOut', {
  title: 'Money out, recorded in Xero',
  large: true,
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'On Business Current Account' },
    { t: 'field', label: 'Who it went to', placeholder: 'Search or type a name', value: 'Flour Direct Ltd', hint: 'A supplier, a shop, anyone you paid' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a receipt number' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Description', placeholder: 'Like Printer ink, or Payment for the stall', value: 'Caster sugar' },
    { t: 'field', label: 'Amount before VAT', kind: 'money', placeholder: '0.00', value: '40.00' },
    { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', value: '310 Cost of Goods Sold', open: 'popup:accountingXeroPickExpenseAccount' },
    { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', value: '20% (VAT on Expenses)', open: 'popup:accountingXeroPickPurchaseVat' },
    { t: 'fold', title: 'Add a line', body: [
      { t: 'section', title: 'Line 2' },
      { t: 'field', label: 'Description', placeholder: 'Like Printer ink, or Payment for the stall' },
      { t: 'field', label: 'Amount before VAT', kind: 'money', placeholder: '0.00' },
      { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickExpenseAccount' },
      { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickPurchaseVat' }
    ] },
    { t: 'kv', items: [ ['Subtotal', '£40.00'], ['VAT', '£8.00'], ['Total', '£48.00'] ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Check it', style: 'primary', open: 'replace:accountingXeroMoneyOutCheck' } ] }
  ]
});

BB.screen('accountingXeroMoneyOutCheck', {
  title: 'Money out, recorded in Xero',
  large: true,
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'Check it' },
    { t: 'text', ask: true, text: 'Record £48.00 out to Flour Direct Ltd on Business Current Account, 22 Dec 2026?' },
    { t: 'kv', items: [ ['Bank account', 'Business Current Account'], ['To', 'Flour Direct Ltd'], ['Date', '22 Dec 2026'] ] },
    { t: 'rows', items: [ { title: 'Caster sugar', sub: '310 Cost of Goods Sold · 20% (VAT on Expenses)', value: '£40.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£40.00'], ['VAT', '£8.00'], ['Total', '£48.00'] ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroMoneyOut' }, { label: 'Record it', style: 'primary', open: 'replace:accountingXeroMoneyOutDone' } ] }
  ]
});

BB.screen('accountingXeroMoneyIn', {
  title: 'Money in, recorded in Xero',
  large: true,
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'On Business Current Account' },
    { t: 'field', label: 'Who it came from', placeholder: 'Search or type a name', value: 'Oak & Co', hint: 'A customer, or anyone who paid you' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a receipt number' },
    { t: 'section', title: 'Line 1' },
    { t: 'field', label: 'Description', placeholder: 'Like Printer ink, or Payment for the stall', value: 'Payment for the stall' },
    { t: 'field', label: 'Amount before VAT', kind: 'money', placeholder: '0.00', value: '100.00' },
    { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', value: '200 Sales', open: 'popup:accountingXeroPickIncomeAccount' },
    { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', value: '20% (Output) VAT on Income', open: 'popup:accountingXeroPickSalesVat' },
    { t: 'fold', title: 'Add a line', body: [
      { t: 'section', title: 'Line 2' },
      { t: 'field', label: 'Description', placeholder: 'Like Printer ink, or Payment for the stall' },
      { t: 'field', label: 'Amount before VAT', kind: 'money', placeholder: '0.00' },
      { t: 'field', label: 'Account', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickIncomeAccount' },
      { t: 'field', label: 'VAT rate', kind: 'select', placeholder: 'Choose', open: 'popup:accountingXeroPickSalesVat' }
    ] },
    { t: 'kv', items: [ ['Subtotal', '£100.00'], ['VAT', '£20.00'], ['Total', '£120.00'] ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Check it', style: 'primary', open: 'replace:accountingXeroMoneyInCheck' } ] }
  ]
});

BB.screen('accountingXeroMoneyInCheck', {
  title: 'Money in, recorded in Xero',
  large: true,
  body: [
    { t: 'text', text: 'This notes it in your Xero books. Matching it to your bank line still happens in Xero.' },
    { t: 'section', title: 'Check it' },
    { t: 'text', ask: true, text: 'Record £120.00 in from Oak & Co on Business Current Account, 22 Dec 2026?' },
    { t: 'kv', items: [ ['Bank account', 'Business Current Account'], ['From', 'Oak & Co'], ['Date', '22 Dec 2026'] ] },
    { t: 'rows', items: [ { title: 'Payment for the stall', sub: '200 Sales · 20% (Output) VAT on Income', value: '£100.00' } ] },
    { t: 'kv', items: [ ['Subtotal', '£100.00'], ['VAT', '£20.00'], ['Total', '£120.00'] ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingXeroMoneyIn' }, { label: 'Record it', style: 'primary', open: 'replace:accountingXeroMoneyInDone' } ] }
  ]
});

/* ---- Contacts ---- */

BB.screen('accountingXeroContacts', {
  title: 'Contacts',
  actions: [ { icon: 'plus', label: 'Add contact', open: 'screen:accountingXeroAddContact' } ],
  body: [
    { t: 'text', text: 'Everyone in your Xero you sell to or buy from. Add someone new, or open a contact to change their details.' },
    // Phone: CPillTabs (pills), not a segmented control.
    { t: 'chips', items: ['Customers', 'Suppliers', 'All'], sel: 0, bodies: [
      [
        { t: 'search', placeholder: 'Search name or email' },
        { t: 'rows', items: [
          { avatar: 'PH', avatarTone: 'brand', title: 'Patel Homes', sub: 'accounts@patelhomes.co.uk', valueLabel: 'Owed to you', value: '£420.00', stack: true, badge: { label: 'Overdue £420.00', tone: 'danger' }, chevron: true, open: 'sheet:accountingXeroContact' },
          { avatar: 'GL', avatarTone: 'success', title: 'Green Leaf Cafe', sub: 'hello@greenleafcafe.co.uk', valueLabel: 'Owed to you', value: '£180.00', stack: true, chevron: true, open: 'sheet:accountingXeroContactLinked' },
          { avatar: 'OC', avatarTone: 'warning', title: 'Oak & Co', sub: 'finance@oakandco.co.uk', valueLabel: 'Owed to you', value: '£660.00', stack: true, chevron: true, open: 'sheet:accountingXeroContact' }
        ] }
      ],
      [
        { t: 'search', placeholder: 'Search name or email' },
        { t: 'rows', items: [
          { avatar: 'FD', avatarTone: 'brand', title: 'Flour Direct Ltd', sub: 'orders@flourdirect.co.uk\nYou owe £310.00', chevron: true, open: 'sheet:accountingXeroContact' },
          { avatar: 'OS', avatarTone: 'success', title: 'Oven Care Services', sub: 'You owe £150.00', chevron: true, open: 'sheet:accountingXeroContact' },
          { avatar: 'BT', avatarTone: 'warning', title: 'BT Business', chevron: true, open: 'sheet:accountingXeroContact' }
        ] }
      ],
      [
        { t: 'search', placeholder: 'Search name or email' },
        { t: 'rows', items: [
          { avatar: 'PH', avatarTone: 'brand', title: 'Patel Homes', sub: 'accounts@patelhomes.co.uk', valueLabel: 'Owed to you', value: '£420.00', stack: true, badge: { label: 'Overdue £420.00', tone: 'danger' }, chevron: true, open: 'sheet:accountingXeroContact' },
          { avatar: 'GL', avatarTone: 'success', title: 'Green Leaf Cafe', sub: 'hello@greenleafcafe.co.uk', valueLabel: 'Owed to you', value: '£180.00', stack: true, chevron: true, open: 'sheet:accountingXeroContactLinked' },
          { avatar: 'OC', avatarTone: 'warning', title: 'Oak & Co', sub: 'finance@oakandco.co.uk', valueLabel: 'Owed to you', value: '£660.00', stack: true, chevron: true, open: 'sheet:accountingXeroContact' },
          { avatar: 'FD', avatarTone: 'info', title: 'Flour Direct Ltd', sub: 'orders@flourdirect.co.uk\nYou owe £310.00', chevron: true, open: 'sheet:accountingXeroContact' },
          { avatar: 'OS', avatarTone: 'danger', title: 'Oven Care Services', sub: 'You owe £150.00', chevron: true, open: 'sheet:accountingXeroContact' },
          { avatar: 'BT', avatarTone: 'brand', title: 'BT Business', chevron: true, open: 'sheet:accountingXeroContact' }
        ] }
      ]
    ] }
  ]
});

BB.sheet('accountingXeroContact', {
  title: 'Patel Homes',
  full: true,
  body: [
    { t: 'button', label: 'Edit', style: 'secondary', inline: true, icon: 'pencil', open: 'screen:accountingXeroEditContact' },
    { t: 'text', muted: true, text: 'Type' }, { t: 'text', text: 'Customer' },
    { t: 'text', muted: true, text: 'Email' }, { t: 'text', text: 'accounts@patelhomes.co.uk' },
    { t: 'text', muted: true, text: 'Phone' }, { t: 'text', text: '020 7946 0321' },
    { t: 'text', muted: true, text: 'Address' }, { t: 'text', text: '14 Mill Lane, London, N1 7AB, United Kingdom' },
    { t: 'text', muted: true, text: 'VAT number' }, { t: 'text', text: 'GB 123 4567 89' },
    { t: 'stats', cols: 3, items: [
      { label: 'Owed to you', value: '£420.00' },
      { label: 'You owe', value: '£0.00' },
      { label: 'Overdue', value: '£420.00', tone: 'danger' }
    ] },
    { t: 'section', title: 'Open invoices and bills' },
    { t: 'rows', items: [
      { title: 'INV-0001', sub: '9 days overdue', badge: { label: 'Overdue', tone: 'danger' }, value: '£420.00', open: 'toast:Opens Xero in the browser' }
    ] },
    { t: 'button', label: 'Open in Xero', style: 'primary', inline: true, icon: 'arrow-up-right', open: 'toast:Opens Xero in the browser' }
  ]
});

BB.sheet('accountingXeroContactLinked', {
  title: 'Green Leaf Cafe',
  full: true,
  body: [
    { t: 'card', soft: true, text: 'This is Green Leaf Cafe in your Customers. Change them there.' },
    { t: 'text', muted: true, text: 'Type' }, { t: 'text', text: 'Customer' },
    { t: 'text', muted: true, text: 'Email' }, { t: 'text', text: 'hello@greenleafcafe.co.uk' },
    { t: 'stats', cols: 3, items: [
      { label: 'Owed to you', value: '£180.00' },
      { label: 'You owe', value: '£0.00' },
      { label: 'Overdue', value: '£0.00' }
    ] },
    { t: 'section', title: 'Open invoices and bills' },
    { t: 'rows', items: [
      { title: 'INV-0002', sub: 'due 31 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, value: '£180.00', open: 'toast:Opens Xero in the browser' }
    ] },
    { t: 'button', label: 'Open in Xero', style: 'primary', inline: true, icon: 'arrow-up-right', open: 'toast:Opens Xero in the browser' }
  ]
});

BB.screen('accountingXeroAddContact', {
  title: 'Add a contact to Xero',
  large: true,
  body: [
    { t: 'field', label: 'Name', value: 'Sunrise Weddings' },
    { t: 'field', label: 'Customer or supplier', kind: 'select', value: 'Customer', open: 'popup:accountingXeroPickContactKind' },
    { t: 'text', muted: true, text: 'Xero decides this itself from the invoices and bills you raise, so a new contact shows as just a contact until then.' },
    { t: 'field', label: 'Email', kind: 'email', value: 'bookings@sunriseweddings.co.uk' },
    { t: 'field', label: 'Phone', kind: 'phone' },
    { t: 'field', label: 'VAT number' },
    { t: 'section', title: 'Address' },
    { t: 'field', label: 'Address line 1' },
    { t: 'field', label: 'Address line 2' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'Postcode' },
    { t: 'field', label: 'Country', value: 'United Kingdom' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'secondary', open: 'back' }, { label: 'Check the details', style: 'primary', open: 'replace:accountingXeroAddContactCheck' } ] }
  ]
});

BB.popup('accountingXeroPickContactKind', { items: [
  { label: 'Customer', check: true },
  { label: 'Supplier' }
] });

BB.screen('accountingXeroAddContactCheck', {
  title: 'Add a contact to Xero',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'This is what I\'ll add to your Xero. Nothing goes until you tap Add to Xero.' },
    { t: 'rows', items: [
      { title: 'Name', sub: 'New', value: 'Sunrise Weddings' },
      { title: 'Type', sub: 'New', value: 'Customer' },
      { title: 'Email', sub: 'New', value: 'bookings@sunriseweddings.co.uk' },
      { title: 'Address', sub: 'New', value: 'London, United Kingdom' }
    ] },
    { t: 'text', muted: true, text: 'Xero shows them as a customer once you raise the first invoice for them.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Change the details', style: 'secondary', open: 'replace:accountingXeroAddContact' }, { label: 'Add to Xero', style: 'primary', open: 'replace:accountingXeroAddContactDone' } ] }
  ]
});

// Editing has no "Customer or supplier" box: that is only asked when adding.
BB.screen('accountingXeroEditContact', {
  title: 'Edit Patel Homes',
  large: true,
  body: [
    { t: 'field', label: 'Name', value: 'Patel Homes' },
    { t: 'field', label: 'Email', kind: 'email', value: 'finance@patelhomes.co.uk' },
    { t: 'field', label: 'Phone', kind: 'phone', value: '020 7946 0321' },
    { t: 'field', label: 'VAT number', value: 'GB 123 4567 89' },
    { t: 'section', title: 'Address' },
    { t: 'field', label: 'Address line 1', value: '14 Mill Lane' },
    { t: 'field', label: 'Address line 2' },
    { t: 'field', label: 'City', value: 'London' },
    { t: 'field', label: 'Postcode', value: 'N1 7AB' },
    { t: 'field', label: 'Country', value: 'United Kingdom' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'secondary', open: 'back' }, { label: 'Check the details', style: 'primary', open: 'replace:accountingXeroEditContactCheck' } ] }
  ]
});

BB.screen('accountingXeroEditContactCheck', {
  title: 'Edit Patel Homes',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'This is what I\'ll change in your Xero. Nothing changes until you tap Save changes.' },
    { t: 'rows', items: [
      { title: 'Email', sub: 'Was accounts@patelhomes.co.uk', value: 'finance@patelhomes.co.uk' }
    ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Change the details', style: 'secondary', open: 'replace:accountingXeroEditContact' }, { label: 'Save changes', style: 'primary', open: 'replace:accountingXeroEditContactDone' } ] }
  ]
});

/* ---- Reports ---- */

// The four reports as chips; each shows its own controls and figures in place.
BB.screen('accountingXeroReports', {
  title: 'Reports',
  body: [
    { t: 'chips', items: ['Profit and loss', 'Balance sheet', 'Who owes you', 'What you owe'], sel: 0, bodies: [
      [ // Profit and loss: a period
        { t: 'text', muted: true, text: 'VAT returns and payroll stay in Xero.' },
        { t: 'chips', items: ['This month', 'Last month', 'This quarter', 'This year', 'Choose dates'], sel: 0, bodies: [
          [ { t: 'text', text: '1 Dec 2026 – 31 Dec 2026' } ],
          [ { t: 'text', text: '1 Nov 2026 – 30 Nov 2026' } ],
          [ { t: 'text', text: '1 Oct 2026 – 31 Dec 2026' } ],
          [ { t: 'text', text: '1 Jan 2026 – 31 Dec 2026' } ],
          [ { t: 'field', label: 'From', kind: 'date', value: '1 Dec 2026' }, { t: 'field', label: 'To', kind: 'date', value: '31 Dec 2026' } ]
        ] },
        { t: 'field', label: 'Compare with', kind: 'select', value: 'No comparison', open: 'popup:accountingXeroPickCompare' },
        // _Controls on a phone: Update and the download glyph (a pop-up menu) side by side, not full-width buttons.
        { t: 'buttons', align: 'end', items: [
          { label: 'Update', style: 'primary', open: 'toast:Reading your Xero' },
          { label: '', style: 'ghost', icon: 'download', open: 'popup:accountingXeroReportDownloadPopup' }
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
        { t: 'text', muted: true, text: 'From Xero at 09:42 on 22 December 2026' }
      ],
      [ // Balance sheet: one day
        { t: 'text', muted: true, text: 'VAT returns and payroll stay in Xero.' },
        { t: 'field', label: 'As at', kind: 'date', value: '22 Dec 2026' },
        // _Controls on a phone: Update and the download glyph (a pop-up menu) side by side, not full-width buttons.
        { t: 'buttons', align: 'end', items: [
          { label: 'Update', style: 'primary', open: 'toast:Reading your Xero' },
          { label: '', style: 'ghost', icon: 'download', open: 'popup:accountingXeroReportDownloadPopup' }
        ] },
        { t: 'card', title: 'Balance sheet', rows: [
          { title: 'Business Current Account', value: '£7,450.00' },
          { title: 'Business Savings', value: '£790.00' },
          { title: 'Accounts receivable', value: '£1,260.00' },
          { title: 'Total assets', value: '£9,500.00' },
          { title: 'Accounts payable', value: '£460.00' },
          { title: 'VAT', value: '£1,180.00' },
          { title: 'Total liabilities', value: '£1,640.00' },
          { title: 'Net assets', value: '£7,860.00' }
        ] },
        { t: 'text', muted: true, text: 'From Xero at 09:42 on 22 December 2026' }
      ],
      [ // Who owes you
        { t: 'text', muted: true, text: 'VAT returns and payroll stay in Xero.' },
        { t: 'field', label: 'As at', kind: 'date', value: '22 Dec 2026' },
        // _Controls on a phone: Update and the download glyph (a pop-up menu) side by side, not full-width buttons.
        { t: 'buttons', align: 'end', items: [
          { label: 'Update', style: 'primary', open: 'toast:Reading your Xero' },
          { label: '', style: 'ghost', icon: 'download', open: 'popup:accountingXeroReportDownloadPopup' }
        ] },
        { t: 'card', title: 'Who owes you', rows: [
          { title: 'Oak & Co', value: '£660.00' },
          { title: 'Patel Homes', value: '£420.00' },
          { title: 'Green Leaf Cafe', value: '£180.00' },
          { title: 'Total', value: '£1,260.00' }
        ] },
        { t: 'text', muted: true, text: 'From Xero at 09:42 on 22 December 2026' }
      ],
      [ // What you owe
        { t: 'text', muted: true, text: 'VAT returns and payroll stay in Xero.' },
        { t: 'field', label: 'As at', kind: 'date', value: '22 Dec 2026' },
        // _Controls on a phone: Update and the download glyph (a pop-up menu) side by side, not full-width buttons.
        { t: 'buttons', align: 'end', items: [
          { label: 'Update', style: 'primary', open: 'toast:Reading your Xero' },
          { label: '', style: 'ghost', icon: 'download', open: 'popup:accountingXeroReportDownloadPopup' }
        ] },
        { t: 'card', title: 'What you owe', rows: [
          { title: 'Flour Direct Ltd', value: '£310.00' },
          { title: 'Oven Care Services', value: '£150.00' },
          { title: 'Total', value: '£460.00' }
        ] },
        { t: 'text', muted: true, text: 'From Xero at 09:42 on 22 December 2026' }
      ]
    ] }
  ]
});

BB.popup('accountingXeroPickCompare', { items: [
  { label: 'No comparison', check: true },
  { label: 'The period before' },
  { label: 'The 2 periods before' },
  { label: 'The 3 periods before' }
] });

// The Download icon (a CPopupMenuButton in the app): PDF, then CSV.
BB.popup('accountingXeroReportDownloadPopup', { items: [
  { icon: 'download', label: 'Download PDF', open: 'toast:Profit and loss.pdf' },
  { icon: 'download', label: 'Download CSV', open: 'toast:Profit and loss.csv' }
] });

// No longer opened (now the popup above); kept so the id stays stable.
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
        { label: 'Disconnect', style: 'secondary', open: 'sheet:accountingXeroDisconnect' }
      ] },
    // "Change organisation" opens the picker card in place on the page.
    { t: 'fold', title: 'Change organisation', body: [
      { t: 'text', text: 'Which Xero organisation should I use?' },
      { t: 'text', muted: true, text: 'Your Xero sign-in can see more than one. Invoices go to the one you choose.' },
      { t: 'rows', items: [
        { icon: 'circle-dot', title: 'Bright Bakes Ltd' },
        { icon: 'circle', title: 'Bright Bakes Events Ltd', flip: { icon: 'circle-dot' } }
      ] },
      { t: 'button', label: 'Use this organisation', style: 'primary', open: 'sheet:accountingXeroSwitchOrg' }
    ] },
    { t: 'card', title: 'Accounts and tax', text: 'Where your invoices land in Xero, and how your VAT matches Xero’s.', body: [
      { t: 'button', label: 'Reload from Xero', style: 'secondary', icon: 'refresh-cw', open: 'toast:Reading your Xero' },
      { t: 'field', label: 'Sales account in Xero', kind: 'select', value: '200 Sales', open: 'popup:accountingXeroPickIncomeAccount' },
      { t: 'field', label: 'Invoice theme', kind: 'select', value: 'Xero’s default', open: 'popup:accountingXeroPickTheme' },
      { t: 'field', label: 'Put this in front of your invoice numbers (optional)', placeholder: 'For example CB-', value: 'CB-', hint: 'Use one if Xero already has invoice numbers like INV-0001.' },
      { t: 'text', muted: true, text: 'VAT in Xero' },
      { t: 'field', label: 'Standard rate, 20%', kind: 'select', value: '20% (VAT on Income) (OUTPUT2)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Reduced rate, 5%', kind: 'select', value: '5% (VAT on Income) (RROUTPUT)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Zero rate, 0%', kind: 'select', value: 'Zero Rated Income (ZERORATEDOUTPUT)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Exempt', kind: 'select', value: 'Exempt Income (EXEMPTOUTPUT)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Outside the scope of VAT', kind: 'select', placeholder: 'Choose a tax rate', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'button', label: 'Save changes', style: 'primary', open: 'replace:accountingXeroSettingsSaved' },
      { t: 'text', muted: true, text: 'Last checked against Xero at 09:40.' }
    ] },
    { t: 'rows', items: [
      { icon: 'send', title: 'Send invoices to Xero', sub: 'On. Each invoice you send now goes to Xero as well, and a payment recorded there marks it paid here.', toggle: true, on: true, open: 'sheet:accountingXeroSendingOff' }
    ] },
    { t: 'card', title: 'Sync health', text: 'Invoices in Xero, and anything that needs you.', body: [
      { t: 'stats', items: [
      { label: 'In Xero', value: '5' },
      { label: 'On the way', value: '0' },
      { label: 'Failed', value: '1', tone: 'danger' },
      { label: 'Mismatch', value: '0' }
    ] },
      { t: 'card', title: 'Invoice INV-0006', badge: { label: 'Refused', tone: 'danger' },
      text: 'Sending it to Xero\nThe contact Sunrise Weddings is archived in Xero.\nTried 3 times, last at 21 Dec 2026, 18:05',
      buttons: [ { label: 'Try again', style: 'secondary', open: 'toast:Trying again now.' } ] }
    ] },
    { t: 'card', title: 'Xero activity', text: 'Everything done to your Xero from BossBuddy.', body: [
      { t: 'rows', items: [
      { icon: 'history', title: 'Sent invoice INV-0005 to Xero', sub: '20 December 2026, 14:05 · Rajesh Kumar' },
      { icon: 'history', title: 'Saved accounts and tax', sub: '18 December 2026, 11:20 · Rajesh Kumar' },
      { icon: 'history', title: 'Turned on sending to Xero', sub: '18 December 2026, 11:21 · Rajesh Kumar' },
      { icon: 'history', title: 'Connected Bright Bakes Ltd', sub: '18 December 2026, 11:02 · Rajesh Kumar' }
    ] }
    ] }
  ]
});

BB.popup('accountingXeroPickTheme', { items: [
  { label: 'Xero’s default', check: true },
  { label: 'Standard' },
  { label: 'Bright Bakes' }
] });
BB.popup('accountingXeroPickTaxRate', { items: [
  { label: 'Choose a tax rate' },
  { label: '20% (VAT on Income) (OUTPUT2)' },
  { label: '5% (VAT on Income) (RROUTPUT)' },
  { label: 'Zero Rated Income (ZERORATEDOUTPUT)' },
  { label: 'Exempt Income (EXEMPTOUTPUT)' },
  { label: 'No VAT (NONE)' }
] });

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

// No longer opened (the picker is now a card in place on Settings); kept so the id stays stable.
BB.sheet('accountingXeroPickOrg', {
  title: 'Which Xero organisation should I use?',
  text: 'Your Xero sign-in can see more than one. Invoices go to the one you choose.',
  body: [
    { t: 'rows', items: [
      { icon: 'circle-dot', title: 'Bright Bakes Ltd' },
      { icon: 'circle', title: 'Bright Bakes Events Ltd' }
    ] }
  ],
  actions: [
    { label: 'Use this organisation', style: 'primary', open: 'sheet:accountingXeroSwitchOrg' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

// The confirms below are the app's confirmAction: a bottom sheet on a phone, the confirm button first.
BB.sheet('accountingXeroSwitchOrg', {
  title: 'Switch Xero organisation?',
  text: 'The 5 invoices already in Bright Bakes Ltd stay there and stop updating here. Your settings are cleared and sending turns off until you set it up for Bright Bakes Events Ltd.',
  body: [],
  actions: [
    { label: 'Switch organisation', style: 'danger', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('accountingXeroDisconnect', {
  title: 'Disconnect Xero?',
  text: 'Invoices already in Xero stop updating here, and you record their payments here again. Your settings are kept, so reconnecting the same organisation picks up where it left off.',
  body: [],
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+replace:accountingXeroNotConnected' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('accountingXeroSendingOff', {
  title: 'Turn off sending to Xero?',
  text: 'Invoices you send from now on stay here and do not go to Xero. Invoices already in Xero are not changed.',
  body: [],
  actions: [
    { label: 'Turn off', style: 'danger', open: 'close' },
    { label: 'Keep it on', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('accountingXeroSendingOn', {
  title: 'Turn on sending to Xero?',
  text: 'Each invoice you send from now on is copied to Xero, and a payment recorded there marks it paid here. Invoices you have already sent are not sent.',
  body: [],
  actions: [
    { label: 'Turn on', style: 'primary', open: 'close' },
    { label: 'Keep it off', style: 'quiet', open: 'close' }
  ]
});

// Settings after Save: the same page, with the app's saved line under the form.
BB.screen('accountingXeroSettingsSaved', {
  title: 'Settings',
  body: [
    { t: 'card', icon: 'book-open', title: 'Xero organisation', text: 'Connected to Bright Bakes Ltd',
      buttons: [
        { label: 'Disconnect', style: 'secondary', open: 'sheet:accountingXeroDisconnect' }
      ] },
    // "Change organisation" opens the picker card in place on the page.
    { t: 'fold', title: 'Change organisation', body: [
      { t: 'text', text: 'Which Xero organisation should I use?' },
      { t: 'text', muted: true, text: 'Your Xero sign-in can see more than one. Invoices go to the one you choose.' },
      { t: 'rows', items: [
        { icon: 'circle-dot', title: 'Bright Bakes Ltd' },
        { icon: 'circle', title: 'Bright Bakes Events Ltd', flip: { icon: 'circle-dot' } }
      ] },
      { t: 'button', label: 'Use this organisation', style: 'primary', open: 'sheet:accountingXeroSwitchOrg' }
    ] },
    { t: 'card', title: 'Accounts and tax', text: 'Where your invoices land in Xero, and how your VAT matches Xero’s.', body: [
      { t: 'button', label: 'Reload from Xero', style: 'secondary', icon: 'refresh-cw', open: 'toast:Reading your Xero' },
      { t: 'field', label: 'Sales account in Xero', kind: 'select', value: '200 Sales', open: 'popup:accountingXeroPickIncomeAccount' },
      { t: 'field', label: 'Invoice theme', kind: 'select', value: 'Xero’s default', open: 'popup:accountingXeroPickTheme' },
      { t: 'field', label: 'Put this in front of your invoice numbers (optional)', placeholder: 'For example CB-', value: 'CB-', hint: 'Use one if Xero already has invoice numbers like INV-0001.' },
      { t: 'text', muted: true, text: 'VAT in Xero' },
      { t: 'field', label: 'Standard rate, 20%', kind: 'select', value: '20% (VAT on Income) (OUTPUT2)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Reduced rate, 5%', kind: 'select', value: '5% (VAT on Income) (RROUTPUT)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Zero rate, 0%', kind: 'select', value: 'Zero Rated Income (ZERORATEDOUTPUT)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Exempt', kind: 'select', value: 'Exempt Income (EXEMPTOUTPUT)', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'field', label: 'Outside the scope of VAT', kind: 'select', placeholder: 'Choose a tax rate', open: 'popup:accountingXeroPickTaxRate' },
      { t: 'button', label: 'Save changes', style: 'primary', open: 'replace:accountingXeroSettingsSaved' },
      { t: 'text', muted: true, text: 'Last checked against Xero at 09:40.' },
      { t: 'text', text: 'Saved. Invoices go to Xero this way from now on.' }
    ] },
    { t: 'rows', items: [
      { icon: 'send', title: 'Send invoices to Xero', sub: 'On. Each invoice you send now goes to Xero as well, and a payment recorded there marks it paid here.', toggle: true, on: true, open: 'sheet:accountingXeroSendingOff' }
    ] },
    { t: 'card', title: 'Sync health', text: 'Invoices in Xero, and anything that needs you.', body: [
      { t: 'stats', items: [
      { label: 'In Xero', value: '5' },
      { label: 'On the way', value: '0' },
      { label: 'Failed', value: '1', tone: 'danger' },
      { label: 'Mismatch', value: '0' }
    ] },
      { t: 'card', title: 'Invoice INV-0006', badge: { label: 'Refused', tone: 'danger' },
      text: 'Sending it to Xero\nThe contact Sunrise Weddings is archived in Xero.\nTried 3 times, last at 21 Dec 2026, 18:05',
      buttons: [ { label: 'Try again', style: 'secondary', open: 'toast:Trying again now.' } ] }
    ] },
    { t: 'card', title: 'Xero activity', text: 'Everything done to your Xero from BossBuddy.', body: [
      { t: 'rows', items: [
      { icon: 'history', title: 'Sent invoice INV-0005 to Xero', sub: '20 December 2026, 14:05 · Rajesh Kumar' },
      { icon: 'history', title: 'Saved accounts and tax', sub: '18 December 2026, 11:20 · Rajesh Kumar' },
      { icon: 'history', title: 'Turned on sending to Xero', sub: '18 December 2026, 11:21 · Rajesh Kumar' },
      { icon: 'history', title: 'Connected Bright Bakes Ltd', sub: '18 December 2026, 11:02 · Rajesh Kumar' }
    ] }
    ] }
  ]
});

// Step 1 once someone is chosen: the list becomes their name with Change (in place).

BB.screen('accountingXeroNewInvoiceChosenPatelHomes', {
  title: 'New invoice in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Customer' },
    { t: 'card', title: 'Patel Homes', buttons: [ { label: 'Change', style: 'quiet', open: 'replace:accountingXeroNewInvoice' } ] },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a purchase order number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the invoice its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'replace:accountingXeroNewInvoiceWhat' } ] }
  ]
});

BB.screen('accountingXeroNewInvoiceChosenGreenLeaf', {
  title: 'New invoice in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Customer' },
    { t: 'card', title: 'Green Leaf Cafe', buttons: [ { label: 'Change', style: 'quiet', open: 'replace:accountingXeroNewInvoice' } ] },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a purchase order number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the invoice its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'replace:accountingXeroNewInvoiceWhat' } ] }
  ]
});

BB.screen('accountingXeroNewInvoiceChosenOakCo', {
  title: 'New invoice in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Customer' },
    { t: 'card', title: 'Oak & Co', buttons: [ { label: 'Change', style: 'quiet', open: 'replace:accountingXeroNewInvoice' } ] },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like a purchase order number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the invoice its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'replace:accountingXeroNewInvoiceWhat' } ] }
  ]
});

BB.screen('accountingXeroNewBillChosenFlourDirect', {
  title: 'New bill in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Supplier' },
    { t: 'card', title: 'Flour Direct Ltd', buttons: [ { label: 'Change', style: 'quiet', open: 'replace:accountingXeroNewBill' } ] },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like their invoice number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the bill its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'replace:accountingXeroNewBillWhat' } ] }
  ]
});

BB.screen('accountingXeroNewBillChosenOvenCare', {
  title: 'New bill in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Supplier' },
    { t: 'card', title: 'Oven Care Services', buttons: [ { label: 'Change', style: 'quiet', open: 'replace:accountingXeroNewBill' } ] },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like their invoice number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the bill its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'replace:accountingXeroNewBillWhat' } ] }
  ]
});

BB.screen('accountingXeroNewBillChosenBtBusiness', {
  title: 'New bill in Xero',
  large: true,
  body: [
    { t: 'steps', inline: true, items: [
      { title: 'Who and when', sub: 'Step 1 of 3' },
      { title: 'What it\'s for' },
      { title: 'Check and save' }
    ] },
    { t: 'section', title: 'Who and when' },
    { t: 'text', muted: true, text: 'Supplier' },
    { t: 'card', title: 'BT Business', buttons: [ { label: 'Change', style: 'quiet', open: 'replace:accountingXeroNewBill' } ] },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due date', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like their invoice number' },
    { t: 'text', muted: true, text: 'It\'s due 30 days after the date unless you change it. Xero gives the bill its number.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Next: what it\'s for', style: 'primary', open: 'replace:accountingXeroNewBillWhat' } ] }
  ]
});

/* ---- Done states: the form page turns into this in place (replace:), and Done closes it ---- */
(function () {
  var browser = 'toast:Opens Xero in the browser';
  function done(id, title, note, extra, noXero) {
    var items = [];
    if (!noXero) items.push({ label: 'Open in Xero', style: 'secondary', icon: 'arrow-up-right', open: browser });
    items.push({ label: 'Done', style: 'primary', open: 'back' });
    // XeroWriteDone: a green circle-check beside plain words (no tinted box), then the buttons right-aligned.
    BB.screen(id, { title: title, large: true, body: [ { t: 'text', icon: 'circle-check', tone: 'success', text: note }, { t: 'buttons', align: 'end', items: items } ].concat(extra || []) });
  }
  done('accountingXeroApproveDone', 'Approve', 'INV-0005 is approved in your Xero and waiting for payment.');
  done('accountingXeroApproveBillDone', 'Approve', 'The bill from Oven Care Services is approved in your Xero and ready to pay.');
  done('accountingXeroEmailDone', 'Email to customer', 'Xero has emailed INV-0001 to accounts@patelhomes.co.uk.');
  done('accountingXeroRecordPaymentDone', 'Record payment', '£420.00 is recorded against INV-0001 in your Xero.');
  done('accountingXeroRecordBillPaymentDone', 'Record payment', '£310.00 is recorded against FD-2291 in your Xero.');
  done('accountingXeroVoidDone', 'Void', 'INV-0001 is void in your Xero.');
  done('accountingXeroVoidBillDone', 'Void', 'FD-2291 is void in your Xero.');
  done('accountingXeroDeleteDraftDone', 'Delete draft', 'Draft INV-0005 is deleted from your Xero.', null, true);
  done('accountingXeroDeleteBillDone', 'Delete draft', 'The draft bill is deleted from your Xero.', null, true);
  done('accountingXeroNoteDone', 'Add note', 'Your note is on the history of INV-0001 in Xero.');
  done('accountingXeroNoteBillDone', 'Add note', 'Your note is on the history of FD-2291 in Xero.');
  done('accountingXeroCreditNoteDone', 'Credit note', 'A credit note of £210.00 is raised against INV-0001 in your Xero.');
  done('accountingXeroAttachDone', 'Attach file', 'delivery-note-dec.pdf is attached to INV-0001 in your Xero.');
  done('accountingXeroNewInvoiceDone', 'New invoice in Xero', 'The invoice for Green Leaf Cafe is in your Xero.',
    [ { t: 'buttons', align: 'end', items: [ { label: 'Open it', style: 'secondary', open: 'back+sheet:accountingXeroInvoice' } ] } ]);
  done('accountingXeroNewBillDone', 'New bill in Xero', 'The bill from Flour Direct Ltd is in your Xero.',
    [ { t: 'buttons', align: 'end', items: [ { label: 'Open it', style: 'secondary', open: 'back+sheet:accountingXeroBill' } ] } ]);
  done('accountingXeroAddContactDone', 'Add a contact to Xero', 'I\'ve added Sunrise Weddings to your Xero.');
  done('accountingXeroEditContactDone', 'Edit Patel Homes', 'I\'ve updated Patel Homes in your Xero.');
  // Money in / out: a heading, the server's line, Open in Xero, Reconcile in Xero, Done.
  ['Out', 'In'].forEach(function (d) {
    BB.screen('accountingXeroMoney' + d + 'Done', { title: d === 'Out' ? 'Money out, recorded in Xero' : 'Money in, recorded in Xero', large: true, body: [
      { t: 'section', title: 'I\'ve recorded it in your Xero.' },
      { t: 'text', text: d === 'Out' ? '£48.00 out to Flour Direct Ltd is in your Xero books.' : '£120.00 in from Oak & Co is in your Xero books.' },
      { t: 'buttons', align: 'end', items: [
        { label: 'Open in Xero', style: 'secondary', icon: 'arrow-up-right', open: browser },
        { label: 'Reconcile in Xero', style: 'secondary', icon: 'arrow-up-right', open: browser },
        { label: 'Done', style: 'primary', open: 'back' }
      ] }
    ] });
  });
})();
/* ---- zoho.js ---- */
(function () {
  // The organisation over the tabs: its name as a heading with the green "Connected to Zoho Books · host" chip beside it.
  var head = { t: 'orgHead', title: 'Bright Bakes Ltd', badge: { label: 'Connected to Zoho Books · books.zoho.in', tone: 'success' } };

  /* Invoices tab: the status pills switch the list in place.
     Phone rows are _PhoneCard: one tap card each (no chevron), the badge at the end, "N days overdue" in red. */
  var inv1 = { icon: 'file-text', title: 'INV-0001', sub: 'Patel Homes · Still due ₹420.00', subTail: { text: ' · 9 days overdue', tone: 'danger' }, badge: { label: 'Overdue', tone: 'danger' }, open: 'screen:accountingZohoBooksInvoice' };
  var inv2 = { icon: 'file-text', title: 'INV-0002', sub: 'Green Leaf Cafe · Still due ₹1,200.00 · due 30 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, open: 'screen:accountingZohoBooksInvoice' };
  var inv3 = { icon: 'file-text', title: 'INV-0003', sub: 'Oak & Co · Still due ₹750.00 · due 5 Jan 2027', badge: { label: 'Draft' }, open: 'screen:accountingZohoBooksInvoiceDraft' };
  var inv0 = { icon: 'file-text', title: 'INV-0000', sub: 'Green Leaf Cafe · Still due ₹0.00 · due 30 Nov 2026', badge: { label: 'Paid', tone: 'success' }, open: 'screen:accountingZohoBooksInvoice' };
  var page1 = { t: 'text', muted: true, text: 'Page 1' };
  var pager = { t: 'buttons', items: [ { label: 'Previous', style: 'secondary', disabled: true }, { label: 'Next', style: 'secondary', disabled: true } ] };

  /* Bills tab. */
  var bill1 = { icon: 'file-text', title: 'MFM-2291', sub: 'Mumbai Flour Mills · Still due ₹6,400.00', subTail: { text: ' · 5 days overdue', tone: 'danger' }, badge: { label: 'Overdue', tone: 'danger' }, open: 'screen:accountingZohoBooksBill' };
  var bill2 = { icon: 'file-text', title: 'PK-118', sub: 'Pack & Ship Co · Still due ₹12,000.00 · due 24 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, open: 'screen:accountingZohoBooksBill' };
  var bill3 = { icon: 'file-text', title: 'DD-0412', sub: 'Dairy Direct · Still due ₹10,000.00 · due 26 Dec 2026', badge: { label: 'Awaiting payment', tone: 'info' }, open: 'screen:accountingZohoBooksBill' };
  var bill4 = { icon: 'file-text', title: 'MFM-2240', sub: 'Mumbai Flour Mills · Still due ₹0.00 · due 30 Nov 2026', badge: { label: 'Paid', tone: 'success' }, open: 'screen:accountingZohoBooksBill' };
  var bill5 = { icon: 'file-text', title: 'DD-0398', sub: 'Dairy Direct · Still due ₹0.00 · due 12 Dec 2026', badge: { label: 'Paid', tone: 'success' }, open: 'screen:accountingZohoBooksBill' };

  /* Contacts tab. _ContactCard: name, email, GSTIN, then They owe / You owe side by side. */
  var cPatel = { t: 'card', title: 'Patel Homes', text: 'accounts@patelhomes.in\nGSTIN 27AAKCP4821L1Z5', body: [ { t: 'stats', plain: true, items: [ { label: 'They owe', value: '₹420.00' }, { label: 'You owe', value: '₹0.00' } ] } ], open: 'screen:accountingZohoBooksContact' };
  var cGreen = { t: 'card', title: 'Green Leaf Cafe', text: 'hello@greenleafcafe.in\nGSTIN Open to see', body: [ { t: 'stats', plain: true, items: [ { label: 'They owe', value: '₹1,200.00' }, { label: 'You owe', value: '₹0.00' } ] } ], open: 'screen:accountingZohoBooksContact' };
  var cOak = { t: 'card', title: 'Oak & Co', text: 'GSTIN None', body: [ { t: 'stats', plain: true, items: [ { label: 'They owe', value: '₹0.00' }, { label: 'You owe', value: '₹0.00' } ] } ], open: 'screen:accountingZohoBooksContact' };
  var cFlour = { t: 'card', title: 'Mumbai Flour Mills', text: 'billing@mumbaiflour.in\nGSTIN 27AABCM7712K1Z3', body: [ { t: 'stats', plain: true, items: [ { label: 'They owe', value: '₹0.00' }, { label: 'You owe', value: '₹6,400.00' } ] } ], open: 'screen:accountingZohoBooksContactSupplier' };
  var cPack = { t: 'card', title: 'Pack & Ship Co', text: 'accounts@packship.in\nGSTIN Open to see', body: [ { t: 'stats', plain: true, items: [ { label: 'They owe', value: '₹0.00' }, { label: 'You owe', value: '₹12,000.00' } ] } ], open: 'screen:accountingZohoBooksContactSupplier' };
  var cDairy = { t: 'card', title: 'Dairy Direct', text: 'GSTIN Open to see', body: [ { t: 'stats', plain: true, items: [ { label: 'They owe', value: '₹0.00' }, { label: 'You owe', value: '₹10,000.00' } ] } ], open: 'screen:accountingZohoBooksContactSupplier' };

  /* Bank accounts tab: tapping an account card switches the lines below it. */
  var lineIn1 = { title: 'NEFT PATEL HOMES', sub: '21 Dec 2026 · Money in ₹420.00\nMatch or categorise', badge: { label: 'To match', tone: 'warning' }, open: 'screen:accountingZohoBooksBankLine' };
  var lineIn2 = { title: 'UPI GREEN LEAF CAFE', sub: '20 Dec 2026 · Money in ₹1,200.00\nMatch or categorise', badge: { label: 'To match', tone: 'warning' }, open: 'screen:accountingZohoBooksBankLine' };
  var lineOut1 = { title: 'NEFT MUMBAI FLOUR MILLS', sub: '19 Dec 2026 · Money out ₹6,400.00\nMatch or categorise', badge: { label: 'To match', tone: 'warning' }, open: 'screen:accountingZohoBooksBankLineOut' };
  var lineDone1 = { title: 'NEFT DAIRY DIRECT', sub: 'Recorded against DD-0398\n12 Dec 2026 · Money out ₹8,600.00', badge: { label: 'Matched', tone: 'success' } };
  var lineDone2 = { title: 'UPI GREEN LEAF CAFE', sub: 'Recorded against INV-0000\n2 Dec 2026 · Money in ₹900.00', badge: { label: 'Matched', tone: 'success' } };

  /* Reports tab: one body per report. */
  /* _ReportCard: everything for one report sits in one card - heading and period at the top with the two
     downloads beside them (they wrap under on a phone), then the controls, the figures and the "From Zoho" line. */
  function report(name, file, period, controls, figures, extra) {
    return [
      { t: 'card', title: name, text: period || '', body: [
        { t: 'buttons', items: [
          { label: 'Download CSV', style: 'secondary', size: 'sm', icon: 'download', open: 'toast:' + file + '.csv downloaded' },
          { label: 'Download PDF', style: 'secondary', size: 'sm', icon: 'download', open: 'toast:' + file + '.pdf downloaded' }
        ] }
      ].concat(controls, [ { t: 'kv', items: figures } ], extra || [], [ { t: 'text', muted: true, text: 'From Zoho Books at 10:42 on 22 Dec 2026' } ]) }
    ];
  }
  var ranged = [
    { t: 'field', label: 'Period', kind: 'select', value: 'This month', open: 'popup:accountingZohoBooksPopReportPeriod' },
    { t: 'field', label: 'From', kind: 'date', value: '1 Dec 2026' },
    { t: 'field', label: 'To', kind: 'date', value: '22 Dec 2026' },
    { t: 'checks', items: [ { title: 'Compare with the previous period', on: false } ] },
    { t: 'button', label: 'Update', style: 'primary', open: 'toast:Reading your Zoho Books' }
  ];
  var asAt = [
    { t: 'field', label: 'As at', kind: 'date', value: '22 Dec 2026' },
    { t: 'button', label: 'Update', style: 'primary', open: 'toast:Reading your Zoho Books' }
  ];

  var tabs = [
    { label: 'Overview', body: [
      head,
      // _Freshness: a small bordered pill, grey clock, "Last updated …" and Refresh - not a blue banner.
      { t: 'note', icon: 'clock', tone: 'neutral', pill: true, text: 'Last updated 4 min ago', action: { label: 'Refresh', open: 'toast:Refreshing from Zoho Books…' } },
      { t: 'stats', items: [
        { label: 'Cash in bank', value: '₹248,350.00', sub: '2 accounts' },
        { label: 'Owed to you', value: '₹1,620.00', sub: '₹420.00 overdue · 2 invoices' },
        { label: 'Bills to pay', value: '₹28,400.00', sub: '1 overdue · 2 this week' },
        { label: 'Net profit', value: '₹64,200.00', sub: 'December to date · +₹8,150.00 on November', tone: 'success' }
      ] },
      { t: 'section', title: 'Bank accounts' },
      // _BankBox: one bordered box per account - name, "Ending …", the balance large, the month's movement, then
      // "3 to match →" as a brand link to the Bank accounts tab (or plain "All matched"). No badges, no row.
      { t: 'card', title: 'HDFC Current', text: 'Ending 4821', value: '₹231,900.00', body: [
        { t: 'text', muted: true, text: 'In ₹92,400.00 · Out ₹41,250.00 this month' },
        { t: 'button', label: '3 to match', icon: 'arrow-right', iconAfter: true, style: 'link', inline: true, open: 'tab:3' }
      ] },
      { t: 'card', title: 'Petty cash', text: 'Ending 0001', value: '₹16,450.00', body: [
        { t: 'text', muted: true, text: 'No money in or out this month' },
        { t: 'text', muted: true, text: 'All matched' }
      ] },
      { t: 'section', title: 'Invoices owed to you' },
      { t: 'stats', items: [
        { label: 'Draft', value: '1', sub: '₹750.00', open: 'tab:1' },
        { label: 'Awaiting payment', value: '1', sub: '₹1,200.00', open: 'tab:1' },
        { label: 'Overdue', value: '1', sub: '₹420.00', tone: 'danger', open: 'tab:1' }
      ] },
      { t: 'text', muted: true, text: 'HOW LATE THE MONEY IS' },
      { t: 'kv', aged: true, items: [ ['Current', '₹1,200.00'], ['1-30 days', '₹420.00'], ['31-60 days', '₹0.00'], ['61-90 days', '₹0.00'], ['Over 90 days', '₹0.00'] ] },
      { t: 'rows', title: 'MOST OVERDUE CUSTOMERS', items: [
        { title: 'Patel Homes', sub: '9 days late', value: '₹420.00', chevron: true, open: 'tab:4' }
      ] },
      { t: 'section', title: 'Bills to pay' },
      { t: 'stats', items: [
        { label: 'Draft', value: '0', sub: '₹0.00', open: 'tab:2' },
        { label: 'Awaiting payment', value: '2', sub: '₹22,000.00', open: 'tab:2' },
        { label: 'Due this week', value: '2', sub: '₹22,000.00', tone: 'warning', open: 'tab:2' },
        { label: 'Overdue', value: '1', sub: '₹6,400.00', tone: 'danger', open: 'tab:2' }
      ] },
      { t: 'text', muted: true, text: 'HOW LATE THE MONEY IS' },
      { t: 'kv', aged: true, items: [ ['Current', '₹22,000.00'], ['1-30 days', '₹6,400.00'], ['31-60 days', '₹0.00'], ['61-90 days', '₹0.00'], ['Over 90 days', '₹0.00'] ] },
      { t: 'rows', title: 'MOST OVERDUE SUPPLIERS', items: [
        { title: 'Mumbai Flour Mills', sub: '5 days late', value: '₹6,400.00', chevron: true, open: 'tab:4' }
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
      { t: 'section', title: 'Accounts to watch' },
      { t: 'rows', items: [
        { title: 'Sales', sub: 'Income', value: '₹118,600.00 · Last month ₹112,300.00' },
        { title: 'Ingredients', sub: 'Expense', value: '₹24,750.00 · Last month ₹21,900.00' },
        { title: 'HDFC Current', sub: 'Bank', value: '₹231,900.00 · Last month ₹198,400.00' }
      ] },
      { t: 'fold', title: 'Choose accounts', body: [
        { t: 'text', text: '3 of 5 chosen.' },
        { t: 'text', muted: true, text: 'INCOME' },
        { t: 'checks', items: [ { title: 'Sales', on: true }, { title: 'Other income', on: false } ] },
        { t: 'text', muted: true, text: 'EXPENSES' },
        { t: 'checks', items: [ { title: 'Ingredients', on: true }, { title: 'Packaging', on: false }, { title: 'Rent', on: false } ] },
        { t: 'text', muted: true, text: 'BANK' },
        { t: 'checks', items: [ { title: 'HDFC Current', on: true }, { title: 'Petty cash', on: false } ] },
        { t: 'buttons', items: [ { label: 'Save accounts', style: 'primary', open: 'fold:close+toast:Saved. I\'m watching 3 accounts for you.' }, { label: 'Cancel', style: 'quiet', open: 'fold:close' } ] }
      ] }
    ] },
    { label: 'Invoices', body: [
      head,
      // Phone: the "+" in the top bar (CollapsingHeader trailing), not a full-width button.
      { t: 'button', appbar: true, label: 'New invoice', style: 'primary', icon: 'plus', open: 'screen:accountingZohoBooksNewInvoice' },
      { t: 'intro', text: 'Every invoice in your Zoho Books, with its GST and e-invoice. Open one to see it in full.' },
      { t: 'chips', items: ['All', 'Draft 1', 'Awaiting payment 1', 'Overdue 1', 'Paid 1'], sel: 0, bodies: [
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ inv1, inv2, inv3, inv0 ] }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ inv3 ] }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ inv2 ] }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ inv1 ] }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ inv0 ] }, pager, page1 ]
      ] }
    ] },
    { label: 'Bills', body: [
      head,
      { t: 'intro', text: 'Every bill from your suppliers in Zoho Books, and when each is due. Open one to see it in full.' },
      { t: 'chips', items: ['All', 'Draft 0', 'Awaiting payment 2', 'Overdue 1', 'Paid 2'], sel: 0, bodies: [
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ bill1, bill2, bill3, bill4, bill5 ] }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'text', muted: true, text: 'No draft bills.' }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ bill2, bill3 ] }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ bill1 ] }, pager, page1 ],
        [ { t: 'search', placeholder: 'Search number, reference or name' }, { t: 'rows', cards: true, items: [ bill4, bill5 ] }, pager, page1 ]
      ] }
    ] },
    { label: 'Bank accounts', body: [
      head,
      { t: 'intro', text: 'Your bank accounts in Zoho Books. Match each line to an invoice or bill, or say what it was.' },
      { t: 'section', title: 'Your accounts' },
      // _AccountCard: selectable cards in a sideways row (brand-tinted when chosen) holding name, type, balance,
      // In / Out this month side by side and "3 to match" - not a segmented control over a separate card.
      // On a phone the Zoho cards stack one per line (compact: 1 column) and carry no balance: name and type with
      // the brand landmark, In / Out this month, then "3 to match" (fg) or "All matched" (muted).
      { t: 'accountCards', stack: true, items: [
        { label: 'HDFC Current', sub: 'Bank account · ••4821', figures: [ ['In this month', '₹92,400.00'], ['Out this month', '₹41,250.00'] ], foot: '3 to match' },
        { label: 'Petty cash', sub: 'Cash', figures: [ ['In this month', '₹0.00'], ['Out this month', '₹0.00'] ], foot: 'All matched', footTone: 'muted' }
      ], sel: 0, bodies: [
        [
          { t: 'section', title: 'Lines in HDFC Current' },
          { t: 'chips', items: ['To match', 'Matched', 'All'], sel: 0, bodies: [
            [ { t: 'rows', cards: true, items: [ lineIn1, lineIn2, lineOut1 ] }, pager, page1 ],
            [ { t: 'rows', cards: true, items: [ lineDone1, lineDone2 ] }, pager, page1 ],
            [ { t: 'rows', cards: true, items: [ lineIn1, lineIn2, lineOut1, lineDone1, lineDone2 ] }, pager, page1 ]
          ] }
        ],
        [
          { t: 'section', title: 'Lines in Petty cash' },
          { t: 'chips', items: ['To match', 'Matched', 'All'], sel: 0, bodies: [
            [ { t: 'text', muted: true, text: 'Nothing to match here. Every line is sorted.' } ],
            [ { t: 'text', muted: true, text: 'No matched lines on this page.' } ],
            [ { t: 'text', muted: true, text: 'No lines on this page.' } ]
          ] }
        ]
      ] }
    ] },
    { label: 'Contacts', body: [
      head,
      // Phone: the "+" in the top bar (CollapsingHeader trailing), not a full-width button.
      { t: 'button', appbar: true, label: 'Add contact', style: 'primary', icon: 'plus', open: 'screen:accountingZohoBooksContactAdd' },
      { t: 'intro', text: 'Everyone in your Zoho Books you sell to or buy from, with their GST details. Open a contact to see what is still open with them.' },
      // Phone: CUnderlineTabs, not a segmented control.
      { t: 'segmented', look: 'underline', items: ['Customers', 'Suppliers', 'All'], sel: 0, bodies: [
        [ { t: 'search', placeholder: 'Search name, company, email or GSTIN' }, cPatel, cGreen, cOak, pager, page1 ],
        [ { t: 'search', placeholder: 'Search name, company, email or GSTIN' }, cFlour, cPack, cDairy, pager, page1 ],
        [ { t: 'search', placeholder: 'Search name, company, email or GSTIN' }, cDairy, cGreen, cFlour, cOak, cPack, cPatel, pager, page1 ]
      ] }
    ] },
    { label: 'Reports', body: [
      head,
      // Phone: CUnderlineTabs that scroll sideways.
      { t: 'chips', look: 'underline', items: ['Profit and loss', 'Balance sheet', 'Who owes you', 'What you owe', 'GST summary', 'TDS receivable'], sel: 0, bodies: [
        report('Profit and loss', 'profit-and-loss-2026-12-01-to-2026-12-22', '1 Dec 2026 to 22 Dec 2026', ranged, [
          ['Operating income', ''], ['Sales', '₹118,600.00'], ['Total operating income', '₹118,600.00'],
          ['Cost of goods sold', ''], ['Ingredients', '₹24,750.00'], ['Packaging', '₹8,200.00'],
          ['Operating expenses', ''], ['Rent', '₹15,000.00'], ['Utilities', '₹6,450.00'],
          ['Net profit', '₹64,200.00'] ]),
        report('Balance sheet', 'balance-sheet-as-at-2026-12-22', 'As of 22 Dec 2026', asAt, [
          ['Assets', ''], ['HDFC Current', '₹231,900.00'], ['Petty cash', '₹16,450.00'], ['Accounts receivable', '₹1,620.00'], ['TDS Receivable', '₹0.00'], ['Total assets', '₹249,970.00'],
          ['Liabilities', ''], ['Accounts payable', '₹28,400.00'], ['GST payable', '₹9,850.00'], ['Total liabilities', '₹38,250.00'],
          ['Equity', ''], ['Current year earnings', '₹211,720.00'], ['Total liabilities and equity', '₹249,970.00'] ]),
        report('Who owes you', 'receivables-ageing-as-at-2026-12-22', 'As of 22 Dec 2026', asAt, [
          ['Name', 'Current · 1-30 days · Total'], ['Patel Homes', '₹0.00 · ₹420.00 · ₹420.00'], ['Green Leaf Cafe', '₹1,200.00 · ₹0.00 · ₹1,200.00'], ['Total', '₹1,200.00 · ₹420.00 · ₹1,620.00'] ]),
        report('What you owe', 'payables-ageing-as-at-2026-12-22', 'As of 22 Dec 2026', asAt, [
          ['Name', 'Current · 1-30 days · Total'], ['Mumbai Flour Mills', '₹0.00 · ₹6,400.00 · ₹6,400.00'], ['Pack & Ship Co', '₹12,000.00 · ₹0.00 · ₹12,000.00'], ['Dairy Direct', '₹10,000.00 · ₹0.00 · ₹10,000.00'], ['Total', '₹22,000.00 · ₹6,400.00 · ₹28,400.00'] ]),
        report('GST summary', 'gst-summary-2026-12-01-to-2026-12-22', '1 Dec 2026 to 22 Dec 2026', ranged, [
          ['Output GST', ''], ['CGST', '₹10,674.00'], ['SGST', '₹10,674.00'], ['IGST', '₹0.00'],
          ['Input GST', ''], ['CGST', '₹5,749.00'], ['SGST', '₹5,749.00'], ['Net GST payable', '₹9,850.00'] ], [
          { t: 'text', text: 'GSTR filing and e-invoices stay in Zoho Books.' },
          { t: 'buttons', items: [
            { label: 'GST filing in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' },
            { label: 'e-Invoicing in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }
          ] } ]),
        report('TDS receivable', 'tds-receivable-2026-12-01-to-2026-12-22', '1 Dec 2026 to 22 Dec 2026', ranged, [
          ['Name', 'TDS'], ['Patel Homes', '₹0.00'], ['Total', '₹0.00'] ])
      ] }
    ] },
    { label: 'Settings', body: [
      head,
      { t: 'card', icon: 'book-open', title: 'Zoho Books connection',
        rows: [
          { title: 'Organisation', value: 'Bright Bakes Ltd' },
          { title: 'Data centre', value: 'India (books.zoho.in)' },
          { title: 'Zoho plan', value: 'Standard · 2,000 requests a day' },
          { title: 'Connected by', value: 'Rajesh Kumar' }
        ],
        buttons: [
          { label: 'Change organisation', style: 'secondary', open: 'replace:accountingZohoBooksChangeOrg' },
          { label: 'Disconnect', style: 'secondary', open: 'sheet:accountingZohoBooksDisconnect' }
        ] },
      // ZohoMappings: the whole GST, SAC and accounts form sits in one card (heading, line, Refresh at its top).
      { t: 'card', title: 'GST, SAC and accounts', action: { label: 'Refresh from Zoho', open: 'toast:Reading your Zoho Books' }, body: [
        { t: 'text', text: 'How invoices from BossBuddy are written in Zoho Books. Saving checks each choice against Zoho.' },
        { t: 'text', text: 'Invoices you send go to Zoho Books too. Sending began on 3 December 2026.' },
        { t: 'field', label: 'Where the money from your invoices is recorded', kind: 'select', value: 'Sales', hint: 'Zoho calls this your income account. Sales is the usual one.', open: 'popup:accountingZohoBooksPopIncome' },
        { t: 'field', label: 'Where tax your customers deduct at source is recorded (optional)', kind: 'select', value: 'TDS Receivable', hint: 'Zoho calls this your TDS receivable account. Leave it empty if no customer takes TDS off what they pay you.', open: 'popup:accountingZohoBooksPopTds' },
        { t: 'field', label: 'The GST you usually charge', kind: 'select', value: '18%', hint: 'Your default GST rate. Its two taxes below are the ones that must be filled in.', open: 'popup:accountingZohoBooksPopRate' },
        { t: 'field', label: 'The state your GST is registered in', kind: 'select', value: 'Maharashtra', hint: 'Your GST state. I\'ve taken it from your GSTIN, and it decides which tax each sale carries.', open: 'popup:accountingZohoBooksPopState' },
        { t: 'field', label: 'Who you usually sell to', kind: 'select', value: 'Business, registered for GST', hint: 'Zoho calls this the GST treatment. A customer\'s own details still win on their invoice.', open: 'popup:accountingZohoBooksPopTreatment' },
        { t: 'section', title: 'The Zoho tax for each GST rate' },
        { t: 'text', muted: true, text: 'A sale within your state carries CGST and SGST. A sale to another state carries IGST. Zoho calls these tax rates and tax groups.' },
        { t: 'card', title: '0% GST', rows: [
          { title: 'Within your state (CGST + SGST)', value: 'GST0 [0%]', chevron: true, open: 'popup:accountingZohoBooksPopTax0In' },
          { title: 'To another state (IGST)', value: 'IGST0 [0%]', chevron: true, open: 'popup:accountingZohoBooksPopTax0Out' } ] },
        { t: 'card', title: '5% GST', rows: [
          { title: 'Within your state (CGST + SGST)', value: 'GST5 [5%]', chevron: true, open: 'popup:accountingZohoBooksPopTax5In' },
          { title: 'To another state (IGST)', value: 'IGST5 [5%]', chevron: true, open: 'popup:accountingZohoBooksPopTax5Out' } ] },
        { t: 'card', title: '12% GST', rows: [
          { title: 'Within your state (CGST + SGST)', sub: 'Zoho Books has no tax like this yet. Add it in Zoho, then refresh.' },
          { title: 'To another state (IGST)', sub: 'Zoho Books has no tax like this yet. Add it in Zoho, then refresh.' } ] },
        { t: 'card', title: '18% GST', badge: { label: 'Needed', tone: 'info' }, rows: [
          { title: 'Within your state (CGST + SGST)', value: 'GST18 [18%]', chevron: true, open: 'popup:accountingZohoBooksPopTax18In' },
          { title: 'To another state (IGST)', value: 'IGST18 [18%]', chevron: true, open: 'popup:accountingZohoBooksPopTax18Out' } ] },
        { t: 'card', title: '28% GST', rows: [
          { title: 'Within your state (CGST + SGST)', sub: 'Zoho Books has no tax like this yet. Add it in Zoho, then refresh.' },
          { title: 'To another state (IGST)', sub: 'Zoho Books has no tax like this yet. Add it in Zoho, then refresh.' } ] },
        { t: 'card', title: 'No GST (exempt)', rows: [
          { title: 'Within your state (CGST + SGST)', value: 'Exempt', chevron: true, open: 'popup:accountingZohoBooksPopTaxExIn' },
          { title: 'To another state (IGST)', value: 'Exempt', chevron: true, open: 'popup:accountingZohoBooksPopTaxExOut' } ] },
        { t: 'rows', items: [ { title: 'Invoices are under reverse charge', sub: 'Your customer pays the GST to the government instead of you. Most businesses leave this off. Check with your accountant if you\'re unsure.', toggle: true, on: false } ] },
        { t: 'field', label: 'The code for what you sell (optional)', value: '1905', placeholder: 'For example 998314', hint: 'Your SAC code for a service, or HSN code for goods: 4 to 8 digits. It goes on any line that has no code of its own.' },
        { t: 'field', label: 'The Zoho item each line is written as (optional)', kind: 'select', value: 'None', hint: 'Leave it empty and each line keeps its own description.', open: 'popup:accountingZohoBooksPopItem' },
        { t: 'button', label: 'Save changes', style: 'primary', open: 'toast:Saved. Invoices you send from now on go to Zoho Books this way.' },
        { t: 'text', muted: true, text: 'Last checked against Zoho at 22 Dec 2026, 10:40 AM.' }
      ] },
      // ZohoSyncHealth: one card - heading with the ⋯ menu, the counts, then what needs you.
      { t: 'card', title: 'Sync health', action: { label: '', icon: 'ellipsis', open: 'popup:accountingZohoBooksSyncMenu' }, body: [
        { t: 'kv', items: [
          ['Invoices sent', '6 in Zoho · 0 waiting · 1 need you'],
          ['Payments', 'Checked every 15 minutes, last at 22 Dec 2026, 10:30'],
          ['Requests today', '142 of 2,000'],
          ['Instant updates', 'Off']
        ] },
        { t: 'text', text: 'Payments show up within 15 minutes. Set up instant updates to see them in seconds.' },
        { t: 'text', muted: true, text: 'INVOICES THAT NEED YOU' },
        { t: 'card', icon: 'triangle-alert', tone: 'warning', title: 'Invoice INV-0004', text: 'The GST tax for 18% is not set in Zoho Books.\nTried 3 times, last at 21 Dec 2026, 16:05', badge: { label: 'Zoho said no', tone: 'danger' },
          buttons: [ { label: 'Try again', style: 'secondary', flip: { label: 'Sending it to Zoho Books again now.', style: 'quiet' } } ] }
      ] }
    ] }
  ];

  BB.screen('accountingZohoBooks', { title: 'Zoho Books', tabs: tabs });
  /* The same page opened on one tab: how the Overview's links "go to" a tab
     (the app switches the tab in place; the prototype has no tab jump). */
  BB.screen('accountingZohoBooksAtInvoices', { title: 'Zoho Books', tabs: tabs, tab: 1 });
  BB.screen('accountingZohoBooksAtBills', { title: 'Zoho Books', tabs: tabs, tab: 2 });
  BB.screen('accountingZohoBooksBank', { title: 'Zoho Books', tabs: tabs, tab: 3 });
  BB.screen('accountingZohoBooksAtContacts', { title: 'Zoho Books', tabs: tabs, tab: 4 });
  /* The page on its Settings tab: where Change organisation comes back to (replace). */
  BB.screen('accountingZohoBooksAtSettings', { title: 'Zoho Books', tabs: tabs, tab: 6 });
})();

/* ---- pop-up menus and pickers (the app's CPopupMenuButton and CSelect dropdowns) ---- */
BB.popup('accountingZohoBooksInvoiceMenu', { items: [
  { label: 'Send reminder', open: 'screen:accountingZohoBooksReminder' },
  { label: 'Record payment', open: 'screen:accountingZohoBooksPayment' },
  { label: 'Void', danger: true, open: 'screen:accountingZohoBooksVoid' },
  { label: 'Download PDF', open: 'toast:INV-0001.pdf downloaded' },
  { label: 'Generate e-invoice', open: 'screen:accountingZohoBooksEInvoice' },
  { icon: 'arrow-up-right', label: 'Open in Zoho', open: 'toast:Opens Zoho Books in the browser' }
] });
BB.popup('accountingZohoBooksDraftMenu', { items: [
  { label: 'Void', danger: true, open: 'screen:accountingZohoBooksVoid' },
  { label: 'Download PDF', open: 'toast:INV-0003.pdf downloaded' },
  { icon: 'arrow-up-right', label: 'Open in Zoho', open: 'toast:Opens Zoho Books in the browser' }
] });
BB.popup('accountingZohoBooksBillMenu', { items: [
  { label: 'Void', danger: true, open: 'screen:accountingZohoBooksVoidBill' },
  { icon: 'arrow-up-right', label: 'Open in Zoho', open: 'toast:Opens Zoho Books in the browser' }
] });
BB.popup('accountingZohoBooksSyncMenu', { items: [
  { label: 'Set up instant updates', open: 'screen:accountingZohoBooksInstant' },
  { label: 'View sync log', open: 'screen:accountingZohoBooksSyncLog' }
] });
BB.popup('accountingZohoBooksPopPaidInto', { items: [
  { label: 'Choose an account' }, { label: 'HDFC Current ••4821', check: true }, { label: 'Petty cash' }
] });
BB.popup('accountingZohoBooksPopCustomer', { items: [
  { label: 'Choose a customer' }, { label: 'Patel Homes', check: true }, { label: 'Green Leaf Cafe' }, { label: 'Oak & Co' }
] });
BB.popup('accountingZohoBooksPopGstRate', { items: [
  { label: 'No GST' }, { label: 'GST5 (5%)' }, { label: 'GST12 (12%)' }, { label: 'GST18 (18%)', check: true }, { label: 'IGST18 (18%)' }
] });
BB.popup('accountingZohoBooksPopContactType', { items: [
  { label: 'Customer', check: true }, { label: 'Supplier' }
] });
BB.popup('accountingZohoBooksPopContactTreatment', { items: [
  { label: 'Registered business', check: true }, { label: 'Business not registered for GST' }, { label: 'Consumer' }, { label: 'Outside India' }
] });
BB.popup('accountingZohoBooksPopContactState', { items: [
  { label: 'Choose their state' }, { label: 'Delhi' }, { label: 'Gujarat' }, { label: 'Karnataka' }, { label: 'Kerala' },
  { label: 'Maharashtra', check: true }, { label: 'Tamil Nadu' }, { label: 'Telangana' }, { label: 'Uttar Pradesh' }, { label: 'West Bengal' }
] });
BB.popup('accountingZohoBooksPopBankCustomer', { items: [
  { label: 'Choose a customer' }, { label: 'Patel Homes', check: true }, { label: 'Green Leaf Cafe' }, { label: 'Oak & Co' }
] });
BB.popup('accountingZohoBooksPopBankSupplier', { items: [
  { label: 'Choose a supplier' }, { label: 'Mumbai Flour Mills', check: true }, { label: 'Pack & Ship Co' }, { label: 'Dairy Direct' }
] });
BB.popup('accountingZohoBooksPopBankExpense', { items: [
  { label: 'Choose an account' }, { label: 'Ingredients', check: true }, { label: 'Packaging' }, { label: 'Rent' }, { label: 'Utilities' }
] });
BB.popup('accountingZohoBooksPopBankOther', { items: [
  { label: 'Choose an account' }, { label: 'Petty cash', check: true }
] });
BB.popup('accountingZohoBooksPopReportPeriod', { items: [
  { label: 'This month', check: true }, { label: 'Last month' }, { label: 'This quarter' }, { label: 'This financial year' }, { label: 'Choose dates' }
] });
BB.popup('accountingZohoBooksPopIncome', { items: [
  { label: 'Choose an account' }, { label: 'Sales', check: true }, { label: 'Other income' }
] });
BB.popup('accountingZohoBooksPopTds', { items: [
  { label: 'None' }, { label: 'TDS Receivable', check: true }
] });
BB.popup('accountingZohoBooksPopRate', { items: [
  { label: '0%' }, { label: '5%' }, { label: '12%' }, { label: '18%', check: true }, { label: '28%' }
] });
BB.popup('accountingZohoBooksPopState', { items: [
  { label: 'Choose your state' }, { label: 'Delhi' }, { label: 'Gujarat' }, { label: 'Karnataka' },
  { label: 'Maharashtra', check: true }, { label: 'Tamil Nadu' }, { label: 'Telangana' }
] });
BB.popup('accountingZohoBooksPopTreatment', { items: [
  { label: 'Business, registered for GST', check: true }, { label: 'Business, not registered for GST' }, { label: 'Consumer' }, { label: 'Customer outside India' }
] });
BB.popup('accountingZohoBooksPopItem', { items: [
  { label: 'None', check: true }, { label: 'Afternoon tea cakes (1905)' }, { label: 'Celebration cake (1905)' }
] });
BB.popup('accountingZohoBooksPopTax0In', { items: [ { label: 'Not used' }, { label: 'GST0 [0%]', check: true } ] });
BB.popup('accountingZohoBooksPopTax0Out', { items: [ { label: 'Not used' }, { label: 'IGST0 [0%]', check: true } ] });
BB.popup('accountingZohoBooksPopTax5In', { items: [ { label: 'Not used' }, { label: 'GST5 [5%]', check: true } ] });
BB.popup('accountingZohoBooksPopTax5Out', { items: [ { label: 'Not used' }, { label: 'IGST5 [5%]', check: true } ] });
BB.popup('accountingZohoBooksPopTax18In', { items: [ { label: 'Choose a tax' }, { label: 'GST18 [18%]', check: true } ] });
BB.popup('accountingZohoBooksPopTax18Out', { items: [ { label: 'Choose a tax' }, { label: 'IGST18 [18%]', check: true } ] });
BB.popup('accountingZohoBooksPopTaxExIn', { items: [ { label: 'Not used' }, { label: 'Exempt', check: true } ] });
BB.popup('accountingZohoBooksPopTaxExOut', { items: [ { label: 'Not used' }, { label: 'Exempt', check: true } ] });

BB.screen('accountingZohoBooksNotConnected', {
  title: 'Zoho Books',
  body: [
    { t: 'text', muted: true, text: 'Your Zoho Books organisation: invoices, bills, GST and bank accounts, here.' },
    { t: 'empty', icon: 'book-open', title: 'Connect Zoho Books to see your books here', text: 'Bank balances, invoices, bills, GST and reports from your Zoho organisation, without leaving BossBuddy.', button: { label: 'Connect Zoho Books', open: 'toast:Opens Zoho in the browser' } }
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
    { t: 'empty', icon: 'book-open', title: 'Your accounting app is in Apps', text: 'Zoho Books is what BossBuddy uses for companies in India. Where your company is based, BossBuddy works with a different app, and it\'s ready for you in Apps.', button: { label: 'Open Apps', style: 'quiet', open: 'screen:integration' } }
  ]
});

BB.screen('accountingZohoBooksChooseOrg', {
  title: 'Zoho Books',
  body: [
    { t: 'text', muted: true, text: 'Your Zoho Books organisation: invoices, bills, GST and bank accounts, here.' },
    { t: 'empty', icon: 'book-open', title: 'Your Zoho login has 2 organisations', text: 'Choose the one to use. You can change it later in Settings.' },
    { t: 'button', label: 'Bright Bakes Ltd · Standard', style: 'secondary', open: 'replace:accountingZohoBooks' },
    { t: 'button', label: 'Bright Bakes Catering · Free', style: 'secondary', open: 'replace:accountingZohoBooks' }
  ]
});

BB.screen('accountingZohoBooksChangeOrg', {
  title: 'Zoho Books',
  body: [
    { t: 'card', icon: 'book-open', title: 'Bright Bakes Ltd', text: 'Connected to Zoho Books · books.zoho.in' },
    { t: 'empty', icon: 'book-open', title: 'Your Zoho login has 2 organisations', text: 'Choose the one to use. You can change it later in Settings.' },
    { t: 'button', label: 'Bright Bakes Ltd · Standard', style: 'secondary', open: 'replace:accountingZohoBooksAtSettings' },
    { t: 'button', label: 'Bright Bakes Catering · Free', style: 'secondary', open: 'replace:accountingZohoBooksAtSettings' },
    { t: 'button', label: 'Keep the current one', style: 'quiet', open: 'replace:accountingZohoBooksAtSettings' }
  ]
});

BB.sheet('accountingZohoBooksDisconnect', {
  title: 'Disconnect Zoho Books?',
  text: 'Nothing goes to Zoho until you connect again. Your organisation and settings are kept.',
  actions: [
    { label: 'Disconnect', style: 'danger', open: 'close+replace:accountingZohoBooksNotConnected' },
    { label: 'Keep it', style: 'quiet', open: 'close' }
  ]
});

/* Left defined, no longer opened: the Overview's "Choose accounts" now opens in place (fold). */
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
    // Phone: the status badge and the dates on one line (a Wrap), not a row.
    { t: 'text', badge: { label: 'Overdue', tone: 'danger' }, text: 'Dated 13 Nov 2026, due 13 Dec 2026 · 9 days overdue' },
    // Phone: the first action, then the ⋯ menu pushed to the far end (Spacer).
    { t: 'buttons', spread: true, items: [
      { label: 'Email to customer', style: 'primary', open: 'screen:accountingZohoBooksEmail' },
      { label: '', style: 'ghost', icon: 'ellipsis', open: 'popup:accountingZohoBooksInvoiceMenu' }
    ] },
    { t: 'card', text: 'This one came from your Invoicing. Change it there.' },
    { t: 'stats', cols: 3, sunken: true, items: [
      { label: 'Total', value: '₹420.00' },
      { label: 'Paid', value: '₹0.00' },
      { label: 'Still due', value: '₹420.00' }
    ] },
    { t: 'kv', items: [ ['Customer\'s GSTIN', '27AAKCP4821L1Z5'], ['Place of supply', 'Maharashtra (MH)'], ['Made in', 'BossBuddy'] ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [
      { title: 'Afternoon tea cakes, monthly', sub: '1 at ₹355.93 · HSN 1905 · GST18 at 18%', value: '₹355.93' }
    ] },
    { t: 'kv', plain: true, items: [ ['Subtotal', '₹355.93'], ['CGST', '₹32.03'], ['SGST', '₹32.04'], ['Total', '₹420.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', muted: true, text: 'No payments yet.' },
    { t: 'section', title: 'e-Invoice' },
    { t: 'kv', items: [ ['e-Invoice', 'Not needed'] ] }
  ]
});

/* Left defined, no longer opened: "More actions" is now the pop-up menu accountingZohoBooksInvoiceMenu. */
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
    // Phone: the status badge and the dates on one line (a Wrap), not a row.
    { t: 'text', badge: { label: 'Draft' }, text: 'Dated 22 Dec 2026, due 5 Jan 2027' },
    // Phone: the first action, then the ⋯ menu pushed to the far end (Spacer).
    { t: 'buttons', spread: true, items: [
      { label: 'Approve', style: 'primary', open: 'screen:accountingZohoBooksApprove' },
      { label: '', style: 'ghost', icon: 'ellipsis', open: 'popup:accountingZohoBooksDraftMenu' }
    ] },
    { t: 'stats', cols: 3, sunken: true, items: [
      { label: 'Total', value: '₹750.00' },
      { label: 'Paid', value: '₹0.00' },
      { label: 'Still due', value: '₹750.00' }
    ] },
    { t: 'kv', items: [ ['Customer\'s GSTIN', 'None given'], ['Place of supply', 'Maharashtra (MH)'], ['Made in', 'Zoho Books'] ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Celebration cake, 2 kg', sub: '1 at ₹635.59 · HSN 1905 · GST18 at 18%', value: '₹635.59' } ] },
    { t: 'kv', plain: true, items: [ ['Subtotal', '₹635.59'], ['CGST', '₹57.20'], ['SGST', '₹57.21'], ['Total', '₹750.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', muted: true, text: 'No payments yet.' },
    { t: 'section', title: 'e-Invoice' },
    { t: 'kv', items: [ ['e-Invoice', 'Not needed'] ] }
  ]
});

/* Left defined, no longer opened: now the pop-up menu accountingZohoBooksDraftMenu. */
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
    // Phone: the status badge and the dates on one line (a Wrap), not a row.
    { t: 'text', badge: { label: 'Overdue', tone: 'danger' }, text: 'Dated 7 Dec 2026, due 17 Dec 2026 · 5 days overdue' },
    // Phone: the first action, then the ⋯ menu pushed to the far end (Spacer).
    { t: 'buttons', spread: true, items: [
      { label: 'Pay bill', style: 'primary', open: 'screen:accountingZohoBooksPayBill' },
      { label: '', style: 'ghost', icon: 'ellipsis', open: 'popup:accountingZohoBooksBillMenu' }
    ] },
    { t: 'stats', cols: 3, sunken: true, items: [
      { label: 'Total', value: '₹6,400.00' },
      { label: 'Paid', value: '₹0.00' },
      { label: 'Still due', value: '₹6,400.00' }
    ] },
    { t: 'kv', items: [ ['Supplier\'s GSTIN', '27AABCM7712K1Z3'], ['Place of supply', 'Maharashtra (MH)'] ] },
    { t: 'section', title: 'What it is for' },
    { t: 'rows', items: [ { title: 'Maida flour, 50 kg', sub: '4 at ₹1,523.81 · HSN 1101 · GST5 at 5%', value: '₹6,095.24' } ] },
    { t: 'kv', plain: true, items: [ ['Subtotal', '₹6,095.24'], ['CGST', '₹152.38'], ['SGST', '₹152.38'], ['Total', '₹6,400.00'] ] },
    { t: 'section', title: 'Payments' },
    { t: 'text', muted: true, text: 'No payments yet.' }
  ]
});

/* Left defined, no longer opened: now the pop-up menu accountingZohoBooksBillMenu. */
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
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Approve INV-0003? It becomes final in your Zoho Books, waiting for payment.' },
    { t: 'text', text: '₹750.00 for Oak & Co. It isn\'t emailed to anyone; you can send it next.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Not yet', style: 'ghost', open: 'back' }, { label: 'Approve it', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksEmail', {
  title: 'Email to customer',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Email INV-0001 to accounts@patelhomes.in from your Zoho Books?' },
    { t: 'button', label: 'Check who it goes to again', style: 'secondary', open: 'toast:Checking who it goes to in Zoho Books' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Send it', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksReminder', {
  title: 'Send reminder',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Email a reminder about INV-0001 to accounts@patelhomes.in from your Zoho Books?' },
    { t: 'button', label: 'Check who it goes to again', style: 'secondary', open: 'toast:Checking who it goes to in Zoho Books' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Send it', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksPayment', {
  title: 'Record payment',
  large: true,
  body: [
    { t: 'text', ask: true, text: '₹420.00 is still due on INV-0001.' },
    { t: 'field', label: 'Amount received', value: '420.00' },
    { t: 'field', label: 'TDS withheld (if any)', placeholder: '0.00' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid into', kind: 'select', value: 'HDFC Current ••4821', open: 'popup:accountingZohoBooksPopPaidInto' },
    { t: 'text', muted: true, text: 'TDS is what your customer kept back for the tax office. It settles the invoice too, but it isn\'t cash.' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s UTR' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Check the payment', style: 'primary', open: 'replace:accountingZohoBooksPaymentCheck' } ] }
  ]
});

/* Left defined, no longer opened: "Paid into"/"Paid from" is now the pop-up accountingZohoBooksPopPaidInto. */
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
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Record ₹420.00 received on INV-0001? This notes it in Zoho Books; it moves no money.' },
    { t: 'text', text: 'Paid into HDFC Current ••4821 on 22 Dec 2026.' },
    { t: 'text', muted: true, text: 'Reference: UTR 3521 8890 4412.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingZohoBooksPayment' }, { label: 'Record payment', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksPayBill', {
  title: 'Pay bill',
  large: true,
  body: [
    { t: 'text', ask: true, text: '₹6,400.00 is still due on MFM-2291. Pay it from your bank as you usually do, then note it here.' },
    { t: 'field', label: 'Amount paid', value: '6400.00' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Paid from', kind: 'select', value: 'HDFC Current ••4821', open: 'popup:accountingZohoBooksPopPaidInto' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like the bank\'s UTR' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Check the payment', style: 'primary', open: 'replace:accountingZohoBooksPayBillCheck' } ] }
  ]
});

BB.screen('accountingZohoBooksPayBillCheck', {
  title: 'Pay bill',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Record ₹6,400.00 paid to Mumbai Flour Mills on MFM-2291? This notes it in Zoho Books; it moves no money.' },
    { t: 'text', text: 'Paid from HDFC Current ••4821 on 22 Dec 2026.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingZohoBooksPayBill' }, { label: 'Record payment', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksVoid', {
  title: 'Void',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Void INV-0001? It stays in your Zoho Books, marked void, so your numbering has no gaps. Its ₹420.00 no longer counts as owed.' },
    { t: 'field', label: 'Why', kind: 'area', placeholder: '', hint: 'A few words is plenty, like "Raised twice". It\'s kept with it in Zoho Books.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Keep it', style: 'ghost', open: 'back' }, { label: 'Void it', style: 'danger', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksVoidBill', {
  title: 'Void',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Void MFM-2291? It stays in your Zoho Books, marked void, so your numbering has no gaps. Its ₹6,400.00 no longer counts as owed.' },
    { t: 'field', label: 'Why', kind: 'area', hint: 'A few words is plenty. It\'s kept with it in Zoho Books.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Keep it', style: 'ghost', open: 'back' }, { label: 'Void it', style: 'danger', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksEInvoice', {
  title: 'Generate e-invoice',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Generate the e-invoice for INV-0001? Zoho Books sends it to the government\'s e-invoice portal, which gives it an IRN.' },
    { t: 'note', tone: 'warning', icon: 'triangle-alert', text: 'Check Patel Homes\'s GSTIN and the lines first. Once generated, an e-invoice can only be cancelled within 24 hours.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Not yet', style: 'ghost', open: 'back' }, { label: 'Generate it', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

/* "It worked", after a one-step form: Done closes the form too. */
BB.screen('accountingZohoBooksDone', {
  title: 'Zoho Books',
  large: true,
  body: [
    // ZohoWriteDone: a flat card with a brand check and the note, then Open in Zoho and Done together at the end.
    { t: 'note', tone: 'neutral', icon: 'check', iconTone: 'brand', text: 'Done in your Zoho Books.' },
    { t: 'buttons', align: 'end', items: [ { label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }, { label: 'Done', style: 'primary', open: 'back' } ] }
  ]
});

/* "It worked", after a form with a check step: Done closes both. */
BB.screen('accountingZohoBooksDoneAfterCheck', {
  title: 'Zoho Books',
  large: true,
  body: [
    // ZohoWriteDone: a flat card with a brand check and the note, then Open in Zoho and Done together at the end.
    { t: 'note', tone: 'neutral', icon: 'check', iconTone: 'brand', text: 'Done in your Zoho Books.' },
    { t: 'buttons', align: 'end', items: [ { label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }, { label: 'Done', style: 'primary', open: 'back' } ] }
  ]
});

BB.screen('accountingZohoBooksNewInvoice', {
  title: 'New invoice',
  large: true,
  body: [
    { t: 'field', label: 'Customer', kind: 'select', value: 'Patel Homes', hint: 'GSTIN 27AAKCP4821L1Z5', open: 'popup:accountingZohoBooksPopCustomer' },
    { t: 'field', label: 'Date', kind: 'date', value: '22 Dec 2026' },
    { t: 'field', label: 'Due', kind: 'date', value: '21 Jan 2027' },
    { t: 'field', label: 'Reference (if you have one)', placeholder: 'Like their order number' },
    { t: 'section', title: 'What it\'s for' },
    { t: 'text', muted: true, text: 'Amounts are before GST. Zoho Books adds CGST and SGST, or IGST.' },
    { t: 'field', label: 'Description', value: 'Afternoon tea cakes, monthly', placeholder: 'Like Website design, October' },
    { t: 'field', label: 'Quantity', value: '1' },
    { t: 'field', label: 'Rate', value: '180.00', placeholder: '0.00' },
    { t: 'field', label: 'GST rate', kind: 'select', value: 'GST18 (18%)', open: 'popup:accountingZohoBooksPopGstRate' },
    { t: 'field', label: 'SAC (or HSN)', value: '1905', placeholder: '998314' },
    { t: 'text', muted: true, text: 'Before GST ₹180.00' },
    { t: 'fold', title: 'Add a line', body: [
      { t: 'field', label: 'Description', placeholder: 'Like Website design, October' },
      { t: 'field', label: 'Quantity', value: '1' },
      { t: 'field', label: 'Rate', placeholder: '0.00' },
      { t: 'field', label: 'GST rate', kind: 'select', value: 'No GST', open: 'popup:accountingZohoBooksPopGstRate' },
      { t: 'field', label: 'SAC (or HSN)', placeholder: '998314' },
      { t: 'text', muted: true, text: 'Before GST ₹0.00' }
    ] },
    { t: 'kv', items: [ ['Total before GST', '₹180.00'] ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Save as draft', style: 'secondary', open: 'replace:accountingZohoBooksNewInvoiceDraft' }, { label: 'Approve and email', style: 'primary', open: 'replace:accountingZohoBooksNewInvoiceSend' } ] }
  ]
});

/* Left defined, no longer opened: now the pop-up accountingZohoBooksPopCustomer. */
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

/* Left defined, no longer opened: now the pop-up accountingZohoBooksPopGstRate. */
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
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Make this invoice for Patel Homes, approve it, and email it to accounts@patelhomes.in?' },
    { t: 'kv', items: [ ['Customer\'s GSTIN', '27AAKCP4821L1Z5'], ['Reference', 'None'], ['Date', '22 Dec 2026'], ['Due', '21 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at ₹180.00 · GST18 at 18% · SAC 1905', value: '₹180.00' } ] },
    { t: 'kv', items: [ ['Total before GST', '₹180.00'] ] },
    { t: 'text', muted: true, text: 'Zoho Books adds CGST and SGST, or IGST, on top.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingZohoBooksNewInvoice' }, { label: 'Approve and email', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksNewInvoiceDraft', {
  title: 'New invoice',
  large: true,
  body: [
    { t: 'text', ask: true, text: 'Save this invoice for Patel Homes as a draft in your Zoho Books? Nobody is emailed.' },
    { t: 'kv', items: [ ['Customer\'s GSTIN', '27AAKCP4821L1Z5'], ['Reference', 'None'], ['Date', '22 Dec 2026'], ['Due', '21 Jan 2027'] ] },
    { t: 'rows', items: [ { title: 'Afternoon tea cakes, monthly', sub: '1 at ₹180.00 · GST18 at 18% · SAC 1905', value: '₹180.00' } ] },
    { t: 'kv', items: [ ['Total before GST', '₹180.00'] ] },
    { t: 'text', muted: true, text: 'Zoho Books adds CGST and SGST, or IGST, on top.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Back', style: 'ghost', open: 'replace:accountingZohoBooksNewInvoice' }, { label: 'Save as draft', style: 'primary', open: 'replace:accountingZohoBooksDone' } ] }
  ]
});

BB.screen('accountingZohoBooksContact', {
  title: 'Patel Homes',
  // _ContactDetails on a phone: each fact as its label over its value (email and phone as brand links),
  // They owe / You owe in two sunken boxes, then Open in Zoho as an inline primary button.
  body: [
    { t: 'text', text: 'Type' }, { t: 'text', text: 'Customer' },
    { t: 'text', text: 'Company' }, { t: 'text', text: 'Patel Homes Pvt Ltd' },
    { t: 'text', text: 'GST treatment' }, { t: 'text', text: 'Registered business' },
    { t: 'text', text: 'GSTIN' }, { t: 'text', text: '27AAKCP4821L1Z5' },
    { t: 'text', text: 'State' }, { t: 'text', text: 'Maharashtra' },
    { t: 'text', text: 'Email' }, { t: 'button', label: 'accounts@patelhomes.in', style: 'link', inline: true, open: 'toast:Opens your email app' },
    { t: 'text', text: 'Phone' }, { t: 'button', label: '+91 98200 41821', style: 'link', inline: true, open: 'toast:Opens your phone app' },
    { t: 'text', text: 'Address' }, { t: 'text', text: '14 Hill Road, Bandra West, Mumbai 400050' },
    { t: 'stats', sunken: true, items: [
      { label: 'They owe', value: '₹420.00' },
      { label: 'You owe', value: '₹0.00' }
    ] },
    { t: 'section', title: 'Open invoices' },
    { t: 'rows', items: [
      { title: 'INV-0001', sub: '9 days overdue', value: '₹420.00', chevron: true, open: 'screen:accountingZohoBooksInvoice' }
    ] },
    { t: 'button', label: 'Open in Zoho', style: 'primary', inline: true, icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }
  ]
});

BB.screen('accountingZohoBooksContactSupplier', {
  title: 'Mumbai Flour Mills',
  // _ContactDetails on a phone: each fact as its label over its value (email and phone as brand links),
  // They owe / You owe in two sunken boxes, then Open in Zoho as an inline primary button.
  body: [
    { t: 'text', text: 'Type' }, { t: 'text', text: 'Supplier' },
    { t: 'text', text: 'GST treatment' }, { t: 'text', text: 'Registered business' },
    { t: 'text', text: 'GSTIN' }, { t: 'text', text: '27AABCM7712K1Z3' },
    { t: 'text', text: 'State' }, { t: 'text', text: 'Maharashtra' },
    { t: 'text', text: 'Email' }, { t: 'button', label: 'billing@mumbaiflour.in', style: 'link', inline: true, open: 'toast:Opens your email app' },
    { t: 'stats', sunken: true, items: [
      { label: 'They owe', value: '₹0.00' },
      { label: 'You owe', value: '₹6,400.00' }
    ] },
    { t: 'section', title: 'Open bills' },
    { t: 'rows', items: [
      { title: 'MFM-2291', sub: '5 days overdue', value: '₹6,400.00', chevron: true, open: 'screen:accountingZohoBooksBill' }
    ] },
    { t: 'button', label: 'Open in Zoho', style: 'primary', inline: true, icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }
  ]
});

BB.screen('accountingZohoBooksContactAdd', {
  title: 'Add a contact to Zoho Books',
  large: true,
  body: [
    { t: 'field', label: 'Name', value: 'Green Leaf Cafe' },
    { t: 'field', label: 'Customer or supplier', kind: 'select', value: 'Customer', open: 'popup:accountingZohoBooksPopContactType' },
    { t: 'field', label: 'Email', kind: 'email', value: 'hello@greenleafcafe.in' },
    { t: 'field', label: 'Phone', kind: 'phone', value: '+91 98330 12077' },
    { t: 'field', label: 'GST treatment', kind: 'select', value: 'Registered business', hint: 'A registered business has a GSTIN. Pick Consumer for a person buying for themselves.', open: 'popup:accountingZohoBooksPopContactTreatment' },
    { t: 'field', label: 'GSTIN', value: '27AAGCG5530M1Z8', hint: 'It\'s on any invoice they\'ve sent you. I\'ll fill in the state from it.' },
    { t: 'field', label: 'State', kind: 'select', value: 'Maharashtra', open: 'popup:accountingZohoBooksPopContactState' },
    { t: 'section', title: 'Address' },
    { t: 'field', label: 'Street address', value: '22 Linking Road' },
    { t: 'field', label: 'City', value: 'Mumbai' },
    { t: 'field', label: 'PIN code', value: '400054' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Cancel', style: 'ghost', open: 'back' }, { label: 'Check the details', style: 'primary', open: 'replace:accountingZohoBooksContactAddCheck' } ] }
  ]
});

/* Left defined, no longer opened: these three pickers are now pop-ups (accountingZohoBooksPopContact*). */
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
  large: true,
  body: [
    { t: 'text', ask: true, text: 'This is what I\'ll add to your Zoho Books. Nothing goes until you tap Add to Zoho Books.' },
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
    ] },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Change the details', style: 'ghost', open: 'replace:accountingZohoBooksContactAdd' }, { label: 'Add to Zoho Books', style: 'primary', open: 'replace:accountingZohoBooksContactAdded' } ] }
  ]
});

BB.screen('accountingZohoBooksContactAdded', {
  title: 'Add a contact to Zoho Books',
  large: true,
  body: [
    // ZohoWriteDone: a flat card with a brand check and the note, then Open in Zoho and Done together at the end.
    { t: 'note', tone: 'neutral', icon: 'check', iconTone: 'brand', text: 'I\'ve added Green Leaf Cafe to your Zoho Books.' },
    { t: 'buttons', align: 'end', items: [ { label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' }, { label: 'Done', style: 'primary', open: 'back' } ] }
  ]
});

BB.screen('accountingZohoBooksBankLine', {
  title: 'Money in',
  body: [
    // _Summary: name, the date line, then the amount large underneath (not at the side).
    { t: 'card', title: 'NEFT PATEL HOMES', text: '21 Dec 2026 · HDFC Current', value: 'Money in ₹420.00', valueBelow: true },
    // Phone: chip-size pill buttons that scroll sideways, not a segmented control.
    { t: 'chips', items: ['Match', 'Categorise'], sel: 0, bodies: [
      [
        { t: 'section', title: 'What Zoho Books suggests' },
        { t: 'text', text: 'Tick the invoices this line pays, and how much goes to each.' },
        { t: 'checks', items: [ { title: 'INV-0001 · Best match', sub: 'Patel Homes · Still due ₹420.00', on: true } ] },
        { t: 'field', label: 'Amount from this line', value: '420.00' },
        { t: 'field', label: 'TDS withheld', value: '0.00' },
        { t: 'checks', items: [ { title: 'INV-0002', sub: 'Green Leaf Cafe · Still due ₹1,200.00', on: false } ] },
        { t: 'note', tone: 'success', icon: 'circle-check', text: 'They add up: ₹420.00 of ₹420.00.' },
        { t: 'text', muted: true, text: 'TDS isn\'t in the sum: your customer kept it back, so it never reached the bank.' },
        { t: 'field', label: 'A note for Zoho Books (optional)' },
        { t: 'button', label: 'Match', style: 'primary', inline: true, open: 'replace:accountingZohoBooksBankLineCheck' }
      ],
      [
        { t: 'section', title: 'What was it?' },
        { t: 'chips', items: ['A customer payment', 'A transfer between my accounts'], sel: 0, bodies: [
          [
            { t: 'field', label: 'Which customer paid you', placeholder: 'Search your customers' },
            { t: 'field', kind: 'select', value: 'Patel Homes', open: 'popup:accountingZohoBooksPopBankCustomer' },
            { t: 'field', label: 'A note for Zoho Books (optional)' },
            { t: 'button', label: 'Categorise', style: 'primary', inline: true, open: 'replace:accountingZohoBooksBankLineCatCheck' }
          ],
          [
            { t: 'field', label: 'Which account it came from', kind: 'select', value: 'Petty cash', open: 'popup:accountingZohoBooksPopBankOther' },
            { t: 'field', label: 'A note for Zoho Books (optional)' },
            { t: 'button', label: 'Categorise', style: 'primary', inline: true, open: 'replace:accountingZohoBooksBankLineCatCheck' }
          ]
        ] }
      ]
    ] }
  ]
});

BB.screen('accountingZohoBooksBankLineOut', {
  title: 'Money out',
  body: [
    // _Summary: name, the date line, then the amount large underneath (not at the side).
    { t: 'card', title: 'NEFT MUMBAI FLOUR MILLS', text: '19 Dec 2026 · HDFC Current', value: 'Money out ₹6,400.00', valueBelow: true },
    // Phone: chip-size pill buttons that scroll sideways, not a segmented control.
    { t: 'chips', items: ['Match', 'Categorise'], sel: 0, bodies: [
      [
        { t: 'section', title: 'What Zoho Books suggests' },
        { t: 'text', text: 'Tick the bills this line pays, and how much goes to each.' },
        { t: 'checks', items: [ { title: 'MFM-2291 · Best match', sub: 'Mumbai Flour Mills · Still due ₹6,400.00', on: true } ] },
        { t: 'field', label: 'Amount from this line', value: '6400.00' },
        { t: 'note', tone: 'success', icon: 'circle-check', text: 'They add up: ₹6,400.00 of ₹6,400.00.' },
        { t: 'field', label: 'A note for Zoho Books (optional)' },
        { t: 'button', label: 'Match', style: 'primary', inline: true, open: 'replace:accountingZohoBooksBankLineOutCheck' }
      ],
      [
        { t: 'section', title: 'What was it?' },
        { t: 'chips', items: ['A supplier payment', 'An expense', 'A transfer between my accounts'], sel: 0, bodies: [
          [
            { t: 'field', label: 'Which supplier you paid', placeholder: 'Search your suppliers' },
            { t: 'field', kind: 'select', value: 'Mumbai Flour Mills', open: 'popup:accountingZohoBooksPopBankSupplier' },
            { t: 'field', label: 'A note for Zoho Books (optional)' },
            { t: 'button', label: 'Categorise', style: 'primary', inline: true, open: 'replace:accountingZohoBooksBankLineOutCatCheck' }
          ],
          [
            { t: 'field', label: 'Which expense account', kind: 'select', value: 'Ingredients', open: 'popup:accountingZohoBooksPopBankExpense' },
            { t: 'field', label: 'Which supplier you paid (if there was one)', placeholder: 'Search your suppliers' },
            { t: 'field', kind: 'select', value: 'Mumbai Flour Mills', open: 'popup:accountingZohoBooksPopBankSupplier' },
            { t: 'field', label: 'A note for Zoho Books (optional)' },
            { t: 'button', label: 'Categorise', style: 'primary', inline: true, open: 'replace:accountingZohoBooksBankLineOutCatCheck' }
          ],
          [
            { t: 'field', label: 'Which account it went to', kind: 'select', value: 'Petty cash', open: 'popup:accountingZohoBooksPopBankOther' },
            { t: 'field', label: 'A note for Zoho Books (optional)' },
            { t: 'button', label: 'Categorise', style: 'primary', inline: true, open: 'replace:accountingZohoBooksBankLineOutCatCheck' }
          ]
        ] }
      ]
    ] }
  ]
});

/* Left defined, no longer opened: the bank-line pickers are now pop-ups (accountingZohoBooksPopBank*). */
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
  large: true,
  body: [
    { t: 'card', title: 'NEFT PATEL HOMES', text: '21 Dec 2026 · HDFC Current', value: 'Money in ₹420.00' },
    { t: 'section', title: 'Check it before it goes to Zoho Books' },
    { t: 'text', text: 'I\'ll match the ₹420.00 line from 21 Dec 2026 and record in your Zoho Books:' },
    { t: 'rows', items: [ { title: '₹420.00 received on INV-0001 (Patel Homes)' } ] },
    { t: 'text', muted: true, text: 'This notes it in Zoho Books; it moves no money.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Yes, match it', style: 'primary', open: 'replace:accountingZohoBooksBankLineDone' }, { label: 'Back to change it', style: 'ghost', open: 'replace:accountingZohoBooksBankLine' } ] }
  ]
});

BB.screen('accountingZohoBooksBankLineCatCheck', {
  title: 'Money in',
  large: true,
  body: [
    { t: 'card', title: 'NEFT PATEL HOMES', text: '21 Dec 2026 · HDFC Current', value: 'Money in ₹420.00' },
    { t: 'section', title: 'Check it before it goes to Zoho Books' },
    { t: 'text', text: 'I\'ll record the whole line from 21 Dec 2026 in your Zoho Books as a customer payment:' },
    { t: 'rows', items: [ { title: '₹420.00 received from Patel Homes into HDFC Current' } ] },
    { t: 'text', muted: true, text: 'This notes it in Zoho Books; it moves no money.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Yes, record it', style: 'primary', open: 'replace:accountingZohoBooksBankLineDone' }, { label: 'Back to change it', style: 'ghost', open: 'replace:accountingZohoBooksBankLine' } ] }
  ]
});

BB.screen('accountingZohoBooksBankLineDone', {
  title: 'Money in',
  body: [
    // ZohoWriteDone: a flat card with a brand check and the note, then the buttons at the end.
    { t: 'note', tone: 'neutral', icon: 'check', iconTone: 'brand', text: 'Matched in your Zoho Books.' },
    { t: 'buttons', align: 'end', items: [
      { label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' },
      { label: 'Back to the lines', style: 'primary', open: 'back' }
    ] }
  ]
});

BB.screen('accountingZohoBooksBankLineOutCheck', {
  title: 'Money out',
  large: true,
  body: [
    { t: 'card', title: 'NEFT MUMBAI FLOUR MILLS', text: '19 Dec 2026 · HDFC Current', value: 'Money out ₹6,400.00' },
    { t: 'section', title: 'Check it before it goes to Zoho Books' },
    { t: 'text', text: 'I\'ll match the ₹6,400.00 line from 19 Dec 2026 and record in your Zoho Books:' },
    { t: 'rows', items: [ { title: '₹6,400.00 paid on MFM-2291 (Mumbai Flour Mills)' } ] },
    { t: 'text', muted: true, text: 'This notes it in Zoho Books; it moves no money.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Yes, match it', style: 'primary', open: 'replace:accountingZohoBooksBankLineOutDone' }, { label: 'Back to change it', style: 'ghost', open: 'replace:accountingZohoBooksBankLineOut' } ] }
  ]
});

BB.screen('accountingZohoBooksBankLineOutCatCheck', {
  title: 'Money out',
  large: true,
  body: [
    { t: 'card', title: 'NEFT MUMBAI FLOUR MILLS', text: '19 Dec 2026 · HDFC Current', value: 'Money out ₹6,400.00' },
    { t: 'section', title: 'Check it before it goes to Zoho Books' },
    { t: 'text', text: 'I\'ll record the whole line from 19 Dec 2026 in your Zoho Books as a supplier payment:' },
    { t: 'rows', items: [ { title: '₹6,400.00 paid to Mumbai Flour Mills from HDFC Current' } ] },
    { t: 'text', muted: true, text: 'This notes it in Zoho Books; it moves no money.' },
    // XeroButtons: inline at the end of the form, right-aligned (not a pinned footer).
    { t: 'buttons', align: 'end', items: [ { label: 'Yes, record it', style: 'primary', open: 'replace:accountingZohoBooksBankLineOutDone' }, { label: 'Back to change it', style: 'ghost', open: 'replace:accountingZohoBooksBankLineOut' } ] }
  ]
});

BB.screen('accountingZohoBooksBankLineOutDone', {
  title: 'Money out',
  body: [
    // ZohoWriteDone: a flat card with a brand check and the note, then the buttons at the end.
    { t: 'note', tone: 'neutral', icon: 'check', iconTone: 'brand', text: 'Matched in your Zoho Books.' },
    { t: 'buttons', align: 'end', items: [
      { label: 'Open in Zoho', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens Zoho Books in the browser' },
      { label: 'Back to the lines', style: 'primary', open: 'back' }
    ] }
  ]
});

/* Left defined, no longer opened: these Reports/Settings pickers are now pop-ups (accountingZohoBooksPop*). */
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

/* The first-time save's confirm (the app's confirmAction sheet). Settings here is already saved once, so nothing opens it. */
BB.sheet('accountingZohoBooksGstConfirm', {
  title: 'Start sending invoices to Zoho Books?',
  text: 'Saving these settings is your yes to send invoices to Zoho Books. Only invoices you send after you save go there. Ones you\'ve already sent are not copied.',
  actions: [
    { label: 'Save and start sending', style: 'primary', open: 'close+toast:Saved. Invoices you send from now on go to Zoho Books this way.' },
    { label: 'Not yet', style: 'quiet', open: 'close' }
  ]
});

/* Left defined, no longer opened: now the pop-up menu accountingZohoBooksSyncMenu. */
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
    { t: 'buttons', items: [ { label: 'Newer', style: 'secondary', disabled: true }, { label: 'Older', style: 'secondary', disabled: true } ] }
  ]
});

BB.screen('accountingZohoBooksInstant', {
  title: 'Set up instant updates',
  body: [
    { t: 'intro', text: 'Add a webhook in Zoho Books and payments show here within seconds. If one is ever missed, the regular check still picks it up.' },
    { t: 'kv', items: [ ['Link', 'https://api.bossbuddy.app/hooks/zoho/7f3c9a'] ] },
    { t: 'button', label: 'Copy Link', style: 'secondary', icon: 'copy', flip: { label: 'Link copied', icon: 'check' } },
    { t: 'kv', items: [ ['Secret', 'zb_7f3c9a51e2d84b6c'] ] },
    { t: 'text', muted: true, text: 'Zoho calls this the X-Webhook-Secret header.' },
    { t: 'button', label: 'Copy Secret', style: 'secondary', icon: 'copy', flip: { label: 'Secret copied', icon: 'check' } },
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
    { label: 'Make a new link', style: 'danger', open: 'close+toast:Getting your link ready' },
    { label: 'Keep this one', style: 'quiet', open: 'close' }
  ]
});


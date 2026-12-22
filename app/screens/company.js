/* company: copied from APP lib/features/company, shares, tax, hmrc, legal, idea, journey, reminders, naming, domain, brand, incorporation on 22 Dec 2026 */

BB.screen('company', {
  title: 'Company',
  body: [
    {
      t: 'card',
      icon: 'building-2',
      tone: 'brand',
      title: 'Bright Bakes Ltd',
      text: 'YOUR COMPANY',
      open: 'screen:companyRecord'
    },
    {
      t: 'card',
      icon: 'map',
      title: 'Complete setup',
      text: 'SET UP MY BUSINESS · 6 of 8 done',
      open: 'screen:journey'
    },
    { t: 'section', title: 'YOUR BUSINESS' },
    {
      t: 'fold',
      title: 'Company',
      body: [
        {
          t: 'rows',
          items: [
            { title: 'Company details', chevron: true, open: 'screen:companyRecord' },
            { title: 'Shareholding', chevron: true, open: 'screen:companyShares' },
            { title: 'GST & Tax', chevron: true, open: 'screen:companyTax' },
            { title: 'HMRC', chevron: true, open: 'screen:companyHmrc' },
            { title: 'SEIS Advance Assurance', chevron: true, open: 'screen:companySeis' },
            { title: 'Raise funds', chevron: true, open: 'screen:companyFunds' }
          ]
        },
        {
          t: 'fold',
          title: 'Pending items',
          body: [
            {
              t: 'rows',
              items: [
                {
                  icon: 'type',
                  title: 'Name',
                  badge: { label: 'Done', tone: 'success' },
                  chevron: true,
                  open: 'sheet:stepName'
                },
                {
                  icon: 'building-2',
                  title: 'Registration',
                  badge: { label: 'Done', tone: 'success' },
                  chevron: true,
                  open: 'screen:stepCompany'
                },
                {
                  icon: 'link',
                  title: 'Web address',
                  badge: { label: 'To finish', tone: 'warning' },
                  chevron: true,
                  open: 'screen:stepDomain'
                },
                {
                  icon: 'palette',
                  title: 'Logo',
                  badge: { label: 'Done', tone: 'success' },
                  chevron: true,
                  open: 'screen:stepLogo'
                },
                {
                  icon: 'chart-pie',
                  title: 'Ownership',
                  badge: { label: 'Done', tone: 'success' },
                  chevron: true,
                  open: 'screen:stepShares'
                }
              ]
            }
          ]
        }
      ],
      icon: 'building-2',
      badge: { label: '1 left', tone: 'warning' }
    },
    {
      t: 'fold',
      title: 'Marketing',
      body: [
        {
          t: 'rows',
          items: [
            { title: 'Research', chevron: true, open: 'screen:research' },
            { title: 'Social media', chevron: true, open: 'screen:marketing' },
            { title: 'Build my app', chevron: true, open: 'screen:app' },
            { title: 'Build my website', chevron: true, open: 'screen:website' },
            { title: 'Launch my store', chevron: true, open: 'screen:store' }
          ]
        }
      ],
      icon: 'megaphone'
    },
    {
      t: 'fold',
      title: 'Sales',
      body: [
        {
          t: 'rows',
          items: [
            { title: 'Find customers', chevron: true, open: 'screen:sales' },
            { title: 'Manage customers', chevron: true, open: 'screen:customers' },
            { title: 'Contracts', chevron: true, open: 'screen:contracts' }
          ]
        }
      ],
      icon: 'trending-up'
    },
    {
      t: 'fold',
      title: 'Show all',
      body: [
        {
          t: 'fold',
          title: 'Accounting',
          body: [
            {
              t: 'rows',
              items: [
                { title: 'Invoicing', chevron: true, open: 'screen:invoicing' },
                { title: 'Banking', chevron: true, open: 'screen:banking' },
                { title: 'Xero', chevron: true, open: 'screen:accountingXero' },
                { title: 'Zoho Books', chevron: true, open: 'screen:accountingZohoBooks' }
              ]
            }
          ],
          icon: 'calculator'
        },
        {
          t: 'fold',
          title: 'HR',
          body: [
            {
              t: 'rows',
              items: [
                { title: 'Hire and payroll', chevron: true, open: 'screen:hr' },
                { title: 'Manage team & roles', chevron: true, open: 'screen:team' },
                { title: 'Templates & contracts', chevron: true, open: 'screen:hrTemplates' }
              ]
            }
          ],
          icon: 'users'
        },
        {
          t: 'fold',
          title: 'Legal Hub',
          body: [
            {
              t: 'rows',
              items: [
                { title: 'Business structure', chevron: true, open: 'screen:legalStructure' },
                { title: 'Privacy policy', chevron: true, open: 'screen:legalPrivacy' },
                { title: 'Data protection fee', chevron: true, open: 'screen:legalIco' },
                { title: 'Licences and permits', chevron: true, open: 'screen:legalLicences' },
                { title: 'Cyber Essentials', chevron: true, open: 'screen:legalCyber' }
              ]
            }
          ],
          icon: 'scale'
        },
        {
          t: 'fold',
          title: 'Your workspace',
          body: [
            {
              t: 'rows',
              items: [
                { icon: 'messages-square', title: 'Chat', chevron: true, open: 'screen:teamChat' },
                { icon: 'mail', title: 'Email', chevron: true, open: 'screen:email' },
                { icon: 'tag', title: 'Slack', chevron: true, open: 'screen:slack' },
                { icon: 'video', title: 'Zoom', chevron: true, open: 'screen:zoom' },
                { icon: 'calendar-days', title: 'Calendar', chevron: true, open: 'screen:calendar' },
                { icon: 'chart-column', title: 'Reports', chevron: true, open: 'screen:reports' },
                { icon: 'calendar-clock', title: 'Scheduler', chevron: true, open: 'screen:automations' },
                { icon: 'folder-open', title: 'Documents', chevron: true, open: 'screen:documents' },
                { icon: 'power', title: 'Apps', chevron: true, open: 'screen:appsMine' },
                { title: 'My apps', chevron: true, open: 'screen:appsMine' },
                { title: 'Available apps', chevron: true, open: 'screen:integration' }
              ]
            }
          ]
        },
        {
          t: 'fold',
          title: 'Knowledge Hub',
          body: [
            {
              t: 'rows',
              items: [
                { icon: 'circle-help', title: 'FAQs', chevron: true, open: 'screen:knowledgeFaq' },
                { icon: 'square-play', title: 'Tutorial videos', badge: { label: 'Soon', tone: 'neutral' } },
                { icon: 'file-text', title: 'Templates', chevron: true, open: 'screen:knowledgeTemplates' },
                { icon: 'file-signature', title: 'Contracts', chevron: true, open: 'screen:knowledgeContracts' },
                { icon: 'lightbulb', title: 'Insights & case studies', chevron: true, open: 'screen:knowledgeInsights' },
                { icon: 'book-open', title: 'Business playbooks', chevron: true, open: 'screen:knowledgePlaybooks' },
                { icon: 'hammer', title: 'Business calculators & tools', chevron: true, open: 'screen:knowledgeTools' }
              ]
            }
          ]
        }
      ],
      less: 'Show less'
    },
    {
      t: 'rows',
      items: [ { avatar: 'RK', title: 'Rajesh Kumar', sub: 'rajesh@brightbakes.co.uk', chevron: true, open: 'settings' } ]
    }
  ]
});

BB.screen('companyRecord', {
  title: 'Company details',
  hub: 'Company Hub',
  actions: [
    { icon: 'pencil', label: 'Edit details', open: 'sheet:companyRecordEdit' },
    {
      icon: 'external-link',
      label: 'View on Companies House',
      open: 'toast:Opens Companies House in the browser'
    }
  ],
  body: [
    { t: 'intro', text: 'Everything about your company in one place. Tap anything to change it.' },
    {
      t: 'stats',
      items: [
        { label: 'Status', value: 'Registered', tone: 'success' },
        { label: 'Company number', value: '15234987' },
        { label: 'Next deadline', value: '1 January 2027', tone: 'warning' },
        { label: 'Shares', value: '100 shares' }
      ]
    },
    {
      t: 'chips',
      items: [ 'The company', 'Addresses', 'Owners and shares', 'Tax', 'Money', 'The register' ],
      sel: 0,
      bodies: [
        [
          {
            t: 'rows',
            items: [
              {
                icon: 'id-card',
                title: 'Name',
                sub: 'Bright Bakes Ltd',
                chevron: true,
                open: 'sheet:companyRecordFieldName'
              },
              {
                icon: 'briefcase',
                title: 'What it does',
                sub: 'Afternoon tea cakes, baked to order and delivered across London',
                chevron: true,
                open: 'sheet:companyRecordFieldWhat'
              },
              {
                icon: 'globe',
                title: 'Registered in',
                sub: 'England and Wales',
                chevron: true,
                open: 'sheet:companyRecordFieldJurisdiction'
              },
              { icon: 'tag', title: 'Company number', sub: '15234987' },
              { icon: 'calendar', title: 'Incorporated on', sub: '3 March 2025' },
              { icon: 'building', title: 'Company type', sub: 'Private limited company' },
              { icon: 'shapes', title: 'Industry code', sub: '10710', chevron: true, open: 'sheet:companyRecordSic' }
            ]
          }
        ],
        [
          {
            t: 'rows',
            items: [
              {
                icon: 'map-pin',
                title: 'Where you work',
                sub: 'London, United Kingdom',
                chevron: true,
                open: 'sheet:companyRecordLocation'
              },
              {
                icon: 'mailbox',
                title: 'Registered address (public)',
                sub: '14 Market Row, London SE15 4AB',
                chevron: true,
                open: 'sheet:companyRecordFieldAddress'
              }
            ]
          }
        ],
        [
          {
            t: 'rows',
            items: [ { icon: 'chart-pie', title: 'Shares', sub: '100', chevron: true, open: 'sheet:companyRecordFieldShares' } ]
          }
        ],
        [
          {
            t: 'rows',
            items: [
              { icon: 'receipt', title: 'VAT registered', sub: 'Not added yet' },
              { icon: 'calendar-days', title: 'VAT quarters', sub: 'Not added yet' }
            ]
          }
        ],
        [
          {
            t: 'rows',
            items: [
              { icon: 'landmark', title: 'Bank', sub: 'Starling Bank' },
              { icon: 'banknote', title: 'Paid into (on your invoices)', sub: 'Bright Bakes Ltd · 60-83-71 · 12345678' }
            ]
          }
        ],
        [
          {
            t: 'rows',
            items: [
              { icon: 'calendar-check', title: 'Accounts made up to', sub: '31 March 2026' },
              { icon: 'calendar-arrow-up', title: 'Accounts due', sub: '31 December 2027' },
              { icon: 'notebook-text', title: 'Confirmation statement due', sub: '16 March 2027' },
              { icon: 'clock', title: 'Last checked', sub: '20 December 2026' }
            ]
          }
        ]
      ]
    },
    { t: 'text', text: '**Bright Bakes Ltd**: company number 15234987.' },
    { t: 'text', text: 'Registration verified against the public register.', muted: true },
    { t: 'text', text: 'Incorporated on 3 March 2025, from the public register.', muted: true },
    {
      t: 'rows',
      items: [
        {
          icon: 'list-checks',
          title: 'Getting registered',
          sub: '8 of 8 done',
          chevron: true,
          open: 'screen:companyRecordSteps'
        },
        {
          icon: 'users-round',
          title: 'Directors and who controls it',
          chevron: true,
          open: 'sheet:companyRecordPeople'
        },
        { icon: 'globe', title: 'We already have a website', chevron: true, open: 'sheet:companyRecordSiteImport' }
      ]
    },
    { t: 'gap' },
    { t: 'text', text: 'That is everything. Change anything above whenever you need to.' },
    { t: 'button', label: 'Back to your journey', style: 'secondary', open: 'screen:journey' }
  ]
});

BB.screen('stepCompany', {
  title: 'Company',
  actions: [
    { icon: 'pencil', label: 'Edit details', open: 'sheet:companyRecordEdit' },
    {
      icon: 'external-link',
      label: 'View on Companies House',
      open: 'toast:Opens Companies House in the browser'
    },
    { icon: 'message-circle', label: 'Talk to CAI', open: 'chat' }
  ],
  body: [
    {
      t: 'intro',
      title: 'Company details',
      text: 'Everything about your company in one place. Tap anything to change it.'
    },
    {
      t: 'stats',
      items: [
        { label: 'Status', value: 'Registered', tone: 'success' },
        { label: 'Company number', value: '15234987' },
        { label: 'Next deadline', value: '1 January 2027', tone: 'warning' },
        { label: 'Shares', value: '100 shares' }
      ]
    },
    {
      t: 'chips',
      items: [ 'The company', 'Addresses', 'Owners and shares', 'Tax', 'Money', 'The register' ],
      sel: 0
    },
    {
      t: 'rows',
      title: 'The company',
      items: [
        {
          icon: 'id-card',
          title: 'Name',
          sub: 'Bright Bakes Ltd',
          chevron: true,
          open: 'sheet:companyRecordFieldName'
        },
        {
          icon: 'briefcase',
          title: 'What it does',
          sub: 'Afternoon tea cakes, baked to order and delivered across London',
          chevron: true,
          open: 'sheet:companyRecordFieldWhat'
        },
        {
          icon: 'globe',
          title: 'Registered in',
          sub: 'England and Wales',
          chevron: true,
          open: 'sheet:companyRecordFieldJurisdiction'
        },
        { icon: 'tag', title: 'Company number', sub: '15234987' },
        { icon: 'calendar', title: 'Incorporated on', sub: '3 March 2025' },
        { icon: 'building', title: 'Company type', sub: 'Private limited company' },
        { icon: 'shapes', title: 'Industry code', sub: '10710', chevron: true, open: 'sheet:companyRecordSic' }
      ]
    },
    {
      t: 'rows',
      title: 'Addresses',
      items: [
        {
          icon: 'map-pin',
          title: 'Where you work',
          sub: 'London, United Kingdom',
          chevron: true,
          open: 'sheet:companyRecordLocation'
        },
        {
          icon: 'mailbox',
          title: 'Registered address (public)',
          sub: '14 Market Row, London SE15 4AB',
          chevron: true,
          open: 'sheet:companyRecordFieldAddress'
        }
      ]
    },
    {
      t: 'rows',
      title: 'Owners and shares',
      items: [ { icon: 'chart-pie', title: 'Shares', sub: '100', chevron: true, open: 'sheet:companyRecordFieldShares' } ]
    },
    {
      t: 'rows',
      title: 'Tax',
      items: [
        { icon: 'receipt', title: 'VAT registered', sub: 'Not added yet' },
        { icon: 'calendar-days', title: 'VAT quarters', sub: 'Not added yet' }
      ]
    },
    {
      t: 'rows',
      title: 'Money',
      items: [
        { icon: 'landmark', title: 'Bank', sub: 'Starling Bank' },
        { icon: 'banknote', title: 'Paid into (on your invoices)', sub: 'Bright Bakes Ltd · 60-83-71 · 12345678' }
      ]
    },
    {
      t: 'rows',
      title: 'The register',
      items: [
        { icon: 'calendar-check', title: 'Accounts made up to', sub: '31 March 2026' },
        { icon: 'calendar-arrow-up', title: 'Accounts due', sub: '31 December 2027' },
        { icon: 'notebook-text', title: 'Confirmation statement due', sub: '16 March 2027' },
        { icon: 'clock', title: 'Last checked', sub: '20 December 2026' }
      ]
    },
    { t: 'text', text: '**Bright Bakes Ltd**: company number 15234987.' },
    { t: 'text', text: 'Registration verified against the public register.', muted: true },
    { t: 'text', text: 'Incorporated on 3 March 2025, from the public register.', muted: true },
    {
      t: 'rows',
      items: [
        {
          icon: 'list-checks',
          title: 'Getting registered',
          sub: '8 of 8 done',
          chevron: true,
          open: 'screen:companyRecordSteps'
        },
        {
          icon: 'users-round',
          title: 'Directors and who controls it',
          chevron: true,
          open: 'sheet:companyRecordPeople'
        },
        { icon: 'globe', title: 'We already have a website', chevron: true, open: 'sheet:companyRecordSiteImport' }
      ]
    },
    { t: 'gap' },
    { t: 'text', text: 'That is everything. Change anything above whenever you need to.' },
    { t: 'button', label: 'Back to your journey', style: 'secondary', open: 'screen:journey' }
  ]
});

BB.sheet('companyRecordEdit', {
  title: 'Edit details',
  body: [
    {
      t: 'rows',
      items: [
        { icon: 'pencil', title: 'Name', open: 'close+sheet:companyRecordFieldName' },
        { icon: 'pencil', title: 'What it does', open: 'close+sheet:companyRecordFieldWhat' },
        { icon: 'pencil', title: 'Registered in', open: 'close+sheet:companyRecordFieldJurisdiction' },
        { icon: 'pencil', title: 'Industry code', open: 'close+sheet:companyRecordSic' },
        { icon: 'pencil', title: 'Where you work', open: 'close+sheet:companyRecordLocation' },
        { icon: 'pencil', title: 'Registered address (public)', open: 'close+sheet:companyRecordFieldAddress' },
        { icon: 'pencil', title: 'Directors', open: 'close+sheet:companyRecordFieldDirectors' },
        { icon: 'pencil', title: 'Shares', open: 'close+sheet:companyRecordFieldShares' }
      ]
    }
  ]
});

BB.sheet('companyRecordFieldName', {
  title: 'What is the company called?',
  body: [ { t: 'field', label: 'Name', value: 'Bright Bakes Ltd', kind: 'text', placeholder: 'Kalpa Foods' } ],
  actions: [ { label: 'Save', style: 'primary', open: 'close' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('companyRecordFieldWhat', {
  title: 'What does it do?',
  body: [
    {
      t: 'field',
      label: 'What it does',
      value: 'Afternoon tea cakes, baked to order and delivered across London',
      kind: 'area',
      placeholder: 'Small-batch jam, sold to cafés'
    }
  ],
  actions: [ { label: 'Save', style: 'primary', open: 'close' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('companyRecordFieldAddress', {
  title: 'Where is the company registered?',
  body: [
    { t: 'text', text: 'This goes on the public register and stays there. Post has to reach you at it.' },
    {
      t: 'field',
      label: 'Registered address (public)',
      value: '14 Market Row, London SE15 4AB',
      kind: 'text',
      placeholder: '12 Bridge Street, Leeds'
    }
  ],
  actions: [ { label: 'Save', style: 'primary', open: 'close' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('companyRecordFieldDirectors', {
  title: 'Who runs it?',
  body: [
    { t: 'text', text: 'Full legal names, as on a passport. Separate them with commas.' },
    { t: 'field', label: 'Directors', value: 'Rajesh Kumar, Asha Shah', kind: 'text', placeholder: 'Meera Shah' }
  ],
  actions: [ { label: 'Save', style: 'primary', open: 'close' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('companyRecordFieldShares', {
  title: 'How many shares?',
  body: [
    { t: 'text', text: 'Most first companies issue 100 ordinary shares at £1 each.' },
    { t: 'field', label: 'Shares', value: '100', kind: 'text', placeholder: '100' }
  ],
  actions: [ { label: 'Save', style: 'primary', open: 'close' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('companyRecordFieldJurisdiction', {
  title: 'Which part of the UK are you registering in?',
  body: [
    {
      t: 'text',
      text: 'It has to match your registered office. Getting it wrong is one of the commonest rejections.'
    },
    {
      t: 'rows',
      items: [ { title: 'England and Wales', icon: 'check' }, { title: 'Scotland' }, { title: 'Northern Ireland' } ]
    }
  ],
  actions: [ { label: 'Save', style: 'primary', open: 'close' }, { label: 'Cancel', style: 'quiet', open: 'close' } ]
});

BB.sheet('companyRecordSic', {
  title: 'Find your code',
  full: true,
  text: 'The form asks what the business does as a number. Search for it in plain words.',
  body: [
    { t: 'field', label: 'Search', value: 'cakes', placeholder: 'cakes, software, plumbing' },
    {
      t: 'rows',
      items: [
        { title: '10710', sub: 'Manufacture of bread; manufacture of fresh pastry goods and cakes', open: 'close' },
        {
          title: '10720',
          sub: 'Manufacture of rusks and biscuits; manufacture of preserved pastry goods and cakes',
          open: 'close'
        },
        {
          title: '47240',
          sub: 'Retail sale of bread, cakes, flour confectionery and sugar confectionery in specialised stores',
          open: 'close'
        },
        { title: '56103', sub: 'Take-away food shops and mobile food stands', open: 'close' }
      ]
    },
    { t: 'text', text: 'This list was checked on 1 December 2026.', muted: true }
  ]
});

BB.sheet('companyRecordLocation', {
  title: 'Where is the business?',
  full: true,
  body: [
    {
      t: 'field',
      label: 'Move the pin to your business, or search for it',
      value: 'London, United Kingdom',
      placeholder: 'Search a place, or drag the red pin'
    },
    { t: 'card', icon: 'map-pin', title: 'London, United Kingdom', text: '© OpenStreetMap contributors' }
  ],
  actions: [
    { label: 'That is the one', style: 'primary', open: 'close' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('companyRecordPeople', {
  title: 'Directors and who controls it',
  full: true,
  body: [
    { t: 'text', text: 'From Companies House, checked 20 Dec 2026', muted: true },
    {
      t: 'section',
      title: 'Directors and officers',
      action: { label: 'Change directors', open: 'sheet:companyRecordFieldDirectors' }
    },
    { t: 'button', label: 'Check again', style: 'secondary', icon: 'refresh-cw', open: 'toast:Checking' },
    {
      t: 'rows',
      items: [
        { avatar: 'RK', title: 'Rajesh Kumar', sub: 'Director · since 3 Mar 2025' },
        { avatar: 'AS', title: 'Asha Shah', sub: 'Director · since 3 Mar 2025' }
      ]
    },
    {
      t: 'fold',
      title: 'Show home addresses',
      body: [
        {
          t: 'kv',
          items: [ [ 'Rajesh Kumar', '22 Elm Grove, London SE15 5DE' ], [ 'Asha Shah', '7 Bellenden Road, London SE15 4QL' ] ]
        }
      ],
      less: 'Hide home addresses'
    },
    { t: 'section', title: 'People with significant control' },
    {
      t: 'rows',
      items: [
        {
          avatar: 'RK',
          title: 'Rajesh Kumar',
          sub: 'Ownership of shares: more than 50% but less than 75% · since 3 Mar 2025'
        },
        {
          avatar: 'AS',
          title: 'Asha Shah',
          sub: 'Ownership of shares: more than 25% but not more than 50% · since 3 Mar 2025'
        }
      ]
    }
  ]
});

BB.sheet('companyRecordSiteImport', {
  title: 'We already have a website',
  full: true,
  body: [
    {
      t: 'text',
      text: 'Shall I read it and fill in what I can? I\'ll put what I find on one card, and only what you keep is saved.'
    },
    {
      t: 'field',
      label: 'What\'s the address?',
      value: 'brightbakes.co.uk',
      placeholder: 'like copperkettle.co.uk'
    },
    {
      t: 'button',
      label: 'Yes, read it',
      style: 'primary',
      icon: 'globe-lock',
      open: 'close+screen:companyRecordSiteFound'
    }
  ]
});

BB.screen('companyRecordSiteFound', {
  title: 'We already have a website',
  body: [
    {
      t: 'intro',
      title: 'Here\'s what I found on brightbakes.co.uk',
      text: 'Keep what\'s right, change what isn\'t, skip the rest. Nothing is saved until you press Save.'
    },
    { t: 'text', text: 'Read from 3 pages on your site.', muted: true },
    {
      t: 'card',
      title: 'About the business',
      rows: [
        {
          title: 'What it does',
          sub: 'Afternoon tea cakes, baked to order in Peckham',
          badge: { label: 'Keep', tone: 'success' }
        }
      ],
      buttons: [
        { label: 'Keep', style: 'secondary', icon: 'check', open: 'toast:Kept.' },
        { label: 'Change', style: 'quiet', icon: 'pencil', open: 'sheet:companyRecordSiteChange' },
        { label: 'Skip', style: 'quiet', open: 'toast:Skip' }
      ]
    },
    {
      t: 'card',
      title: 'Products and prices',
      rows: [
        { title: 'Afternoon tea cakes, monthly', sub: '£180', badge: { label: 'Keep', tone: 'success' } },
        { title: 'Celebration cake', sub: 'No price on your site. Add one?', open: 'sheet:companyRecordSiteChange' }
      ]
    },
    {
      t: 'card',
      title: 'How people reach you',
      rows: [ { title: 'Phone', sub: '020 7946 0321' }, { title: 'Email', sub: 'hello@brightbakes.co.uk' } ]
    },
    {
      t: 'card',
      title: 'Your look',
      rows: [ { title: 'Colour', sub: '#C2410C' }, { title: 'Use this as your logo', toggle: true, on: false } ]
    },
    {
      t: 'card',
      title: 'Things I can tell customers',
      rows: [ { title: 'Delivery', sub: 'Free delivery across South London' } ]
    }
  ],
  footer: [
    {
      label: 'Save what I kept (4)',
      style: 'primary',
      open: 'toast:Saved. The ticked ones are in your workspace now.'
    }
  ]
});

BB.sheet('companyRecordSiteChange', {
  title: 'Change',
  body: [
    { t: 'field', label: 'Name', value: 'Celebration cake' },
    { t: 'field', label: 'What it is', value: 'A three-tier cake for birthdays' },
    { t: 'field', label: 'Price in GBP', value: '65', kind: 'money' }
  ],
  actions: [
    { label: 'Use this', style: 'primary', icon: 'check', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.screen('companyRecordSteps', {
  title: 'Getting registered',
  body: [
    { t: 'progress', label: '8 of 8 done', value: 1 },
    { t: 'text', text: 'Registered on 3 March 2025. All steps done.' },
    { t: 'section', title: 'Get your answers ready' },
    { t: 'text', text: 'Everything the form will ask you for, decided here first.', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'Make sure the name is free', sub: 'Done', done: true, open: 'sheet:companyRecordStep' },
        { title: 'Prove who you are', sub: 'Done', done: true, open: 'sheet:companyRecordStep' },
        { title: 'Choose the company\'s address', sub: 'Done', done: true, open: 'sheet:companyRecordStep' },
        { title: 'Who runs it and who owns it', sub: 'Done', done: true, open: 'sheet:companyRecordStep' },
        { title: 'Your shares', sub: 'Done', done: true, open: 'sheet:companyRecordStep' },
        { title: 'Say what the business does, as a code', sub: 'Done', done: true, open: 'sheet:companyRecordStep' }
      ]
    },
    { t: 'section', title: 'File it, then tell me the number' },
    { t: 'text', text: 'The part that happens on the government website.', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'Fill in the form and pay', sub: 'Done', done: true, open: 'sheet:companyRecordStepFile' },
        { title: 'Tell me the company number', sub: 'Done', done: true, open: 'sheet:companyRecordStepNumber' }
      ]
    }
  ]
});

BB.sheet('companyRecordStep', {
  title: 'Make sure the name is free',
  text: 'No two companies can have the same name, and a few words need permission first.',
  body: [
    { t: 'kv', items: [ [ 'Status', 'Done' ], [ 'How long', 'A minute' ] ] },
    { t: 'text', text: 'What to do', muted: true },
    {
      t: 'text',
      text: 'Search the Companies House name checker for the name you want, and check it is not too like one that exists.'
    },
    { t: 'text', text: 'Checked 19 Nov 2026', muted: true }
  ],
  actions: [
    { label: 'Not done after all', style: 'secondary', open: 'close' },
    { label: 'Hide this step', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('companyRecordStepFile', {
  title: 'Fill in the form and pay',
  text: 'This is the registration itself. You have every answer above, so it is copying, not deciding.',
  body: [
    {
      t: 'kv',
      items: [
        [ 'Status', 'Done' ],
        [ 'Cost', '£100' ],
        [ 'How long', 'About 15 minutes to fill in, usually approved within 24 hours' ]
      ]
    },
    { t: 'text', text: 'What to do', muted: true },
    { t: 'text', text: 'Open Companies House, copy each answer across and pay the fee.' },
    {
      t: 'button',
      label: 'Register a private limited company',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    }
  ],
  actions: [ { label: 'Not done after all', style: 'secondary', open: 'close' } ]
});

BB.sheet('companyRecordStepNumber', {
  title: 'Tell me the company number',
  text: 'Once it is approved, your company gets an 8-character number. Tell me, and I check it on the public register and set up your legal dates.',
  body: [
    {
      t: 'intro',
      title: 'Your company number',
      text: 'Eight characters, on the email and the certificate. I will check it.'
    },
    { t: 'field', label: 'Company number', value: '15234987', placeholder: '12345678' },
    { t: 'button', label: 'That’s it', style: 'primary', open: 'close+sheet:journeyShareRegistered' }
  ],
  actions: [ { label: 'Not done after all', style: 'secondary', open: 'close' } ]
});

BB.screen('companyShares', {
  title: 'Shareholding',
  hub: 'Company Hub',
  body: [
    { t: 'intro', text: 'Who owns the company, and how much. The percentages follow the numbers, always.' },
    {
      t: 'stats',
      items: [
        { label: 'Owners', value: '2' },
        { label: 'Shares', value: '100', sub: 'All ordinary, one vote each' },
        { label: 'Status', value: 'Settled', tone: 'success' }
      ]
    },
    {
      t: 'card',
      icon: 'chart-pie',
      title: 'The split of Bright Bakes Ltd',
      text: '100 shares in total · all ordinary, one vote each',
      rows: [
        { avatar: 'RK', title: 'Rajesh Kumar', sub: '60 shares', value: '60%' },
        { avatar: 'AS', title: 'Asha Shah', sub: '40 shares', value: '40%' },
        {
          icon: 'check',
          title: 'Settled: Rajesh Kumar 60%, Asha Shah 40%',
          sub: 'The ownership step is done. Changing a settled split later is a real legal step - so this one is written down.'
        }
      ],
      buttons: [
        { label: 'Change the split', style: 'secondary', icon: 'pencil', open: 'sheet:sharesChangeSplit' },
        { label: 'Back to your journey', style: 'quiet', open: 'screen:journey' }
      ]
    },
    {
      t: 'card',
      icon: 'clock',
      title: 'If one of you leaves in six months',
      text: 'As it stands, everybody on this list owns their piece from today. If one of you walks away next spring, they keep it, and the rest of you carry the company with someone who left holding part of it. Most founding teams agree instead that the shares are earned month by month over a few years, so leaving early means leaving most of them behind. It is a short job for a solicitor, and far easier to agree now than after somebody wants to go.\n\nCAI does not write that agreement, and nothing on this screen does it for you.'
    },
    { t: 'section', title: 'Bring in owners' },
    { t: 'text', text: 'For when the company is ready to bring in owners.' },
    {
      t: 'rows',
      title: 'Issue your shares',
      items: [
        {
          icon: 'chart-pie',
          title: 'Record who owns what',
          sub: 'Write down who owns what and keep your split here. Add a partner or move the numbers around whenever you like.',
          badge: { label: 'BossBuddy', tone: 'brand' }
        },
        {
          icon: 'handshake',
          title: 'Issue shares with Vestd',
          sub: 'A cap table that files the share issue with Companies House for you. You sign up on their site. Check their price before you pay.',
          badge: { label: 'Our partner', tone: 'info' },
          chevron: true,
          open: 'sheet:sharesVestd'
        },
        {
          icon: 'file-up',
          title: 'Done something on Vestd?',
          sub: 'Upload what they gave you and I\'ll read it. You check what I read before anything changes.',
          chevron: true,
          open: 'sheet:sharesVestdReturn'
        }
      ]
    }
  ]
});

BB.screen('stepShares', {
  title: 'Split the ownership',
  actions: [
    { icon: 'user-plus', label: 'Add a person', open: 'sheet:sharesHolderAdd' },
    { icon: 'message-circle', label: 'Talk to CAI', open: 'chat' }
  ],
  body: [
    {
      t: 'intro',
      title: 'Shareholding',
      text: 'Who owns the company, and how much. The percentages follow the numbers, always.'
    },
    {
      t: 'stats',
      items: [
        { label: 'Owners', value: '2' },
        { label: 'Shares', value: '100', sub: 'All ordinary, one vote each' },
        { label: 'Status', value: 'Not settled yet', tone: 'warning' }
      ]
    },
    {
      t: 'card',
      icon: 'chart-pie',
      title: 'The split of Bright Bakes Ltd',
      text: '100 shares in total · all ordinary, one vote each',
      rows: [
        {
          avatar: 'RK',
          title: 'Rajesh Kumar',
          sub: '60 shares',
          value: '60%',
          chevron: true,
          open: 'sheet:sharesHolderChange'
        },
        {
          avatar: 'AS',
          title: 'Asha Shah',
          sub: '40 shares',
          value: '40%',
          chevron: true,
          open: 'sheet:sharesHolderChange'
        },
        {
          icon: 'info',
          title: 'Promise',
          sub: 'Nothing is filed here - the split goes on the papers you already approved.'
        }
      ],
      buttons: [
        {
          label: 'This is the split - settle it',
          style: 'primary',
          icon: 'check',
          open: 'toast:Split the ownership done! 7 of 8'
        },
        { label: 'Undo my changes', style: 'quiet', open: 'toast:Undo my changes' }
      ]
    },
    {
      t: 'card',
      icon: 'clock',
      title: 'If one of you leaves in six months',
      text: 'As it stands, everybody on this list owns their piece from today. If one of you walks away next spring, they keep it, and the rest of you carry the company with someone who left holding part of it. Most founding teams agree instead that the shares are earned month by month over a few years, so leaving early means leaving most of them behind. It is a short job for a solicitor, and far easier to agree now than after somebody wants to go.\n\nCAI does not write that agreement, and nothing on this screen does it for you.'
    },
    { t: 'section', title: 'Bring in owners' },
    { t: 'text', text: 'For when the company is ready to bring in owners.' },
    {
      t: 'rows',
      title: 'Issue your shares',
      items: [
        {
          icon: 'chart-pie',
          title: 'Record who owns what',
          sub: 'Write down who owns what and keep your split here. Add a partner or move the numbers around whenever you like.',
          badge: { label: 'BossBuddy', tone: 'brand' }
        },
        {
          icon: 'handshake',
          title: 'Issue shares with Vestd',
          sub: 'A cap table that files the share issue with Companies House for you. You sign up on their site. Check their price before you pay.',
          badge: { label: 'Our partner', tone: 'info' },
          chevron: true,
          open: 'sheet:sharesVestd'
        },
        {
          icon: 'file-up',
          title: 'Done something on Vestd?',
          sub: 'Upload what they gave you and I\'ll read it. You check what I read before anything changes.',
          chevron: true,
          open: 'sheet:sharesVestdReturn'
        }
      ]
    },
    { t: 'button', label: 'This can wait', style: 'quiet', open: 'sheet:sharesSkip' }
  ],
  footer: [ { label: 'Yes, that is the split', style: 'primary', open: 'toast:Split the ownership done! 7 of 8' } ]
});

BB.sheet('sharesHolderAdd', {
  title: 'Add an owner',
  body: [
    {
      t: 'text',
      text: 'Whole shares only. I work the percentage out for you - that way the table can never quietly add up to 97.'
    },
    { t: 'field', label: 'Their name', value: '', placeholder: 'Asha Sharma' },
    { t: 'field', label: 'Shares they hold', value: '', placeholder: '50', hint: 'A whole number, at least 1.' }
  ],
  actions: [
    { label: 'Save this line', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('sharesHolderChange', {
  title: 'Change an owner',
  body: [
    {
      t: 'text',
      text: 'Whole shares only. I work the percentage out for you - that way the table can never quietly add up to 97.'
    },
    { t: 'field', label: 'Their name', value: 'Asha Shah', placeholder: 'Asha Sharma' },
    {
      t: 'field',
      label: 'Shares they hold',
      value: '40',
      placeholder: '50',
      hint: 'That would give them 40% of the company.'
    }
  ],
  actions: [
    { label: 'Save this line', style: 'primary', open: 'close' },
    { label: 'Cancel', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('sharesChangeSplit', {
  title: 'Change the split',
  body: [
    {
      t: 'text',
      text: 'Once settled, the split is on your company\'s papers. Changing it is a real legal step: issuing new shares, or someone transferring theirs.'
    },
    {
      t: 'text',
      text: 'Do that first, then upload the share certificate, SH01 or PAS-3 under "Issued new shares?". I will read it and show you the new split to check before anything changes.'
    }
  ],
  actions: [ { label: 'Got it', style: 'primary', open: 'close' } ]
});

BB.sheet('sharesSkip', {
  title: 'It really can wait',
  body: [
    {
      t: 'text',
      text: 'Nothing breaks if you leave this. Nothing is settled until you say so, and I will bring it back in a few weeks. Plenty of people do this after the company is registered.'
    }
  ],
  actions: [
    {
      label: 'Set it aside for now',
      style: 'primary',
      open: 'close+toast:Set aside for now. I will ask again later - nothing has been settled.'
    },
    { label: 'No, let us do it now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('sharesVestd', {
  title: 'Issue shares with Vestd',
  body: [
    {
      t: 'card',
      icon: 'handshake',
      title: 'Vestd',
      text: 'A cap table that files the share issue with Companies House for you. You sign up on their site. Check their price before you pay.'
    },
    {
      t: 'button',
      label: 'Open Vestd',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Vestd in the browser'
    },
    {
      t: 'text',
      text: 'Vestd is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.',
      muted: true
    }
  ]
});

BB.sheet('sharesVestdReturn', {
  title: 'Done something on Vestd?',
  full: true,
  body: [
    {
      t: 'text',
      text: '**Upload the paperwork.** The share certificate, SH01 or PAS-3 from Vestd or anywhere else. I read it and show you who would own what. You check it first; nothing changes until you say yes.'
    },
    {
      t: 'button',
      label: 'Upload the paperwork',
      style: 'primary',
      icon: 'paperclip',
      open: 'close+screen:sharesProposal'
    },
    {
      t: 'button',
      label: 'Photograph it instead',
      style: 'secondary',
      icon: 'camera',
      open: 'close+screen:sharesProposal'
    },
    { t: 'text', text: '**Or enter it yourself.** Type in who owns how many shares.' },
    {
      t: 'button',
      label: 'Enter who owns what',
      style: 'quiet',
      icon: 'pencil',
      open: 'close+screen:stepShares'
    }
  ]
});

BB.screen('sharesProposal', {
  title: 'Shareholding',
  body: [
    {
      t: 'card',
      icon: 'file-up',
      title: 'Check the new split',
      text: 'From SH01 - Bright Bakes Ltd.pdf, who owns what would be:',
      rows: [
        { avatar: 'RK', title: 'Rajesh Kumar', sub: '60 shares · 50%' },
        { avatar: 'AS', title: 'Asha Shah', sub: '40 shares · 33.3%' },
        { avatar: 'TR', title: 'Tom Reid', sub: '20 shares · 16.7%' }
      ],
      buttons: [
        {
          label: 'Yes, that\'s right',
          style: 'primary',
          open: 'toast:Saved. Your cap table now shows Rajesh Kumar with 60 shares, Asha Shah with 40 shares and Tom Reid with 20 shares.'
        },
        { label: 'That\'s not right', style: 'quiet', open: 'back' }
      ]
    },
    {
      t: 'text',
      text: 'Nothing has changed yet. Your record stays as it is until you say this is right.',
      muted: true
    }
  ]
});

BB.screen('companySeis', {
  title: 'SEIS Advance Assurance',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'The Seed Enterprise Investment Scheme gives tax relief to people who invest in a young company. Advance Assurance is HMRC\'s view, before you raise, on whether your company looks as if it could offer SEIS shares. It is HMRC\'s opinion and not a promise, so it is worth asking before you talk to investors.'
    },
    {
      t: 'rows',
      items: [
        {
          icon: 'list-checks',
          title: 'Get ready with me',
          sub: 'Answer four quick questions and I give you the steps for your company, in order: whether it looks like a fit, what to have ready and where to apply.',
          badge: { label: 'BossBuddy', tone: 'brand' },
          chevron: true,
          open: 'screen:companySeisGuide1'
        },
        {
          icon: 'handshake',
          title: 'Look at SEIS with Vestd',
          sub: 'See what Vestd offers for SEIS on their own site, and check their price before you sign up.',
          badge: { label: 'Our partner', tone: 'info' },
          chevron: true,
          open: 'sheet:companySeisPartner'
        },
        {
          icon: 'file-up',
          title: 'Heard back, or done something on Vestd?',
          sub: 'Upload HMRC\'s Advance Assurance letter, or anything Vestd sent you. I\'ll read the letter and keep your SEIS status up to date.',
          chevron: true,
          open: 'sheet:companySeisReturn'
        }
      ]
    }
  ]
});

BB.sheet('companySeisPartner', {
  title: 'Look at SEIS with Vestd',
  body: [
    {
      t: 'card',
      icon: 'handshake',
      title: 'Vestd',
      text: 'See what Vestd offers for SEIS on their own site, and check their price before you sign up.'
    },
    {
      t: 'button',
      label: 'Open Vestd',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Vestd in the browser'
    },
    {
      t: 'text',
      text: 'Vestd is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.',
      muted: true
    }
  ]
});

BB.sheet('companySeisReturn', {
  title: 'Heard back, or done something on Vestd?',
  body: [
    {
      t: 'text',
      text: 'Upload HMRC\'s Advance Assurance letter, or anything Vestd sent you. I\'ll read the letter and keep your SEIS status up to date.'
    },
    {
      t: 'button',
      label: 'Upload the letter',
      style: 'primary',
      icon: 'file-up',
      open: 'close+sheet:companySeisCheck'
    }
  ]
});

BB.sheet('companySeisCheck', {
  title: 'Check what I read',
  body: [
    {
      t: 'kv',
      items: [ [ 'Advance Assurance', 'approved on 18 December 2026' ], [ 'HMRC\'s reference', 'SEIS/AA/2026/04417' ] ]
    },
    { t: 'text', text: 'From HMRC Small Company Enterprise Centre', muted: true },
    { t: 'text', text: 'Nothing is saved on your company until you say this is right.', muted: true }
  ],
  actions: [
    {
      label: 'That\'s right',
      style: 'primary',
      open: 'close+toast:Saved. Advance Assurance: approved on 18 Dec 2026 · ref SEIS/AA/2026/04417 You can find the letter in Documents.'
    },
    { label: 'Not quite', style: 'quiet', open: 'close' }
  ]
});

BB.screen('companySeisGuide1', {
  title: 'Get ready for SEIS Advance Assurance',
  body: [
    {
      t: 'intro',
      text: 'Three quick questions, then the steps for your company, in order, with what to have ready. About two minutes.'
    },
    { t: 'text', text: 'Question 1 of 3', muted: true },
    {
      t: 'intro',
      title: 'How long has the company been trading?',
      text: 'SEIS is for young companies, and the clock starts when trading starts.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle', title: 'It has not started trading yet', open: 'screen:companySeisGuide2' },
        { icon: 'circle-dot', title: 'Under 3 years', open: 'screen:companySeisGuide2' },
        { icon: 'circle', title: '3 years or more', open: 'screen:companySeisGuide2' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'back' },
        { label: 'Start again', style: 'quiet', icon: 'rotate-ccw', open: 'back' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  actions: [ { icon: 'x', label: 'Close the guide', open: 'screen:companySeis' } ]
});

BB.screen('companySeisGuide2', {
  title: 'Get ready for SEIS Advance Assurance',
  body: [
    { t: 'text', text: 'Question 2 of 3', muted: true },
    {
      t: 'intro',
      title: 'How much would SEIS investors put in?',
      text: 'There is a ceiling on what one company can raise through SEIS.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: '£250,000 or less', open: 'screen:companySeisGuide3' },
        { icon: 'circle', title: 'More than £250,000', open: 'screen:companySeisGuide3' },
        { icon: 'circle', title: 'I am not sure yet', open: 'screen:companySeisGuide3' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'back' },
        { label: 'Start again', style: 'quiet', icon: 'rotate-ccw', open: 'back' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  actions: [ { icon: 'x', label: 'Close the guide', open: 'screen:companySeis' } ]
});

BB.screen('companySeisGuide3', {
  title: 'Get ready for SEIS Advance Assurance',
  body: [
    { t: 'text', text: 'Question 3 of 3', muted: true },
    {
      t: 'intro',
      title: 'Is the company small: fewer than 25 staff and under £350,000 in assets?',
      text: 'SEIS has a size limit on both.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: 'Yes', open: 'screen:companySeisPlan' },
        { icon: 'circle', title: 'No', open: 'screen:companySeisPlan' },
        { icon: 'circle', title: 'I am not sure', open: 'screen:companySeisPlan' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'back' },
        { label: 'Start again', style: 'quiet', icon: 'rotate-ccw', open: 'back' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  actions: [ { icon: 'x', label: 'Close the guide', open: 'screen:companySeis' } ]
});

BB.screen('companySeisPlan', {
  title: 'Get ready for SEIS Advance Assurance',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Looks good' },
    {
      t: 'intro',
      title: 'On your answers, it looks worth applying',
      text: 'That is my reading of what you told me, not HMRC\'s. Here is what to do, in order.'
    },
    { t: 'section', title: 'Your steps' },
    { t: 'text', text: '0 of 6 ticked off. Ticks last for this visit only.', muted: true },
    {
      t: 'card',
      title: 'Step 1 · Check the conditions against your company',
      text: 'HMRC lists them on the SEIS page: the age and size of the company, what it does, where it is based and who controls it. Read them with your company in mind. Only HMRC can say whether you qualify.',
      buttons: [
        {
          label: 'SEIS conditions on GOV.UK',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 2 · Get your papers ready',
      text: 'Have the latest accounts to hand along with the rest.\n\nHave ready:\n•  How much you want to raise, and what you will spend it on\n•  Your business plan and forecasts\n•  Your latest accounts\n•  Your memorandum and articles of association\n•  Your register of members, dated the day you apply\n•  What the company does, or will do\n•  Details of any potential investors, if you already know who they are'
    },
    {
      t: 'card',
      title: 'Step 3 · Decide who applies',
      text: 'A director or the company secretary applies, signed in to HMRC online. An agent can do it for you, with a signed letter from the company dated within the last 3 months.'
    },
    {
      t: 'card',
      title: 'Step 4 · Apply to HMRC online',
      text: 'Use HMRC\'s online form for Advance Assurance. Each investment needs its own application, so a second round means applying again.',
      buttons: [
        {
          label: 'Apply for Advance Assurance',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 5 · Wait for HMRC, and do not promise investors an answer',
      text: 'HMRC\'s page gives no timescale, so do not fix a date with investors that you cannot move. What comes back is HMRC\'s view, not a guarantee, and you should tell investors exactly that.'
    },
    {
      t: 'card',
      title: 'Step 6 · After you raise',
      text: 'If HMRC gives assurance and you then issue shares, you send HMRC a compliance statement, and you report changes that could affect the relief. Keep the share record in Shareholding.',
      buttons: [ { label: 'Shareholding', style: 'link', icon: 'arrow-up-right', open: 'screen:companyShares' } ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    },
    { t: 'button', label: 'Ask CAI about this', style: 'primary', open: 'chat' },
    { t: 'text', text: 'CAI takes your answers with you, so you do not start again.', muted: true },
    { t: 'button', label: 'Start again', style: 'quiet', icon: 'rotate-ccw', open: 'screen:companySeisGuide1' }
  ]
});

BB.screen('companyFunds', {
  title: 'Raise funds',
  hub: 'Raise funds Hub',
  body: [
    {
      t: 'intro',
      text: 'The papers that explain your business, written with you from what CAI already knows and kept in Documents. Who you show them to is up to you: CAI does not find, introduce or write to investors.'
    },
    {
      t: 'rows',
      items: [
        {
          icon: 'file-text',
          title: 'Business plan',
          sub: 'The plan a bank, a landlord, a partner or an investor asks for: what you do, who buys it, and the money coming in and going out.',
          value: 'I\'ll do it myself',
          chevron: true,
          open: 'chat'
        },
        {
          icon: 'presentation',
          title: 'Investor deck',
          sub: 'Your business plan turned into a seven-slide investor deck with charts: the market sized, your projections, how much you are raising, at what valuation, and where the money goes.',
          value: 'I\'ll do it myself',
          chevron: true,
          open: 'chat'
        },
        {
          icon: 'swords',
          title: 'Competition analysis',
          sub: 'Who else is around you, by name, with their ratings, and what to do about it. It uses the look I take at your area, so I may ask you to take one first.',
          value: 'I\'ll do it myself',
          chevron: true,
          open: 'chat'
        }
      ]
    },
    {
      t: 'note',
      icon: 'folder-open',
      tone: 'brand',
      text: 'When a document is ready it arrives in the chat and is kept in Documents.',
      action: { label: 'Documents', open: 'screen:documents' }
    },
    { t: 'section', title: 'Ways to fund a company' },
    {
      t: 'text',
      text: 'The usual routes, with the official page for each. This is information, not advice, and CAI does not find or approach anyone for you.'
    },
    {
      t: 'rows',
      items: [
        {
          icon: 'piggy-bank',
          title: 'Your own money, friends and family',
          chevron: true,
          open: 'sheet:companyFundsOwn'
        },
        { icon: 'chart-pie', title: 'Selling shares', chevron: true, open: 'sheet:companyFundsShares' },
        { icon: 'landmark', title: 'Loans', chevron: true, open: 'sheet:companyFundsLoans' },
        { icon: 'gift', title: 'Grants', chevron: true, open: 'sheet:companyFundsGrants' }
      ]
    }
  ]
});

BB.sheet('companyFundsOwn', {
  title: 'Your own money, friends and family',
  body: [
    {
      t: 'text',
      text: 'Many companies start this way. Anyone who puts money in for shares is an investor, so agree the terms in writing before the money moves, and tell them plainly they could lose it.'
    }
  ]
});

BB.sheet('companyFundsShares', {
  title: 'Selling shares',
  body: [
    {
      t: 'text',
      text: 'An investor puts money in for a share of the company. Offering shares to people you do not know is regulated, so see a solicitor before you advertise an offer. When new shares are issued, Companies House has to be told.'
    },
    {
      t: 'button',
      label: 'SEIS Advance Assurance',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'close+screen:companySeis'
    },
    {
      t: 'button',
      label: 'Return of allotment of shares (SH01)',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    }
  ]
});

BB.sheet('companyFundsLoans', {
  title: 'Loans',
  body: [
    {
      t: 'text',
      text: 'Money you borrow and repay with interest. Start Up Loans are government-backed loans for new businesses, and banks lend too. Check the amount, the rate and the term on the lender\'s own page before you apply.'
    },
    {
      t: 'button',
      label: 'Start Up Loans',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens Start Up Loans in the browser'
    }
  ]
});

BB.sheet('companyFundsGrants', {
  title: 'Grants',
  body: [
    {
      t: 'text',
      text: 'Money you do not repay, usually for a stated purpose and with rules about who can apply. Search what exists for a business like yours, and read the rules before you spend time on an application.'
    },
    {
      t: 'button',
      label: 'Find a government grant',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    },
    {
      t: 'button',
      label: 'GOV.UK business finance support finder',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    }
  ]
});

BB.screen('companyTax', {
  title: 'GST & Tax',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files for GST, income tax and TDS, and when. I work out each date from your company\'s details and remind you ahead. You file each one yourself: I show you how, and I do not send anything to the GST portal or the Income Tax Department.'
    },
    {
      t: 'note',
      tone: 'info',
      icon: 'info',
      text: 'Your company\'s filings with HMRC and Companies House are on the HMRC page.'
    }
  ]
});

BB.screen('companyTaxIndia', {
  title: 'GST & Tax',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files for GST, income tax and TDS, and when. I work out each date from your company\'s details and remind you ahead. You file each one yourself: I show you how, and I do not send anything to the GST portal or the Income Tax Department.'
    },
    { t: 'card', text: 'GST registered: GSTIN 27AABCB1234C1Z5, since 12 August 2025.' },
    {
      t: 'card',
      title: 'Do you need a TAN?',
      text: 'If your company pays salaries, or pays contractors or rent where tax has to be taken off first (TDS), it needs a TAN. Once you have one, your TDS dates appear here.'
    },
    { t: 'text', text: 'Get a TAN', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'On the TIN portal, fill in Form 49B for a new TAN.' },
        { title: 'Have the company PAN ready: the form asks for it.' },
        { title: 'Pay the small fee and send the signed acknowledgement. It usually takes about a week.' }
      ]
    },
    {
      t: 'button',
      label: 'Apply for a TAN',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens the TIN portal in the browser'
    },
    { t: 'text', text: 'Got your TAN letter? Upload it and I\'ll read it.' },
    {
      t: 'buttons',
      items: [
        {
          label: 'Upload your TAN letter',
          style: 'primary',
          icon: 'file-up',
          open: 'replace:companyTaxIndiaTanRead+toast:Reading…'
        },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaTanPhoto' }
      ]
    },
    { t: 'section', title: 'How you file' },
    { t: 'text', text: 'How often you file GST' },
    {
      t: 'segmented',
      items: [ 'Every month', 'Every quarter (QRMP)' ],
      sel: 0,
      bodies: [
        [ { t: 'text', text: 'Your GST returns are due every month: GSTR-1 by the 11th and GSTR-3B by the 20th.' } ],
        [ { t: 'text', text: 'Open to turnover up to ₹5 crore: returns each quarter, with any tax paid monthly.' } ]
      ]
    },
    { t: 'text', text: 'Last year\'s turnover' },
    { t: 'text', text: 'Above ₹2 crore you owe the yearly GST return (GSTR-9).', muted: true },
    { t: 'segmented', items: [ 'Up to ₹2 crore', '₹2 crore to ₹5 crore', 'Over ₹5 crore' ], sel: 0 },
    { t: 'section', title: 'Get ready for this month\'s GST return' },
    {
      t: 'field',
      label: 'Which month',
      kind: 'select',
      value: 'November 2026',
      open: 'popup:companyTaxIndiaPeriod'
    },
    {
      t: 'text',
      text: 'From the 14 invoices you raised in BossBuddy in November 2026. Add any you raised elsewhere before you file.'
    },
    { t: 'text', text: 'Rate · Taxable value · CGST · SGST · IGST · Total tax', muted: true },
    {
      t: 'rows',
      items: [
        { title: '5%', sub: 'Taxable value 40,000 · CGST 1,000 · SGST 1,000 · IGST 0', value: '2,000' },
        { title: '18%', sub: 'Taxable value 1,20,000 · CGST 10,800 · SGST 10,800 · IGST 0', value: '21,600' },
        { title: 'Total', sub: 'Taxable value 1,60,000 · CGST 11,800 · SGST 11,800 · IGST 0', value: '23,600' }
      ]
    },
    {
      t: 'kv',
      items: [ [ 'Sales to registered businesses (9)', '₹1,10,000' ], [ 'Sales to consumers (5)', '₹50,000' ] ]
    },
    {
      t: 'button',
      label: 'Download the summary (CSV)',
      style: 'secondary',
      icon: 'download',
      open: 'toast:Opens gst-summary-2026-11.csv'
    },
    { t: 'text', text: 'I prepare these; you copy them into the GST portal and file.', muted: true },
    { t: 'text', text: 'Checked 5 Nov 2026', muted: true },
    { t: 'text', text: 'For anything unusual, check with a chartered accountant before you file.', muted: true }
  ]
});

BB.screen('companyTaxIndiaTanRead', {
  title: 'GST & Tax',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files for GST, income tax and TDS, and when. I work out each date from your company\'s details and remind you ahead. You file each one yourself: I show you how, and I do not send anything to the GST portal or the Income Tax Department.'
    },
    { t: 'card', text: 'GST registered: GSTIN 27AABCB1234C1Z5, since 12 August 2025.' },
    {
      t: 'card',
      title: 'Do you need a TAN?',
      text: 'If your company pays salaries, or pays contractors or rent where tax has to be taken off first (TDS), it needs a TAN. Once you have one, your TDS dates appear here.'
    },
    { t: 'text', text: 'Get a TAN', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'On the TIN portal, fill in Form 49B for a new TAN.' },
        { title: 'Have the company PAN ready: the form asks for it.' },
        { title: 'Pay the small fee and send the signed acknowledgement. It usually takes about a week.' }
      ]
    },
    {
      t: 'button',
      label: 'Apply for a TAN',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens the TIN portal in the browser'
    },
    { t: 'text', text: 'Got your TAN letter? Upload it and I\'ll read it.' },
    {
      t: 'buttons',
      items: [
        {
          label: 'Upload your TAN letter',
          style: 'primary',
          icon: 'file-up',
          open: 'replace:companyTaxIndiaTanRead+toast:Reading…'
        },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaTanPhoto' }
      ]
    },
    {
      t: 'card',
      title: 'Your TAN is MUMB12345C.',
      text: 'From your TAN letter',
      buttons: [
        { label: 'That\'s right', style: 'primary', icon: 'check', open: 'replace:companyTaxIndiaTan' },
        { label: 'Not quite', style: 'quiet', open: 'replace:companyTaxIndia' }
      ]
    },
    { t: 'section', title: 'How you file' },
    { t: 'text', text: 'How often you file GST' },
    {
      t: 'segmented',
      items: [ 'Every month', 'Every quarter (QRMP)' ],
      sel: 0,
      bodies: [
        [ { t: 'text', text: 'Your GST returns are due every month: GSTR-1 by the 11th and GSTR-3B by the 20th.' } ],
        [ { t: 'text', text: 'Open to turnover up to ₹5 crore: returns each quarter, with any tax paid monthly.' } ]
      ]
    },
    { t: 'text', text: 'Last year\'s turnover' },
    { t: 'text', text: 'Above ₹2 crore you owe the yearly GST return (GSTR-9).', muted: true },
    { t: 'segmented', items: [ 'Up to ₹2 crore', '₹2 crore to ₹5 crore', 'Over ₹5 crore' ], sel: 0 },
    { t: 'section', title: 'Get ready for this month\'s GST return' },
    {
      t: 'field',
      label: 'Which month',
      kind: 'select',
      value: 'November 2026',
      open: 'popup:companyTaxIndiaPeriod'
    },
    {
      t: 'text',
      text: 'From the 14 invoices you raised in BossBuddy in November 2026. Add any you raised elsewhere before you file.'
    },
    { t: 'text', text: 'Rate · Taxable value · CGST · SGST · IGST · Total tax', muted: true },
    {
      t: 'rows',
      items: [
        { title: '5%', sub: 'Taxable value 40,000 · CGST 1,000 · SGST 1,000 · IGST 0', value: '2,000' },
        { title: '18%', sub: 'Taxable value 1,20,000 · CGST 10,800 · SGST 10,800 · IGST 0', value: '21,600' },
        { title: 'Total', sub: 'Taxable value 1,60,000 · CGST 11,800 · SGST 11,800 · IGST 0', value: '23,600' }
      ]
    },
    {
      t: 'kv',
      items: [ [ 'Sales to registered businesses (9)', '₹1,10,000' ], [ 'Sales to consumers (5)', '₹50,000' ] ]
    },
    {
      t: 'button',
      label: 'Download the summary (CSV)',
      style: 'secondary',
      icon: 'download',
      open: 'toast:Opens gst-summary-2026-11.csv'
    },
    { t: 'text', text: 'I prepare these; you copy them into the GST portal and file.', muted: true },
    { t: 'text', text: 'Checked 5 Nov 2026', muted: true },
    { t: 'text', text: 'For anything unusual, check with a chartered accountant before you file.', muted: true }
  ]
});

BB.screen('companyTaxIndiaTan', {
  title: 'GST & Tax',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files for GST, income tax and TDS, and when. I work out each date from your company\'s details and remind you ahead. You file each one yourself: I show you how, and I do not send anything to the GST portal or the Income Tax Department.'
    },
    { t: 'card', text: 'GST registered: GSTIN 27AABCB1234C1Z5, since 12 August 2025.' },
    { t: 'card', text: 'Your TAN is MUMB12345C. Allotted on 2 Dec 2026.' },
    { t: 'section', title: 'How you file' },
    { t: 'text', text: 'How often you file GST' },
    {
      t: 'segmented',
      items: [ 'Every month', 'Every quarter (QRMP)' ],
      sel: 0,
      bodies: [
        [ { t: 'text', text: 'Your GST returns are due every month: GSTR-1 by the 11th and GSTR-3B by the 20th.' } ],
        [ { t: 'text', text: 'Open to turnover up to ₹5 crore: returns each quarter, with any tax paid monthly.' } ]
      ]
    },
    { t: 'text', text: 'Last year\'s turnover' },
    { t: 'text', text: 'Above ₹2 crore you owe the yearly GST return (GSTR-9).', muted: true },
    { t: 'segmented', items: [ 'Up to ₹2 crore', '₹2 crore to ₹5 crore', 'Over ₹5 crore' ], sel: 0 },
    { t: 'section', title: 'Get ready for this month\'s GST return' },
    {
      t: 'field',
      label: 'Which month',
      kind: 'select',
      value: 'November 2026',
      open: 'popup:companyTaxIndiaPeriod'
    },
    {
      t: 'text',
      text: 'From the 14 invoices you raised in BossBuddy in November 2026. Add any you raised elsewhere before you file.'
    },
    { t: 'text', text: 'Rate · Taxable value · CGST · SGST · IGST · Total tax', muted: true },
    {
      t: 'rows',
      items: [
        { title: '5%', sub: 'Taxable value 40,000 · CGST 1,000 · SGST 1,000 · IGST 0', value: '2,000' },
        { title: '18%', sub: 'Taxable value 1,20,000 · CGST 10,800 · SGST 10,800 · IGST 0', value: '21,600' },
        { title: 'Total', sub: 'Taxable value 1,60,000 · CGST 11,800 · SGST 11,800 · IGST 0', value: '23,600' }
      ]
    },
    {
      t: 'kv',
      items: [ [ 'Sales to registered businesses (9)', '₹1,10,000' ], [ 'Sales to consumers (5)', '₹50,000' ] ]
    },
    {
      t: 'button',
      label: 'Download the summary (CSV)',
      style: 'secondary',
      icon: 'download',
      open: 'toast:Opens gst-summary-2026-11.csv'
    },
    { t: 'text', text: 'I prepare these; you copy them into the GST portal and file.', muted: true },
    { t: 'text', text: 'Checked 5 Nov 2026', muted: true },
    { t: 'text', text: 'For anything unusual, check with a chartered accountant before you file.', muted: true }
  ]
});

BB.popup('companyTaxIndiaPeriod', {
  items: [
    { label: 'November 2026', check: true },
    { label: 'October 2026' },
    { label: 'September 2026' },
    { label: 'August 2026' },
    { label: 'July 2026' },
    { label: 'June 2026' }
  ]
});

BB.screen('companyTaxIndiaStart', {
  title: 'GST & Tax',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files for GST, income tax and TDS, and when. I work out each date from your company\'s details and remind you ahead. You file each one yourself: I show you how, and I do not send anything to the GST portal or the Income Tax Department.'
    },
    {
      t: 'card',
      icon: 'circle-alert',
      tone: 'warning',
      title: 'Before you start',
      text: 'bank account and IFSC',
      open: 'sheet:companyTaxIndiaBefore'
    },
    { t: 'section', title: 'Do you need to register for GST?' },
    { t: 'text', text: 'You need to register.' },
    { t: 'text', text: 'Your turnover is over ₹40 lakh, the highest limit there is, so it\'s time to register.' },
    { t: 'button', label: 'Show me the steps', style: 'primary', open: 'sheet:companyTaxIndiaWalk' },
    {
      t: 'button',
      label: 'Register on the GST portal',
      style: 'secondary',
      icon: 'arrow-up-right',
      open: 'toast:Opens the GST portal in the browser'
    },
    { t: 'button', label: 'Register for GST with me', style: 'quiet', open: 'chat' },
    { t: 'text', text: 'Applied already? Tell me your ARN and I\'ll keep track.' },
    { t: 'field', placeholder: 'AA270326001234X' },
    { t: 'button', label: 'Save', style: 'secondary', open: 'replace:companyTaxIndiaApplied' },
    { t: 'text', text: 'Registered already?' },
    {
      t: 'buttons',
      items: [
        {
          label: 'Upload your GST certificate (REG-06)',
          style: 'primary',
          icon: 'file-up',
          open: 'replace:companyTaxIndiaCertRead+toast:Reading…'
        },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaCertPhoto' }
      ]
    },
    {
      t: 'fold',
      title: 'Answer the questions again',
      body: [
        {
          t: 'text',
          text: 'You must register once your turnover in a year goes over ₹40 lakh if you sell goods, or ₹20 lakh if you sell services. The limits are lower in some states. Some businesses must register whatever their turnover, such as those selling to other states or through online marketplaces.'
        },
        { t: 'text', text: 'Your turnover in a year' },
        { t: 'segmented', items: [ 'Under ₹20 lakh', '₹20 lakh to ₹40 lakh', 'Over ₹40 lakh' ], sel: 2 },
        { t: 'text', text: 'Do you sell to customers in other states?' },
        { t: 'segmented', items: [ 'Yes', 'No' ], sel: 1 },
        { t: 'text', text: 'Do you sell through online marketplaces, like Amazon or Flipkart?' },
        { t: 'segmented', items: [ 'Yes', 'No' ], sel: 1 },
        { t: 'button', label: 'Check', style: 'primary', open: 'fold:close' }
      ]
    },
    {
      t: 'card',
      title: 'Do you need a TAN?',
      text: 'If your company pays salaries, or pays contractors or rent where tax has to be taken off first (TDS), it needs a TAN. Once you have one, your TDS dates appear here.'
    },
    { t: 'text', text: 'Get a TAN', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'On the TIN portal, fill in Form 49B for a new TAN.' },
        { title: 'Have the company PAN ready: the form asks for it.' },
        { title: 'Pay the small fee and send the signed acknowledgement. It usually takes about a week.' }
      ]
    },
    {
      t: 'button',
      label: 'Apply for a TAN',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens the TIN portal in the browser'
    },
    { t: 'text', text: 'Got your TAN letter? Upload it and I\'ll read it.' },
    {
      t: 'buttons',
      items: [
        { label: 'Upload your TAN letter', style: 'primary', icon: 'file-up', open: 'toast:Reading…' },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaTanPhotoStart' }
      ]
    },
    { t: 'section', title: 'How you file' },
    { t: 'text', text: 'How often you file GST' },
    {
      t: 'segmented',
      items: [ 'Every month', 'Every quarter (QRMP)' ],
      sel: 0,
      bodies: [
        [ { t: 'text', text: 'Your GST returns are due every month: GSTR-1 by the 11th and GSTR-3B by the 20th.' } ],
        [ { t: 'text', text: 'Open to turnover up to ₹5 crore: returns each quarter, with any tax paid monthly.' } ]
      ]
    },
    { t: 'text', text: 'Last year\'s turnover' },
    { t: 'text', text: 'Above ₹2 crore you owe the yearly GST return (GSTR-9).', muted: true },
    { t: 'segmented', items: [ 'Up to ₹2 crore', '₹2 crore to ₹5 crore', 'Over ₹5 crore' ], sel: 0 },
    { t: 'text', text: 'Checked 5 Nov 2026', muted: true },
    { t: 'text', text: 'For anything unusual, check with a chartered accountant before you file.', muted: true }
  ]
});

BB.screen('companyTaxIndiaApplied', {
  title: 'GST & Tax',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files for GST, income tax and TDS, and when. I work out each date from your company\'s details and remind you ahead. You file each one yourself: I show you how, and I do not send anything to the GST portal or the Income Tax Department.'
    },
    {
      t: 'card',
      icon: 'circle-alert',
      tone: 'warning',
      title: 'Before you start',
      text: 'bank account and IFSC',
      open: 'sheet:companyTaxIndiaBefore'
    },
    { t: 'section', title: 'Your GST application' },
    { t: 'text', text: 'Applied. Your ARN is AA270326001234X.' },
    {
      t: 'button',
      label: 'Track my application',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens the GST portal in the browser'
    },
    { t: 'text', text: 'GST officers usually decide within 7 working days, or up to 30 if they visit.' },
    { t: 'text', text: 'Once it is approved, upload your certificate and I\'ll read it.' },
    {
      t: 'buttons',
      items: [
        {
          label: 'Upload your GST certificate (REG-06)',
          style: 'primary',
          icon: 'file-up',
          open: 'replace:companyTaxIndiaCertRead+toast:Reading…'
        },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaCertPhoto' }
      ]
    },
    {
      t: 'card',
      title: 'Do you need a TAN?',
      text: 'If your company pays salaries, or pays contractors or rent where tax has to be taken off first (TDS), it needs a TAN. Once you have one, your TDS dates appear here.'
    },
    { t: 'text', text: 'Get a TAN', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'On the TIN portal, fill in Form 49B for a new TAN.' },
        { title: 'Have the company PAN ready: the form asks for it.' },
        { title: 'Pay the small fee and send the signed acknowledgement. It usually takes about a week.' }
      ]
    },
    {
      t: 'button',
      label: 'Apply for a TAN',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens the TIN portal in the browser'
    },
    { t: 'text', text: 'Got your TAN letter? Upload it and I\'ll read it.' },
    {
      t: 'buttons',
      items: [
        { label: 'Upload your TAN letter', style: 'primary', icon: 'file-up', open: 'toast:Reading…' },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaTanPhotoStart' }
      ]
    },
    { t: 'section', title: 'How you file' },
    { t: 'text', text: 'How often you file GST' },
    {
      t: 'segmented',
      items: [ 'Every month', 'Every quarter (QRMP)' ],
      sel: 0,
      bodies: [
        [ { t: 'text', text: 'Your GST returns are due every month: GSTR-1 by the 11th and GSTR-3B by the 20th.' } ],
        [ { t: 'text', text: 'Open to turnover up to ₹5 crore: returns each quarter, with any tax paid monthly.' } ]
      ]
    },
    { t: 'text', text: 'Last year\'s turnover' },
    { t: 'text', text: 'Above ₹2 crore you owe the yearly GST return (GSTR-9).', muted: true },
    { t: 'segmented', items: [ 'Up to ₹2 crore', '₹2 crore to ₹5 crore', 'Over ₹5 crore' ], sel: 0 },
    { t: 'text', text: 'Checked 5 Nov 2026', muted: true },
    { t: 'text', text: 'For anything unusual, check with a chartered accountant before you file.', muted: true }
  ]
});

BB.screen('companyTaxIndiaCertRead', {
  title: 'GST & Tax',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files for GST, income tax and TDS, and when. I work out each date from your company\'s details and remind you ahead. You file each one yourself: I show you how, and I do not send anything to the GST portal or the Income Tax Department.'
    },
    {
      t: 'card',
      icon: 'circle-alert',
      tone: 'warning',
      title: 'Before you start',
      text: 'bank account and IFSC',
      open: 'sheet:companyTaxIndiaBefore'
    },
    { t: 'section', title: 'Do you need to register for GST?' },
    { t: 'text', text: 'You need to register.' },
    { t: 'text', text: 'Your turnover is over ₹40 lakh, the highest limit there is, so it\'s time to register.' },
    { t: 'button', label: 'Show me the steps', style: 'primary', open: 'sheet:companyTaxIndiaWalk' },
    {
      t: 'button',
      label: 'Register on the GST portal',
      style: 'secondary',
      icon: 'arrow-up-right',
      open: 'toast:Opens the GST portal in the browser'
    },
    { t: 'button', label: 'Register for GST with me', style: 'quiet', open: 'chat' },
    { t: 'text', text: 'Applied already? Tell me your ARN and I\'ll keep track.' },
    { t: 'field', placeholder: 'AA270326001234X' },
    { t: 'button', label: 'Save', style: 'secondary', open: 'replace:companyTaxIndiaApplied' },
    { t: 'text', text: 'Registered already?' },
    {
      t: 'buttons',
      items: [
        {
          label: 'Upload your GST certificate (REG-06)',
          style: 'primary',
          icon: 'file-up',
          open: 'replace:companyTaxIndiaCertRead+toast:Reading…'
        },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaCertPhoto' }
      ]
    },
    {
      t: 'card',
      title: 'GST registered: GSTIN 27AABCB1234C1Z5, since 12 August 2025.',
      text: 'Trade name: Bright Bakes\nState: Maharashtra\nFrom your GST certificate (REG-06)',
      buttons: [
        { label: 'That\'s right', style: 'primary', icon: 'check', open: 'replace:companyTaxIndia' },
        { label: 'Not quite', style: 'quiet', open: 'replace:companyTaxIndiaStart' }
      ]
    },
    {
      t: 'fold',
      title: 'Answer the questions again',
      body: [
        {
          t: 'text',
          text: 'You must register once your turnover in a year goes over ₹40 lakh if you sell goods, or ₹20 lakh if you sell services. The limits are lower in some states. Some businesses must register whatever their turnover, such as those selling to other states or through online marketplaces.'
        },
        { t: 'text', text: 'Your turnover in a year' },
        { t: 'segmented', items: [ 'Under ₹20 lakh', '₹20 lakh to ₹40 lakh', 'Over ₹40 lakh' ], sel: 2 },
        { t: 'text', text: 'Do you sell to customers in other states?' },
        { t: 'segmented', items: [ 'Yes', 'No' ], sel: 1 },
        { t: 'text', text: 'Do you sell through online marketplaces, like Amazon or Flipkart?' },
        { t: 'segmented', items: [ 'Yes', 'No' ], sel: 1 },
        { t: 'button', label: 'Check', style: 'primary', open: 'fold:close' }
      ]
    },
    {
      t: 'card',
      title: 'Do you need a TAN?',
      text: 'If your company pays salaries, or pays contractors or rent where tax has to be taken off first (TDS), it needs a TAN. Once you have one, your TDS dates appear here.'
    },
    { t: 'text', text: 'Get a TAN', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'On the TIN portal, fill in Form 49B for a new TAN.' },
        { title: 'Have the company PAN ready: the form asks for it.' },
        { title: 'Pay the small fee and send the signed acknowledgement. It usually takes about a week.' }
      ]
    },
    {
      t: 'button',
      label: 'Apply for a TAN',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens the TIN portal in the browser'
    },
    { t: 'text', text: 'Got your TAN letter? Upload it and I\'ll read it.' },
    {
      t: 'buttons',
      items: [
        { label: 'Upload your TAN letter', style: 'primary', icon: 'file-up', open: 'toast:Reading…' },
        { label: 'Take a photo', style: 'secondary', icon: 'camera', open: 'sheet:companyTaxIndiaTanPhotoStart' }
      ]
    },
    { t: 'section', title: 'How you file' },
    { t: 'text', text: 'How often you file GST' },
    {
      t: 'segmented',
      items: [ 'Every month', 'Every quarter (QRMP)' ],
      sel: 0,
      bodies: [
        [ { t: 'text', text: 'Your GST returns are due every month: GSTR-1 by the 11th and GSTR-3B by the 20th.' } ],
        [ { t: 'text', text: 'Open to turnover up to ₹5 crore: returns each quarter, with any tax paid monthly.' } ]
      ]
    },
    { t: 'text', text: 'Last year\'s turnover' },
    { t: 'text', text: 'Above ₹2 crore you owe the yearly GST return (GSTR-9).', muted: true },
    { t: 'segmented', items: [ 'Up to ₹2 crore', '₹2 crore to ₹5 crore', 'Over ₹5 crore' ], sel: 0 },
    { t: 'text', text: 'Checked 5 Nov 2026', muted: true },
    { t: 'text', text: 'For anything unusual, check with a chartered accountant before you file.', muted: true }
  ]
});

BB.sheet('companyTaxIndiaBefore', {
  title: 'Before you start',
  body: [
    { t: 'text', text: 'Before you register for GST or file tax, add these to your Company details:' },
    { t: 'rows', items: [ { icon: 'circle', title: 'bank account and IFSC' } ] }
  ],
  actions: [ { label: 'Complete Company details', style: 'primary', open: 'close+screen:companyRecord' } ]
});

BB.sheet('companyTaxIndiaWalk', {
  title: 'Register for GST: the steps',
  full: true,
  body: [
    { t: 'section', title: 'Your details, ready to copy' },
    { t: 'text', text: 'Legal name', muted: true },
    { t: 'text', text: 'Bright Bakes Pvt Ltd' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Company PAN', muted: true },
    { t: 'text', text: 'AABCB1234C' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'CIN', muted: true },
    { t: 'text', text: 'U15490MH2025PTC412345' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Date of incorporation', muted: true },
    { t: 'text', text: '3 March 2025' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Registered address', muted: true },
    { t: 'text', text: '12 Hill Road, Bandra West, Mumbai 400050' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'State', muted: true },
    { t: 'text', text: 'Maharashtra' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Director', muted: true },
    { t: 'text', text: 'Rajesh Kumar' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'HSN or SAC codes, from your invoices', muted: true },
    { t: 'text', text: 'Afternoon tea cakes', muted: true },
    { t: 'text', text: '1905' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'card',
      title: 'Get these together',
      text: 'Nothing to press yet. Scan each one as a PDF or a JPEG: the portal takes files up to 1 MB, and the photo up to 100 KB.'
    },
    { t: 'text', text: 'Have ready', muted: true },
    {
      t: 'rows',
      items: [
        { icon: 'circle', title: 'The company PAN' },
        { icon: 'circle', title: 'The certificate of incorporation' },
        { icon: 'circle', title: 'The MOA and AOA' },
        { icon: 'circle', title: 'A director\'s PAN, Aadhaar and photo' },
        {
          icon: 'circle',
          title: 'Proof of the principal place of business, such as an electricity bill or rent agreement'
        },
        { icon: 'circle', title: 'A bank statement or a cancelled cheque for the company\'s account' }
      ]
    },
    {
      t: 'card',
      title: 'Part A: get your TRN',
      text: 'On gst.gov.in, go to Services, then Registration, then New Registration. Choose Taxpayer, your state, and type the company\'s legal name and PAN, and the director\'s email and mobile. Enter the codes sent to both. You get a Temporary Reference Number (TRN).'
    },
    { t: 'text', text: 'Have ready', muted: true },
    {
      t: 'rows',
      items: [
        { icon: 'circle', title: 'The company PAN' },
        { icon: 'circle', title: 'The director\'s email and mobile' }
      ]
    },
    {
      t: 'card',
      title: 'Part B: fill in GST REG-01',
      text: 'On the same page choose Temporary Reference Number (TRN), enter it and the code sent to the mobile, and fill in each tab: business details, promoters (your directors), the authorised signatory, the principal place of business, the bank account, and the goods and services you sell. Copy each value from above.'
    },
    { t: 'text', text: 'Have ready', muted: true },
    {
      t: 'rows',
      items: [
        { icon: 'circle', title: 'The scans from step 1' },
        { icon: 'circle', title: 'The HSN or SAC codes for what you sell' }
      ]
    },
    {
      t: 'card',
      title: 'Verify and submit',
      text: 'On the Verification tab, tick the declaration and choose the authorised signatory. A company signs with a director\'s digital signature (DSC). If you chose Aadhaar authentication, a code comes to the director\'s Aadhaar-linked mobile first.'
    },
    { t: 'text', text: 'Have ready', muted: true },
    { t: 'rows', items: [ { icon: 'circle', title: 'A director\'s DSC, plugged in' } ] },
    {
      t: 'card',
      title: 'Get your ARN',
      text: 'Once it is submitted, the portal shows your Application Reference Number (ARN) and emails it to you. Tell me it on this page and I\'ll keep track of the application.'
    },
    {
      t: 'card',
      title: 'Wait for approval, then upload REG-06',
      text: 'GST officers usually decide within 7 working days, or up to 30 if they visit. Once approved, download your certificate (REG-06) from Services, User Services, View or Download Certificates, and upload it on this page.'
    },
    {
      t: 'button',
      label: 'Open the GST portal',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens the GST portal in the browser'
    }
  ]
});

BB.sheet('companyTaxIndiaCertPhoto', {
  title: 'Photograph your Upload your GST certificate (REG-06)',
  text: 'A flat, well-lit photo of the whole page. I shrink it before it is sent, so a big photo is fine.',
  body: [
    { t: 'button', label: 'Take a photo', style: 'primary', icon: 'camera', open: 'close+toast:Reading…' },
    {
      t: 'button',
      label: 'Choose an existing photo',
      style: 'secondary',
      icon: 'images',
      open: 'close+toast:Reading…'
    }
  ]
});

BB.sheet('companyTaxIndiaTanPhoto', {
  title: 'Photograph your Upload your TAN letter',
  text: 'A flat, well-lit photo of the whole page. I shrink it before it is sent, so a big photo is fine.',
  body: [
    { t: 'button', label: 'Take a photo', style: 'primary', icon: 'camera', open: 'close+toast:Reading…' },
    {
      t: 'button',
      label: 'Choose an existing photo',
      style: 'secondary',
      icon: 'images',
      open: 'close+toast:Reading…'
    }
  ]
});

BB.sheet('companyTaxIndiaTanPhotoStart', {
  title: 'Photograph your Upload your TAN letter',
  text: 'A flat, well-lit photo of the whole page. I shrink it before it is sent, so a big photo is fine.',
  body: [
    { t: 'button', label: 'Take a photo', style: 'primary', icon: 'camera', open: 'close+toast:Reading…' },
    {
      t: 'button',
      label: 'Choose an existing photo',
      style: 'secondary',
      icon: 'images',
      open: 'close+toast:Reading…'
    }
  ]
});

BB.screen('companyTaxRegister', {
  title: 'Registering for tax',
  hub: 'Tax',
  body: [
    {
      t: 'note',
      tone: 'brand',
      icon: 'info',
      text: 'Here\'s how we\'ll do this together: I get every answer ready for you to copy across, you do it on the government site, and I check the number when you\'re back.'
    },
    { t: 'section', title: 'Registering for VAT' },
    { t: 'progress', label: '1 of 5 done', value: 0.2 },
    { t: 'section', title: 'Get ready' },
    { t: 'text', text: 'Work out if it is time, and get your details together.', muted: true },
    {
      t: 'steps',
      items: [
        { title: 'First, check it is time', sub: 'Done', done: true, open: 'sheet:companyTaxRegisterStep' },
        {
          title: 'Get your details together',
          sub: 'Do this next · A few minutes',
          open: 'sheet:companyTaxRegisterStep'
        }
      ]
    },
    { t: 'section', title: 'Register, then tell me the number' },
    { t: 'text', text: 'The part that happens on the tax authority website.', muted: true },
    {
      t: 'steps',
      items: [
        {
          title: 'Fill in the VAT registration',
          sub: 'Comes later · About 20 minutes',
          open: 'sheet:companyTaxRegisterStep'
        },
        { title: 'Send me your VAT number', sub: 'Comes later · A minute', open: 'sheet:companyTaxRegisterNumber' },
        {
          title: 'Set up your first VAT Return',
          sub: 'Comes later · A few minutes',
          open: 'sheet:companyTaxRegisterQuarters'
        }
      ]
    },
    { t: 'text', text: 'Work through them in your own time. I keep your place.' }
  ]
});

BB.sheet('companyTaxRegisterStep', {
  title: 'Get your details together',
  text: 'The form asks for a handful of facts about the company and its money, and it is quicker with them to hand.',
  body: [ { t: 'kv', items: [ [ 'Status', 'Do this next' ], [ 'How long', 'A few minutes' ] ] } ],
  actions: [
    { label: 'I have done this', style: 'primary', icon: 'check', open: 'close' },
    { label: 'Hide this step', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('companyTaxRegisterNumber', {
  title: 'Send me your VAT number',
  text: 'HMRC sends a 9-digit VAT number, usually within about 30 working days. Give it to me and I will keep it on your record and put it on your invoices.',
  body: [ { t: 'field', label: 'VAT number', value: '', placeholder: 'GB123456789' } ],
  actions: [ { label: 'Save it', style: 'primary', open: 'close' } ]
});

BB.sheet('companyTaxRegisterQuarters', {
  title: 'Your VAT quarters end in',
  body: [
    {
      t: 'rows',
      items: [
        { title: 'January, April, July and October' },
        { title: 'February, May, August and November' },
        { title: 'March, June, September and December' },
        { title: 'I will check and come back', icon: 'check' }
      ]
    },
    {
      t: 'text',
      text: 'It is on your VAT account at HMRC. Once you pick it, I will put each VAT Return date on your reminders.',
      muted: true
    }
  ]
});

BB.screen('companyHmrc', {
  title: 'HMRC',
  hub: 'Company Hub',
  body: [
    {
      t: 'intro',
      text: 'What your company files with HMRC and Companies House, and when. I work out each date from the day you registered and remind you six weeks ahead. You file each one yourself: I show you how, and I do not send anything to HMRC or Companies House.'
    },
    {
      t: 'card',
      icon: 'circle-alert',
      tone: 'warning',
      text: '1 filing needs you now: due within six weeks, or already past.',
      open: 'screen:companyHmrcCtPay'
    },
    {
      t: 'rows',
      items: [
        {
          icon: 'landmark',
          title: 'Corporation Tax payment',
          sub: 'HMRC · 1 Jan 2027',
          badge: { label: 'Due soon', tone: 'warning' },
          chevron: true,
          open: 'screen:companyHmrcCtPay'
        },
        {
          icon: 'building',
          title: 'Confirmation statement',
          sub: 'Companies House · 16 Mar 2027',
          badge: { label: 'Coming up', tone: 'neutral' },
          chevron: true,
          open: 'screen:companyHmrcCs'
        },
        {
          icon: 'landmark',
          title: 'Company Tax Return (CT600)',
          sub: 'HMRC · 31 Mar 2027',
          badge: { label: 'Coming up', tone: 'neutral' },
          chevron: true,
          open: 'screen:companyHmrcCtReturn'
        },
        {
          icon: 'building',
          title: 'Annual accounts',
          sub: 'Companies House · 31 Dec 2027',
          badge: { label: 'Coming up', tone: 'neutral' },
          chevron: true,
          open: 'screen:companyHmrcAccounts'
        },
        { icon: 'receipt', title: 'Do you need to register for VAT?', chevron: true, open: 'sheet:companyHmrcVat' }
      ]
    },
    { t: 'text', text: 'Checked 4 Nov 2026', muted: true }
  ]
});

BB.sheet('companyHmrcVat', {
  title: 'Do you need to register for VAT?',
  body: [
    {
      t: 'text',
      text: 'You must register if your taxable turnover for the last 12 months goes over £90,000, within 30 days of the end of the month you cross it. You must also register if you expect to go over it in the next 30 days alone. You can register sooner if you want to.'
    },
    {
      t: 'button',
      label: 'When to register for VAT',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    },
    {
      t: 'text',
      text: 'Once you are registered, tell me your VAT number and your VAT quarter months on your Company page, and your VAT Return dates appear here with the others.'
    },
    { t: 'button', label: 'Open your Company page', style: 'link', open: 'close+screen:companyRecord' }
  ]
});

BB.screen('companyHmrcCtPay', {
  title: 'Corporation Tax payment',
  hub: 'HMRC',
  body: [
    {
      t: 'intro',
      text: 'The tax on your company\'s profit for an accounting period, paid 9 months and 1 day after the period ends.'
    },
    { t: 'text', text: 'Filed with HMRC', muted: true },
    {
      t: 'card',
      title: 'Corporation Tax payment: 1 Jan 2027',
      badge: { label: 'Due soon', tone: 'warning' },
      buttons: [
        { label: 'I have filed this', icon: 'check', flip: { label: 'Not filed yet', style: 'quiet', icon: 'undo' } }
      ]
    },
    {
      t: 'button',
      label: 'I\'ll do it myself',
      style: 'primary',
      icon: 'arrow-right',
      open: 'sheet:companyHmrcWalkCtPay'
    },
    { t: 'section', title: 'How to file it' },
    {
      t: 'card',
      text: '1. Work out what you owe. Your accountant does this with your Company Tax Return.\n2. Pay HMRC so the money has arrived by the date. Allow time for it to clear.\n3. If you owe nothing, HMRC still needs to hear that by the same date.\n\nHave ready\n•  The amount from your tax calculation\n•  Your Corporation Tax payment reference, from HMRC',
      buttons: [
        {
          label: 'Pay Corporation Tax',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    { t: 'section', title: 'After that' },
    {
      t: 'card',
      title: 'Corporation Tax payment: 1 Jan 2028',
      badge: { label: 'Coming up', tone: 'neutral' },
      buttons: [
        { label: 'I have filed this', icon: 'check', flip: { label: 'Not filed yet', style: 'quiet', icon: 'undo' } }
      ]
    }
  ]
});

BB.screen('companyHmrcCs', {
  title: 'Confirmation statement',
  hub: 'HMRC',
  body: [
    { t: 'intro', text: 'A yearly check that the details Companies House holds for your company are right.' },
    { t: 'text', text: 'Filed with Companies House', muted: true },
    {
      t: 'card',
      title: 'Confirmation statement: 16 Mar 2027',
      badge: { label: 'Coming up', tone: 'neutral' },
      buttons: [
        { label: 'I have filed this', icon: 'check', flip: { label: 'Not filed yet', style: 'quiet', icon: 'undo' } }
      ]
    },
    {
      t: 'button',
      label: 'I\'ll do it myself',
      style: 'primary',
      icon: 'arrow-right',
      open: 'sheet:companyHmrcWalkCs'
    },
    { t: 'section', title: 'How to file it' },
    {
      t: 'card',
      text: '1. Look at what Companies House holds: your directors, your registered office, who owns the shares and your business activity.\n2. Change anything that is out of date.\n3. File the confirmation statement online and pay the fee. It is due within 14 days of the end of the review period.\n\nHave ready\n•  Your company number\n•  Your company authentication code\n•  A list of who owns shares, and how many',
      buttons: [
        {
          label: 'File your confirmation statement',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    { t: 'section', title: 'After that' },
    {
      t: 'card',
      title: 'Confirmation statement: 16 Mar 2026',
      badge: { label: 'Filed', tone: 'success' },
      buttons: [
        {
          label: 'I have filed this',
          icon: 'check',
          on: true,
          flip: { label: 'Not filed yet', style: 'quiet', icon: 'undo' }
        }
      ]
    }
  ]
});

BB.screen('companyHmrcCtReturn', {
  title: 'Company Tax Return (CT600)',
  hub: 'HMRC',
  body: [
    {
      t: 'intro',
      text: 'The return that tells HMRC your company\'s profit for an accounting period, filed 12 months after the period ends.'
    },
    { t: 'text', text: 'Filed with HMRC', muted: true },
    {
      t: 'card',
      title: 'Company Tax Return (CT600): 31 Mar 2027',
      badge: { label: 'Coming up', tone: 'neutral' },
      buttons: [
        { label: 'I have filed this', icon: 'check', flip: { label: 'Not filed yet', style: 'quiet', icon: 'undo' } }
      ]
    },
    {
      t: 'button',
      label: 'I\'ll do it myself',
      style: 'primary',
      icon: 'arrow-right',
      open: 'sheet:companyHmrcWalkCtReturn'
    },
    { t: 'section', title: 'How to file it' },
    {
      t: 'card',
      text: '1. Get your accounts and your tax calculation ready for the period.\n2. File the Company Tax Return online. Your accountant or your software can do it.\n3. Keep what HMRC sends back as proof it was filed.\n\nHave ready\n•  Your accounts for the period\n•  Your Corporation Tax calculation\n•  Your Unique Taxpayer Reference (UTR), from HMRC',
      buttons: [
        {
          label: 'Company Tax Returns',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    }
  ]
});

BB.screen('companyHmrcAccounts', {
  title: 'Annual accounts',
  hub: 'HMRC',
  body: [
    {
      t: 'intro',
      text: 'Your company\'s accounts for the year, filed for the public record. The first set is due 21 months after you registered; after that, 9 months after each year end.'
    },
    { t: 'text', text: 'Filed with Companies House', muted: true },
    {
      t: 'card',
      title: 'Annual accounts: 31 Dec 2027',
      badge: { label: 'Coming up', tone: 'neutral' },
      buttons: [
        { label: 'I have filed this', icon: 'check', flip: { label: 'Not filed yet', style: 'quiet', icon: 'undo' } }
      ]
    },
    {
      t: 'button',
      label: 'I\'ll do it myself',
      style: 'primary',
      icon: 'arrow-right',
      open: 'sheet:companyHmrcWalkAccounts'
    },
    { t: 'section', title: 'How to file it' },
    {
      t: 'card',
      text: '1. Close the year: your sales, costs and bank balance up to your year end.\n2. Have the accounts prepared. Most companies use an accountant or accounting software.\n3. File them with Companies House by the date. Late accounts get an automatic fine, so start well before.\n\nHave ready\n•  Your records for the whole year\n•  Your bank statements\n•  Your company authentication code',
      buttons: [
        {
          label: 'Prepare and file your accounts',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    { t: 'section', title: 'After that' },
    {
      t: 'card',
      title: 'Annual accounts: 3 Dec 2026',
      badge: { label: 'Filed', tone: 'success' },
      buttons: [
        {
          label: 'I have filed this',
          icon: 'check',
          on: true,
          flip: { label: 'Not filed yet', style: 'quiet', icon: 'undo' }
        }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtPay', {
  title: 'Corporation Tax payment',
  full: true,
  body: [
    { t: 'text', text: 'Step 1 of 4', muted: true },
    {
      t: 'intro',
      title: 'Know what you owe',
      text: 'Your accountant works out your Corporation Tax for the period when they prepare your Company Tax Return. Ask them for the amount, and for the date it is due.\n\nIf you owe nothing, HMRC still needs to be told by the same date.'
    },
    { t: 'text', text: 'Company name', muted: true },
    { t: 'text', text: 'Bright Bakes Ltd' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Due by', muted: true },
    { t: 'text', text: '1 January 2027' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'buttons',
      items: [
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCtPay2' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtPay2', {
  title: 'Corporation Tax payment',
  full: true,
  body: [
    { t: 'text', text: 'Step 2 of 4', muted: true },
    {
      t: 'intro',
      title: 'Find your payment reference',
      text: 'HMRC gives your company a payment reference for Corporation Tax. It is in the letters HMRC sent when the company was set up with them, and in your business tax account. BossBuddy does not hold it.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCtPay' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCtPay3' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtPay3', {
  title: 'Corporation Tax payment',
  full: true,
  body: [
    { t: 'text', text: 'Step 3 of 4', muted: true },
    {
      t: 'intro',
      title: 'Choose how to pay',
      text: 'The official page lists the ways to pay Corporation Tax. Allow time: the money has to have reached HMRC by the date, not just have been sent.'
    },
    {
      t: 'button',
      label: 'Pay Corporation Tax',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCtPay2' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCtPay4' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtPay4', {
  title: 'Corporation Tax payment',
  full: true,
  body: [
    { t: 'text', text: 'Step 4 of 4', muted: true },
    {
      t: 'intro',
      title: 'Pay, and keep the proof',
      text: 'Pay the amount with your payment reference, and keep the receipt or confirmation with your company\'s records.'
    },
    {
      t: 'card',
      text: 'You file this yourself on the official site: CAI does not send anything to HMRC. When you have, say so below and I will stop reminding you about this date.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCtPay3' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Not yet', style: 'secondary', open: 'close' },
        { label: 'I have filed this', style: 'primary', icon: 'check', open: 'close' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCs', {
  title: 'Confirmation statement',
  full: true,
  body: [
    { t: 'text', text: 'Step 1 of 5', muted: true },
    {
      t: 'intro',
      title: 'Get ready',
      text: 'You need your company number and your company authentication code. If you cannot find the code, Companies House can send you a new one.\n\nThis takes about 15 minutes if nothing has changed.'
    },
    { t: 'text', text: 'Company name', muted: true },
    { t: 'text', text: 'Bright Bakes Ltd' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Company number', muted: true },
    { t: 'text', text: '15234987' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Due by', muted: true },
    { t: 'text', text: '16 March 2027' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'buttons',
      items: [
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCs2' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCs2', {
  title: 'Confirmation statement',
  full: true,
  body: [
    { t: 'text', text: 'Step 2 of 5', muted: true },
    {
      t: 'intro',
      title: 'Open Companies House and sign in',
      text: 'Open the Companies House service below and sign in with your company number and authentication code. CAI cannot do this part for you, and nothing is sent until you press the final button there.'
    },
    {
      t: 'button',
      label: 'File your confirmation statement',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCs' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCs3' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCs3', {
  title: 'Confirmation statement',
  full: true,
  body: [
    { t: 'text', text: 'Step 3 of 5', muted: true },
    {
      t: 'intro',
      title: 'Check what Companies House holds',
      text: 'Companies House asks you to confirm that its record of your company is right. Go through each section it shows you, and compare it with these details.\n\nThe questions can change, so follow what its screens ask.'
    },
    { t: 'text', text: 'Registered office, as I have it', muted: true },
    { t: 'text', text: '14 Market Row, London SE15 4AB' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'It has to match what Companies House shows.', muted: true },
    { t: 'text', text: 'Directors, as I have them', muted: true },
    { t: 'text', text: 'Rajesh Kumar, Asha Shah' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Check each against Companies House.', muted: true },
    { t: 'text', text: 'Shareholders, as I have them', muted: true },
    { t: 'text', text: 'Rajesh Kumar: 60 shares\nAsha Shah: 40 shares' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Check these against your share records.', muted: true },
    { t: 'text', text: 'SIC codes, as I have them', muted: true },
    { t: 'text', text: '10710' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCs2' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCs4' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCs4', {
  title: 'Confirmation statement',
  full: true,
  body: [
    { t: 'text', text: 'Step 4 of 5', muted: true },
    {
      t: 'intro',
      title: 'Change anything that is out of date',
      text: 'If something is wrong, for example a director who has left or a changed address, Companies House shows you how to put it right before you finish. Do not confirm details you know are wrong.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCs3' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCs5' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCs5', {
  title: 'Confirmation statement',
  full: true,
  body: [
    { t: 'text', text: 'Step 5 of 5', muted: true },
    {
      t: 'intro',
      title: 'Pay and file',
      text: 'Companies House asks for the fee, which is £50 online. Then it files. The statement is due within 14 days of the end of your review period.\n\nKeep the confirmation Companies House gives you.'
    },
    { t: 'text', text: 'Due by', muted: true },
    { t: 'text', text: '16 March 2027' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'card',
      text: 'You file this yourself on the official site: CAI does not send anything to Companies House. When you have, say so below and I will stop reminding you about this date.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCs4' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Not yet', style: 'secondary', open: 'close' },
        { label: 'I have filed this', style: 'primary', icon: 'check', open: 'close' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtReturn', {
  title: 'Company Tax Return (CT600)',
  full: true,
  body: [
    { t: 'text', text: 'Step 1 of 4', muted: true },
    {
      t: 'intro',
      title: 'Gather what it needs',
      text: 'The Company Tax Return needs your accounts for the period and your Corporation Tax calculation, and your company\'s Unique Taxpayer Reference (UTR) from HMRC. BossBuddy does not hold the UTR: it is on HMRC\'s letters to your company.'
    },
    { t: 'text', text: 'Company name', muted: true },
    { t: 'text', text: 'Bright Bakes Ltd' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Due by', muted: true },
    { t: 'text', text: '31 March 2027' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'buttons',
      items: [
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCtReturn2' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtReturn2', {
  title: 'Company Tax Return (CT600)',
  full: true,
  body: [
    { t: 'text', text: 'Step 2 of 4', muted: true },
    {
      t: 'intro',
      title: 'Decide who files it',
      text: 'Most companies have their accountant file it with the accounts, or use software that files it. Your accounts and calculation go with the return in the format HMRC requires, which an accountant or filing software handles.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCtReturn' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCtReturn3' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtReturn3', {
  title: 'Company Tax Return (CT600)',
  full: true,
  body: [
    { t: 'text', text: 'Step 3 of 4', muted: true },
    {
      t: 'intro',
      title: 'File it with HMRC',
      text: 'The return is filed online with HMRC. Open the official page below for how to file a Company Tax Return, and follow its screens.'
    },
    {
      t: 'button',
      label: 'Company Tax Returns',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCtReturn2' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkCtReturn4' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkCtReturn4', {
  title: 'Company Tax Return (CT600)',
  full: true,
  body: [
    { t: 'text', text: 'Step 4 of 4', muted: true },
    {
      t: 'intro',
      title: 'Keep what HMRC sends back',
      text: 'Keep the confirmation from HMRC as proof it was filed. If a period is long, such as a first set of accounts, HMRC treats it as two periods, and each has its own return.'
    },
    {
      t: 'card',
      text: 'You file this yourself on the official site: CAI does not send anything to HMRC. When you have, say so below and I will stop reminding you about this date.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkCtReturn3' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Not yet', style: 'secondary', open: 'close' },
        { label: 'I have filed this', style: 'primary', icon: 'check', open: 'close' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkAccounts', {
  title: 'Annual accounts',
  full: true,
  body: [
    { t: 'text', text: 'Step 1 of 4', muted: true },
    {
      t: 'intro',
      title: 'Close the year',
      text: 'Your accounts cover your company\'s financial year, from your sales and costs to your bank balance on the last day. Make sure your records are complete up to that day.'
    },
    { t: 'text', text: 'Registered on', muted: true },
    { t: 'text', text: '3 March 2025' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Due by', muted: true },
    { t: 'text', text: '31 December 2027' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'buttons',
      items: [
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkAccounts2' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkAccounts2', {
  title: 'Annual accounts',
  full: true,
  body: [
    { t: 'text', text: 'Step 2 of 4', muted: true },
    {
      t: 'intro',
      title: 'Get the accounts prepared',
      text: 'Most companies have an accountant prepare them, or use accounting software that does. Give them your records, your bank statements and your company details.\n\nStart well before the date: late accounts get an automatic fine.'
    },
    { t: 'text', text: 'Company name', muted: true },
    { t: 'text', text: 'Bright Bakes Ltd' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Company number', muted: true },
    { t: 'text', text: '15234987' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkAccounts' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkAccounts3' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkAccounts3', {
  title: 'Annual accounts',
  full: true,
  body: [
    { t: 'text', text: 'Step 3 of 4', muted: true },
    {
      t: 'intro',
      title: 'File them with Companies House',
      text: 'Accounts are filed with Companies House online, by your accountant or with software, using your company number and authentication code. Open the official page below for the ways to file.'
    },
    {
      t: 'button',
      label: 'Prepare and file your accounts',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkAccounts2' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' },
        { label: 'Next', style: 'primary', icon: 'arrow-right', open: 'close+sheet:companyHmrcWalkAccounts4' }
      ]
    }
  ]
});

BB.sheet('companyHmrcWalkAccounts4', {
  title: 'Annual accounts',
  full: true,
  body: [
    { t: 'text', text: 'Step 4 of 4', muted: true },
    {
      t: 'intro',
      title: 'Remember HMRC is separate',
      text: 'Filing your accounts with Companies House does not file your Company Tax Return, and it does not pay your Corporation Tax. Those go to HMRC and have their own dates, which are on this page.'
    },
    {
      t: 'card',
      text: 'You file this yourself on the official site: CAI does not send anything to Companies House. When you have, say so below and I will stop reminding you about this date.'
    },
    {
      t: 'buttons',
      items: [
        { label: 'Back', style: 'quiet', icon: 'arrow-left', open: 'close+sheet:companyHmrcWalkAccounts3' },
        { label: 'Ask CAI about this step', style: 'quiet', icon: 'message-circle', open: 'close+chat' }
      ]
    },
    {
      t: 'buttons',
      items: [
        { label: 'Not yet', style: 'secondary', open: 'close' },
        { label: 'I have filed this', style: 'primary', icon: 'check', open: 'close' }
      ]
    }
  ]
});

BB.screen('legalStructure', {
  title: 'Business structure',
  hub: 'Legal Hub',
  body: [
    {
      t: 'intro',
      text: 'A UK business is usually a sole trader, a limited company or a limited liability partnership. This is what each one means, set side by side from the official pages, then a short guide to help you choose.'
    },
    {
      t: 'card',
      icon: 'scale',
      tone: 'brand',
      title: 'Choose your business structure',
      text: 'Two quick questions, then a steer on sole trader, limited company or LLP, and what to do next. About a minute.',
      badge: { label: '2 questions', tone: 'neutral' }
    },
    { t: 'text', text: 'This is a guide. CAI does not do these steps for you.', muted: true },
    { t: 'section', title: 'The three side by side' },
    {
      t: 'fold',
      title: 'Sole trader',
      group: 'structure',
      body: [
        { t: 'text', text: 'You, running your own business as yourself.', muted: true },
        { t: 'text', text: 'What it is', muted: true },
        {
          t: 'text',
          text: 'A self-employed person running their own business. GOV.UK calls it the simplest business structure to set up and keep records for. You make the decisions and keep the profits after tax.'
        },
        { t: 'text', text: 'Who is responsible for the debts', muted: true },
        { t: 'text', text: 'You are personally responsible for all of the debts of the business.' },
        { t: 'text', text: 'Setting it up', muted: true },
        {
          t: 'text',
          text: 'You can start trading straight away without registering. You must register for Self Assessment if you earn more than £1,000 in a tax year.'
        },
        { t: 'text', text: 'How it is taxed', muted: true },
        {
          t: 'text',
          text: 'You may pay Income Tax on your profits, and National Insurance. You do not pay Corporation Tax. You may need to register for VAT if you meet the requirements.'
        },
        { t: 'text', text: 'What you file', muted: true },
        { t: 'text', text: 'A Self Assessment tax return, and you keep records of what you earn and spend.' },
        { t: 'text', text: 'People you need', muted: true },
        { t: 'text', text: 'Just you.' },
        {
          t: 'button',
          label: 'Become a sole trader',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    {
      t: 'fold',
      title: 'Limited company',
      group: 'structure',
      body: [
        { t: 'text', text: 'A company that is legally its own person, with you as director.', muted: true },
        { t: 'text', text: 'What it is', muted: true },
        {
          t: 'text',
          text: 'A company that is legally separate from the people who own it and is run by one or more directors.'
        },
        { t: 'text', text: 'Who is responsible for the debts', muted: true },
        {
          t: 'text',
          text: 'The owners are responsible for the company\'s debts only up to the value of their investment.'
        },
        { t: 'text', text: 'Setting it up', muted: true },
        {
          t: 'text',
          text: 'You must register it with Companies House before you start trading. It costs £100 to register online. You also identify who has significant control, anyone with more than 25% of the shares or votes.'
        },
        { t: 'text', text: 'How it is taxed', muted: true },
        {
          t: 'text',
          text: 'The company pays Corporation Tax on its profits. Directors may pay Income Tax and National Insurance, depending on how they take money out, such as salary or dividends.'
        },
        { t: 'text', text: 'What you file', muted: true },
        {
          t: 'text',
          text: 'A confirmation statement to Companies House, the company\'s accounts, and a company tax return. You also keep company and accounting records.'
        },
        { t: 'text', text: 'People you need', muted: true },
        { t: 'text', text: 'At least one director, and at least one shareholder. They can be the same person.' },
        {
          t: 'button',
          label: 'Set up a private limited company',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    {
      t: 'fold',
      title: 'Limited liability partnership (LLP)',
      group: 'structure',
      body: [
        { t: 'text', text: 'Two or more people, with the debts kept apart from them.', muted: true },
        { t: 'text', text: 'What it is', muted: true },
        { t: 'text', text: 'A business with two or more members. Members can be people or companies.' },
        { t: 'text', text: 'Who is responsible for the debts', muted: true },
        { t: 'text', text: 'Members are not personally liable for the business\'s unpaid debts.' },
        { t: 'text', text: 'Setting it up', muted: true },
        {
          t: 'text',
          text: 'You register it with Companies House, with a UK registered office address and an LLP agreement between the members. Online registration through commercial software costs £100.'
        },
        { t: 'text', text: 'How it is taxed', muted: true },
        {
          t: 'text',
          text: 'Each member is taxed on their share of the profits, like an ordinary partnership, and must register for Self Assessment. The designated members also register the LLP.'
        },
        { t: 'text', text: 'What you file', muted: true },
        {
          t: 'text',
          text: 'The designated members send annual accounts and a confirmation statement to Companies House, keep accounting records, and report any changes.'
        },
        { t: 'text', text: 'People you need', muted: true },
        { t: 'text', text: 'At least two designated members at all times, and any number of ordinary members.' },
        {
          t: 'button',
          label: 'Set up and run an LLP',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    {
      t: 'text',
      text: 'A business partnership is a fourth way, where you and your partners personally share responsibility. How much tax you pay depends on the structure and on how you take money out, so ask an accountant before you decide.'
    },
    {
      t: 'button',
      label: 'Set up a business partnership',
      style: 'link',
      icon: 'arrow-up-right',
      open: 'toast:Opens GOV.UK in the browser'
    },
    { t: 'text', text: 'Checked 19 Nov 2026', muted: true }
  ],
  footer: [ { label: 'Start the guide', style: 'primary', open: 'screen:legalStructureGuide1' } ]
});

BB.screen('legalStructureGuide1', {
  title: 'Business structure',
  body: [
    { t: 'text', text: 'Question 1 of 2', muted: true },
    {
      t: 'intro',
      title: 'Who will own the business?',
      text: 'An LLP needs at least two members, so it is not an option for one person.'
    },
    {
      t: 'rows',
      items: [ { icon: 'circle', title: 'Just me' }, { icon: 'circle-dot', title: 'Me and at least one other person' } ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'Next', style: 'primary', open: 'screen:legalStructureGuide2' }
  ]
});

BB.screen('legalStructureGuide2', {
  title: 'Business structure',
  body: [
    { t: 'text', text: 'Question 2 of 2', muted: true },
    {
      t: 'intro',
      title: 'Do you want the business\'s debts kept separate from you personally?',
      text: 'A sole trader is personally responsible for the business\'s debts. A limited company or an LLP is not.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: 'Yes, keep them apart' },
        { icon: 'circle', title: 'No, that does not matter to me' },
        { icon: 'circle', title: 'I am not sure' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'See my steps', style: 'primary', open: 'screen:legalStructurePlan' }
  ]
});

BB.screen('legalStructurePlan', {
  title: 'Business structure',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Looks good' },
    {
      t: 'intro',
      title: 'A limited company or an LLP keeps debts apart from you',
      text: 'With others, both give the owners limited liability. The difference is how the owners are taxed and how the business is run, so read both and ask an accountant.'
    },
    {
      t: 'text',
      text: 'In an LLP each member is taxed on their share of the profits, like a partnership. A limited company pays Corporation Tax itself.'
    },
    { t: 'section', title: 'Your steps' },
    { t: 'text', text: '0 of 4 done', muted: true },
    {
      t: 'card',
      title: 'Step 1 · If you choose a limited company: register it before you trade',
      text: 'A limited company is legally separate from the people who own it and is run by one or more directors. The owners are responsible for its debts only up to the value of their investment. You must register it before you start trading, and you need at least one director and at least one shareholder, who can be the same person.',
      buttons: [ { label: 'Make it official with CAI', style: 'link', open: 'screen:companyRecord' } ]
    },
    {
      t: 'card',
      title: 'Step 2 · If you choose an LLP: you need two designated members and an agreement',
      text: 'An LLP has two or more members, and at least two of them must be designated members at all times. Members are not personally liable for its unpaid debts. You register it with Companies House, with a UK registered office address and an LLP agreement between the members.',
      buttons: [
        {
          label: 'Set up and run an LLP',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 3 · Ask an accountant what each would cost you in tax',
      text: 'How much tax you pay depends on how the business is set up and how you take money out of it. GOV.UK says a limited company\'s directors may pay Income Tax and National Insurance depending on whether they take salary or dividends, and a sole trader pays Income Tax on profits through Self Assessment.'
    },
    {
      t: 'card',
      title: 'Step 4 · Ask CAI if you want to talk it through',
      text: 'This is a guide, not advice. CAI can go through your own situation with you, and an accountant or a solicitor can tell you which suits you best.'
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Start again', style: 'secondary', open: 'screen:legalStructureGuide1' },
    { label: 'Ask CAI about this', style: 'primary', open: 'chat' }
  ]
});

BB.screen('legalPrivacy', {
  title: 'Privacy policy',
  hub: 'Legal Hub',
  body: [
    {
      t: 'intro',
      text: 'If your business keeps people\'s details, it needs a privacy notice that says what you do with them. The ICO has a free tool for small businesses, and this walks you through it.'
    },
    {
      t: 'card',
      icon: 'lock',
      tone: 'brand',
      title: 'Write a privacy policy for your business',
      text: 'One question, then the steps to write a privacy notice that does what the law asks, with the free ICO tool. About two minutes.',
      badge: { label: '1 question', tone: 'neutral' }
    },
    { t: 'text', text: 'This is a guide. CAI does not do these steps for you.', muted: true }
  ],
  footer: [ { label: 'Start the guide', style: 'primary', open: 'screen:legalPrivacyGuide1' } ]
});

BB.screen('legalPrivacyGuide1', {
  title: 'Privacy policy',
  body: [
    { t: 'text', text: 'Question 1 of 1', muted: true },
    {
      t: 'intro',
      title: 'Whose details does your business keep?',
      text: 'The ICO has a separate tool for customers and suppliers and one for staff.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: 'Customers or suppliers' },
        { icon: 'circle', title: 'Staff or volunteers' },
        { icon: 'circle', title: 'Both' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'See my steps', style: 'primary', open: 'screen:legalPrivacyPlan' }
  ]
});

BB.screen('legalPrivacyPlan', {
  title: 'Privacy policy',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Looks good' },
    {
      t: 'intro',
      title: 'You write it once, with a free tool, and keep it up to date',
      text: 'A privacy policy tells people what you do with their details. In the ICO\'s words it is a privacy notice, and the ICO\'s generator does most of the writing. CAI does not write it for you.'
    },
    {
      t: 'text',
      text: 'If your business is not like the sole traders, start-ups, small businesses and charities the tool is designed for, ask a data protection adviser.'
    },
    { t: 'section', title: 'Your steps' },
    { t: 'text', text: '0 of 6 done', muted: true },
    {
      t: 'card',
      title: 'Step 1 · Get these answers ready first',
      text: 'The ICO says a privacy notice needs your contact details, the types of personal data you collect, the source of the data if it did not come from the person, why you hold it and what you do with it, your lawful basis, who you share it with, and how long you keep it before disposing of it securely.\n\nHave ready:\n•  Your business name and how people can contact you\n•  What details you collect, and from whom\n•  Why you collect them and what you do with them\n•  Who else sees them, such as your accountant or a software supplier\n•  How long you keep them',
      buttons: [
        {
          label: 'How to write a privacy notice and what goes in it',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens the ICO in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 2 · Use the ICO\'s free privacy notice generator',
      text: 'The ICO\'s generator is built for sole traders and start-ups, as well as small and medium-sized businesses and charities. It asks you questions and writes a notice for you. The ICO updated it in July 2026.',
      buttons: [
        {
          label: 'Create your own privacy notice',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens the ICO in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 3 · Make one for your customers and suppliers',
      text: 'Use the customers and suppliers version of the generator. It has versions for general business, professional services, education and childcare, health and social care, and charities.'
    },
    {
      t: 'card',
      title: 'Step 4 · Write it so people can understand it',
      text: 'The ICO asks you to explain things in writing that is easy to understand, in simple language. If you use children\'s data, make sure children can understand it too. Cookies and similar tools on a website follow separate rules, which the ICO covers in its own guide.',
      buttons: [
        {
          label: 'Cookies and privacy notices in detail',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens the ICO in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 5 · Put it where people will see it, and keep it up to date',
      text: 'The ICO has a section on where to put your privacy notice. If you start using people\'s details in a new way, update the notice.'
    },
    {
      t: 'card',
      title: 'Step 6 · Check whether you also owe the data protection fee',
      text: 'Most businesses that use personal information must pay an annual fee to the ICO unless they are exempt. It is a separate step.',
      buttons: [
        {
          label: 'Open the data protection fee guide',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'screen:legalIco'
        }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Start again', style: 'secondary', open: 'screen:legalPrivacyGuide1' },
    { label: 'Ask CAI about this', style: 'primary', open: 'chat' }
  ]
});

BB.screen('legalIco', {
  title: 'Data protection fee',
  hub: 'Legal Hub',
  body: [
    {
      t: 'intro',
      text: 'Most businesses that use personal information pay a small yearly fee to the ICO, the UK\'s data protection regulator, unless they are exempt. Here is how to work out yours and pay it.'
    },
    {
      t: 'card',
      icon: 'banknote',
      tone: 'brand',
      title: 'Work out and pay the ICO data protection fee',
      text: 'Two quick questions, then what you pay, how to pay it and when to renew. About a minute.',
      badge: { label: '2 questions', tone: 'neutral' }
    },
    { t: 'text', text: 'This is a guide. CAI does not do these steps for you.', muted: true }
  ],
  footer: [ { label: 'Start the guide', style: 'primary', open: 'screen:legalIcoGuide1' } ]
});

BB.screen('legalIcoGuide1', {
  title: 'Data protection fee',
  body: [
    { t: 'text', text: 'Question 1 of 2', muted: true },
    {
      t: 'intro',
      title: 'Does your business use personal information about people?',
      text: 'That means names, contact details, customer records, staff records and similar. Sole traders count.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: 'Yes' },
        { icon: 'circle', title: 'I am not sure' },
        { icon: 'circle', title: 'No, none at all' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'Next', style: 'primary', open: 'screen:legalIcoGuide2' }
  ]
});

BB.screen('legalIcoGuide2', {
  title: 'Data protection fee',
  body: [
    { t: 'text', text: 'Question 2 of 2', muted: true },
    {
      t: 'intro',
      title: 'Which size is your business?',
      text: 'The fee depends on turnover or the number of staff. Staff means employees, workers, office holders and partners.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: 'Turnover up to £632,000, or 10 staff or fewer' },
        { icon: 'circle', title: 'Turnover up to £36 million, or 250 staff or fewer' },
        { icon: 'circle', title: 'Bigger than that' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'See my steps', style: 'primary', open: 'screen:legalIcoPlan' }
  ]
});

BB.screen('legalIcoPlan', {
  title: 'Data protection fee',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Looks good' },
    {
      t: 'intro',
      title: 'Your fee is probably £52 a year (tier 1)',
      text: 'These are the ICO\'s published fees, and the self assessment confirms which applies to you. Paying by direct debit takes £5 off.'
    },
    { t: 'text', text: 'At your size the ICO fee is £52, or £47 by direct debit.' },
    {
      t: 'text',
      text: 'The three fees are £52, £78 and £3,763. A business that meets neither of the first two pays the third.'
    },
    { t: 'section', title: 'Your steps' },
    { t: 'text', text: '0 of 4 done', muted: true },
    {
      t: 'card',
      title: 'Step 1 · Take the ICO\'s self assessment',
      text: 'It takes about 10 minutes and tells you whether you need to pay the fee and how much. Not all organisations must pay: many can rely on an exemption, and the self assessment checks that for you.',
      buttons: [
        {
          label: 'Data protection fee self assessment',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens the ICO in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 2 · Check your size the ICO\'s way',
      text: 'Count all your employees, workers, office holders and partners, using the average for your financial year. Each part-time person counts as one. Charities and small occupational pension schemes with no exemption pay only the first fee.',
      buttons: [
        {
          label: 'Guide to the data protection fee',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens the ICO in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 3 · Pay it, and keep the confirmation',
      text: 'Pay on the ICO\'s site by card or direct debit. The ICO does not send invoices, because registration is required by law. You usually get a confirmation by email the next working day.\n\nHave ready:\n•  Your business details\n•  A card, or your bank details for a direct debit',
      buttons: [
        {
          label: 'Pay the data protection fee',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens the ICO in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 4 · Set a reminder to renew it every year',
      text: 'The fee is annual. Add a yearly date in Reminders so it does not lapse.',
      buttons: [ { label: 'Open Reminders', style: 'link', icon: 'arrow-up-right', open: 'screen:dates' } ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Start again', style: 'secondary', open: 'screen:legalIcoGuide1' },
    { label: 'Ask CAI about this', style: 'primary', open: 'chat' }
  ]
});

BB.screen('legalLicences', {
  title: 'Licences and permits',
  hub: 'Legal Hub',
  body: [
    {
      t: 'intro',
      text: 'Whether your business needs a licence or a permit depends on what it does and where. This points you to the official page for your trade.'
    },
    {
      t: 'card',
      icon: 'badge-check',
      tone: 'brand',
      title: 'Find the licences and permits your business needs',
      text: 'Two quick questions, then the licences to look into for your trade, with the official page for each. About a minute.',
      badge: { label: '2 questions', tone: 'neutral' }
    },
    { t: 'text', text: 'This is a guide. CAI does not do these steps for you.', muted: true }
  ],
  footer: [ { label: 'Start the guide', style: 'primary', open: 'screen:legalLicencesGuide1' } ]
});

BB.screen('legalLicencesGuide1', {
  title: 'Licences and permits',
  body: [
    { t: 'text', text: 'Question 1 of 2', muted: true },
    {
      t: 'intro',
      title: 'What will the business do?',
      text: 'Whether you need a licence depends on the trade, so there is no single rule for every business.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: 'Make, sell or serve food or drink' },
        { icon: 'circle', title: 'Sell alcohol' },
        { icon: 'circle', title: 'Look after children' },
        { icon: 'circle', title: 'Provide security guarding or door supervision' },
        { icon: 'circle', title: 'Carry, buy, sell or dispose of waste' },
        { icon: 'circle', title: 'Give financial services: loans, insurance, investments' },
        { icon: 'circle', title: 'Something else, or I am not sure' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'Next', style: 'primary', open: 'screen:legalLicencesGuide2' }
  ]
});

BB.screen('legalLicencesGuide2', {
  title: 'Licences and permits',
  body: [
    { t: 'text', text: 'Question 2 of 2', muted: true },
    { t: 'intro', title: 'Where will you operate?', text: 'Licensing is different in each part of the UK.' },
    {
      t: 'rows',
      items: [
        { icon: 'circle-dot', title: 'England' },
        { icon: 'circle', title: 'Wales' },
        { icon: 'circle', title: 'Scotland' },
        { icon: 'circle', title: 'Northern Ireland' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'See my steps', style: 'primary', open: 'screen:legalLicencesPlan' }
  ]
});

BB.screen('legalLicencesPlan', {
  title: 'Licences and permits',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Looks good' },
    {
      t: 'intro',
      title: 'Here are the licences to look into for your trade',
      text: 'Whether you need a licence depends on your trade and where you work. These are the official pages that decide it, and I stay beside you.'
    },
    { t: 'section', title: 'Your steps' },
    { t: 'text', text: '0 of 4 done', muted: true },
    {
      t: 'card',
      title: 'Step 1 · Register your food business with your council',
      text: 'Anyone who handles food, including from home, a van or online, must register with their local authority. Register at least 28 days before you start trading. The official page advises against registering too early.',
      buttons: [
        {
          label: 'Register a food business',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens GOV.UK in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 2 · Search GOV.UK\'s licence finder for anything else',
      text: 'Search by what you will do, such as selling alcohol, and filter by your nation. GOV.UK warns that the list may not include all the licences you need, so treat it as a start.',
      buttons: [
        { label: 'Find a licence', style: 'link', icon: 'arrow-up-right', open: 'toast:Opens GOV.UK in the browser' }
      ]
    },
    {
      t: 'card',
      title: 'Step 3 · Ask your local council',
      text: 'Many licences are issued by local councils, and some rules, such as business rates and what you may do from home or rented premises, are local too. Ask yours before you spend money on premises or stock.'
    },
    {
      t: 'card',
      title: 'Step 4 · Put every renewal date in Reminders',
      text: 'A lapsed licence can stop you trading. When you get one, note when it runs out.',
      buttons: [ { label: 'Open Reminders', style: 'link', icon: 'arrow-up-right', open: 'screen:dates' } ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Start again', style: 'secondary', open: 'screen:legalLicencesGuide1' },
    { label: 'Ask CAI about this', style: 'primary', open: 'chat' }
  ]
});

BB.screen('legalCyber', {
  title: 'Cyber Essentials',
  hub: 'Legal Hub',
  body: [
    {
      t: 'intro',
      text: 'Cyber Essentials is the UK Government\'s recommended minimum standard of cyber security, and some customers ask for it before they will buy. Here is what it takes to get it.'
    },
    {
      t: 'card',
      icon: 'shield-check',
      tone: 'brand',
      title: 'Get Cyber Essentials',
      text: 'Two quick questions, then the steps to get certified, what it costs and what you gain. About a minute.',
      badge: { label: '2 questions', tone: 'neutral' }
    },
    { t: 'text', text: 'This is a guide. CAI does not do these steps for you.', muted: true }
  ],
  footer: [ { label: 'Start the guide', style: 'primary', open: 'screen:legalCyberGuide1' } ]
});

BB.screen('legalCyberGuide1', {
  title: 'Cyber Essentials',
  body: [
    { t: 'text', text: 'Question 1 of 2', muted: true },
    {
      t: 'intro',
      title: 'Has a customer or a tender asked you for it?',
      text: 'A growing number of organisations require their suppliers to be certified before they can bid for work.'
    },
    {
      t: 'rows',
      items: [
        { icon: 'circle', title: 'Yes' },
        { icon: 'circle', title: 'No, I want it anyway' },
        { icon: 'circle-dot', title: 'Not yet, but it might come up' }
      ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'Next', style: 'primary', open: 'screen:legalCyberGuide2' }
  ]
});

BB.screen('legalCyberGuide2', {
  title: 'Cyber Essentials',
  body: [
    { t: 'text', text: 'Question 2 of 2', muted: true },
    { t: 'intro', title: 'Do you want to do it yourself or have help?' },
    {
      t: 'rows',
      items: [ { icon: 'circle-dot', title: 'Do it myself' }, { icon: 'circle', title: 'Have help' } ]
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Back', style: 'secondary', open: 'back' },
    { label: 'See my steps', style: 'primary', open: 'screen:legalCyberPlan' }
  ]
});

BB.screen('legalCyberPlan', {
  title: 'Cyber Essentials',
  body: [
    { t: 'note', tone: 'success', icon: 'circle-check', text: 'Looks good' },
    {
      t: 'intro',
      title: 'It is optional, and worth having if you sell to larger organisations',
      text: 'Cyber Essentials is a certificate that shows you have the basics of cyber security in place. BossBuddy does not certify you or run the checks: you do each step.'
    },
    { t: 'section', title: 'Your steps' },
    { t: 'text', text: '0 of 5 done', muted: true },
    {
      t: 'card',
      title: 'Step 1 · Know the five controls it checks',
      text: 'Cyber Essentials is built on five technical controls: firewalls, secure configuration, security update management, user access control, and malware protection.',
      buttons: [
        {
          label: 'Cyber Essentials overview',
          style: 'link',
          icon: 'arrow-up-right',
          open: 'toast:Opens the NCSC in the browser'
        }
      ]
    },
    {
      t: 'card',
      title: 'Step 2 · Choose the level',
      text: 'Cyber Essentials is a self-assessment with an independent check. Cyber Essentials Plus has the same protections with more rigorous, independent technical testing, to show your systems work in practice.'
    },
    {
      t: 'card',
      title: 'Step 3 · Register with IASME and do the self-assessment',
      text: 'Register with IASME, pay, and complete the verified self-assessment. A board member or equivalent signs off the answers and an assessor marks them.'
    },
    {
      t: 'card',
      title: 'Step 4 · Know the cost',
      text: 'Cyber Essentials starts at £320 plus VAT, priced by the size of your organisation. Cyber Essentials Plus is priced by the size and complexity of your network, so it is quoted rather than fixed.'
    },
    {
      t: 'card',
      title: 'Step 5 · Use what you get',
      text: 'Some organisations require suppliers to be certified before they can bid. The NCSC also says certified UK organisations with turnover under £20 million that certify the whole organisation are entitled to Cyber Liability Insurance.'
    },
    {
      t: 'text',
      text: 'A guide, not advice. It follows the official pages, and the official pages decide.',
      muted: true
    }
  ],
  footer: [
    { label: 'Start again', style: 'secondary', open: 'screen:legalCyberGuide1' },
    { label: 'Ask CAI about this', style: 'primary', open: 'chat' }
  ]
});

BB.screen('idea', {
  title: 'Idea Lab',
  body: [
    { t: 'intro', text: 'Looking at your idea' },
    { t: 'section', title: '2 businesses to look at' },
    {
      t: 'card',
      icon: 'lightbulb',
      tone: 'brand',
      title: 'Afternoon tea cakes, delivered',
      badge: { label: 'Your pick', tone: 'success' },
      text: 'Suits you well · Easy to start\n\nWhy this suits you. You bake already and London has offices that order treats every week.\n\nWhat could kill it. Big bakeries already deliver to offices, so you win on taste and service or not at all.',
      rows: [
        { title: 'To start', sub: 'My estimate', value: '£1,500' },
        { title: 'First money in', sub: 'You told me', value: '4 to 6 weeks' },
        { title: 'Your week', sub: 'Worth checking', value: '25 hours' }
      ]
    },
    {
      t: 'fold',
      title: 'The full picture',
      body: [
        {
          t: 'kv',
          items: [
            [ 'The problem it fixes', 'Offices want a proper treat on a Friday without someone queueing at a bakery.' ],
            [ 'Who pays you', 'Office managers at small London firms, and people ordering gifts.' ],
            [ 'What they get', 'A box of fresh afternoon tea cakes, delivered on the day they choose.' ],
            [ 'What you charge', 'Afternoon tea cakes, monthly £180, or a one-off box.' ],
            [ 'The money on each sale', 'You charge £180, it costs you £72. You keep about 60 out of every 100.' ],
            [ 'When you break even', 'Around the eighth regular customer.' ],
            [ 'Your first ten customers', 'Offices within two miles of your kitchen, starting with people you know.' ],
            [ 'Why it is hard to copy', 'Your recipes and the regular slot each office books.' ]
          ]
        },
        { t: 'text', text: 'What else could go wrong', muted: true },
        { t: 'text', text: 'Food hygiene rules for a home kitchen. Late deliveries in traffic.' }
      ],
      less: 'Less'
    },
    {
      t: 'card',
      icon: 'lightbulb',
      title: 'Cake decorating classes',
      text: 'Could work · Takes some doing\n\nWhy this suits you. You like explaining how things are made, and classes fill weekday evenings.\n\nWhat could kill it. A room costs money every week whether the class is full or not.',
      rows: [
        { title: 'To start', sub: 'My estimate', value: '£800' },
        { title: 'First money in', sub: 'My estimate', value: '2 weeks' },
        { title: 'Your week', sub: 'My estimate', value: '10 hours' }
      ],
      buttons: [ { label: 'This is the one', style: 'primary', icon: 'check', open: 'replace:ideaPicked' } ]
    },
    {
      t: 'fold',
      title: 'The full picture',
      body: [
        {
          t: 'kv',
          items: [
            [
              'The problem it fixes',
              'People want to make a cake that looks as good as a shop one, and do not know where to start.'
            ],
            [ 'Who pays you', 'Home bakers in south London, and friends booking a class together.' ],
            [ 'What they get', 'A two-hour evening class and the cake they decorated to take home.' ],
            [ 'What you charge', '£45 a seat, eight seats a class.' ],
            [ 'The money on each sale', 'You charge £45, it costs you £18. You keep about 60 out of every 100.' ],
            [ 'When you break even', 'Around the fourth full class.' ],
            [ 'Your first ten customers', 'People who already buy your cakes, and local parent groups.' ],
            [ 'Why it is hard to copy', 'Your own designs and the people who come back each month.' ]
          ]
        },
        { t: 'text', text: 'What else could go wrong', muted: true },
        { t: 'text', text: 'A half-empty class still pays for the room. Evenings clash with orders.' }
      ],
      less: 'Less'
    },
    { t: 'button', label: 'Two more', style: 'secondary', open: 'toast:Working up businesses for you' },
    { t: 'section', title: 'Not quite it?' },
    {
      t: 'buttons',
      items: [
        { label: 'Cheaper to start', style: 'secondary', open: 'toast:Working up businesses for you' },
        { label: 'Money sooner', style: 'secondary', open: 'toast:Working up businesses for you' },
        { label: 'Something unusual', style: 'secondary', open: 'toast:Working up businesses for you' },
        { label: 'Closer to what I know', style: 'secondary', open: 'toast:Working up businesses for you' }
      ]
    },
    { t: 'button', label: 'Answer a few questions', style: 'quiet', open: 'screen:ideaAsk1' }
  ]
});

BB.screen('ideaPicked', {
  title: 'Idea Lab',
  body: [
    { t: 'intro', text: 'Looking at your idea' },
    { t: 'section', title: '2 businesses to look at' },
    {
      t: 'card',
      icon: 'lightbulb',
      title: 'Afternoon tea cakes, delivered',
      text: 'Suits you well · Easy to start\n\nWhy this suits you. You bake already and London has offices that order treats every week.\n\nWhat could kill it. Big bakeries already deliver to offices, so you win on taste and service or not at all.',
      rows: [
        { title: 'To start', sub: 'My estimate', value: '£1,500' },
        { title: 'First money in', sub: 'You told me', value: '4 to 6 weeks' },
        { title: 'Your week', sub: 'Worth checking', value: '25 hours' }
      ],
      buttons: [ { label: 'This is the one', style: 'primary', icon: 'check', open: 'replace:idea' } ]
    },
    {
      t: 'fold',
      title: 'The full picture',
      body: [
        {
          t: 'kv',
          items: [
            [ 'The problem it fixes', 'Offices want a proper treat on a Friday without someone queueing at a bakery.' ],
            [ 'Who pays you', 'Office managers at small London firms, and people ordering gifts.' ],
            [ 'What they get', 'A box of fresh afternoon tea cakes, delivered on the day they choose.' ],
            [ 'What you charge', 'Afternoon tea cakes, monthly £180, or a one-off box.' ],
            [ 'The money on each sale', 'You charge £180, it costs you £72. You keep about 60 out of every 100.' ],
            [ 'When you break even', 'Around the eighth regular customer.' ],
            [ 'Your first ten customers', 'Offices within two miles of your kitchen, starting with people you know.' ],
            [ 'Why it is hard to copy', 'Your recipes and the regular slot each office books.' ]
          ]
        },
        { t: 'text', text: 'What else could go wrong', muted: true },
        { t: 'text', text: 'Food hygiene rules for a home kitchen. Late deliveries in traffic.' }
      ],
      less: 'Less'
    },
    {
      t: 'card',
      icon: 'lightbulb',
      title: 'Cake decorating classes',
      text: 'Could work · Takes some doing\n\nWhy this suits you. You like explaining how things are made, and classes fill weekday evenings.\n\nWhat could kill it. A room costs money every week whether the class is full or not.',
      rows: [
        { title: 'To start', sub: 'My estimate', value: '£800' },
        { title: 'First money in', sub: 'My estimate', value: '2 weeks' },
        { title: 'Your week', sub: 'My estimate', value: '10 hours' }
      ],
      badge: { label: 'Your pick', tone: 'success' },
      tone: 'brand'
    },
    {
      t: 'fold',
      title: 'The full picture',
      body: [
        {
          t: 'kv',
          items: [
            [
              'The problem it fixes',
              'People want to make a cake that looks as good as a shop one, and do not know where to start.'
            ],
            [ 'Who pays you', 'Home bakers in south London, and friends booking a class together.' ],
            [ 'What they get', 'A two-hour evening class and the cake they decorated to take home.' ],
            [ 'What you charge', '£45 a seat, eight seats a class.' ],
            [ 'The money on each sale', 'You charge £45, it costs you £18. You keep about 60 out of every 100.' ],
            [ 'When you break even', 'Around the fourth full class.' ],
            [ 'Your first ten customers', 'People who already buy your cakes, and local parent groups.' ],
            [ 'Why it is hard to copy', 'Your own designs and the people who come back each month.' ]
          ]
        },
        { t: 'text', text: 'What else could go wrong', muted: true },
        { t: 'text', text: 'A half-empty class still pays for the room. Evenings clash with orders.' }
      ],
      less: 'Less'
    },
    { t: 'button', label: 'Two more', style: 'secondary', open: 'toast:Working up businesses for you' },
    { t: 'section', title: 'Not quite it?' },
    {
      t: 'buttons',
      items: [
        { label: 'Cheaper to start', style: 'secondary', open: 'toast:Working up businesses for you' },
        { label: 'Money sooner', style: 'secondary', open: 'toast:Working up businesses for you' },
        { label: 'Something unusual', style: 'secondary', open: 'toast:Working up businesses for you' },
        { label: 'Closer to what I know', style: 'secondary', open: 'toast:Working up businesses for you' }
      ]
    },
    { t: 'button', label: 'Answer a few questions', style: 'quiet', open: 'screen:ideaAsk1' }
  ]
});

BB.screen('ideaOpening', {
  title: 'Idea Lab',
  body: [
    {
      t: 'intro',
      title: 'Let me find you a business',
      text: 'A few questions, then I will work up two you could actually start. No score out of ten and no market size - I cannot source either, so I will not print one.'
    },
    { t: 'field', label: 'Your idea, in your own words', value: '', placeholder: 'A cake shop that delivers' },
    { t: 'button', label: 'Save it', style: 'secondary', open: 'screen:idea' },
    { t: 'button', label: 'Answer a few questions', style: 'primary', open: 'screen:ideaAsk1' },
    { t: 'button', label: 'I already have an idea', style: 'quiet', open: 'screen:idea' },
    {
      t: 'empty',
      icon: 'lightbulb',
      title: 'Nothing worked up yet',
      text: 'When you are ready I will bring back two businesses, with what they cost to start and what could kill them.'
    }
  ]
});

BB.screen('ideaAsk1', {
  title: 'Idea Lab',
  body: [
    { t: 'progress', label: 'Question 1 of 6', value: 0.16666666666666666 },
    { t: 'intro', title: 'What are you good at?', text: 'Pick up to three. Anything counts, not just work.' },
    {
      t: 'rows',
      items: [
        { title: 'Cooking and baking', icon: 'check' },
        { title: 'Dealing with people', icon: 'check' },
        { title: 'Teaching and explaining', icon: 'circle' },
        { title: 'Fixing and repairing things', icon: 'circle' },
        { title: 'Making things by hand', icon: 'circle' },
        { title: 'Selling', icon: 'circle' },
        { title: 'Computers and phones', icon: 'circle' },
        { title: 'Design and drawing', icon: 'circle' },
        { title: 'Numbers and money', icon: 'circle' },
        { title: 'Looking after people', icon: 'circle' },
        { title: 'Driving and getting around', icon: 'circle' },
        { title: 'Building and trades', icon: 'circle' },
        { title: 'Something else', icon: 'circle' }
      ]
    },
    { t: 'field', label: 'Something else', placeholder: 'In your own words' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Skip this one', style: 'quiet', open: 'screen:ideaAsk2' },
    { label: 'Next', style: 'primary', open: 'screen:ideaAsk2' }
  ]
});

BB.screen('ideaAsk2', {
  title: 'Idea Lab',
  body: [
    { t: 'progress', label: 'Question 2 of 6', value: 0.3333333333333333 },
    {
      t: 'intro',
      title: 'Where would you run it?',
      text: 'Your town is enough. It decides the prices, the customers and the paperwork.'
    },
    { t: 'field', label: 'Where would you run it?', value: 'London', placeholder: 'Jaipur, or London' }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Skip this one', style: 'quiet', open: 'screen:ideaAsk3' },
    { label: 'Next', style: 'primary', open: 'screen:ideaAsk3' }
  ]
});

BB.screen('ideaAsk3', {
  title: 'Idea Lab',
  body: [
    { t: 'progress', label: 'Question 3 of 6', value: 0.5 },
    {
      t: 'intro',
      title: 'What can you put in to start?',
      text: 'An honest number beats a hopeful one. You can change it later.'
    },
    {
      t: 'rows',
      items: [
        { title: 'Next to nothing', icon: 'circle', sub: 'Plenty of businesses start here' },
        { title: 'Up to £200', icon: 'circle' },
        { title: 'Up to £1,000', icon: 'circle' },
        { title: 'Up to £5,000', icon: 'check' },
        { title: 'More than £20,000', icon: 'circle' }
      ]
    }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Skip this one', style: 'quiet', open: 'screen:ideaAsk4' },
    { label: 'Next', style: 'primary', open: 'screen:ideaAsk4' }
  ]
});

BB.screen('ideaAsk4', {
  title: 'Idea Lab',
  body: [
    { t: 'progress', label: 'Question 4 of 6', value: 0.6666666666666666 },
    { t: 'intro', title: 'How much time can you give it?' },
    {
      t: 'rows',
      items: [
        { title: 'A few hours a week', icon: 'circle', sub: 'Around the edges of everything else' },
        { title: 'Evenings and weekends', icon: 'circle', sub: 'Serious, but the job stays' },
        { title: 'Most days', icon: 'check', sub: 'This is the main thing now' },
        { title: 'All of it', icon: 'circle', sub: 'Nothing else in the way' }
      ]
    }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Skip this one', style: 'quiet', open: 'screen:ideaAsk5' },
    { label: 'Next', style: 'primary', open: 'screen:ideaAsk5' }
  ]
});

BB.screen('ideaAsk5', {
  title: 'Idea Lab',
  body: [
    { t: 'progress', label: 'Question 5 of 6', value: 0.8333333333333334 },
    { t: 'intro', title: 'How much risk are you happy with?' },
    {
      t: 'rows',
      items: [
        { title: 'Keep my job and start small', icon: 'circle', sub: 'Nothing I cannot walk away from' },
        { title: 'Steady, but properly mine', icon: 'check', sub: 'Real money in, sensibly' },
        { title: 'All in', icon: 'circle', sub: 'I would rather aim high and find out' }
      ]
    }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Skip this one', style: 'quiet', open: 'screen:ideaAsk6' },
    { label: 'Next', style: 'primary', open: 'screen:ideaAsk6' }
  ]
});

BB.screen('ideaAsk6', {
  title: 'Idea Lab',
  body: [
    { t: 'progress', label: 'Question 6 of 6', value: 1 },
    { t: 'intro', title: 'What do you want out of it?' },
    {
      t: 'rows',
      items: [
        { title: 'A second income', icon: 'circle' },
        { title: 'Enough to replace my job', icon: 'circle' },
        { title: 'To work for myself', icon: 'check' },
        { title: 'To build something big', icon: 'circle' }
      ]
    }
  ],
  footer: [
    { label: 'Back', style: 'quiet', open: 'back' },
    { label: 'Skip this one', style: 'quiet', open: 'screen:idea' },
    { label: 'Next', style: 'primary', open: 'screen:idea' }
  ]
});

BB.screen('journey', {
  title: 'How we get there',
  body: [
    { t: 'text', text: 'YOUR JOURNEY', muted: true },
    { t: 'progress', label: '6 of 8 done', value: 0.75 },
    {
      t: 'steps',
      items: [
        {
          title: 'Find your idea',
          sub: 'Done · You marked this done on 2 Sep 2026',
          done: true,
          open: 'screen:idea'
        },
        { title: 'Name it', sub: 'Done · You marked this done on 4 Sep 2026', done: true, open: 'sheet:stepName' },
        {
          title: 'Make it official',
          sub: 'Done · You marked this done on 12 Sep 2026',
          done: true,
          open: 'screen:stepCompany'
        },
        {
          title: 'Get the web address',
          sub: 'Skipped for now · I will bring this back on 29 Dec 2026',
          open: 'screen:stepDomain'
        },
        {
          title: 'Get a logo',
          sub: 'Done · You marked this done on 20 Sep 2026',
          done: true,
          open: 'screen:stepLogo'
        },
        {
          title: 'See your brand',
          sub: 'Done · You marked this done on 20 Sep 2026',
          done: true,
          open: 'screen:stepBrand'
        },
        {
          title: 'Split the ownership',
          sub: 'Done · You marked this done on 1 Oct 2026',
          done: true,
          open: 'screen:stepShares'
        },
        { title: 'Complete setup', sub: 'Up next' }
      ]
    },
    {
      t: 'card',
      icon: 'play',
      tone: 'brand',
      title: 'Complete setup',
      badge: { label: 'Up next', tone: 'info' },
      text: 'Not now is not never. I will bring it back rather than drop it.',
      buttons: [
        { label: 'I have done this', style: 'primary', open: 'toast:Complete setup done! 7 of 8' },
        { label: 'Not now', style: 'quiet', open: 'toast:Kept on your Pending list. It\'s in the menu.' }
      ]
    },
    { t: 'text', text: 'You mark things done, not me. I will suggest, and wait.', muted: true },
    { t: 'button', label: 'Pending', style: 'link', icon: 'clipboard-list', open: 'screen:journeyPending' }
  ]
});

BB.screen('journeyFork', {
  title: 'How we get there',
  body: [
    {
      t: 'intro',
      title: 'Where would you like to start?',
      text: 'Two doors. Either one is fine, and nothing here is locked in.'
    },
    {
      t: 'tiles',
      cols: 1,
      items: [
        {
          icon: 'sparkles',
          title: 'I want to build a company',
          text: 'From the idea to a registered business, one question at a time.',
          open: 'screen:journey'
        },
        { icon: 'store', title: 'I already run one', text: 'Bring it in and put CAI to work on it.', open: 'chat' }
      ]
    }
  ]
});

BB.screen('journeyPending', {
  title: 'Pending',
  body: [
    { t: 'intro', text: 'Things you set aside for later. Pick one small one for today.' },
    {
      t: 'rows',
      items: [
        {
          icon: 'link',
          title: 'Web address',
          badge: { label: 'To finish', tone: 'warning' },
          chevron: true,
          open: 'screen:stepDomain'
        },
        {
          icon: 'puzzle',
          title: 'Your apps',
          badge: { label: 'Up next', tone: 'info' },
          chevron: true,
          open: 'screen:integration'
        }
      ]
    },
    {
      t: 'empty',
      icon: 'circle-check',
      title: 'Nothing pending. Your set-up is all done.',
      button: { label: 'Back to the chat', open: 'chat' }
    }
  ]
});

BB.sheet('journeyShareRegistered', {
  title: 'My company is registered',
  body: [
    {
      t: 'card',
      icon: 'building-2',
      tone: 'brand',
      title: 'Bright Bakes Ltd',
      text: 'My company is registered\n\nMade with BossBuddy'
    },
    { t: 'text', text: 'Bright Bakes Ltd is now a registered company. Made with BossBuddy.', muted: true }
  ],
  actions: [
    { label: 'Share', style: 'primary', icon: 'share', open: 'close+toast:Opens the share sheet' },
    { label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.screen('dates', {
  title: '2 to deal with',
  body: [
    { t: 'intro', text: 'I keep every date you must not miss, and tell you six weeks before each one.' },
    { t: 'button', label: 'Add a date of your own', style: 'secondary', icon: 'plus', open: 'sheet:datesAdd' },
    {
      t: 'card',
      icon: 'calendar',
      title: 'Corporation Tax payment',
      value: '1 JAN',
      text: 'Pay HMRC the Corporation Tax for your year to 31 March 2026.\n\n9 months and 1 day after your year end.',
      badge: { label: 'In 10 days', tone: 'warning' },
      open: 'sheet:datesActions'
    },
    {
      t: 'card',
      icon: 'calendar',
      title: 'Insurance renewal',
      value: '15 JAN',
      text: 'Public liability cover for deliveries.',
      badge: { label: 'In 3 weeks', tone: 'info' },
      open: 'sheet:datesActionsYours',
      rows: [ { title: 'Yours', badge: { label: 'Yours', tone: 'neutral' } } ]
    },
    {
      t: 'card',
      icon: 'calendar',
      title: 'Confirmation statement',
      value: '16 MAR',
      text: 'A yearly check that Companies House has your details right.\n\nWithin 14 days of the end of your review period.',
      badge: { label: 'In 12 weeks', tone: 'neutral' },
      open: 'sheet:datesActions'
    },
    { t: 'section', title: 'Done' },
    {
      t: 'rows',
      items: [
        { icon: 'circle-check', title: 'Annual accounts', sub: '3 Dec 2026', open: 'sheet:datesActionsDone' },
        { icon: 'circle-check', title: 'Confirmation statement', sub: '16 Mar 2026', open: 'sheet:datesActionsDone' }
      ]
    }
  ]
});

BB.screen('datesEmpty', {
  title: 'Nothing to deal with',
  body: [
    { t: 'intro', text: 'I keep every date you must not miss, and tell you six weeks before each one.' },
    { t: 'button', label: 'Add a date of your own', style: 'secondary', icon: 'plus', open: 'sheet:datesAdd' },
    {
      t: 'empty',
      icon: 'calendar',
      title: 'No dates yet',
      text: 'When there is a date you must not miss, it appears here. You can add your own at any time.'
    },
    { t: 'button', label: 'Open your company', style: 'link', icon: 'arrow-right', open: 'screen:companyRecord' }
  ]
});

BB.sheet('datesAdd', {
  title: 'A date of your own',
  text: 'Tell me the day and I will remind you six weeks before it.',
  body: [
    { t: 'field', label: 'What is it?', value: '', placeholder: 'Insurance renewal' },
    { t: 'field', label: 'When is it?', value: '', placeholder: 'Pick a day', kind: 'date' },
    {
      t: 'field',
      label: 'Why does it matter?',
      value: '',
      placeholder: 'So I can say why when I remind you',
      kind: 'area'
    }
  ],
  actions: [ { label: 'Remember this date', style: 'primary', open: 'close' } ]
});

BB.sheet('datesActions', {
  title: 'What would you like to do?',
  body: [
    { t: 'button', label: 'I have done this', style: 'primary', icon: 'check', open: 'close' },
    { t: 'button', label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('datesActionsYours', {
  title: 'What would you like to do?',
  body: [
    { t: 'button', label: 'I have done this', style: 'primary', icon: 'check', open: 'close' },
    { t: 'button', label: 'Remove this date', style: 'danger', icon: 'trash-2', open: 'close' },
    { t: 'button', label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('datesActionsDone', {
  title: 'What would you like to do?',
  body: [
    { t: 'button', label: 'Not done after all', style: 'secondary', icon: 'undo', open: 'close' },
    { t: 'button', label: 'Not now', style: 'quiet', open: 'close' }
  ]
});

BB.sheet('stepName', {
  title: 'Name it',
  full: true,
  body: [
    {
      t: 'note',
      tone: 'success',
      icon: 'circle-check',
      text: 'Your company is called Bright Bakes Ltd. The name step is done. The web address is next.'
    },
    {
      t: 'intro',
      title: '3 names, checked',
      text: 'I checked each one against the company register and looked up the web address. Pick one, or ask me for more.'
    },
    {
      t: 'card',
      title: 'Bright Bakes Ltd',
      badge: { label: 'Your pick', tone: 'success' },
      text: 'Warm and plain, and it says what you sell.',
      rows: [ { title: 'Register: free', icon: 'check' }, { title: 'brightbakes.co.uk free', icon: 'globe' } ],
      buttons: [
        {
          label: 'Read from the UK companies register.',
          style: 'link',
          open: 'toast:Read from the UK companies register.'
        }
      ]
    },
    {
      t: 'card',
      title: 'Teatime Crumb Ltd',
      badge: { label: 'My pick', tone: 'info' },
      text: 'Says afternoon tea without saying cake.',
      rows: [
        { title: 'Register: free', icon: 'check' },
        { title: 'teatimecrumb.com taken, teatimecrumb.co.uk free', icon: 'globe' }
      ]
    },
    {
      t: 'card',
      title: 'Peckham Patisserie Ltd',
      text: 'Ties you to the place people already love.',
      rows: [
        { title: 'Register: close matches', icon: 'triangle-alert' },
        { title: 'No web address free yet', icon: 'globe' }
      ]
    },
    { t: 'field', label: 'Have a name in mind?', value: '', placeholder: 'Type a company name' },
    { t: 'button', label: 'Check it', style: 'secondary', open: 'toast:Checking' }
  ],
  actions: [ { label: 'More', style: 'secondary', open: 'toast:Thinking of names' } ]
});

BB.screen('stepDomain', {
  title: 'Web address',
  actions: [ { icon: 'message-circle', label: 'Talk to CAI', open: 'chat' } ],
  body: [
    {
      t: 'intro',
      title: 'Your web address',
      text: 'A web address for Bright Bakes Ltd. Compare the addresses that are free and choose one. I\'ll show you how to buy it.'
    },
    { t: 'section', title: 'Find one that\'s free' },
    { t: 'text', text: 'Type the words you want, and I\'ll check the endings that suit you.' },
    { t: 'field', label: 'Search for a web address', value: 'brightbakes', placeholder: 'your company name' },
    { t: 'text', text: 'I\'m checking brightbakes with each ending below.', muted: true },
    {
      t: 'rows',
      items: [
        {
          icon: 'globe',
          title: 'brightbakes.co.uk',
          sub: 'Free to take · £8.99 a year',
          value: 'Choose',
          open: 'dialog:stepDomainChoose'
        },
        {
          icon: 'globe',
          title: 'brightbakes.uk',
          sub: 'Free to take · £6.49 a year',
          value: 'Choose',
          open: 'dialog:stepDomainChoose'
        },
        {
          icon: 'globe',
          title: 'brightbakes.london',
          sub: 'Free to take · £24.99 a year',
          value: 'Choose',
          open: 'dialog:stepDomainChoose'
        },
        { icon: 'x', title: 'brightbakes.com', sub: 'Taken' }
      ]
    },
    { t: 'text', text: 'This saves the web address as your choice, ready to buy.', muted: true },
    {
      t: 'text',
      text: 'Checked just now, live. Choose one and I\'ll save it, then show you how to buy it.',
      muted: true
    },
    { t: 'section', title: 'How do you want to get your address?' },
    {
      t: 'rows',
      items: [
        {
          icon: 'search',
          title: 'Search for an address with me',
          sub: 'Type what you want and I show you what is free, then how to buy it from the shop you pick.',
          badge: { label: 'BossBuddy', tone: 'brand' }
        },
        {
          icon: 'handshake',
          title: 'Get it with Hostinger',
          sub: 'The easy way to get your web address, hosting and professional email in one place. BossBuddy founders get a discount through our link.',
          badge: { label: 'Our partner', tone: 'info' },
          chevron: true,
          open: 'sheet:stepDomainHostinger'
        }
      ]
    },
    { t: 'button', label: 'Skip for now', style: 'quiet', icon: 'arrow-right', open: 'back' }
  ]
});

BB.dialog('stepDomainChoose', {
  title: 'Your say-so',
  text: 'Bright Bakes Ltd is picked, so this saves the matching web address as your choice.',
  actions: [
    { label: 'Back', open: 'close' },
    { label: 'Choose this one', style: 'primary', open: 'close+screen:stepDomainChosen' }
  ]
});

BB.sheet('stepDomainHostinger', {
  title: 'Get it with Hostinger',
  body: [
    {
      t: 'card',
      icon: 'handshake',
      title: 'Hostinger',
      text: 'The easy way to get your web address, hosting and professional email in one place. BossBuddy founders get a discount through our link.'
    },
    {
      t: 'button',
      label: 'Open Hostinger',
      style: 'primary',
      icon: 'arrow-up-right',
      open: 'toast:Opens Hostinger in the browser'
    },
    {
      t: 'text',
      text: 'Hostinger is a BossBuddy partner. We may earn a fee if you sign up, at no extra cost to you.',
      muted: true
    }
  ]
});

BB.screen('stepDomainChosen', {
  title: 'Web address',
  body: [
    {
      t: 'intro',
      title: 'Your web address',
      text: 'A web address for Bright Bakes Ltd. Compare the addresses that are free and choose one. I\'ll show you how to buy it.'
    },
    {
      t: 'note',
      tone: 'success',
      icon: 'check',
      text: 'brightbakes.co.uk is your web address. That\'s this step done. Buy it from one of the shops further down whenever you\'re ready.'
    },
    { t: 'chips', items: [ 'Chosen', 'Buy it when you\'re ready' ], sel: 0 },
    { t: 'section', title: 'Other ideas' },
    { t: 'field', label: 'Search for a web address', value: 'brightbakes', placeholder: 'your company name' },
    { t: 'section', title: 'Buy brightbakes.co.uk from one of these' },
    {
      t: 'text',
      text: 'Each opens with your address already searched. Check the renewal price, not just the first year.'
    },
    {
      t: 'rows',
      items: [
        {
          icon: 'external-link',
          title: 'Namecheap',
          sub: 'Low first-year prices, privacy included',
          open: 'toast:Opens Namecheap in the browser'
        },
        {
          icon: 'external-link',
          title: 'GoDaddy',
          sub: 'The biggest, with prices in your money',
          open: 'toast:Opens GoDaddy in the browser'
        },
        {
          icon: 'external-link',
          title: 'Hostinger',
          sub: 'Simple checkout, popular in India',
          open: 'toast:Opens Hostinger in the browser'
        },
        {
          icon: 'external-link',
          title: 'Cloudflare',
          sub: 'Sold at cost, the same price every year',
          open: 'toast:Opens Cloudflare in the browser'
        }
      ]
    },
    { t: 'text', text: 'That\'s your web address sorted. CAI is waiting to pick up where you left off.' },
    {
      t: 'buttons',
      items: [
        { label: 'Back to your journey', style: 'secondary', icon: 'arrow-left', open: 'screen:journey' },
        { label: 'Back', style: 'primary', icon: 'arrow-right', open: 'back' }
      ]
    }
  ]
});

BB.screen('stepLogo', {
  title: 'Your logo',
  hub: 'Brand',
  actions: [ { icon: 'message-circle', label: 'Talk to CAI', open: 'chat' } ],
  body: [
    {
      t: 'intro',
      text: 'Built from your name by our own engine: clean, yours, and free. Download it, or choose another whenever you like.'
    },
    {
      t: 'card',
      icon: 'award',
      tone: 'brand',
      title: 'That\'s your logo - Monogram',
      text: 'A real vector file, yours to keep - it stays sharp at any size, and there is no licence to worry about.',
      buttons: [ { label: 'Change logo', style: 'secondary', icon: 'refresh-cw', open: 'screen:stepLogoPick' } ]
    },
    {
      t: 'card',
      icon: 'upload',
      title: 'Already have a logo?',
      text: 'Upload it and it becomes your logo everywhere: your card, your emails and your website. A PNG, JPG or WebP, under 1MB.',
      buttons: [ { label: 'Upload your logo', style: 'secondary', icon: 'upload', open: 'toast:Saved as your logo.' } ]
    },
    {
      t: 'card',
      icon: 'palette',
      title: 'Make your own in Canva',
      text: 'Rather draw your own?\n\n1. Pick a logo template\n2. Put in your name and colours\n3. Download it as a PNG\n\nOpens in a new tab. Come back and upload it here.',
      buttons: [
        { label: 'Open Canva', style: 'secondary', icon: 'arrow-up-right', open: 'toast:Opens Canva in the browser' }
      ]
    },
    { t: 'text', text: 'That\'s your logo sorted. CAI is waiting to pick up where you left off.' },
    { t: 'button', label: 'Back', style: 'primary', icon: 'arrow-right', open: 'back' }
  ]
});

BB.screen('stepLogoPick', {
  title: 'Your logo',
  hub: 'Brand',
  body: [
    {
      t: 'intro',
      title: 'Choose a different logo',
      text: 'You have Monogram now. Pick another and it takes its place, or keep the one you have.'
    },
    { t: 'button', label: 'Keep my current one', style: 'secondary', icon: 'check', open: 'back' },
    {
      t: 'tiles',
      cols: 2,
      items: [
        {
          icon: 'hexagon',
          title: 'Monogram · Fraunces',
          text: 'Make it mine',
          open: 'toast:That\'s your logo - Monogram'
        },
        { icon: 'hexagon', title: 'Badge · Inter', text: 'Make it mine', open: 'toast:That\'s your logo - Badge' },
        {
          icon: 'hexagon',
          title: 'Wordmark · DM Serif',
          text: 'Make it mine',
          open: 'toast:That\'s your logo - Wordmark'
        },
        { icon: 'hexagon', title: 'Stack · Manrope', text: 'Make it mine', open: 'toast:That\'s your logo - Stack' },
        { icon: 'hexagon', title: 'Seal · Playfair', text: 'Make it mine', open: 'toast:That\'s your logo - Seal' },
        { icon: 'hexagon', title: 'Leaf · Outfit', text: 'Make it mine', open: 'toast:That\'s your logo - Leaf' }
      ]
    },
    { t: 'button', label: 'Show more', style: 'quiet', icon: 'refresh-cw', open: 'toast:Show more' },
    {
      t: 'card',
      icon: 'upload',
      title: 'Already have a logo?',
      text: 'Upload it and it becomes your logo everywhere: your card, your emails and your website. A PNG, JPG or WebP, under 1MB.',
      buttons: [ { label: 'Upload your logo', style: 'secondary', icon: 'upload', open: 'toast:Saved as your logo.' } ]
    },
    {
      t: 'card',
      icon: 'palette',
      title: 'Make your own in Canva',
      text: 'Rather draw your own?\n\n1. Pick a logo template\n2. Put in your name and colours\n3. Download it as a PNG\n\nOpens in a new tab. Come back and upload it here.',
      buttons: [
        { label: 'Open Canva', style: 'secondary', icon: 'arrow-up-right', open: 'toast:Opens Canva in the browser' }
      ]
    }
  ]
});

BB.screen('stepBrand', {
  title: 'See your brand',
  actions: [ { icon: 'message-circle', label: 'Talk to CAI', open: 'chat' } ],
  body: [
    {
      t: 'intro',
      title: 'Your brand',
      text: 'Your logo\'s look in one place, and where it shows up first: a card and an email.'
    },
    {
      t: 'card',
      icon: 'award',
      tone: 'brand',
      title: 'Bright Bakes Ltd',
      rows: [
        { title: 'Name', sub: 'Bright Bakes Ltd' },
        { title: 'Colours and lettering', sub: 'Monogram · Fraunces' },
        { title: 'Web address', sub: 'Not chosen yet', chevron: true, open: 'screen:stepDomain' }
      ],
      buttons: [ { label: 'Change logo', style: 'secondary', icon: 'refresh-cw', open: 'screen:stepLogo' } ]
    },
    { t: 'note', tone: 'success', icon: 'check', text: 'That\'s your company. The brand step is done.' },
    { t: 'section', title: 'Bright Bakes Ltd, in the real world' },
    {
      t: 'text',
      text: 'Your name and logo on the two things every company hands out first - a card and an email.'
    },
    { t: 'card', icon: 'award', title: 'Rajesh Kumar', text: 'Founder\nrajesh@brightbakes.co.uk\nLondon' },
    {
      t: 'card',
      icon: 'mail',
      title: 'Email signature',
      text: 'Warm wishes,\nRajesh Kumar\nFounder, Bright Bakes Ltd'
    }
  ],
  footer: [
    {
      label: 'Save brand preview',
      style: 'primary',
      open: 'toast:That\'s your company. The brand step is done.'
    }
  ]
});

BB.screen('stepRegistration', {
  title: 'Registration',
  hub: 'Making it official',
  body: [
    { t: 'intro', text: 'The answers, the documents and the legal dates.' },
    { t: 'note', tone: 'success', icon: 'badge-check', text: 'Registered' }
  ],
  tabs: [
    {
      label: 'The form',
      body: [
        { t: 'text', text: 'Your answers, in your own words. I never write into a legal form for you.' },
        {
          t: 'field',
          label: 'Registered address',
          value: '14 Market Row, London SE15 4AB',
          placeholder: '12 Rani Road, Jaipur 302001'
        },
        {
          t: 'field',
          label: 'What the company does',
          value: 'Afternoon tea cakes, baked to order and delivered across London',
          kind: 'area'
        },
        { t: 'section', title: 'Directors' },
        {
          t: 'rows',
          items: [
            {
              avatar: 'RK',
              title: 'Rajesh Kumar',
              sub: '14 Market Row, London',
              chevron: true,
              open: 'sheet:stepRegistrationDirector'
            },
            {
              avatar: 'AS',
              title: 'Asha Shah',
              sub: 'No address yet',
              chevron: true,
              open: 'sheet:stepRegistrationDirector'
            }
          ]
        },
        {
          t: 'button',
          label: 'Add a director',
          style: 'secondary',
          icon: 'user-plus',
          open: 'sheet:stepRegistrationDirector'
        },
        { t: 'text', text: 'Shares at the start: 100' },
        { t: 'text', text: 'Change this on your company record.', muted: true },
        { t: 'button', label: 'Save these answers', style: 'primary', open: 'toast:Save these answers' }
      ]
    },
    {
      label: 'Documents',
      body: [
        {
          t: 'text',
          text: 'Photograph each one. I read it with real AI vision and tell you plainly what I could and could not see.'
        },
        {
          t: 'card',
          icon: 'circle-check',
          title: 'Passport',
          badge: { label: 'Looks good', tone: 'success' },
          text: 'Holding passport.jpg\n\nWhat I read: a UK passport.\nThe name on your form: Rajesh Kumar\n\nI had nothing to flag.',
          buttons: [
            { label: 'Check it again', style: 'quiet', icon: 'refresh-cw', open: 'toast:Reading it' },
            { label: 'Use a different photo', style: 'quiet', icon: 'camera', open: 'sheet:stepRegistrationPhoto' }
          ]
        },
        {
          t: 'card',
          icon: 'file-text',
          title: 'Proof of address',
          badge: { label: 'Not read yet', tone: 'neutral' },
          buttons: [ { label: 'Add a photo', style: 'secondary', icon: 'camera', open: 'sheet:stepRegistrationPhoto' } ]
        }
      ]
    },
    {
      label: 'Answers',
      body: [
        {
          t: 'kv',
          items: [
            [ 'Reference', 'BB-INC-2025-0312' ],
            [ 'What happens next', 'Companies House reviews it, usually within 24 hours.' ]
          ]
        },
        {
          t: 'card',
          icon: 'clipboard',
          title: 'Every answer the form asks for',
          text: 'I do not file anything for you. This is the sheet of answers you copy into the government\'s own form.',
          buttons: [ { label: 'Show me the answers', style: 'primary', icon: 'list', open: 'screen:stepRegistrationAnswers' } ]
        }
      ]
    },
    {
      label: 'Legal dates',
      body: [
        {
          t: 'text',
          text: 'The dates the law starts counting the day your company is registered. I only show the ones the rules actually give me.'
        },
        {
          t: 'card',
          icon: 'calendar',
          title: 'Confirmation statement',
          badge: { label: 'Due 16 Mar 2027', tone: 'neutral' },
          buttons: [ { label: 'I have done this', style: 'secondary', icon: 'check', open: 'toast:I have done this' } ]
        },
        {
          t: 'card',
          icon: 'calendar',
          title: 'Annual accounts',
          badge: { label: 'Due 31 Dec 2027', tone: 'neutral' },
          buttons: [ { label: 'I have done this', style: 'secondary', icon: 'check', open: 'toast:I have done this' } ]
        },
        { t: 'section', title: 'Done' },
        {
          t: 'rows',
          items: [ { icon: 'circle-check', title: 'First annual accounts', sub: 'You marked this done on 1 Dec 2026' } ]
        },
        {
          t: 'text',
          text: 'Only you can mark a legal date done. I cannot see the registrar, so I will never mark one for you.',
          muted: true
        }
      ]
    }
  ]
});

BB.screen('stepRegistrationAnswers', {
  title: 'Every answer the form asks for',
  body: [
    {
      t: 'text',
      text: 'I do not file anything for you. This is the sheet of answers you copy into the government\'s own form.'
    },
    { t: 'note', tone: 'success', icon: 'check', text: 'Nothing missing.' },
    { t: 'text', text: 'Company name', muted: true },
    { t: 'text', text: 'Bright Bakes Ltd' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy-check', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Registered office', muted: true },
    { t: 'text', text: '14 Market Row, London SE15 4AB' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy-check', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'SIC code', muted: true },
    { t: 'text', text: '10710' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy-check', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Directors', muted: true },
    { t: 'text', text: 'Rajesh Kumar, Asha Shah' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy-check', flip: { label: 'Copied', icon: 'check' } } ] },
    { t: 'text', text: 'Shares', muted: true },
    { t: 'text', text: '100 ordinary shares at £1' },
    { t: 'buttons', items: [ { label: 'Copy', icon: 'copy-check', flip: { label: 'Copied', icon: 'check' } } ] },
    {
      t: 'button',
      label: 'Bring them up to date',
      style: 'quiet',
      icon: 'refresh-cw',
      open: 'toast:Bring them up to date'
    }
  ]
});

BB.sheet('stepRegistrationDirector', {
  title: 'A director',
  text: 'Their name has to match the photo ID they give you.',
  body: [
    { t: 'field', label: 'Their full name', value: 'Asha Shah', placeholder: 'Meera Sharma' },
    { t: 'field', label: 'Their address', value: '', placeholder: '12 Rani Road, Jaipur' }
  ],
  actions: [ { label: 'Keep this director', style: 'primary', open: 'close' } ]
});

BB.sheet('stepRegistrationPhoto', {
  title: 'Photograph your proof of address',
  text: 'A flat, well-lit photo of the whole page. I shrink it before it is sent, so a big photo is fine.',
  body: [
    { t: 'button', label: 'Take a photo', style: 'primary', icon: 'camera', open: 'close+toast:Reading it' },
    {
      t: 'button',
      label: 'Choose an existing photo',
      style: 'secondary',
      icon: 'images',
      open: 'close+toast:Reading it'
    }
  ]
});

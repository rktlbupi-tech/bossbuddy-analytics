# App prototype screens — how a screen is written

The phone prototype (`app/index.html`) is one page. `app/shell.js` draws the phone
chrome (stack of pages that slide in, swipe-back, bottom sheets, dialogs, toasts)
and every screen in `app/screens/*.js` is plain data written with three calls:

```js
BB.screen('companyShares', { ... });   // a page pushed on the stack
BB.sheet('sharesAdd', { ... });        // a bottom sheet (drag down to close)
BB.dialog('sharesDelete', { ... });    // a centred alert dialog
```

Ids are camelCase, unique across all files. Main menu pages use the app's
`NavTarget` name as id (`companyRecord`, `companyShares`, `companyTax`,
`companyHmrc`, `companySeis`, `companyFunds`, `idea`, `website`, `store`, `app`,
`banking`, `marketing`, `research`, `sales`, `customers`, `prices`, `contracts`,
`invoicing`, `money`, `activity`, `settings`, `plan`, `reports`, `usage`, `hr`,
`team`, `hrTemplates`, `hrIr35`, `integration`, `appsMine`, `accountingXero`,
`accountingZohoBooks`, `teamChat`, `slack`, `calendly`, `zoom`, `calendar`,
`email`, `documents`, `automations`, `legalStructure`, `legalPrivacy`,
`legalIco`, `legalLicences`, `legalCyber`, `knowledgeFaq`, `knowledgeTemplates`,
`knowledgeContracts`, `knowledgeInsights`, `knowledgePlaybooks`,
`knowledgeTools`, `notifications`, `chat`, `dates`, `company`).
Sub pages: `<parent><Thing>` e.g. `invoicingDetail`, `teamPerson`.

## Screen

```js
BB.screen('companyShares', {
  title: 'Shares',                 // app bar title (weight 500)
  hub: 'Company Hub',              // optional small label above the title
  large: false,                    // true = big title in the body instead of the bar
  actions: [ { icon: 'plus', label: 'Add', open: 'sheet:sharesAdd' } ], // app-bar icon buttons (max 3)
  search: 'Search shareholders',   // optional search field under the bar
  tabs: [                          // optional underline tabs; each has its own body
    { label: 'Overview', body: [ /* blocks */ ] },
    { label: 'History',  body: [ /* blocks */ ] }
  ],
  body: [ /* blocks, used when no tabs */ ],
  fab: { icon: 'plus', label: 'New invoice', open: 'screen:invoicingNew' }, // optional floating button
  footer: [ { label: 'Save', style: 'primary', open: 'toast:Saved' } ]       // optional pinned bottom buttons
});
```

## Sheet and dialog

```js
BB.sheet('sharesAdd', {
  title: 'Add a shareholder', text: 'optional lead line',
  body: [ /* blocks */ ],
  actions: [ { label: 'Add', style: 'primary', open: 'toast:Shareholder added' },
             { label: 'Cancel', style: 'quiet', open: 'close' } ],
  full: false                      // true = tall sheet (90% height)
});
BB.dialog('sharesDelete', {
  title: 'Remove Asha?', text: 'This cannot be undone.',
  actions: [ { label: 'Cancel', open: 'close' }, { label: 'Remove', style: 'danger', open: 'toast:Removed' } ]
});
```

## What a tap does — `open`

| value | does |
|---|---|
| `screen:<id>` | pushes that page (slides in from the right) |
| `sheet:<id>` | opens that bottom sheet |
| `dialog:<id>` | opens that dialog |
| `toast:<words>` | shows a short toast (use the app's own toast words) |
| `close` | closes the top sheet/dialog |
| `back` | goes back one page |
| `home` / `menu` / `chat` / `dates` / `company` / `settings` | the app's own places (Home, side menu, CAI chat, tabs) |
| `close+toast:<words>` | close the sheet, then toast |
| `close+screen:<id>` | close the sheet, then push a page |

Every button, row with a chevron, chip that leads somewhere, and app-bar icon must
have an `open`. Never leave a tap dead. If the app opens an outside website or
store, use `toast:Opens <name> in the browser`.

## Blocks

```js
{ t: 'intro', title: 'optional', text: 'lead paragraph' }
{ t: 'section', title: 'Shareholders', action: { label: 'See all', open: 'screen:x' } }
{ t: 'text', text: 'a paragraph' }                       // muted:true for small grey label text
{ t: 'note', text: 'banner words', tone: 'info|success|warning|danger|brand', icon: 'info', action: {label, open} }
{ t: 'card', icon: 'landmark', tone: 'brand', title: 'Card title', text: 'card body',
  value: '£1,200', badge: { label: 'Due', tone: 'warning' }, open: 'screen:x',
  rows: [ /* rows */ ], buttons: [ /* buttons */ ] }
{ t: 'rows', title: 'optional group label', items: [               // a grouped list in one card, hairline between rows
  { icon: 'user', avatar: 'AS', title: 'Asha Shah', sub: '40% · Director', value: '£400',
    badge: { label: 'Paid', tone: 'success' }, chevron: true, open: 'screen:x' },
  { icon: 'bell', title: 'Email me', sub: 'optional', toggle: true, on: true },   // a switch row
  { title: 'Delete account', danger: true, open: 'dialog:x' } ] }
{ t: 'stats', items: [ { label: 'Paid', value: '£1,235', sub: 'this month', tone: 'success' } ] } // 2 per row
{ t: 'tiles', cols: 2, items: [ { icon: 'calculator', title: 'VAT', text: 'short', open: 'screen:x' } ] }
{ t: 'chips', items: ['All', 'Open', 'Paid'], sel: 0 }      // filter chips (switch locally)
{ t: 'segmented', items: ['Week', 'Month'], sel: 0 }
{ t: 'search', placeholder: 'Search invoices' }
{ t: 'field', label: 'Company name', value: 'Bright Bakes Ltd', placeholder: '…',
  kind: 'text|area|select|date|money|email|phone|password', open: 'sheet:pickX', hint: 'helper text' }
{ t: 'button', label: 'Add', style: 'primary|secondary|quiet|danger|link', icon: 'plus', open: '…' }
{ t: 'buttons', items: [ /* buttons side by side */ ] }
{ t: 'empty', icon: 'inbox', title: 'No invoices yet', text: '…', button: { label, open } }
{ t: 'progress', label: '3 of 7', value: 0.43, text: 'optional' }
{ t: 'steps', items: [ { title: 'Business name', sub: 'Done', done: true, open: '…' } ] }
{ t: 'chart', kind: 'bars|line', labels: ['Jul','Aug'], values: [3, 5], caption: '…' }
{ t: 'chat', items: [ { from: 'cai|me|other', name: 'optional', text: '…', time: '09:12' } ] }
{ t: 'composer', placeholder: 'Ask CAI anything…', open: 'toast:…' }
{ t: 'checks', items: [ { title: '…', sub: '…', on: true } ] }  // check list
{ t: 'kv', items: [ ['Company number', '15234987'], ['Incorporated', '3 Mar 2025'] ] } // label/value list in a card
{ t: 'article', title: '…', text: 'long text, \n\n for paragraphs' }
{ t: 'gap' }
```

## In-place behaviour (use these wherever the app does it in place — NOT a sheet)

```js
BB.popup('invoiceMenu', { items: [ { icon: 'pencil', label: 'Edit', open: 'screen:x' }, '-', { icon: 'trash-2', label: 'Delete', danger: true, open: 'sheet:y' } ] });
// open it with  open: 'popup:invoiceMenu'  — drops down from the tapped button (the app's PopupMenuButton / showMenu / long-press menu)
{ t: 'fold', title: 'How do I…?', text: 'answer', body: [ /* optional blocks */ ], open: false }   // opens in place (FAQ answers, ExpansionTile, "Show more")
{ t: 'inline', label: 'Headline', value: 'Fresh cakes…', hint: '…', kind: 'text|area', toast: 'Saved' } // tap → edit box + Save/Cancel on the page
{ t: 'chips', items: ['All','Unread'], sel: 0, bodies: [ [ /* blocks for All */ ], [ /* blocks for Unread */ ] ] } // switches the list below in place (same for t:'segmented')
{ t: 'poll', question: '…', options: [ { label: 'Yes', votes: 12 } ], voted: -1, foot: '24 votes' }    // tap to vote, bars fill
{ t: 'video', title: 'Welcome to BossBuddy', length: '1:24' }   // poster; tap opens the full-screen player (also open: 'video:<title>')
```

More in-place taps:
- `open: 'fold:close'` (or `'fold:close+toast:Saved'`) on a button inside a fold shuts that fold.
- `open: 'remove'` (or `'remove+toast:Removed'`) takes the tapped row/card off the page.
- `hold: 'popup:x'` on a row, card or chat bubble (`chat.items[]`) is the long-press (450 ms); the plain tap still does `open`.
- Buttons that change in place: `{ t:'button', label:'Follow', style:'secondary', flip:{ label:'Following', style:'primary' }, open:'toast:…' }` — each tap swaps the label/style; `open` runs on the first flip, `flip.open` on the flip back. Works in `buttons` too. Start flipped with `on:true`.
- Rows that change their words in place: `{ title:'Meeting ID', value:'812 4471 9902', icon:'copy', flip:{ icon:'check' } }` (flip can set title, sub, value, icon). Buttons take `hold` too (Like: tap likes, hold opens the reactions).
- `disabled:true` on a button draws the app's greyed-out, untappable button.
- Fold extras: `less:'Show less'` (title while open), `icon`, `badge`, `group:'x'` (opening one closes the others of that group on the page).
- Any open can end in `+toast:Words`: it does the first thing, then shows the toast (e.g. `'screen:community+toast:You left the space.'`).
- `open: 'tab:2'` switches the top page's tab (top tabs or bottom bar, counting from 0) — e.g. a view menu.
- `open: 'replace:<screenId>'` swaps the top page for another state of the same page, without stacking (Back goes to the page before). Use when the app changes the page in place (editing mode, deleted state).
- switch rows: `{ toggle: true, on: true, rowOpen: 'sheet:task', openOn: 'sheet:yes', openOff: 'toast:Turned off.' }` — row tap and switch flip do different things; openOn/openOff differ by direction.
- chat suggestion chips: `{ t:'chips', sel:-1, items: [ { label: 'Chase INV-0001', say: 'Chase INV-0001', reply: 'CAI reply words' } ] }` — sends into the chat on the page.
- inline editors: `question: 'What should the big line say?'` is shown above the edit box.

Screen with the app's own bottom bar (tabs at the foot instead of the top):
```js
BB.screen('community', { title: 'Community', tabs: [ { label: 'Feed', title: 'Feed', body: [...] }, ... ],
  bottomBar: [ { icon: 'house', label: 'Feed', tab: 0 }, { icon: 'trophy', label: 'Ranks', tab: 1 },
               { icon: 'plus', label: 'Post', primary: true, open: 'sheet:communityCompose' }, { icon: 'calendar', label: 'Events', tab: 2 }, { icon: 'users', label: 'Members', tab: 3 } ] });
```

## Rules (Rajesh's design rules for this app)

- **Words come from the app**: `cerebera-build-mobile/lib/l10n/app_en.arb`. Use the exact
  string for every label, title, button, empty state, sheet title, toast. Fill
  `{placeholders}` with sample data.
- **Order and taps come from the Dart screen**: same sections in the same order, and each
  tap opens what the app opens (page = `screen:`, `showModalBottomSheet`/`CSheet` = `sheet:`,
  `showDialog`/confirm = `dialog:`, `CToast`/SnackBar = `toast:`).
- **Icons**: lucide names in kebab-case, exactly the app's `LucideIcons200.xxx` turned to
  kebab (`building2` → `building-2`, `circleHelp` → `circle-help`, `chartColumn` → `chart-column`).
- Sample data (one world for the whole prototype): founder **Rajesh Kumar**, company
  **Bright Bakes Ltd** (company number 15234987, London), customers **Patel Homes**,
  **Green Leaf Cafe**, **Oak & Co**; invoice **INV-0001 £420, 9 days late**; product
  **Afternoon tea cakes, monthly £180**; team **Asha Shah** (co-founder), **Tom Reid**.
  Dates in December 2026.
- Do not write colours, sizes, fonts or HTML. The shell draws everything.

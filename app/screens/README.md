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
{ t: 'footer', text: 'BossBuddy 1.0.2 (38)' }               // the quiet last line of a page (footnote 11, grey, centred)
```

Look options the shell draws the app's way (added 22 Dec 2026, visual pass):

- Screen header: a pushed page has the app's phone header: back arrow, the brand **Talk to CAI** pill
  (opens `chat`; an action labelled `Talk to CAI` becomes this pill instead of an icon), actions on the
  right. `title` sits **under** the bar (heading 15) and scrolls away; `hub` is the small-capitals line
  above it; `large: true` makes the title 20. `cai: false` leaves the pill off (pages the app opens as a
  tab or a full-screen flow with no way back to the chat).
- `page: 'raised'` on a screen = Settings v2's look: white page, grouped cards in the page grey, no edge.
- Rows: `tone` on a row/card/tile icon picks the 44 round tile's colour at 14%: `brand` (default),
  `chart1`..`chart6` (Settings: AI Activity chart1, Plan chart3, Invite chart2, Team chart6, Updates chart2,
  Email chart4, Video chart1, Memory chart5, Small print / Logout / Sign out everywhere brand), `success`,
  `warning`, `danger`, `neutral`/`plain` (grey).
- `stats`: 3 items = the phone's coloured strip (Invoicing, Customers); `row: true` = Home's numbers card
  (cells split by thin lines, figure over label); otherwise label-over-figure glance cards. `strip: false`
  forces glance cards.
- `chips`: default = the app's filter chips (radius 10, chosen in brand); `quiet: true` = round grey pills.
- Buttons are the app's size (36, radius 10) and NOT full width unless `expand: true`; `hero: true` = the
  48-tall main button; `style: 'ghost'` = the quiet text button under a confirm (grey words, no box).
- A sheet with only `title`/`text`/`actions` is drawn as the app's confirm sheet (title 20, full-width
  buttons, primary/danger 48 tall); a sheet with `body` gets the titled chrome (heading 15, round close,
  a line under it, `text` as the lead line of the body).

### More looks (shell extras, 22 Dec 2026) — every key is opt-in; screens without it draw as before

Rows (in `rows`, `card.rows`; the app widget each copies in brackets):
- `menu: 'popup:x'` — a ⋯ icon button at the row's end that opens the popup; the row's own tap still does `open` (CustomerRow `_RowMenu`, Documents `_MoreButton`).
- `endButton: { label, style, icon, open, tooltip }` (old name `tool` works too) — a small button at the end (domain `_OfferRow` "Choose").
- `trail: { icon, open, tooltip, round, tone }` — a trailing glyph. With `open` it is a 40 icon button (`round: true` = CRoundIconButton 44 outlined, e.g. the profile pencil); without `open` it is a plain glyph (`_ValueRow locked` padlock, `_AccountRow` green check with `tone: 'success'`).
- `picked: true` (or `chosen: true|false`) — the brand tick at the end of the chosen row, no chevron (CMenuRow, language/workspace pickers).
- `eyebrow: 'OUR PARTNER'` — small caps grey line above the title (funding_roads `_RoadRow`).
- `badgeUnder: true` (old `badgeInline`) — the badge sits on the sub line after the words (HmrcPhoneRow "HMRC · 1 Jan 2027 [Due soon]").
- `subTone: 'success|danger|warning|brand|muted'` — the whole sub line in that colour (domain offers); `subTail: { text, tone }` — a coloured tail after the sub words.
- `titleTone: 'brand'|'danger'` — the title in that colour (integration `_ActionRow` "Disconnect Xero").
- `strike: true` — struck-through, muted title (ReminderDoneRow); `dim: true` — the row at 70%.
- `avatarTone: 'success|warning|danger|neutral|brand'` — tinted initials; `dot: 'success|warning|danger|neutral|brand'` — the 12 px presence dot on the avatar (team rows).
- `ring: 0.4` — a 24 progress ring in the lead slot (JourneyRow `_StepRing`). `bareIcon: true` — the glyph with no tile (AuditRow).
- `valueLabel` (small label over the value) / `stack: true`, `valueTone`, `valueSub` + `valueSubTone` — a stacked value column (contact rows, bank lines).
- `foot: { badge, button }` — a line under the row's words with a badge and a small button.
- `{ head: 'OWNER', value: '1' }` as an item — an uppercase grey heading inside the list (team list `MEMBERS · 1`).

`rows` block: `bare: true` = rows straight on the page, full-width hairlines, no card (AuditRow, `_NavModuleRow`); `band: true` = one white group
edge to edge on the grey page (team list on a phone, Scheduler `_band`); `cards: true` = each row its own card with a gap (XeroTapCard, LibraryCardTile).

Buttons (`button`, `buttons`, card `buttons`, footer, sheet actions):
- no `label` = icon-only (the empty word span is gone); `tooltip: 'Take it down'` = its aria-label and hover title.
- `round: true` = CRoundIconButton (44, outlined; `style: 'primary'` = filled) — e.g. Next up pause/⋯, Calendar chevrons.
- `style: 'dangerText'` = red words, no box (Drop this post, Forget everything); `style: 'dangerOutline'` = red edge and words (Delete account).
- `size: 'sm'` / `inline: true` = natural width, never stretched in a row (CButtonSize.sm is 36 like md); `iconAfter: true` = glyph after the words.
- `expand: true` inside a card's `buttons` = the card's buttons split the width evenly (CButton expand: "Copy post | I posted it").
- `buttons` `align: 'end'|'start'|'center'` = natural-width buttons on that side (XeroButtons); `spread: true` = the first at the start, the rest at the far end.
- `{ t:'button', appbar: true, icon:'plus', label:'New invoice', open }` = the button lives in the top bar as an icon (the app's "+" action); it leaves when its tab/body is switched away. In a sheet it stays a normal button.
- Sheet `actionsRow: 'spread'` (Back left, Next right) or `'split'` (two halves side by side).

Other blocks and options:
```js
{ t:'choices', letters:true, sel:-1, items:[ { label:'Yes', sub:'optional', open:'optional' }, … ], toast:'optional' } // _QuizChoice (A/B/C dot → tick, radio at the end) / without letters _OptionRow (check at the end). One choice at a time, in place.
{ t:'copy', label:'Company number', value:'15234987', note:'optional', toast:'optional' } // CCopyField: caps label, value 500, copy glyph → green tick
{ t:'steps', rail:true, tally:'{n} of {total} ticked off', items:[ { title, sub, done, have:['Address'], link:{ label, open, out:true } } ] } // do_it _RailStep: numbered dots joined by a line in one card; tap the dot or title to tick (strike-through), tally bar + count update
{ t:'steps', inline:true, items:[…] }                       // compact numbered steps with no card (inside a form)
{ t:'verdict', tone:'success|warning|danger', word:'Looks good', title:'…', text:'…', items:['bullet', …], look:'box|bar', icon:'optional' } // box = do_it _PhonePlan (pastel box, glyph + WORD); bar = legal _Plan (4px tone bar)
{ t:'dashed', icon:'optional', title:'optional', text:'Nothing planned for this day.', button:{…} } // CDashedPanel
{ t:'alert', text:'2 things need you', open:'…', tone:'warning' }   // HMRC _NeedYouStrip: tappable tinted strip, circle-alert, chevron
{ t:'pills', items:[ 'Filed with HMRC', { label:'Theme', tone:'brand', icon:'optional' } ], align:'center' } // standalone wrapping CBadges, not tappable
{ t:'factTiles', cols:2, items:[ { icon, tone, label:'Started', value:'3 Mar 2025', open } ] } // _FactTile: icon tile, small label, then the value
{ t:'progress', label:'Question 1 of 2', value:0.5, segments:2 }  // _QuizProgress: brand label over n short bars, no percent. `pct:false` drops the % on the normal bar.
{ t:'segmented', items:['Upcoming','Past'], sel:0, button:{ label:'Start now', open } } // a button beside the control
{ t:'composer', placeholder:'…', add:'sheet:x', mic:'screen:y', talk:'screen:z' } // composer.dart: + inside at the start, mic / audio-lines before the send
```
- card: `tint: 'brand|success|warning|danger|neutral'` (pastel ground, no edge: LegalGuideHero, `_NextUpCard`), `disc: true` (the icon in a raised round disc above the title),
  `solid: true` (brandSolid hero with white words: Reports `_SnapshotHero`), `soft: true` (soft card, no edge), `hero: true` (small-caps title over a big figure: Xero cash card),
  `chevron: true` (chevron at the end; a badge then sits before it), `avatar: 'RD'` (+ `avatarTone`), `ring: { value: 0.2, text: '3/15' }` (64 ring in the lead slot: Badges summary),
  `badges: [ {label, tone} ]` (wrapping pills under the words), `foot: '5 questions'` (grey count line), `action: { label, icon, open }` (a link in the heading row; empty label = ⋯ icon only), `dim: true`.
- stats: item `ground: 'warning|success|danger|info|neutral'` or `true` (brand) — tinted tile, fg words, figure over label (customer_story `_Tile`, HR `_CountTile`); `cols: n`; `joined: true` (one bordered strip with dividers, like `row`);
  `sunken: true` (each in a sunken box); `plain: true` (label over value, no box, for card bodies). `strip: true` / three items = CGlanceStrip as before.
- text: `small: true` = caption 12 in black (fg), not grey; `ask: true` = body 500 (XeroAsk); `badge: {…}` = a badge before the words; `icon` + `tone` = a glyph in the tone colour before the words;
  `words: ['1. Who', '2. Details'], at: 1` = step words in a row, the current one in fg 500.
- section: `icon` (glyph before the heading), `value: '2'` (a plain count on the right, not a link).
- note: `pill: true` (a small inline pill, not a full box), `iconTone: 'brand'` (the glyph's colour).
- search: `open` (the box opens the search page), `tools: [ { icon, label, open } ]` (glyph buttons at its end: CListToolbar phone).
- field `half: true` (two side by side); fold `look: 'ghost'` (opens from a small ghost button at the end of the line: `_EntryRow` Reverse).
- chips/segmented `look: 'underline'` (CUnderlineTabs in the body); chips `look: 'buttons'` (wrapping 36 buttons, primary when chosen).
- kv `plain: true` (totals, no box, last line 500); kv `aged: true` (a brand bar under each line by amount).
- tiles: a tile's badge now hugs its words (CBadge), it no longer stretches across the tile.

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
- Row `menu`, `endButton` and `trail` (with `open`) act on their own and never trigger the row's tap. `choices` (pick one), `copy` (copy → tick) and `steps rail` (tick a step, tally updates) change in place.
- check.js treats `menu`, `add`, `mic`, `talk` as open keys (links inside them are checked).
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


## Extra blocks in their own files (app/blocks/)
Area-specific app widgets live in `app/blocks/<area>.js` with styles in `app/blocks/<area>.css` (both already loaded by index.html):
```js
BB.block('postCard', function (b, lib, c) {   // b = the block data; lib = { h, esc, para, ic, run, blocks, button, row, badge, holdable, toast, local }
  var el = lib.h('div', 'blk post', '...');    // return a DOM element
  el.addEventListener('click', function () { lib.run(b.open); });
  return el;
});
```
Then use `{ t: 'postCard', ... }` in a screen. Use theme variables only so dark mode works.
- Screen option `bar: false` hides the shell's app bar (for a page that draws its own header, like Home).

# Lilac & Sage components

All components are plain CSS classes from `assets/bundle.css` (prefix `ls-`). Wrap them in thin React components in `src/shared/ui/`; never restyle them per app.

## Button

Triggers an action. **Primary** (`ls-btn--primary`, accent fill) at most once per view, for the thing the screen is for; **Secondary** (`--secondary`, sage) for the supporting action; default (outlined) for everything else; **Ghost** for toolbars and table rows; **Danger** only on the confirm of an irreversible destructive action; the button that opens that confirm is `ls-btn--danger-text`.

- Consumer provides: a `<button>` (or `<a>` for navigation) with class `ls-btn` plus one variant, and a verb-first label in sentence case ("Save changes", not "SAVE" or "Submit").
- Sizes: default 36px, `ls-btn--sm` 28px for dense tables. On a phone or touch screen the default is 44px and a small button keeps its 28px look with a 44px hit area (brand book, Touch).
- Disabled: native `disabled`, or `aria-disabled="true"` when the button must stay focusable. Each variant has its own disabled fill and text tokens (`accent-disabled` with `on-accent-disabled`, and so on) that read in both themes. Never fade a button with `opacity`.
- Busy: while its command is on the way, set `aria-busy="true"` on the button and leave it enabled-looking, since the backend owns the action and it may still succeed. After `motion-wait` (400ms) the bundle shows a spinner before the label, and the button keeps its width. Ignore further clicks while it is busy, and remove the attribute when the command settles. See Loading and errors.
- A link may carry `ls-btn` when it navigates but sits among buttons (an empty state's action, "Add bill" in a page header). It looks the same as a `button.ls-btn`, with no underline at rest, on hover or on focus.
- Delete, Remove and Clear before their confirmation are `ls-btn--danger-text` (#179): red words with no fill. The red fill (`ls-btn--danger`) is the confirmation's own button.
- Pressed: the bundle presses it in to 98% over `motion-quick` and one step darker (`accent-hover`, `sage-hover`, `accent-soft-pressed`, `danger-pressed`, `surface-sunken` for the default), then springs it back over `motion-base` (#107). Chips, tab bar items, board cards and list rows whose title opens them press the same way. Under reduced motion only the colour changes. Safari applies `:active` on touch only once the page has a `touchstart` listener, so an app adds an empty passive one at the root.
- Toggle (#153): a button that stays on until pressed again (Select in a page header) carries `aria-pressed`. While it is `"true"` the bundle gives it the chosen look of a pressed chip, `accent-soft` with `on-accent-soft`, and `SelectedItem` in forced colours. Keep its label the same in both states; the pressed look and `aria-pressed` say it is on.
- Don't put two primary buttons side by side; don't use sage for destructive actions.

Example markup:

```html
<div class="ls-stack">
<div class="ls-row"><button class="ls-btn ls-btn--primary">Save changes</button><button class="ls-btn ls-btn--secondary">Duplicate</button><button class="ls-btn">Cancel</button><button class="ls-btn ls-btn--soft">Preview</button><button class="ls-btn ls-btn--ghost">More</button><button class="ls-btn ls-btn--danger">Delete project</button></div>
<div class="ls-row"><button class="ls-btn ls-btn--primary ls-btn--sm">Small primary</button><button class="ls-btn ls-btn--sm">Small</button></div>
<div class="ls-row"><button class="ls-btn ls-btn--primary" disabled>Save changes</button><button class="ls-btn ls-btn--secondary" disabled>Duplicate</button><button class="ls-btn" disabled>Cancel</button><button class="ls-btn ls-btn--soft" disabled>Preview</button><button class="ls-btn ls-btn--ghost" disabled>More</button><button class="ls-btn ls-btn--danger" disabled>Delete project</button></div>
</div>
```

## Field

A labelled text input with optional help or error text. Wrap in `div.ls-field`; children are `label.ls-label`, an `input.ls-input` / `select.ls-select` / `textarea.ls-textarea`, and an optional `p.ls-help`.

- Consumer provides: the label (always visible, including when the field has a placeholder), `id`/`for` wiring, and `aria-describedby` pointing at the help text.
- Help and error text are sentences and end with a full stop: "Shown to everyone in the workspace.", "Enter a complete email address." (#141). Placeholders and labels have none.
- Errors: set `data-invalid` on the field and `aria-invalid="true"` on the input; the help line turns `danger-ink`. Error text comes from the backend's validation response (problem+json `errors[]`), mapped by field name — don't duplicate business rules in the client.
- Inputs are 36px tall to align with buttons. On a phone or touch screen inputs and selects are 44px with 16px text, so iOS doesn't zoom the page when one takes focus.
- Required and optional (decided 8 November, #52): most fields are needed, so only the optional ones are marked, with `span.ls-label__optional` inside the label: `<label class="ls-label" for="note">Note <span class="ls-label__optional">(optional)</span></label>`. Required fields carry no mark and no asterisk; set `required` on the input so the browser and screen readers know.
- A select's open list (decided 8 November, #52): in Chrome and Edge 135+, Chrome on Android included, it opens as a card like a menu, with radius, border, shadow, the 8px rise, options highlighted in `accent-soft` and a tick on the current choice. On a phone or touch screen its rows are 44px with 16px text. Firefox and Safari, and so every iPhone browser, keep their own list. Nothing to add in the markup: plain `option`s in an `ls-select`.
- Fields side by side go in `div.ls-row.ls-row--top` so every field starts on the same line. A plain `ls-row` centres its items, which moves a field without help text down.
- A button that acts on one field (Test, Copy, Generate) goes inside that field, in `div.ls-field__row` with the input. The button lines up with the input and the help text sits below the row. A button in an `ls-row` beside the field centres on the label, input and help together.
- A button with help text and no input (Export data) goes in an `ls-field` with the help after it. It keeps its own width.

Example markup:

```html
<div class="ls-row ls-row--top ls-row--loose">
<div class="ls-field"><label class="ls-label" for="n">Project name</label><input class="ls-input" id="n" placeholder="such as Field notes" aria-describedby="nh"><p class="ls-help" id="nh">Shown to everyone in the workspace.</p></div>
<div class="ls-field" data-invalid><label class="ls-label" for="e">Email</label><input class="ls-input" id="e" value="sam@" aria-invalid="true" aria-describedby="eh"><p class="ls-help" id="eh">Enter a complete email address.</p></div>
<div class="ls-field"><label class="ls-label" for="r">Region</label><select class="ls-select" id="r"><option>Europe (London)</option><option>US East</option></select></div>
<div class="ls-field"><label class="ls-label" for="w">Workspace ID</label><input class="ls-input" id="w" disabled value="ws_0192" aria-describedby="wh"><p class="ls-help" id="wh">Set when the workspace was created.</p></div>
</div>
```

Field with an action:

```html
<form class="ls-form">
<div class="ls-field"><label class="ls-label" for="cal">Calendar feed URL</label><div class="ls-field__row"><input class="ls-input" id="cal" value="https://example.com/feed.ics" aria-describedby="calh"><button class="ls-btn" type="button">Test feed</button></div><p class="ls-help" id="calh">We check the feed every 15 minutes.</p></div>
<div class="ls-field"><span class="ls-label">Export</span><button class="ls-btn" type="button" aria-describedby="exph">Download CSV</button><p class="ls-help" id="exph">Includes every transaction from the last 12 months.</p></div>
</form>
```

## File picker

A native `input[type=file].ls-file`. The browser's picker button takes the default button style from tokens, and the chosen file name shows beside it in `ink-muted`. Wrap it in an `ls-field` like any other input.

- Consumer provides: the label, `accept` for the allowed types, and help text that states the types and size limit ("CSV or OFX, up to 5 MB").
- Upload with a backend command once the user confirms. The API's problem+json error goes in the field's help line with `data-invalid`.
- Keep the native input. Hiding it behind a custom button drops the file name, keyboard access and drag and drop.

Example markup:

```html
<form class="ls-form">
<div class="ls-field"><label class="ls-label" for="stmt">Bank statement</label><input class="ls-file" type="file" id="stmt" accept=".csv,.ofx" aria-describedby="stmth"><p class="ls-help" id="stmth">CSV or OFX, up to 5 MB.</p></div>
<div class="ls-field"><label class="ls-label" for="logo">Logo</label><div class="ls-field__row"><input class="ls-file" type="file" id="logo" accept="image/png,image/svg+xml" aria-describedby="logoh"><button class="ls-btn ls-btn--primary" type="button" disabled>Upload</button></div><p class="ls-help" id="logoh">Choose a PNG or SVG to upload.</p></div>
</form>
```

## Import

Bringing records in from a file (#121), such as bills from a spreadsheet or cards from a CSV: one page (a route of its own) in three steps, shown along its top as `ol.ls-import__steps` (decided 28 November): Choose, Check, Add. The current step has `aria-current="step"`, and a finished one `ls-import__step--done` with `ls-sr-only` " (done)".

- Choose: an `ls-file` with the formats it reads, and a guide to the headings it looks for (an `ls-table` of heading and example).
- Check: `ul.ls-import__columns`, what was found per column ("Due date · 11 found"), then the rows as an `ls-list`, each with `ul.ls-import__notes`: problems in `ls-import__notes--problem` (danger ink; the row won't be added) and warnings muted (it will be, as said). Nothing is saved yet.
- Add: the primary says the count ("Add 11 bills"), with "Choose another file" beside it. It is one batch command; the toast says what was added, with Undo.

```html
<div class="ls-card ls-stack" style="max-width: 400px">
<ol class="ls-import__steps" aria-label="Import"><li class="ls-import__step--done">Choose<span class="ls-sr-only"> (done)</span></li><li aria-current="step">Check</li><li>Add</li></ol>
<ul class="ls-import__columns"><li><span>Name</span><span>12 found</span></li><li><span>Amount</span><span>12 found</span></li><li><span>Due date</span><span>11 found</span></li></ul>
<ul class="ls-list"><li class="ls-list__row"><div class="ls-list__main"><span class="ls-list__title">Water</span><ul class="ls-import__notes"><li>No category: it goes in Other.</li></ul></div><div class="ls-list__end"><span class="ls-list__value">£41.20</span></div></li><li class="ls-list__row"><div class="ls-list__main"><span class="ls-list__title">Gym</span><ul class="ls-import__notes ls-import__notes--problem"><li>No due date, so it won't be added.</li></ul></div><div class="ls-list__end"><span class="ls-list__value">£35.00</span></div></li></ul>
<div class="ls-row"><button class="ls-btn ls-btn--primary" type="button">Add 11 bills</button><button class="ls-btn" type="button">Choose another file</button></div>
</div>
```

## Form

`form.ls-form` spaces a form's fields, sub-sections and actions with the form spacing tokens. Use it for every form. App code never sets gaps or margins between fields.

| Gap | Token | Value |
| --- | --- | --- |
| Label to control, control to help | `form-help-gap` | 6px |
| Field to field | `form-field-gap` | 16px |
| Last field to actions | `form-actions-gap` | 24px |
| Sub-section to sub-section | `form-section-gap` | 32px |

- Children: `ls-field`s, or `section.ls-form__section`s that each start with `h3.ls-form__title`, then `div.ls-form__actions` last.
- On a phone keyboard, Enter moves through the fields (#116): call `enterMovesOn(form)` from `@jameswilson1996/ui-tokens/keyboard.js` once the form renders. Every text field but the last gets `enterkeyhint="next"` and moves focus on; the last gets `done` (or `go` or `send` with `{ last }`) and submits. Textareas, selects and checkboxes keep their own Enter, and a combobox picking an option isn't overridden. A typed date (Date picker) is a text field: Enter reads the day and moves on, and when the day can't be read the app's handler calls `preventDefault()` and focus stays on the field (#171). The helper decides after the fields' own handlers have run, React's included, and it renews the hints when fields appear or go, so call it once. A one-field quick add keeps `done`.
- A card holds one form. Split a long form into sub-sections inside the card; don't nest cards.
- The primary button comes first in `ls-form__actions`. Disable it only while the form can't be submitted, and say why in help text.
- Submitting: the primary gets `aria-busy="true"` (see Loading and errors) and further submits are ignored until the command settles. Fields stay editable and nothing is disabled, so a slow answer never locks the form. On success the form's dialog closes or the toast confirms; on failure the alert or field errors appear and focus moves to the first one.

Example markup (a settings card with sub-sections, an inline action, a file picker and a disabled primary):

```html
<div class="ls-card">
<form class="ls-form">
<section class="ls-form__section"><h3 class="ls-form__title">Household</h3>
<div class="ls-field"><label class="ls-label" for="hh">Household name</label><input class="ls-input" id="hh" value="Wilson house"></div>
<div class="ls-field"><label class="ls-label" for="inv">Invite link</label><div class="ls-field__row"><input class="ls-input" id="inv" value="https://example.com/join/8f2k" readonly aria-describedby="invh"><button class="ls-btn" type="button">Copy link</button></div><p class="ls-help" id="invh">Anyone with the link can join for 7 days.</p></div>
</section>
<section class="ls-form__section"><h3 class="ls-form__title">Import</h3>
<div class="ls-field"><label class="ls-label" for="imp">Statement file</label><input class="ls-file" type="file" id="imp" accept=".csv" aria-describedby="imph"><p class="ls-help" id="imph">CSV, up to 5 MB.</p></div>
<label class="ls-check"><input type="checkbox"> Skip rows already imported</label>
</section>
<div class="ls-form__actions"><button class="ls-btn ls-btn--primary" type="submit" disabled aria-describedby="saveh">Save changes</button><button class="ls-btn" type="button">Cancel</button></div>
<p class="ls-help" id="saveh">Change a setting to save.</p>
</form>
</div>
```

## Money

Amounts of money, typed and shown. Money is stored and sent as integer minor units with a currency (`amount_minor: 164000, currency: "GBP"`); these classes only display it.

- Input: `div.ls-money` in place of the `ls-input`, holding `span.ls-money__currency` (`aria-hidden="true"`, the symbol "£") and `input.ls-money__input` with `inputmode="decimal"`, `autocomplete="off"` and the field's `id`. The label says the currency when it matters ("Amount (£)"); the symbol is decoration. Digits are tabular and left-aligned, as typed.
- The wrapper is the visible box: it takes the focus ring, `data-invalid` and disabled styles like an `ls-input`, and fits in an `ls-field__row`. 36px tall; 44px with 16px text on a phone or touch screen.
- Accept what people type: "1,234.5", "£12", " 12.00 ". Parse to minor units on submit and send that; the API's problem+json decides what is valid and its error goes in the help line.
- Text: `span.ls-amount` for any amount outside a table (`td.num` already does this in a table): tabular numerals, never wrapped. Format with `Intl.NumberFormat` and the household's currency, never by hand. A negative amount has `ls-amount--negative` (`danger-ink`), keeps its minus sign, and says what it means in words beside it ("−£695 short"). Colour is never the only sign.
- Amounts change in place: no counting up.

```ts
const MINOR_PER_MAJOR = 100; // GBP, EUR and USD; other currencies read maximumFractionDigits from Intl.NumberFormat

// "£1,234.5" -> 123450. Returns null for text that isn't an amount, so the field can say so before sending.
export function parseMoney(text: string): number | null {
  const match = /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(text.replace(/[^\d.-]/g, ""));
  if (!match) return null;
  const [, sign, whole, fraction = ""] = match;
  const minor = Number(whole) * MINOR_PER_MAJOR + Number(fraction.padEnd(2, "0"));
  return sign ? -minor : minor;
}

export const formatMoney = (minor: number, currency: string, locale = "en-GB") =>
  new Intl.NumberFormat(locale, { style: "currency", currency }).format(minor / MINOR_PER_MAJOR);
```

Example markup:

```html
<div class="ls-stack">
<form class="ls-form">
<div class="ls-field"><label class="ls-label" for="amt">Amount</label><div class="ls-money"><span class="ls-money__currency" aria-hidden="true">£</span><input class="ls-money__input" id="amt" inputmode="decimal" autocomplete="off" value="164.00"></div></div>
<div class="ls-field" data-invalid><label class="ls-label" for="inc">Partner, paid on the 28th</label><div class="ls-money"><span class="ls-money__currency" aria-hidden="true">£</span><input class="ls-money__input" id="inc" inputmode="decimal" autocomplete="off" value="1,450.0.0" aria-invalid="true" aria-describedby="inch"></div><p class="ls-help" id="inch">Enter an amount such as 1,450.00.</p></div>
<div class="ls-field"><label class="ls-label" for="dd">Paid so far</label><div class="ls-money"><span class="ls-money__currency" aria-hidden="true">£</span><input class="ls-money__input" id="dd" inputmode="decimal" value="85.00" disabled></div></div>
</form>
<p>Left this month: <span class="ls-amount ls-amount--negative">−£695.00</span> short. Council tax is <span class="ls-amount">£164.00</span>.</p>
</div>
```

## Dates and times

One way to show a date in every app (#53). The API sends calendar days as plain dates (`YYYY-MM-DD`) and moments as UTC instants (ISO 8601 with `Z`), as the time rules require; these helpers only display them.

| Where | Shown as | Helper |
| --- | --- | --- |
| A day in a list, chip or table | "8 Nov"; "8 Nov 2025" outside the current year | `formatDay` |
| A day where the weekday matters (meals, a week) | "Mon 9 Nov" | `formatDay(day, today, { weekday: true })` |
| How far away a due day is | "today", "tomorrow", "in 3 days", "yesterday", "4 days ago" | `formatDaysAway` |
| When something happened (last synced, changed by) | "just now", "2 minutes ago", "3 hours ago", "yesterday", then "20 Oct" | `formatAgo` |

- The words are spelled out everywhere, a one-line meta row included: "2 hours ago", "4 days ago", never "2 h ago" or "4d" (#141). A screen reader reads an abbreviation letter by letter, and one formatter keeps every module the same. A meta row that runs out of room drops a part (who, then the badge) before it shortens a time.
- "Today" is the household's calendar day, worked out from the `Clock` port's instant in the household's time zone (`dayIn`), never `new Date()` in a component. Whether something is overdue comes from the API.
- Plain dates are formatted in UTC, so the 15th stays the 15th in every zone. Instants are turned into a day in the household's zone first.
- Times of day are 24-hour ("14:02") in `ls-amount`-style tabular figures. Full dates in prose spell the month: "1 December".
- An `<time datetime="2026-11-08">` element wraps any date shown, so it can be read and copied exactly.

`formatDay` and `formatDaysAway` take plain dates and ship in `@jameswilson1996/ui-tokens/days.js`; import them. `dayIn` and `formatAgo` start from an instant and a time zone, so they stay in the app:

```ts
import { formatDay, formatDaysAway } from "@jameswilson1996/ui-tokens/days.js";

const LOCALE = "en-GB";
const JUST_NOW_SECONDS = 45;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const DAYS_SHOWN_AS_AGO = 6;
const MS_PER_DAY = 86_400_000;

const relative = new Intl.RelativeTimeFormat(LOCALE, { numeric: "auto" });
const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / MS_PER_DAY);

/** The calendar day an instant falls on in a time zone, as "YYYY-MM-DD". today = dayIn(clock.now(), household.timeZone). */
export const dayIn = (instant: Date, timeZone: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(instant);

/** "just now", "2 minutes ago", "3 hours ago", then "yesterday" to "6 days ago", then the day. */
export function formatAgo(instant: string, now: Date, timeZone: string) {
  const seconds = Math.round((now.getTime() - new Date(instant).getTime()) / 1000);
  if (seconds < JUST_NOW_SECONDS) return "just now";
  const minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
  if (minutes < MINUTES_PER_HOUR) return relative.format(-minutes, "minute");
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  if (hours < HOURS_PER_DAY) return relative.format(-hours, "hour");
  const day = dayIn(new Date(instant), timeZone);
  const today = dayIn(now, timeZone);
  return -daysBetween(today, day) <= DAYS_SHOWN_AS_AGO ? formatDaysAway(day, today) : formatDay(day, today);
}
```

Tests pin the clock and cover both clock-change days, as the time rules say: `dayIn(new Date("2026-06-30T23:30:00Z"), "Europe/London")` is `"2026-07-01"`.

## Date picker

Every app picks a calendar day the same way, with Lilac & Sage's own calendar in place of the browser's, which looks different in each browser and ignores the theme (decided 8 November, #57). Typing stays the fastest route; the calendar is beside it.

- Field: an `ls-input` (not `type="date"`) in an `ls-field__row` with a calendar button: `ls-btn` holding a 16px Lucide `calendar` icon, `aria-label="Choose a date"` and `aria-haspopup="dialog"`. Help text says what to type: "Type a date like 1 Dec, or pick one."
- Enter counts as in any text field of the form (Form, `enterMovesOn`): it reads the day and moves on.
- Typing: `parseDay` reads it on blur and Enter, day first as in the UK ("1 Dec", "1/12", "1/12/2026", "2026-12-01", "today", "tomorrow", "yesterday"). Without a year it is the next such day on or after today. A field for the date of something already done (paid on, received on) passes `{ towards: "past" }` (`TOWARDS_PAST`), so a day without a year is the latest one on or before today: "20 Oct" typed on 26 October is this 20 October (#95). Such a field usually has a `max` of today too. It also reads the field's own form back ("Tue 1 Dec", "Fri, 1 Jan 2027"), so tabbing through a filled field or changing only the number keeps it valid (#81). The weekday is ignored, so "Tue 3 Dec" is the 3rd and the field then shows "Thu 3 Dec": the number is what someone just typed, and refusing it would be an error for a change they meant. The field then shows the day as `formatDay(day, today, { weekday: true })` ("Tue 1 Dec"). When `parseDay` returns null, the field gets `data-invalid` and its help says "Enter a date like 1 Dec 2026."; the value sent to the API stays the last good one.
- Calendar: the button opens it in an `ls-popover ls-popover--calendar` (`popover="auto"`, `role="dialog"`, `aria-label="Choose a date"`) below the field on desktop, and in an `ls-dialog--sheet` on a phone, with no URL param, as it belongs to its field. It opens on the field's month, or today's. Where `position-area` is missing (Safari), place it with `placePopover(popover, button)` from Popover, on `toggle` and on scroll and resize while open, as for any popover; it goes below the button and flips above when there's no room.
- Month: `div.ls-calendar` holds `div.ls-calendar__head` (previous month, `h2.ls-calendar__title` with `aria-live="polite"`, next month; the steps are `ls-btn ls-btn--ghost ls-calendar__step` with Lucide `chevron-left` and `chevron-right` and labels "Previous month" and "Next month") and `table.ls-calendar__grid` with `role="grid"`, `aria-labelledby` on the title, one `th` per weekday from Monday ("M" with `abbr="Monday"`), and a `td.ls-calendar__day` per day from `monthGrid`. Blank cells are empty `td`s.
- Days: each day cell carries `data-day`, `aria-label` from `dayLabel` ("Tuesday, 1 December 2026"), `aria-selected="true"` on the chosen one (filled `accent`), `aria-current="date"` on today (an `accent` ring), and `aria-disabled="true"` outside a min or max (`on-disabled`, not chosen). Only one day has `tabindex="0"`: the chosen day, else today, else the 1st; the rest have `tabindex="-1"`.
- Keyboard, from the WAI-ARIA date picker dialog pattern: arrows move by a day and a week, Home and End to the week's ends, Page Up and Page Down by a month (with Shift, a year); moving past the month shows the next one. Enter or Space picks, which closes the calendar, fills the field and returns focus to the calendar button. Escape closes only the calendar, never a dialog the field sits in, and returns focus to the button. `calendarKey(event, focusedDay, { min, max })` turns a key into what to do (below); a day outside the min or max can be focused but not picked.
- 36px days with a pointer, 44px on a phone or touch screen, where the month fills the sheet's width. Motion is the popover's or sheet's own.
- The value sent is the plain date (`YYYY-MM-DD`), never a time or an instant.

The helpers ship in `@jameswilson1996/ui-tokens/days.js`, with types (#82). Import them; don't copy them into the app. Everything takes and returns plain dates (`YYYY-MM-DD`), and "today" is always passed in from the household's day, so nothing reads the browser clock.

| Export | Does |
| --- | --- |
| `parseDay(text, today, { towards })` | A typed date as a plain date, or null; `towards: "past"` reads a yearless day back from today |
| `formatDay(day, today, { weekday })` | "1 Dec", "Tue 1 Dec", "Fri, 1 Jan 2027" |
| `monthGrid("2026-12")` | The month's weeks, Monday first, null for blank cells |
| `dayLabel(day)`, `monthLabel(month)` | "Tuesday, 1 December 2026", "December 2026" |
| `addDays(day, n)`, `addMonths(day, n)` | Day maths; `addMonths` keeps inside the month (31 Jan plus one is 28 Feb) |
| `moveFocus(day, key, shiftKey)` | The day an arrow, Home, End or Page key moves to |
| `isOutside(day, { min, max })` | Whether a day can't be picked |
| `calendarKey(event, day, { min, max })` | `{ type: "move", day }`, `{ type: "pick", day }`, `{ type: "close" }` or null |

The calendar's key handler, in React:

```tsx
import { calendarKey } from "@jameswilson1996/ui-tokens/days.js";

const onKeyDown = (e: React.KeyboardEvent<HTMLTableElement>) => {
  const action = calendarKey(e, focused, { min, max });
  if (!action) return;
  e.preventDefault();
  if (action.type === "move") setFocused(action.day); // a layout effect focuses the cell with that data-day; its month shows when it's another
  if (action.type === "pick") pick(action.day); // fill the field, close, return focus to the calendar button
  if (action.type === "close") {
    e.stopPropagation(); // so a dialog round the field stays open
    close();
  }
};
```

The package's tests cover the forms above, the field's weekday form, "1 Jan" typed on 8 November 2026 as `"2027-01-01"`, "29 Feb" as `"2028-02-29"`, "31/4/2026" and "1 Decx" as null, `addMonths("2026-01-31", 1)` as `"2026-02-28"`, both clock-change days, December 2026's first week starting on Tuesday the 1st, and every key.

Example markup (December 2026, the 1st chosen, today the 8th of November so no ring in this month):

```html
<div class="ls-field"><label class="ls-label" for="due">Next due</label>
<div class="ls-field__row"><input class="ls-input" id="due" value="Tue 1 Dec" autocomplete="off" aria-describedby="due-help"><button class="ls-btn" type="button" aria-label="Choose a date" aria-haspopup="dialog" popovertarget="due-cal"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></button></div>
<p class="ls-help" id="due-help">Type a date like 1 Dec, or pick one.</p></div>
<div class="ls-popover ls-popover--calendar" id="due-cal" popover role="dialog" aria-label="Choose a date">
<div class="ls-calendar">
<div class="ls-calendar__head"><button class="ls-btn ls-btn--ghost ls-calendar__step" type="button" aria-label="Previous month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><h2 class="ls-calendar__title" id="due-cal-title" aria-live="polite">December 2026</h2><button class="ls-btn ls-btn--ghost ls-calendar__step" type="button" aria-label="Next month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button></div>
<table class="ls-calendar__grid" role="grid" aria-labelledby="due-cal-title">
<thead><tr><th scope="col" abbr="Monday">M</th><th scope="col" abbr="Tuesday">T</th><th scope="col" abbr="Wednesday">W</th><th scope="col" abbr="Thursday">T</th><th scope="col" abbr="Friday">F</th><th scope="col" abbr="Saturday">S</th><th scope="col" abbr="Sunday">S</th></tr></thead>
<tbody>
<tr><td></td><td class="ls-calendar__day" data-day="2026-12-01" aria-label="Tuesday, 1 December 2026" aria-selected="true" tabindex="0">1</td><td class="ls-calendar__day" data-day="2026-12-02" aria-label="Wednesday, 2 December 2026" tabindex="-1">2</td><td class="ls-calendar__day" data-day="2026-12-03" aria-label="Thursday, 3 December 2026" tabindex="-1">3</td><td class="ls-calendar__day" data-day="2026-12-04" aria-label="Friday, 4 December 2026" tabindex="-1">4</td><td class="ls-calendar__day" data-day="2026-12-05" aria-label="Saturday, 5 December 2026" tabindex="-1">5</td><td class="ls-calendar__day" data-day="2026-12-06" aria-label="Sunday, 6 December 2026" tabindex="-1">6</td></tr>
<tr><td class="ls-calendar__day" data-day="2026-12-07" aria-label="Monday, 7 December 2026" tabindex="-1">7</td><td class="ls-calendar__day" data-day="2026-12-08" aria-label="Tuesday, 8 December 2026" tabindex="-1">8</td><td class="ls-calendar__day" data-day="2026-12-09" aria-label="Wednesday, 9 December 2026" tabindex="-1">9</td><td class="ls-calendar__day" data-day="2026-12-10" aria-label="Thursday, 10 December 2026" tabindex="-1">10</td><td class="ls-calendar__day" data-day="2026-12-11" aria-label="Friday, 11 December 2026" tabindex="-1">11</td><td class="ls-calendar__day" data-day="2026-12-12" aria-label="Saturday, 12 December 2026" tabindex="-1">12</td><td class="ls-calendar__day" data-day="2026-12-13" aria-label="Sunday, 13 December 2026" tabindex="-1">13</td></tr>
<!-- …the weeks of the 14th, 21st and 28th, from monthGrid("2026-12") -->
</tbody></table>
</div></div>
```

## Checkbox and Switch

`label.ls-check > input[type=checkbox] + text` for choices that are submitted with a form; `label.ls-switch > input[type=checkbox][role=switch] + text` for settings that apply immediately (the toggle dispatches a backend command at once).

- Consumer provides: the native input and its visible label text.
- Don't use a switch inside a form that has a Save button — use a checkbox.
- `ls-switch ls-switch--row` puts the switch at the end of a full-width row with a hairline under it, for a list of settings (#179). The input still comes first in the markup.
- A tick that finishes a step (in an `ls-checklist` or an `ls-list__row--done`) fills with sage, `success-ink`; one that selects or chooses is lilac (brand book, Colour).
- Motion is built in (#107): the box fills over `motion-quick` and the tick draws from its short arm to its long one over `motion-base`; unticking covers it again over `motion-quick`. Under reduced motion it is marked at once. In forced colours the tick is `CanvasText`.
- `ls-check` also holds a radio (`input[type=radio]`, drawn round with a dot), for a list of choices that each need a line of help. Group them in a `fieldset` with a `legend`, which the bundle draws as a label with no browser frame (#174). For short choices use `ls-segmented`; see Choosing one option.

Example markup:

```html
<div class="ls-row ls-row--loose"><label class="ls-check"><input type="checkbox" checked> Email me a weekly summary</label><label class="ls-check"><input type="checkbox"> Include archived</label><label class="ls-switch"><input type="checkbox" role="switch" checked> Notifications</label><label class="ls-switch"><input type="checkbox" role="switch"> Beta features</label></div>
```

## Choosing one option

Which control, by the number and length of the options (decided 8 November, #52):

| Options | Control |
| --- | --- |
| 2 to 4, each a word or two ("Alex", "Sam", "Split") | `ls-segmented` |
| 5 or more, a known short list (how often a bill repeats) | `ls-select` |
| Each needs a line of help to choose well | `ls-check` radios in a `fieldset` |
| A list of names people add to from the field (a category, an account, a tag) | `ls-combobox`: see below |
| Long or searched, or each option needs more than its name (meals with a photo, hundreds of payees) | A picker: see below |

A `fieldset` spaces its fields as `ls-form` does, and its ticks and switches 8px apart, so it needs no class (#174).

A list that can't grow from the field stays an `ls-select` or `ls-segmented`, however long: a bill's Paid by lists the household's people, who are added in Settings. Never use `<datalist>`: each browser draws it differently, it can't be styled, and on Android it lists nothing until you type (#105).

### Segmented control

`div.ls-segmented` with `role="radiogroup"` and `aria-labelledby` pointing at the field's label, holding one `label.ls-segmented__option` per choice, each wrapping a real `input[type=radio]` (same `name`) and its text. The inputs are invisible and cover their option, so the browser gives the arrow keys, the form value and the group's name.

- The chosen option fills with `accent-soft` and `on-accent-soft`. Focus shows the ring on the option.
- The fill slides to the new option over `motion-base` (#107): put `span.ls-marker` with `aria-hidden="true"` first in the control and place it with `placeMarker(marker, option)` from `@jameswilson1996/ui-tokens/motion.js` on mount, when the choice changes, and with `{ animate: false }` when the control resizes (a `ResizeObserver`) or fonts load. The option is the checked `label.ls-segmented__option`. Until it is placed the option keeps its own fill, so a page that never calls it still works.
- `placeMarker` measures in the control's own coordinates, so a control placed inside a popover that is still growing in (`ls-grow`, from `scale: 0.96`) gets the right fill, with no re-place on `animationend` (#145). A slide starts two animation frames after the call: no frames run while a view transition renders the new page, so a slide asked for then plays once the page is drawn instead of ending unseen (#148). A jump (`{ animate: false }`, or the first placement) applies at once.
- 36px tall with a pointer. On a phone or touch screen it is 44px and fills the field's width.
- It submits with the form like any radio. For a setting that applies at once (Appearance), send the command on `change`.

```html
<div class="ls-field"><span class="ls-label" id="paid-label">Paid by</span>
<div class="ls-segmented" role="radiogroup" aria-labelledby="paid-label"><span class="ls-marker" aria-hidden="true"></span><label class="ls-segmented__option"><input type="radio" name="paidBy" value="alex" checked>Alex</label><label class="ls-segmented__option"><input type="radio" name="paidBy" value="sam">Sam</label><label class="ls-segmented__option"><input type="radio" name="paidBy" value="split">Split</label></div></div>
```

### Combobox

Choose one, or add a new one (#105). An `ls-input` drawn like an `ls-select`, empty or filled, with its list in an `ls-popover--listbox`. Typing filters the list, and where the field can add, the last option is Add "<typed text>". It follows the WAI-ARIA 1.2 combobox pattern with a listbox, list autocomplete and manual selection.

- Field: `div.ls-combobox` in the `ls-field` holds `input.ls-input` with `role="combobox"`, `aria-expanded`, `aria-controls` (the list's id), `aria-autocomplete="list"`, `autocomplete="off"` and `aria-describedby` for any help, then `svg.ls-combobox__icon` (a 16px Lucide `chevron-down`, `aria-hidden="true"`), which turns over while the list is open. The input shows the current entry's name.
- Optional: the label carries "(optional)" and the empty input has `placeholder="None"`, drawn in ink as a select shows its value. While nothing is typed the list starts with a None row, which empties the field. A required field has no None and no placeholder; set `required` on the input.
- List: `div.ls-popover.ls-popover--listbox` (`popover="manual"`, so a tap in the input doesn't close it) holding `ul.ls-combobox__list` with `role="listbox"`, `aria-label` set to the field's label, and one `li.ls-combobox__option` with `role="option"` and an id per row. Show it with `showPopover({ source: input })`, so it anchors below the input and is at least as wide. Where `position-area` is missing (Safari), place it with `placePopover(popover, input)` from Popover and set `--ls-combobox-width` on it to the input's width.
- Rows: the entries matching the text, those starting with it first, then Add "Gym" (`ls-combobox__option--add`, a 16px Lucide `plus` before the text) when the text isn't already an entry. The current entry has `data-current` and a 16px Lucide `check` as `svg.ls-combobox__tick` at the row's end. Rows are 36px with a pointer and 44px with 16px text on a phone or touch screen; the list scrolls past `listbox-height` (296px). When nothing matches and the field can't add, the list holds `p.ls-combobox__empty` instead: "No accounts match "Bark"".
- Focus stays in the input. The active row has `aria-selected="true"` (filled `accent-soft`), the input's `aria-activedescendant` names it, and it scrolls into view with `scrollIntoView({ block: "nearest" })`. Typing clears the active row.
- Pointer and touch: a click or tap in the input opens the list with every entry, a tap on a row picks it, and a tap outside settles the field.
- Keyboard: Down opens the list on its first row (Alt+Down opens it with none active) and Up on its last; with the list open they move and wrap. Enter picks the active row. Escape and Alt+Up close the list and put the text back to the current value; Escape never closes a dialog the field sits in. Tab settles the field and moves on. Home, End and the other keys edit the text. `comboboxKey(event, { open, active, count })` turns a key into what to do.
- Picking a row closes the list and fills the input with the entry's name, or empties it for None. Leaving the field without a pick settles it with `settle`: text naming an entry exactly ("gym", "Gym ") picks that entry, an optional field left blank is None, and anything else goes back to the current value. A new entry is only added by choosing Add, never by typing a name and moving on.
- Add: the backend creates the entry. Either the form's command takes the new name (`categoryName: "Gym"` in place of `categoryId`), or picking Add sends the create command (`POST /categories` with an `Idempotency-Key`) and the field holds the new id once it succeeds, with the row `aria-busy="true"` meanwhile. A failure shows in the field's help, as any field error does. The client never decides the name is free or valid; the backend's problem+json says.
- Screen readers hear how many rows the list has after each change, from an `ls-sr-only` live region in the field: "4 categories", "No categories match "Bark"".
- Where to use it, and where not: see the table in Choosing one option. A fixed list is an `ls-select`; a list whose options need more than a name is a Picker.

The helpers ship in `@jameswilson1996/ui-tokens/combobox.js`, with types. Import them; don't copy them into the app. Entries are `{ value, label }`: the id the API sends and the name people see.

| Export | Does |
| --- | --- |
| `comboboxOptions(entries, text, { optional, canAdd })` | The rows for the typed text: None, the matching entries, then Add |
| `matchEntries(entries, text)`, `findEntry(entries, text)` | Entries containing the text, those starting with it first; the entry named exactly. Case and accents are ignored ("cafe" finds "Café") |
| `comboboxKey(event, { open, active, count })` | `{ type: "open", active }`, `{ type: "move", active }`, `{ type: "pick", active }`, `{ type: "close" }`, `{ type: "settle" }` or null |
| `settle(entries, text, current, { optional })` | The value when focus leaves without a pick |
| `NONE_LABEL`, `addLabel(text)`, `OPTION_NONE`, `OPTION_ENTRY`, `OPTION_ADD` | "None", Add "Gym", and each row's `type` |

The input's key handler, in React:

```tsx
import { comboboxKey, comboboxOptions, settle } from "@jameswilson1996/ui-tokens/combobox.js";

const options = comboboxOptions(entries, text, { optional, canAdd });
const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  const action = comboboxKey(e, { open, active, count: options.length });
  if (!action) return;
  if (action.type === "settle") return finish(settle(entries, text, current, { optional })); // Tab still moves focus on
  e.preventDefault();
  if (action.type === "open") show(action.active);
  if (action.type === "move") setActive(action.active);
  if (action.type === "pick") choose(options[action.active]); // an Add row sends the create command
  if (action.type === "close") {
    e.stopPropagation(); // so a dialog round the field stays open
    hide();
    setText(current?.label ?? "");
  }
};
```

The package's tests cover the order of matches, "cafe" finding "Café", None only while nothing is typed, Add only for text that isn't an entry, every key, and settling an exact name, a blank optional field and unknown text.

Example markup (a bill's Category, optional, "g" typed, Groceries the current value and Gym active):

```html
<div class="ls-field"><label class="ls-label" for="cat">Category <span class="ls-label__optional">(optional)</span></label>
<div class="ls-combobox"><input class="ls-input" id="cat" value="g" placeholder="None" role="combobox" aria-expanded="true" aria-controls="cat-list" aria-autocomplete="list" aria-activedescendant="cat-gym" autocomplete="off"><svg class="ls-combobox__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></div>
<p class="ls-sr-only" aria-live="polite">3 categories</p></div>
<div class="ls-popover ls-popover--listbox" id="cat-pop" popover="manual">
<ul class="ls-combobox__list" id="cat-list" role="listbox" aria-label="Category">
<li class="ls-combobox__option" id="cat-groceries" role="option" aria-selected="false" data-current>Groceries<svg class="ls-combobox__tick" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></li>
<li class="ls-combobox__option" id="cat-gym" role="option" aria-selected="true">Gym</li>
<li class="ls-combobox__option" id="cat-energy" role="option" aria-selected="false">Energy</li>
<li class="ls-combobox__option ls-combobox__option--add" id="cat-add" role="option" aria-selected="false"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5v14"/></svg>Add "g"</li>
</ul></div>
```

### Picker

For a long or searched list, or options that need more than a name, a button in the field shows the current value ("Chilli" or "Choose a meal") and opens an `ls-dialog` (an `ls-dialog--sheet` on a phone) with the open state in the URL. The dialog holds an `ls-input` search at the top, then an `ls-list` of options, recent ones first. Typing filters the list; picking one closes the dialog, fills the field and returns focus to its button. When nothing matches, the list's place shows "No meals match "chill"" and, where the user may add one, an Add button for what they typed. No new classes: it is built from Field, Dialog, Sheet and List.

## Appearance

Each device can follow the OS theme or keep its own (decided 8 November, #50). The setting is an `ls-segmented` with three options, Match device, Light and Dark, with "Saved on this device only." as its help. It applies at once, with no Save. Apply it through `switchTheme(() => (root.dataset.theme = theme))` from `@jameswilson1996/ui-tokens/motion.js`, so the window crossfades over `motion-base` (#109); a change of the OS theme while the app is open goes through it too.

- The choice lives in `localStorage` on the device, never on the server. Match device stores nothing.
- Below it, in the same card, an `ls-switch` "Keep messages until I close them", with the help "Messages with Undo stay until you close them." (#129). It saves on change to `localStorage` (`ls-keep-toasts`), and the toast region passes `{ keep: true }` to `toastTimer` while it is on (Toast).
- The inline script in `<head>` reads it before first paint, so the page never flashes the wrong theme, and sets `theme-color` to match. It goes after the `tokens.css` link. Match device follows the OS live, while the page is open.

```html
<script>
  // Before first paint: this device's choice, else the OS. The key matches APPEARANCE_KEY in appearance.ts.
  (() => {
    let pick = null;
    try { pick = localStorage.getItem("ls-appearance"); } catch { /* storage blocked: follow the OS */ }
    const dark = pick ? pick === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    const root = document.documentElement;
    root.dataset.theme = dark ? "dark" : "light";
    // The browser bar matches the page; tokens.css is linked above this script, so --bg is ready.
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim());
  })();
</script>
```

```ts
export const APPEARANCE_KEY = "ls-appearance";
export const APPEARANCES = ["match", "light", "dark"] as const;
export type Appearance = (typeof APPEARANCES)[number];

const osDark = matchMedia("(prefers-color-scheme: dark)");

export function readAppearance(): Appearance {
  try {
    const stored = localStorage.getItem(APPEARANCE_KEY);
    return stored === "light" || stored === "dark" ? stored : "match";
  } catch {
    return "match";
  }
}

export function applyAppearance(choice: Appearance = readAppearance()) {
  const dark = choice === "match" ? osDark.matches : choice === "dark";
  const root = document.documentElement;
  root.dataset.theme = dark ? "dark" : "light";
  // The phone's browser bar and the installed app's title bar follow the page (see App shell).
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim());
}

export function setAppearance(choice: Appearance) {
  try {
    if (choice === "match") localStorage.removeItem(APPEARANCE_KEY);
    else localStorage.setItem(APPEARANCE_KEY, choice);
  } catch {
    // Storage blocked: the choice lasts until the page closes.
  }
  applyAppearance(choice);
}

// Match device follows the OS while the page is open.
osDark.addEventListener("change", () => applyAppearance());
```

```html
<div class="ls-field"><span class="ls-label" id="appearance-label">Appearance</span>
<div class="ls-segmented" role="radiogroup" aria-labelledby="appearance-label" aria-describedby="appearance-help"><label class="ls-segmented__option"><input type="radio" name="appearance" value="match" checked>Match device</label><label class="ls-segmented__option"><input type="radio" name="appearance" value="light">Light</label><label class="ls-segmented__option"><input type="radio" name="appearance" value="dark">Dark</label></div>
<p class="ls-help" id="appearance-help">Saved on this device only.</p></div>
```

## Settings

How an app with several areas lays out its settings, and where each setting lives (decided 12 November, #101). Nav says to group extras under Settings; this is what Settings is.

Layout:

- Settings is one place, in the sidebar and in the account menu on a phone, with the page header's tabs: **Household** first (the household, its people and invites), then one tab per area that has settings, in the nav's order ("Budget", "Meals", "Shopping"), then **This device** last (Appearance, then Sign out). Each tab is its own route (`/settings/budget`), so an area can link straight to its settings and Back returns there.
- An app with 6 sections or fewer in all uses one page with no tabs, in the same order. Past 6 sections, or once two areas have settings, it uses the tabs. A tab that would hold one switch goes in Household instead.
- Each tab is a run of `section.ls-setting`s in an `ls-main--narrow` page (#179), one per group, each with `div.ls-setting__head` (an `h2.ls-setting__title` and an optional `ls-help`) and its controls. A strong line parts them, and from 641px the title stands beside the controls. A tab holds 5 at most; a sixth means the area needs splitting or a setting belongs elsewhere (below).
- Switching tabs pages the `ls-tab-panel` sideways the way the tabs lie, by a tap or, on a phone, a swipe (Navigation motion).

Where each setting lives:

| Setting | Where |
| --- | --- |
| Household-wide (name, time zone, people) | Settings › Household |
| One area's own (Budget's pay day, Meals' week start) | Settings › that area |
| One record's own (a board's columns, a bill's reminders) | A page one level below the record ("Board settings", `ls-drill`), linked from the record's More menu |
| This device only (Appearance, folds) | Settings › This device |
| Notifications (#133) | The device's switch in Settings › This device; each kind's switch in one Notifications section in Settings › Household, listing every area's kinds. See Notifications |
| A quick setting used while working (the week's start day on the Meals page) | A sheet over the page that changes the same value as the Settings tab; no second copy of the setting |

- An area's More menu has "Budget settings", a link to `/settings/budget`. Following it fades through, as any link to another place does (Navigation motion), and Back fades through to the area again.
- A one-off action (an import, a restore from a backup, a reset) sits in its own section at the end of its area's tab, with a default button that opens a dialog. It shows while it can run: an import from another app hides once something has been imported, and comes back if the API says it may run again (`allowedActions`). It is never a panel that appears only during the action.

Saving:

- A section of fields has one Save button in its `ls-form__actions` ("Save budget settings"). The toast names what was saved: "Budget settings saved". Unsaved changes follow Unsaved changes in Dialog.
- Switches and `ls-segmented` controls that stand alone in a section save on change, with no button, each change its own command; a toast confirms only when the change isn't visible where it was made. A section mixes neither: a switch in a section with a Save button is a checkbox (Checkbox and Switch).
- Appearance saves on change, on the device only (see Appearance).

```html
<header class="ls-page-header">
<div class="ls-page-header__main"><div class="ls-page-header__heading"><h1 class="ls-page-header__title" tabindex="-1">Settings</h1></div></div>
<div class="ls-tabs ls-page-header__tabs" role="tablist" aria-label="Settings"><a class="ls-tab" role="tab" href="/settings" aria-selected="false">Household</a><a class="ls-tab" role="tab" href="/settings/budget" aria-selected="true">Budget</a><a class="ls-tab" role="tab" href="/settings/meals" aria-selected="false">Meals</a><a class="ls-tab" role="tab" href="/settings/device" aria-selected="false">This device</a></div>
</header>
<div class="ls-tab-panel">
<section class="ls-setting" aria-labelledby="pay-title"><div class="ls-setting__head"><h2 class="ls-setting__title" id="pay-title">Pay day</h2></div><form class="ls-form">…<div class="ls-form__actions"><button class="ls-btn ls-btn--primary" type="submit">Save budget settings</button></div></form></section>
<section class="ls-setting" aria-labelledby="import-title"><div class="ls-setting__head"><h2 class="ls-setting__title" id="import-title">Import from a spreadsheet</h2></div><div class="ls-stack"><p class="ls-lead">Bring in last year's bills from a CSV file.</p><div><button class="ls-btn" type="button">Import bills</button></div></div></section>
</div>
```

## Notifications

Phone and desktop notifications for things with a time: a bill due, a meal to defrost (#133). The browser's permission prompt can be shown once: after a refusal the page can't ask again, so asking at the wrong moment loses the feature on that phone for good.

Where the switches live:

- **This device**: one `ls-switch` "Notifications on this device" in Settings › This device, since a push subscription belongs to a device and its browser. Turning it on is the tap that asks the browser's permission; turning it off removes the subscription.
- **What to be told about**: one Notifications section in Settings › Household, an `ls-switch` per kind, grouped under each area's name in the nav's order ("Budget: A bill is due", "Meals: Defrost tonight's meal"). These belong to the member, not the device, so they follow them to every device that is on. Decided once for every app: kinds never sit in each area's own tab, so there is one place to look.

When to ask:

- Only after a tap that asks for it: the device switch, or an offer at the moment the value is clear. Never on first load, at sign-in, or from a timer.
- The offer is an `ls-card` in place on the page that just showed the value, such as under a bill list after the first bill with a due date is added: "Get a note the morning a bill is due?", with `ls-btn--primary` "Turn on" and `ls-btn--ghost` "Not now". Turn on asks the browser, then turns on the device and that one kind. Not now hides the offer for 30 days on this device (`localStorage`).
- Where the browser has already refused (`Notification.permission === "denied"`) or can't notify (no Push API, an iPhone browser tab that isn't installed), the offer never shows.

Refused:

- The device switch shows off and disabled with `aria-describedby` on one help line saying how to allow it: "Notifications are blocked for Hearth. Allow them in your phone's settings for this app, then come back." Opening Settings re-reads the permission, so allowing it there turns the switch back on without a reload.

What a notification says:

- One line naming the thing and when: "Council tax is due today", "Defrost the lasagne for tonight". Its title is the app's name. Tapping it opens the page that shows the thing (the bill's dialog URL), focused on it.
- On the lock screen, where names may be private, the body is a count: "1 bill due today". Use the notification's own privacy setting where the platform has one.
- A kind sends at the household's local morning (08:00 in its time zone) unless the kind has its own time; the server computes each occurrence in UTC.

```html
<section class="ls-card" aria-labelledby="notify-offer-title">
<h2 class="ls-card__title" id="notify-offer-title">Get a note the morning a bill is due?</h2>
<p class="ls-card__meta">On this device, at 8:00 on the day.</p>
<div class="ls-card__foot"><button class="ls-btn ls-btn--primary ls-btn--sm" type="button">Turn on</button><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button">Not now</button></div>
</section>
```

The refused state in Settings › This device:

```html
<div class="ls-field"><label class="ls-switch"><input type="checkbox" role="switch" disabled aria-describedby="notify-help"> Notifications on this device</label>
<p class="ls-help" id="notify-help">Notifications are blocked for Hearth. Allow them in your phone's settings for this app, then come back.</p></div>
```

## Badge

A one- or two-word status beside an item. Tones: neutral (default), `--accent`, `--success`, `--warning`, `--danger`, `--info`. Add `span.ls-dot` for live states.

- One line: the badge doesn't wrap, so in a narrow table cell the column widens to fit it. Keep the word short ("Due in 17 days" at most).
- Consumer provides: the word. Colour never carries meaning alone — the word must say it ("Failed", not just a rose chip).
- Statuses map 1:1 to the backend's state enum; render the label the API sends rather than re-deriving state in the client.

Example markup:

```html
<div class="ls-row"><span class="ls-badge">Draft</span><span class="ls-badge ls-badge--accent">In review</span><span class="ls-badge ls-badge--success"><span class="ls-dot"></span>Active</span><span class="ls-badge ls-badge--warning">Expiring</span><span class="ls-badge ls-badge--danger">Failed</span><span class="ls-badge ls-badge--info">Scheduled</span></div>
```

## Alert

An inline message about the current page. `div.ls-alert.ls-alert--{info|success|warning|danger}` with an icon and text; `role="status"` for info/success, `role="alert"` for warning/danger.

- Consumer provides: the icon (Lucide, 20px, `currentColor`), a bold lead phrase, and one sentence.
- An action (#175): `ls-btn ls-btn--sm ls-alert__action` as the last child ("Try now", "Reopen"). The words take the rest of the line.
- Use for persistent conditions ("This workspace is read-only"). Transient confirmations go in an `ls-toast`.

Example markup:

```html
<div class="ls-stack">
<div class="ls-alert ls-alert--info" role="status"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><div><strong>Heads up.</strong> Imports run overnight; results appear by 7am.</div></div>
<div class="ls-alert ls-alert--success" role="status"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg><div><strong>Saved.</strong> Your changes are live for everyone.</div></div>
<div class="ls-alert ls-alert--warning" role="alert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/></svg><div><strong>Plan limit close.</strong> 92 of 100 seats used.</div></div>
<div class="ls-alert ls-alert--danger" role="alert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg><div><strong>Sync failed.</strong> The billing service didn't respond. Try again in a minute.</div></div>
</div>
```

## Toast

Confirms that a command worked, with at most one action, usually Undo: "Netflix marked paid · Undo". It sits at the bottom centre of the window and leaves after 6 seconds. Every module uses this one pattern; don't build inline notices for confirmations.

`div.ls-toasts` is the live region, `role="status"`, rendered once at the app root and empty until a toast arrives. Each toast is `div.ls-toast` holding `p.ls-toast__text` and an optional `button.ls-toast__action`.

- One toast at a time. A new toast replaces the current one at once, without the leaving animation.
- Text: the item first, then what happened to it in the past tense: "Council tax marked paid", "Milk removed", "#12 deleted", "3 items moved to Bought" (#141). A change by someone else names them first: "Sam added Bread". A toast is a phrase with no full stop. One line where it fits; it wraps on a phone.
- Action: one verb ("Undo", "View"). Undo sends the inverse command to the backend; the UI never restores state by itself. Never put a destructive action in a toast.
- Timing: `TOAST_MS` (6 seconds, the `motion-toast` token), held while a mouse is over the toast or focus is inside it, so it can be read and reached, then running on with the time left. Use `toastTimer(toast, dismiss)` from `@jameswilson1996/ui-tokens/motion.js`: it holds the timer and the countdown line together and returns a stop function.
- Reaching the action (#129): the region sits at the end of `body`, too far to Tab or swipe to in 6 seconds, so the action has a key. `z` runs the current toast's Undo from anywhere on the page, and moves focus to any other action ("View"), which holds the toast (Keyboard). Undo carries `aria-keyshortcuts="z"`, and the toast's text ends with `span.ls-sr-only` " Press Z to undo." (" Press Z to go to View." for another action), so a screen reader hears the way to it when the toast is announced.
- Keeping toasts (#129, WCAG 2.2.1): Settings › This device has a switch, "Keep messages until I close them", saved on the device like Appearance. When it is on, pass `{ keep: true }` to `toastTimer`: the toast never times out and shows no countdown (`ls-toast--kept`), and it gets a close button, `button.ls-toast__close` with `aria-label="Close"` and a 16px Lucide `x`, after the action. It still goes when the next toast replaces it.
- Countdown (#107): a toast with an action shows a 2px `toast-action` hairline along its bottom edge that empties over its 6 seconds, so it shows how long Undo stays. It holds with the toast (`ls-toast--held`, set by `toastTimer`). Under reduced motion it empties in six steps, one a second. Escape dismisses it when focus is inside. Errors from a form are an `ls-alert` or a field error, not a toast; a one-tap action that failed gets a toast with Try again in place of its success toast (see Loading and errors).
- Position: `space-5` above the bottom edge plus the safe area. At 640px and below, when the page has an `ls-tabbar`, it sits above the bar, above a docked quick add however tall its suggestions make it (#162), and above running timers (Timer bar). While an `ls-selectbar` shows, it stands one toast height higher, over the bar (#154). It is `toast-width` (440px) at most and the viewport width less `overlay-margin` on each side.
- Colours: `toast` with `on-toast` text and `toast-action` for the button. The fill is darker than the page in light and lighter in dark, so it stands out over any surface.
- A dialog is in the top layer and covers the toast. If a command in a dialog closes it, show the toast after the dialog closes.
- Motion is built in: the toast rises 8px and fades in over `motion-base`. To dismiss, add `ls-toast--leaving`: it fades and drops 8px over `motion-quick` with `ease-exit`; remove the element on `animationend`. Under reduced motion both run in 0ms and `animationend` still fires.

```ts
import { toastTimer } from "@jameswilson1996/ui-tokens/motion.js";

// Shows one toast, replacing any current one. Returns a function that dismisses it.
export function showToast(region: HTMLElement, text: string, action?: { label: string; run: () => void }) {
  region.replaceChildren();
  const toast = document.createElement("div");
  toast.className = "ls-toast";
  const p = document.createElement("p");
  p.className = "ls-toast__text";
  p.textContent = text;
  toast.append(p);
  const dismiss = () => {
    stopTimer();
    toast.classList.add("ls-toast--leaving");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
  };
  if (action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ls-toast__action";
    button.textContent = action.label;
    // The z shortcut runs Undo; any other action is focused by it instead (Keyboard).
    if (action.label === "Undo") button.setAttribute("aria-keyshortcuts", "z");
    const hint = document.createElement("span");
    hint.className = "ls-sr-only";
    hint.textContent = action.label === "Undo" ? " Press Z to undo." : ` Press Z to go to ${action.label}.`;
    p.append(hint);
    button.addEventListener("click", () => { action.run(); dismiss(); });
    toast.append(button);
  }
  const stopTimer = toastTimer(toast, dismiss);
  toast.addEventListener("keydown", (e) => e.key === "Escape" && dismiss());
  region.append(toast);
  return dismiss;
}
```

In React, keep the current toast in one context at the app root and render the region there; modules call `useToast()` after a mutation succeeds.

Example markup:

```html
<div class="ls-stack">
<div class="ls-toast"><p class="ls-toast__text">Netflix marked paid<span class="ls-sr-only"> Press Z to undo.</span></p><button class="ls-toast__action" type="button" aria-keyshortcuts="z">Undo</button></div>
<div class="ls-toast"><p class="ls-toast__text">3 items moved to Bought<span class="ls-sr-only"> Press Z to undo.</span></p><button class="ls-toast__action" type="button" aria-keyshortcuts="z">Undo</button></div>
<div class="ls-toast ls-toast--kept"><p class="ls-toast__text">Milk removed<span class="ls-sr-only"> Press Z to undo.</span></p><button class="ls-toast__action" type="button" aria-keyshortcuts="z">Undo</button><button class="ls-toast__close" type="button" aria-label="Close"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
<div class="ls-toast"><p class="ls-toast__text">Settings saved</p></div>
</div>
```

At the app root (empty until a toast arrives):

```html
<div class="ls-toasts" role="status"></div>
```

## Timer bar

Things that run while you move round the app, such as cooking timers, in view and in reach on every page (#165). `div.ls-timerbar[role=region]` with `aria-label="Timers"` sits outside `ls-main`, after the `ls-tabbar` and before `ls-toasts`. It is on the page from the start and hidden while empty.

Each timer is `div.ls-timerbar__timer`: a 20px Lucide `timer`, `div.ls-timerbar__text` (`p.ls-timerbar__name`, "Step 3 · Chicken tikka masala", over `p.ls-timerbar__time`, "7:42" or "1:02:15") and `div.ls-timerbar__actions` with ghost small buttons, "+1 min" and `ls-timerbar__stop`, a Lucide `x` whose `aria-label` names the timer ("Stop the step 3 timer").

- Order: the soonest to end comes first in the markup and sits at the bottom, nearest the thumb.
- The time is no live region, since it would speak every second. The buttons take `aria-describedby` with the text's id, so a screen reader hears the name and the time left when focus reaches one.
- Done: the row takes `ls-timerbar__timer--done`, the icon becomes `bell`, the time reads "Done", and one labelled primary Stop takes the buttons' place. Render it as a new element with `role="alert"`, so it is announced once.
- Phone: docked above the tab bar, or above a docked quick add, `space-3` from each side. Wider: bottom right of the page, 360px wide.
- Room: every row is `timer-height` (60px at the default text size), so the bundle knows the bar's height without measuring. The page's end, the floating primary, the selection bar and toasts all move up by it. Four or more timers scroll, with half a row showing, and the bar never covers more than a third of the screen.
- Motion: a row rises 8px as it fades in over `motion-base`. To remove one, add `ls-timerbar__timer--leaving` and drop it on `animationend`. Under reduced motion it only fades.
- The count comes from the timer's end instant, so a phone that slept shows the right time when it wakes.

```html
<div class="ls-timerbar" role="region" aria-label="Timers">
<div class="ls-timerbar__timer ls-timerbar__timer--done" role="alert"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><div class="ls-timerbar__text" id="timer-1"><p class="ls-timerbar__name">Step 2 · Rice</p><p class="ls-timerbar__time">Done</p></div><div class="ls-timerbar__actions"><button class="ls-btn ls-btn--primary ls-btn--sm" type="button" aria-describedby="timer-1">Stop</button></div></div>
<div class="ls-timerbar__timer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/></svg><div class="ls-timerbar__text" id="timer-2"><p class="ls-timerbar__name">Step 3 · Chicken tikka masala</p><p class="ls-timerbar__time">7:42</p></div><div class="ls-timerbar__actions"><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button" aria-describedby="timer-2">+1 min</button><button class="ls-btn ls-btn--ghost ls-btn--sm ls-timerbar__stop" type="button" aria-label="Stop the step 3 timer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div></div>
</div>
```

## Stat

One figure that answers a question at a glance: "Left this month", "Due this week". `dl.ls-stats` holds one or more `div.ls-stat`, each with `dt.ls-stat__label`, `dd.ls-stat__value` and an optional `dd.ls-stat__sub`.

- Label: what the figure is, in a few words. Value: the figure itself, tabular, formatted with `Intl.NumberFormat` (30px; 24px on a phone). Sub-line: what it is made of ("Income £3,200 · Bills £3,895") or when it was true.
- Status: an `ls-badge` inside the value, after the figure ("Short", "On track"), mapped 1:1 from the API's state. The figure stays `ink`; the badge carries the tone and the word.
- A row of stats wraps: as many 160px columns as fit (140px on a phone). Put stats in an `ls-card` when they sit among other content.
- A stat beats a chart when one number answers the question. Use a chart for a trend over time, and a stat for where things stand now.
- Figures change in place: no counting up. A figure a command changed rolls with `ls-amount` (Amounts in Motion utilities), so put the figure in `span.ls-amount` inside the value, before its badge (#120). Old and new share one cell, so the badge beside it never moves.

Example markup:

```html
<dl class="ls-stats">
<div class="ls-stat"><dt class="ls-stat__label">Left this month</dt><dd class="ls-stat__value">−£695<span class="ls-badge ls-badge--danger">Short</span></dd><dd class="ls-stat__sub">Income £3,200 · Bills £3,895</dd></div>
<div class="ls-stat"><dt class="ls-stat__label">Due this week</dt><dd class="ls-stat__value">3 bills</dd><dd class="ls-stat__sub">£218.00 in total</dd></div>
<div class="ls-stat"><dt class="ls-stat__label">Spent so far</dt><dd class="ls-stat__value">£2,140<span class="ls-badge ls-badge--success">On track</span></dd></div>
</dl>
```

### Statement

Where things stand, said in one sentence with its figures (#121): `p.ls-statement`, 22px regular (18px on a phone) with the figures in `b`, tabular. Under it, the totals that sentence draws on are an `ls-stats` row. For a page's or a card's main summary ("You've spent £2,140 of £3,200 this month, with £1,755 still due."); one figure alone is an `ls-stat`.

- The sentence comes from the API's numbers, formatted with `Intl.NumberFormat`, in the voice of a toast: plain, no exclamation.
- A figure a command changed rolls with `ls-amount` inside its `b`.

```html
<div class="ls-card ls-stack">
<p class="ls-statement">You've spent <b>£2,140</b> of <b>£3,200</b> this month, with <b>£1,755</b> still due.</p>
<dl class="ls-stats"><div class="ls-stat"><dt class="ls-stat__label">Income</dt><dd class="ls-stat__value">£3,200</dd></div><div class="ls-stat"><dt class="ls-stat__label">Bills</dt><dd class="ls-stat__value">£3,895</dd></div><div class="ls-stat"><dt class="ls-stat__label">Left</dt><dd class="ls-stat__value">−£695<span class="ls-badge ls-badge--danger">Short</span></dd></div></dl>
</div>
```

## Card

A bounded group of related content. `div.ls-card` (border only) or add `ls-card--raised` to lift with `shadow-sm`. Optional `h3.ls-card__title`, `p.ls-card__meta`, `div.ls-card__foot`.

- Consumer provides: content and, if actionable, buttons in the foot.
- Prefer the `line` border over shadows; never stack cards inside cards.
- Lay out a set of cards in `div.ls-cards`: a grid with `space-5` gaps and columns at least 260px wide.

Example markup:

```html
<div class="ls-cards">
<div class="ls-card"><h3 class="ls-card__title">Quarterly review</h3><p class="ls-card__meta">Updated 2 hours ago · 4 contributors</p><div class="ls-card__foot"><button class="ls-btn ls-btn--sm ls-btn--primary">Open</button><button class="ls-btn ls-btn--sm ls-btn--ghost">Share</button></div></div>
<div class="ls-card ls-card--raised"><h3 class="ls-card__title">Raised card</h3><p class="ls-card__meta">Use sparingly, such as a draggable item or a featured panel.</p><div class="ls-card__foot"><span class="ls-badge ls-badge--success">Active</span></div></div>
</div>
```

### Card head

A card's or a section's title with its links or actions (#121): `div.ls-card-head` holds the heading, then `div.ls-card-head__links` (links in `link` colour) or the actions (an `ls-btn--sm`, a More button). They share the title's baseline and wrap under it when there is no room. A count after the title is `span.ls-count` ("To get 8"). On a phone each link has a 44px target.

```html
<div class="ls-cards">
<div class="ls-card"><div class="ls-card-head"><h3 class="ls-card__title">Yearly costs</h3><div class="ls-card-head__links"><a href="#">All bills</a><a href="#">Export</a></div></div></div>
<div class="ls-card"><div class="ls-card-head"><h3 class="ls-card__title">To get <span class="ls-count">8</span></h3><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button">Clear picked up</button></div></div>
</div>
```

### Lead and muted text

- `p.ls-lead`: one or two sentences under a heading that say what the section holds or where it stands ("Five dinners planned. Thursday and Sunday are open."). 15px `ink-muted`, 60 characters wide at most. One per section.
- `span.ls-muted`: a quieter run inside a line ("Fish pie · Tuesday · from the freezer"), for detail that sits beside the thing it describes.
- Neither carries status: a warning is a badge or an alert.

```html
<div class="ls-card"><h3 class="ls-card__title">Meals this week</h3><p class="ls-lead">Five dinners planned. Thursday and Sunday are open, and the shopping list has what Tuesday needs.</p><p>Fish pie <span class="ls-muted">· Tuesday · from the freezer</span></p></div>
```

## Glance

A module's card on Today (#121): what the place has for today, so Today is a stack of one `section.ls-card.ls-glance` per module, in the nav's order.

- Head: an `ls-card-head` with the module's name as the title and a link to the place.
- Lead: one `ls-lead` sentence from the API's summary ("£204.00 due this week, 1 overdue.").
- Things (decided 28 November): up to three `ul.ls-glance__lines` lines, each the thing's title as a link that opens it where it lives, a badge in words when it needs attention, `ls-muted` detail and an `ls-glance__end` figure. The lines hold no buttons; acting happens in the place. More than three: `a.ls-glance__more` with the count ("All 7 bills this month").
- On a home dashboard people act from, such as Hearth's Today (#164), the things may be `ls-list` rows with each row's one main action ("Mark paid", the tick), and a card may hold one quick add at its head. The title still opens the thing where it lives, and everything else here holds.
- With no box, leave `ls-card` off and link the title itself (Pages without boxes).
- Nothing today: the head and the lead alone ("Nothing due this week."); the card stays, so Today doesn't move around.
- On a phone each line is 44px tall at least.

```html
<section class="ls-card ls-glance" aria-labelledby="glance-bills" style="max-width: 400px">
<div class="ls-card-head"><h2 class="ls-card__title" id="glance-bills">Bills</h2><div class="ls-card-head__links"><a href="#">Budget</a></div></div>
<p class="ls-lead">£204.00 due this week, 1 overdue.</p>
<ul class="ls-glance__lines"><li><a href="#">Window cleaner</a><span class="ls-badge ls-badge--danger">Overdue</span><span class="ls-glance__end">£15.00</span></li><li><a href="#">Council tax</a><span class="ls-muted">Mon</span><span class="ls-glance__end">£189.00</span></li></ul>
<a class="ls-glance__more" href="#">All 7 bills this month</a>
</section>
```

## Fold

A section heading that folds its section: a card on an overview, a settings group, the "Picked up" list under a shopping list (#79). The same control as a board column's toggle, on any heading.

`div.ls-fold__head` holds the heading (`h2`, `h3` or whatever level the page needs, with `ls-fold__title` and its usual size class) wrapping a `button.ls-fold`, then any action beside the heading. The body follows with an `id` and `ls-fold__body`.

- In a plain `ls-card`, the head's own margin spaces it from the body. In a section spaced by a gap (`section.ls-card.ls-stack`, #90), the head has no margin, so the stack's gap alone spaces them, and an open `ls-fold__body` is `display: contents`, so its children are spaced by the same gap as the rest of the section. Don't add a stack inside the body for that.

- The button has `type="button"`, `aria-expanded` and `aria-controls` pointing at the body, and holds a 16px Lucide `chevron-down` (`aria-hidden="true"`) before the heading text. The heading keeps its level, so the page's outline and screen reader heading lists stay right; the button takes the heading's font and sits flush with where the text would start.
- Folded: `aria-expanded="false"` and `hidden` on the body. The chevron turns -90deg over `motion-quick`, so reduced motion shows no turn; the body shows and hides at once.
- An action beside the heading (All bills, Clear) stays visible and usable while the section is folded.
- The button is 32px tall with a pointer and 44px on a phone or touch screen.
- Fold state is per device, in local storage, never on the server. Each app picks each section's default (open unless the section is long and rarely needed, like "Picked up"). Wrap storage reads and writes in `try`, so a blocked store falls back to the default.

```tsx
// Remembers a section's fold on this device; falls back to the default when storage is blocked.
export function useFold(key: string, openByDefault = true) {
  const storageKey = `fold:${key}`;
  const [open, setOpen] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === null ? openByDefault : saved === "open";
    } catch {
      return openByDefault;
    }
  });
  const toggle = () =>
    setOpen((was) => {
      try { localStorage.setItem(storageKey, was ? "folded" : "open"); } catch { /* the fold still works for this visit */ }
      return !was;
    });
  return { open, toggle };
}
```

Example markup:

```html
<section class="ls-card" aria-labelledby="due-title">
<div class="ls-fold__head"><h2 class="h3 ls-fold__title" id="due-title"><button class="ls-fold" type="button" aria-expanded="true" aria-controls="due-body"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>Due in the next 30 days</button></h2><a href="#">All bills</a></div>
<div class="ls-fold__body" id="due-body"><p>Council tax · £164.00 · 1 Dec</p></div>
</section>
<section class="ls-card ls-stack" aria-labelledby="picked-title">
<div class="ls-fold__head"><h2 class="h3 ls-fold__title" id="picked-title"><button class="ls-fold" type="button" aria-expanded="false" aria-controls="picked-body"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>Picked up</button></h2><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button">Clear</button></div>
<div class="ls-fold__body" id="picked-body" hidden><ul class="ls-list">…</ul><p class="ls-help">Picked up items clear after a week.</p></div>
</section>
```

## List

Rows of things you act on in place: bills due, shopping items, household members, today's meals. Use a list when each row has its own action; use an `ls-table` when people compare values across columns.

`ul.ls-list > li.ls-list__row`, each with up to three parts:

- `div.ls-list__lead` (optional): one of a checkbox (`label.ls-check` holding the input and `ls-sr-only` text such as "Bought Milk"), an `span.ls-date` chip ("4 Nov"), or an `ls-drag-handle` button.
- `div.ls-list__main`: the title, then `p.ls-list__meta` with one line of detail (badges, who, when). The title is `button.ls-list__title` or `a.ls-list__title` when it opens the row's dialog, and `span.ls-list__title` when nothing opens.
- `div.ls-list__end` (optional): `span.ls-list__value` (an amount or count, tabular numerals), then the row's actions.

Actions (decided 8 November, #23): every row shows its one main action as a visible control, on touch and desktop alike. The main action is the lead checkbox or one `ls-btn ls-btn--sm` in the end ("Mark paid"). Everything else is in the row's dialog, or under an `ls-btn--ghost` More button with `aria-label="More for Council tax"` opening an `ls-popover--menu`. No swipe actions.

- Rows are 56px tall at least. A list 640px wide or less stacks each row's end, the value over the action, by its own width (a container query on `ls-list`), so a list in a narrow card or dialog on a wide screen stacks as it does on a phone (#78). Don't add your own override. On a phone end buttons are 36px with a 44px hit area; lead checkboxes and handles are 44px.
- The list is a size container, so it takes its width from where it sits and never from its rows: in a flex row or grid give it a width (`flex: 1`, a column), or it collapses.
- With no box round it, a list is `ls-list--open` (Pages without boxes).
- One line of detail that ends in "…" is `ls-list__meta ls-truncate` (#175); use it only where the whole text is one tap away.
- A change waiting for the network shows `span.ls-unsent` in the meta: a 14px Lucide `cloud-upload` and "Not sent yet" (#175).
- Date chip tones match the status: `ls-date--danger` overdue, `--warning` due soon, `--success` paid, neutral otherwise. The tone never stands alone: the row's meta or a badge says "4 days overdue".
- A row's record opens in an `ls-dialog` with the open state in the URL, or as a page one level down when it is one you read or work in (Dialog or page in Dialog). The title's target covers the whole row (#179), as on a board card, and the row's own controls sit above it as separate targets. The title stays the one link, so a screen reader hears its name and nothing else.
- Changes from the other person (#109): mark the row they added or changed with `ls-flash` when the live update arrives, and show a toast with no action naming them ("Sam added Bread"); several at once share one toast ("Sam made 3 changes"). Changes you made on another device get no toast.
- On a device with hover, a row whose title opens it tints `surface-sunken`. The first and last rows round to the list's corners.
- Motion (brand book pattern 2): a ticked row gets `ls-list__row--done` at once (title struck through in `ink-muted`), then after 400ms folds away with `ls-list__row--leaving` over `motion-base`. A new row gets `ls-enter`. An amount or count that a command changed rolls with `ls-amount` (see Amounts in Motion utilities), and when the last row goes the empty state that replaces the list is `ls-empty--done`. On the list's first render with data, `staggerIn(list)` fades its first six rows in turn. Reordering uses the drag classes in Motion utilities: on touch the row lifts by its `ls-drag-handle` after a 350ms press, like a board card, so a swipe that starts on the handle still scrolls the list (`pressToLift(handle, lift)`, #149); a mouse drag starts at once. A row that moves after a command slides there (A row that moves, in Motion utilities). A toast with Undo confirms the change.
- Focus (#128): when the row that holds focus leaves (ticked and folding, removed, or moved by a command), focus moves to the same control on the next row, else the previous row, else the list's heading or its quick add. Call `focusAfterLeaving(row, fallback)` from `motion.js` before the row goes inert or gets `ls-list__row--leaving`; focus on an inert element falls to `body`, where a screen reader loses its place.
- Consumer provides: the rows from the API, each row's `allowedActions` deciding which main action shows.

```ts
import { focusAfterLeaving } from "@jameswilson1996/ui-tokens/motion.js";

const FOLD_DELAY_MS = 400;

// Marks a ticked row at once, then folds it away; removeRow drops it from the list's state.
export function foldRow(row: HTMLElement, removeRow: () => void, quickAdd: HTMLElement) {
  row.classList.add("ls-list__row--done");
  setTimeout(() => {
    focusAfterLeaving(row, quickAdd); // before the fold, which makes the row inert
    row.style.height = `${row.offsetHeight}px`; // a px start height, so the fold animates in every browser
    row.classList.add("ls-list__row--leaving");
    row.addEventListener("animationend", removeRow, { once: true });
  }, FOLD_DELAY_MS);
}
```

Example markup:

```html
<div class="ls-stack">
<ul class="ls-list">
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--danger">4 Nov</span></div><div class="ls-list__main"><button class="ls-list__title" type="button">Window cleaner</button><p class="ls-list__meta"><span class="ls-badge ls-badge--danger">4 days overdue</span>Card</p></div><div class="ls-list__end"><span class="ls-list__value">£15.00</span><button class="ls-btn ls-btn--sm" type="button">Mark paid</button></div></li>
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--warning">10 Nov</span></div><div class="ls-list__main"><button class="ls-list__title" type="button">Council tax</button><p class="ls-list__meta"><span class="ls-badge ls-badge--warning">Due in 2 days</span>Direct debit</p></div><div class="ls-list__end"><span class="ls-list__value">£189.00</span></div></li>
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--success">6 Nov</span></div><div class="ls-list__main"><button class="ls-list__title" type="button">Mortgage</button><p class="ls-list__meta"><span class="ls-badge ls-badge--success">Paid</span>Direct debit</p></div><div class="ls-list__end"><span class="ls-list__value">£1,085.00</span></div></li>
</ul>
<ul class="ls-list">
<li class="ls-list__row"><div class="ls-list__lead"><label class="ls-check"><input type="checkbox"><span class="ls-sr-only">Bought Milk</span></label></div><div class="ls-list__main"><span class="ls-list__title">Milk</span><p class="ls-list__meta">2 pints · added by Alex</p></div><div class="ls-list__end"><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button" aria-label="More for Milk"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button></div></li>
<li class="ls-list__row ls-list__row--done"><div class="ls-list__lead"><label class="ls-check"><input type="checkbox" checked><span class="ls-sr-only">Bought Eggs</span></label></div><div class="ls-list__main"><span class="ls-list__title">Eggs</span></div></li>
</ul>
</div>
```

### Selection

Acting on several rows at once (#125): clearing several things from Shopping, archiving several bills, moving several cards.

- Entering: a Select button (`ls-btn`, `aria-pressed`, which looks pressed while selecting: Button, Toggle) in the page header, or Shift-click on a row on a desktop, which also selects that row. Long-press never enters it, since a board card lifts on a long press.
- While selecting, each row's lead is `label.ls-check.ls-list__select` with `ls-sr-only` text ("Select Milk"), in place of what the lead held; tapping the row's title toggles it instead of opening the row. A selected row tints `accent-soft`. Rows don't move, and nothing else on the row changes. Shift-click selects every row from the last one picked.
- The bar: `div.ls-selectbar[role=toolbar]` (`aria-label="Selected items"`) at the bottom, above the tab bar on a phone: `span.ls-selectbar__count` ("3 selected", a polite live region), then `button.ls-selectbar__action`s and Done. With nothing selected the count reads "Select items" and the actions are hidden. The actions are the ones every selected row's `allowedActions` allows.
- An action is one batch command for all of them, so one toast with Undo covers the batch ("3 items removed."), and Undo is one command too. Selection then ends.
- While the bar shows, a toast stands above it, so the count and the actions stay in view (#154). The bundle does this from `:has(.ls-selectbar)`; the app does nothing.
- Leaving: Done, Escape, pressing Select again, or navigating away. Focus returns to Select.
- Motion (brand book pattern 3): the bar rises like a toast over `motion-base` and leaves over `motion-quick` (`ls-selectbar--leaving`), and a floating primary action steps aside while it shows.

```html
<ul class="ls-list"><li class="ls-list__row"><div class="ls-list__lead"><label class="ls-check ls-list__select"><input type="checkbox" checked><span class="ls-sr-only">Select Milk</span></label></div><div class="ls-list__main"><button class="ls-list__title" type="button">Milk</button><p class="ls-list__meta">2 pints</p></div></li><li class="ls-list__row"><div class="ls-list__lead"><label class="ls-check ls-list__select"><input type="checkbox"><span class="ls-sr-only">Select Bread</span></label></div><div class="ls-list__main"><button class="ls-list__title" type="button">Bread</button><p class="ls-list__meta">Sourdough</p></div></li><li class="ls-list__row"><div class="ls-list__lead"><label class="ls-check ls-list__select"><input type="checkbox" checked><span class="ls-sr-only">Select Eggs</span></label></div><div class="ls-list__main"><button class="ls-list__title" type="button">Eggs</button></div></li></ul>
<div class="ls-selectbar" role="toolbar" aria-label="Selected items" style="position: static; margin: var(--space-3) 0 0"><span class="ls-selectbar__count" aria-live="polite">2 selected</span><button class="ls-selectbar__action" type="button">Bought</button><button class="ls-selectbar__action" type="button">Remove</button><button class="ls-selectbar__action" type="button">Done</button></div>
```

### Checklist

Steps on a record with their progress (#121), such as a board card's steps: `section.ls-checklist` holds an `ls-card-head` (the title and `span.ls-checklist__progress`: "3 of 5" and a 48px span `ls-progress__bar`), the steps as an `ls-list` with a checkbox lead and a More button in the end (Rename, Move up, Move down, Remove), then an `ls-quickadd` ("Add a step").

- Ticking a step is a one-tap command with Undo. A ticked step stays, struck through (`ls-list__row--done`), so the list keeps its shape; the bar fills over `motion-base`.
- The same "3 of 5" and bar go in the card's meta line on the board.

```html
<section class="ls-checklist" aria-labelledby="steps-title" style="max-width: 400px">
<div class="ls-card-head"><h3 class="ls-card__title" id="steps-title">Steps</h3><span class="ls-checklist__progress">3 of 5<span class="ls-progress__bar" role="progressbar" aria-label="Steps done" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3" style="--ls-progress-value: 0.6"><span class="ls-progress__fill"></span></span></span></div>
<ul class="ls-list"><li class="ls-list__row ls-list__row--done"><div class="ls-list__lead"><label class="ls-check"><input type="checkbox" checked><span class="ls-sr-only">Strip old sealant</span></label></div><div class="ls-list__main"><span class="ls-list__title">Strip old sealant</span></div><div class="ls-list__end"><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button" aria-label="More for Strip old sealant"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button></div></li><li class="ls-list__row"><div class="ls-list__lead"><label class="ls-check"><input type="checkbox"><span class="ls-sr-only">Run the new bead</span></label></div><div class="ls-list__main"><span class="ls-list__title">Run the new bead</span></div><div class="ls-list__end"><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button" aria-label="More for Run the new bead"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button></div></li></ul>
<form class="ls-quickadd"><div class="ls-quickadd__row"><input class="ls-input" aria-label="Add a step" placeholder="Add a step" enterkeyhint="done" autocomplete="off"><button class="ls-btn" type="submit">Add</button></div></form>
</section>
```

## Notes

A thread of notes on a record (#121), such as a board card's: `ol.ls-notes`, oldest first, then an `ls-form` with an `ls-textarea` to add one.

- Each `li.ls-note` (decided 28 November): the writer's `ls-avatar`, `p.ls-note__by` (their name in `b`, then when: "Tue 24 Nov, 18:02", "yesterday, 09:15"), `p.ls-note__text` as written, line breaks kept, and `div.ls-note__actions` with Edit and Delete for the writer's own notes only (`allowedActions`).
- Editing swaps the text for an `ls-textarea` in place with Save and Cancel. Deleting has Undo: the note goes `ls-list__row--done` (struck through), then folds away with `ls-list__row--leaving`.
- A note from the other person arrives as in List: `ls-flash` and a toast naming them.

```html
<ol class="ls-notes" style="max-width: 400px">
<li class="ls-note"><span class="ls-avatar" aria-hidden="true">S</span><p class="ls-note__by"><b>Sam</b> · Tue 24 Nov, 18:02</p><p class="ls-note__text">The sealant by the window is the worst bit. Bought clear, not white.</p></li>
<li class="ls-note"><span class="ls-avatar" aria-hidden="true">A</span><p class="ls-note__by"><b>Alex</b> · yesterday, 09:15</p><p class="ls-note__text">Clear is fine. I'll do it Saturday morning so it has the weekend to cure.</p><div class="ls-note__actions"><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button">Edit</button><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button">Delete</button></div></li>
</ol>
```

## Table

Tabular records. `div.ls-table-wrap > table.ls-table`. Right-align numbers with `td.num`; mark a selected row with `aria-selected="true"`.

- Consumer provides: column headers and rows. Sorting, filtering and pagination are server-side (cursor-based) — the table renders what the query returns; TanStack Table is used in headless/manual mode.
- Body text is `body-sm`; headers `ink-muted` on `surface-sunken`.
- Sorting (#53): a sortable column's `th` holds `button.ls-table__sort` with the header text and a 14px Lucide icon, and carries `aria-sort` (`ascending`, `descending`, or none). The icon is `chevrons-up-down` while the column isn't sorted, `arrow-up` ascending and `arrow-down` descending; the sorted header reads in `ink`. A click sorts by that column, a second click reverses it. The sort lives in the URL (`?sort=due` or `?sort=-due`) and the server sorts. Only the columns the API can sort get the button.
- A finished row (a paid bill) is `tr.ls-table__row--done`: its words turn `ink-muted` and its name, `span.ls-table__title`, is struck through (#175).
- With no frame: `ls-table-wrap ls-table-wrap--open` (Pages without boxes).
- More rows: an `ls-more` under the wrap, as for lists (see Long lists).

Example markup:

```html
<div class="ls-table-wrap"><table class="ls-table"><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th class="num" aria-sort="descending"><button class="ls-table__sort" type="button">Total<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg></button></th><th><span class="ls-sr-only">Actions</span></th></tr></thead><tbody>
<tr><td><code>ORD-1042</code></td><td>Harlow &amp; Co</td><td><span class="ls-badge ls-badge--success">Paid</span></td><td class="num">£1,240.00</td><td><button class="ls-btn ls-btn--ghost ls-btn--sm">Refund</button></td></tr>
<tr aria-selected="true"><td><code>ORD-1041</code></td><td>Pennine Bakery</td><td><span class="ls-badge ls-badge--warning">Pending</span></td><td class="num">£86.50</td><td><button class="ls-btn ls-btn--ghost ls-btn--sm">Refund</button></td></tr>
<tr><td><code>ORD-1040</code></td><td>Mossgate Ltd</td><td><span class="ls-badge ls-badge--danger">Refunded</span></td><td class="num">£312.00</td><td></td></tr>
</tbody></table></div>
```

- Columns that give way (#121): a table that needs more width than the page has between 641px and its full width marks its less important columns `ls-table__col--extra` (on the `th` and each `td`), and repeats their values in the row's main cell inside `span.ls-table__extra`, usually its meta line. Below 800px of table width the columns hide and the repeats show, by a container query on the table's own width, so no page picks its own breakpoints. At 640px and below a list page shows rows (`ls-list`) instead of the table, as now.

## Long lists

Lists and tables longer than one page show the first page and a Load more button under them (decided 8 November, #53). It fits the API's cursor paging, keeps the footer reachable, and works the same by touch, keyboard and screen reader. No page numbers and no loading as you scroll.

`div.ls-more` holds `p.ls-more__count` (`aria-live="polite"`) and an `ls-btn`:

- Count: how far through, in words: "Showing 20 of 48" when the API sends a total, "Showing 20" when it doesn't. When everything is shown: "All 48 shown", and the button goes.
- Button: "Show 20 more", or the remainder when it is smaller ("Show 8 more"); "Show more" when the total is unknown. It gets `aria-busy="true"` while the next page loads (see Loading and errors).
- New rows join the end with `ls-enter`. Focus stays on the button; when it goes because the list is complete, focus moves to the first new row.
- With TanStack Query: `useInfiniteQuery` keyed by the list's filters and sort, with `getNextPageParam` from the API's next cursor. The cursor stays in the query cache, not the URL, so a shared link opens at the start; Back returns to the list with the loaded rows and scroll position restored from the cache.
- A failed page shows a Try again toast; the rows already shown stay.

```html
<div class="ls-more"><p class="ls-more__count" aria-live="polite">Showing 20 of 48</p><button class="ls-btn" type="button">Show 20 more</button></div>
```

## Progress

How far through something is: spent of budget, cards done of a project. `div.ls-progress` holds `div.ls-progress__head` (`span.ls-progress__label` and `span.ls-progress__value`) and the bar: `div.ls-progress__bar` with `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax`, `aria-valuenow`, `aria-labelledby` pointing at the label and `style="--ls-progress-value: 0.67"` (the fraction, 0 to 1), holding an empty `span.ls-progress__fill`. A native `progress.ls-progress__bar` still works but can't move, so its fill jumps.

- Inside a line of text, such as a card's meta `p` where a `div` isn't allowed, the bar may be a `span.ls-progress__bar` with the same attributes (#144). The bundle positions every bar that isn't a `progress`, so the fill stays inside it.
- The value says it in words beside the bar: "£2,140 of £3,200", "5 of 8 done". The bar never carries the number alone.
- Fill: `accent` by default. `ls-progress--done` (`success-ink`) when the work is complete; `ls-progress--over` (`danger`) past a limit, with the value saying so ("£120 over"). The tone follows the API's state, never a threshold the client works out.
- Over the limit, set `--ls-progress-value` to 1 (or `value` to `max`) so the bar is full; the words carry the overspend.
- The bar is 8px with `radius-pill`, on a `surface-sunken` track. When the value changes the fill moves to it over `motion-base` (#107); the value beside it changes at once and never counts up. A first render shows the value with no motion, so render the bar with its real value, never 0 first.
- An indeterminate wait (no `value`) is not this component; under 400ms show nothing.

Example markup:

```html
<div class="ls-stack">
<div class="ls-progress"><div class="ls-progress__head"><span class="ls-progress__label" id="p1">Spent this month</span><span class="ls-progress__value">£2,140 of £3,200</span></div><div class="ls-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="3200" aria-valuenow="2140" aria-labelledby="p1" style="--ls-progress-value: 0.67"><span class="ls-progress__fill"></span></div></div>
<div class="ls-progress ls-progress--done"><div class="ls-progress__head"><span class="ls-progress__label" id="p2">Kitchen snagging</span><span class="ls-progress__value">8 of 8 done</span></div><div class="ls-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="8" aria-valuenow="8" aria-labelledby="p2" style="--ls-progress-value: 1"><span class="ls-progress__fill"></span></div></div>
<div class="ls-progress ls-progress--over"><div class="ls-progress__head"><span class="ls-progress__label" id="p3">Eating out</span><span class="ls-progress__value">£320 of £200 · £120 over</span></div><div class="ls-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="200" aria-valuenow="200" aria-valuetext="£120 over" aria-labelledby="p3" style="--ls-progress-value: 1"><span class="ls-progress__fill"></span></div></div>
</div>
```

## Tabs

Switch between views of the same object. `div.ls-tabs[role=tablist] > button.ls-tab[role=tab]`; the active tab has `aria-selected="true"`.

- Consumer provides: tab labels and the panels. Each tab is a route segment or search param (TanStack Router) so it survives reload and can be linked.
- Switching tabs pages the content below sideways the way the tabs lie (decided 28 November, #126): the old content slides out as the new slides in over `motion-travel`, and on a phone the panel can be swiped (`ls-swipe` and `swipeToStep`, as in Stepper). The router gives the type from each tab's place in the row (Navigation motion). The underline slides to the new tab over `motion-base` (#107): put `span.ls-marker` with `aria-hidden="true"` first in the `ls-tabs` and place it with `placeMarker(marker, tab)` as for the segmented control (Choosing one option). The tab row can scroll sideways on a phone; the marker scrolls with it, and `placeMarker` adds the row's `scrollLeft`, so the underline stays under its tab when the row is scrolled (#148). It also scrolls the row to bring the current tab into view, with 24px of the next one showing, however the tab was chosen (#177).
- A tab that is its own route is a link: `a.ls-tab` with `role="tab"` and `aria-selected`. The bundle takes the link underline off, as for `a.ls-btn` (#88).

Example markup:

```html
<div class="ls-tabs" role="tablist"><button class="ls-tab" role="tab" aria-selected="true">Overview</button><button class="ls-tab" role="tab">Activity</button><button class="ls-tab" role="tab">Members</button><button class="ls-tab" role="tab">Settings</button></div>
<div class="ls-tabs" role="tablist" aria-label="Budget"><a class="ls-tab" role="tab" href="/budget" aria-selected="true">Overview</a><a class="ls-tab" role="tab" href="/budget/bills">Bills</a><a class="ls-tab" role="tab" href="/budget/spending">Spending</a></div>
```

## App shell

What every app's frame is, so each app doesn't build its own (decided 8 November, #49). `div.ls-app` holds the skip link's target and the sidebar beside the page; the bottom tab bar, toast region and dialogs sit outside it, at the end of `body`.

- Above 640px: `ls-nav` (`nav-width`, 220px) on the left, sticky so it stays in view, then `main.ls-main`. The page is left-aligned beside the sidebar and capped at `content-width` (1040px), so list rows and lines stay readable. A page with a board, or from 1200px an open split, grows to `wide-width` (1600px) by itself, and a wide table's page does with `ls-main--wide` (#170). A page of forms, settings or one list is `ls-main--narrow` (46rem).
- The sidebar with something at its foot (#175): `aside.ls-side` around the `ls-nav`, holding `ls-brand ls-side__brand` first and `div.ls-side__foot` last (who is signed in, Sign out). On a phone it is the page's top row: the brand, then whatever else it holds, such as the account button.
- 640px and below: one column with `page-gutter` (16px) plus the safe area on each side. With an `ls-tabbar`, the sidebar is hidden and the bar takes over.
- `main.ls-main` has `id="main"` and `tabindex="-1"`, as the skip link's target.
- `ls-main` fills the frame below the sidebar's top or the phone's top row, down to the bottom of the screen, however short the page (#87). With an `ls-tabbar`, the frame is the screen less the bar (and less a floating primary action, see Page header), so a page that fits doesn't scroll.
- Page motion (decided 9 November): when the page changes, only `main.ls-main` moves. The bundle captures it on its own (`view-transition-name: ls-page`) and runs every navigation motion on it: fade through, the tab panel's fade, and the drill slide. Everything outside it is the shell and stays still with nothing to add: the sidebar with the app's name, `ls-nav` and the account, the `ls-tabbar`, `ls-toasts`, and anything else the app puts beside them. The current place in the sidebar or tab bar changes at once. Keep the whole page, page header included, inside `ls-main`; content outside it changes at once with no motion. `ls-main` paints `--bg` and is at least as tall as the screen, so a sliding page covers the one beneath.
- The tab bar and toast region, and the timer bar, get their own view transition names from the bundle (`ls-tabbar`, `ls-toasts`, and `ls-timerbar` since #165; decided 12 November, #91), with no animation, so they paint above the page and stay in view while a page taller than the screen changes under them. They are the only shell parts named; apps name nothing. Another fixed layer an app adds over the page needs the same, through a PR here. Dialogs, sheets, popovers and toasts keep their own motion.

```html
<body>
<a class="ls-skip-link" href="#main">Skip to content</a>
<div class="ls-app">
<nav class="ls-nav" aria-label="Main">…</nav>
<main class="ls-main" id="main" tabindex="-1">
<header class="ls-page-header">…<h1 class="ls-page-header__title" tabindex="-1">Bills</h1>…</header>
…
</main>
</div>
<nav class="ls-tabbar" aria-label="Main">…</nav>
<div class="ls-timerbar" role="region" aria-label="Timers"></div>
<div class="ls-toasts" role="status"></div>
</body>
```

### The head

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<meta name="theme-color" content="">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<title>Hearth</title>
<link rel="stylesheet" href="…/tokens.css"><link rel="stylesheet" href="…/bundle.css">
<script>/* the Appearance script, which also sets theme-color: see Appearance */</script>
```

- `viewport-fit=cover` makes `env(safe-area-inset-*)` real, so the tab bar, toasts and sheets clear the system bars on Android gesture navigation and the iPhone home indicator. `interactive-widget=resizes-content` keeps sheets above the Android keyboard.
- An installed app also shows the launch from `index.html` while its first page loads: see Launch below.
- `theme-color` colours the phone's browser bar and the installed app's title bar. Set it from `--bg` after the theme is applied (see Appearance), so it matches in both themes and follows the Appearance choice.
- Icons: an SVG favicon, a 180px `apple-touch-icon`, and a web app manifest. The manifest has `name`, `short_name` (12 characters at most, the home-screen label), `display: "standalone"`, `start_url: "/"`, `background_color` and `theme_color` set to the light `--bg`, and 192px and 512px PNG icons plus a 512px `"purpose": "maskable"` one, which Android crops to its icon shape.
- Every icon comes from `appIcons()` in `@jameswilson1996/ui-tokens/icons.js` (#97): the mark on an `accent-soft` tile, or the app's Lucide glyph in its place. Don't draw icons by hand. The favicon is used as SVG and follows a dark OS theme; the others are PNGs at their size (`APP_ICONS` lists each). The maskable icon keeps its art inside the middle 52%, within Android's 80% safe circle.
- An app that uses the mark copies the ready-made set from the package's `icons/` folder (`favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`) into `public/`. A bump of the package brings any change to the mark.
- An app with its own glyph renders its set with `@resvg/resvg-js` (a dev dependency), as house-standards renders the default one:

```js
// scripts/icons.mjs: writes this app's icons into public/. Run it after changing the glyph or bumping ui-tokens.
import { writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { appIcons, APP_ICONS } from "@jameswilson1996/ui-tokens/icons.js";

const GLYPH = '<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>'; // the app's Lucide icon (here: house)
for (const [file, svg] of Object.entries(appIcons({ glyph: GLYPH }))) {
  if (file === "favicon.svg") writeFileSync(`public/${file}`, svg); // stays SVG, so it follows a dark OS theme
  else writeFileSync(`public/${file.replace(/\.svg$/, ".png")}`, new Resvg(svg, { fitTo: { mode: "width", value: APP_ICONS[file].size } }).render().asPng());
}
```

```json
{
  "name": "Hearth", "short_name": "Hearth", "display": "standalone", "start_url": "/",
  "background_color": "#fbfafd", "theme_color": "#fbfafd",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

The manifest is JSON, so its colours are the light `--bg` written out; it is the one place outside tokens.css a colour value appears.

### Launch

What the installed app shows between the tap on its Home Screen icon and its first page (#146): the mark on `bg`, centred, its two leaves growing from the stem, then a fade through into the first page. `div.ls-launch` sits in `index.html` itself, so the first paint already shows it, before the app's script has loaded.

- Where: only in the installed app. The bundle hides `ls-launch` unless `display-mode` is `standalone`, `fullscreen` or `minimal-ui`; a browser tab has the browser's own loading and gets no launch.
- Markup: the last child of `body`, after the app's root, holding `svg.ls-launch__mark` with the paths from `MARK_LEAVES`. It is `aria-hidden="true"`: the title already names the app, and a screen reader starts on the page's `h1` once it hands over. The mark is 96px, with the whole screen as its clear space.
- Styles: the launch's rules are in `bundle.css`, so link `fonts.css`, `tokens.css` and `bundle.css` in the head as render-blocking stylesheets (Vite's build does this for CSS the entry imports; check the built `index.html`). Nothing is inline but the markup, so a Content-Security-Policy with no `'unsafe-inline'` still allows it.
- Theme: the head's Appearance script sets `data-theme` before the body is parsed, so the launch draws in this device's theme. Before it runs, or if it never does, `tokens.css` follows `prefers-color-scheme` on a root with no `data-theme`, so never hard-code `data-theme="light"` on `<html>`. `theme-color` comes from `--bg`, as everywhere (see Appearance), so the title bar matches the launch.
- Entrance: the lilac leaf grows from the stem's foot (60% to full size, fading in) over `motion-launch` (560ms) with `ease-enter`, and the sage leaf starts halfway through it, so the mark is whole at 840ms. It is the slowest motion in the system on purpose: tried at 320ms and 600ms, it read as a blur. No other motion: no pulse, spinner or text.
- Opened again in the same session (a reload for a new build, the return from sign-in, a service worker taking over): the head script sets `data-launch="again"` on `<html>` and the mark shows still, at once. The entrance plays when the app opens, not on every load.
- Hand-over: call `endLaunch()` from `@jameswilson1996/ui-tokens/motion.js` once the first page has rendered with its data, or with its placeholders once the router has held for `motion-wait`, and from the app's error component, so a page that failed to load is never hidden. It waits for the entrance to finish, then runs a view transition of type `ls-launch`: the mark fades out over `motion-quick`, then the page fades in and grows from 96% over `motion-base`, as on a change of place. The page was drawn under the layer, so it arrives once. The shell (sidebar, tab bar) shows at once under the fading mark, as it does when crossing the shell's edge. Without view transition types the layer fades out over `motion-quick` (`ls-launch--leaving`); it never takes the next tap.
- Shortest and longest: once it has appeared, the launch stays until its entrance has finished (840ms), so the mark never cuts off half grown. A page ready before the first paint removes it unseen. Past the entrance it stays no longer than the first page takes, and that wait is capped at `motion-wait` by the router's `defaultPendingMs`, after which it hands over to the page's `ls-loading` placeholders. On a fast open the page waits for the mark: the 840ms is the launch, played once a session. Only a slow script load (a first open on a slow network) keeps it longer, and then the mark is better than a blank screen.
- Focus: `endLaunch` resolves with `true` when it handed over; move focus to the page's `h1` then (`ls-page-header__title`, or `ls-auth__title` on a signed-out page), so a screen reader starts at the page. In a browser tab it resolves `false` and focus stays at the browser's own start, as After navigation says for a first load.
- Reduced motion: the mark is still and fades in over `motion-fade`, and the hand-over is a crossfade over `motion-fade` with no scale. `motion-fade` is kept under reduced motion, since a cut from the mark to the page would flash.
- Forced colours: the mark is drawn in `CanvasText` on `Canvas`, as `ls-brand` is.
- Offline and service workers: the launch is in `index.html`, so a shell served from the service worker's cache shows it the same way.

```html
<body>
<div id="root"></div>
<div class="ls-launch" aria-hidden="true"><svg class="ls-launch__mark" viewBox="0 0 32 32"><path class="ls-mark-lilac" d="M15.5 27C9 25.5 4.5 19.5 5 8.5c7 .5 12 6.5 10.5 18.5z"/><path class="ls-mark-sage" d="M16.5 27c-1.5-12 3.5-18 11-21 1 11.5-4 19.5-11 21z"/></svg></div>
<script type="module" src="/src/main.tsx"></script>
</body>
```

The head script gains one line after it sets `data-theme`. Keep it a classic script, inline or a same-origin file, never `type="module"`, `defer` or `async`, so it runs before the first paint.

```js
// The entrance plays once a session; a reload, a new build or the return from sign-in shows the still mark.
try { if (sessionStorage.getItem("ls-launched")) root.dataset.launch = "again"; else sessionStorage.setItem("ls-launched", "1"); } catch { /* storage blocked: play it */ }
```

The hand-over, with TanStack Router. The first `onRendered` is the first page with its data; a pending or error component that renders first hands over from its own effect. `endLaunch` runs once, however many call it.

```ts
import { endLaunch } from "@jameswilson1996/ui-tokens/motion.js";

const PAGE_TITLE = ".ls-page-header__title, .ls-auth__title";

export function handOver() {
  void endLaunch().then((shown) => {
    if (shown) document.querySelector<HTMLElement>(PAGE_TITLE)?.focus({ preventScroll: true });
  });
}

const stop = router.subscribe("onRendered", () => { stop(); handOver(); });

// In the pending component the router shows after motion-wait, and in the error component:
useLayoutEffect(handOver, []);
```

#### The system splash

Before the page paints, the phone shows its own splash. Make it lead into the launch:

- Android draws its splash from the manifest: `background_color` filling the screen and the app's icon in the middle. Set `background_color` and `theme_color` to the light `--bg`, as The head says. The manifest has one `background_color` for both themes, so on a phone in dark mode the splash is light for a moment and the launch then draws on the dark `bg`. Don't set it to the dark `--bg` to avoid that: most phones are in the light theme, and they would get a dark flash instead.
- iOS shows no splash from the manifest. Don't add `apple-touch-startup-image`s: iOS needs one image per screen size and orientation (a dozen or more, each light and dark), every new iPhone size needs another, and reports from recent iOS versions say they don't show reliably. Without them iOS shows a plain screen until the page paints, and the page's first paint is the launch.

### Brand

The mark and the app's name together (brand book Iconography). `a.ls-brand` (the app's home) or `div.ls-brand` holds `svg.ls-brand__mark` (`viewBox="0 0 32 32"`, `aria-hidden="true"`, the two paths from `MARK_LEAVES` with classes `ls-mark-lilac` and `ls-mark-sage`) and the name as text. The bundle fills the paths from `mark-lilac` and `mark-sage`, so the mark follows the theme.

- Sidebar: the first child of `ls-nav`, linking home, at 24px.
- Signed-out pages: `ls-brand ls-brand--lg` (40px) above the card, not a link.
- The name is the app's name as text, never an image, so it is read and translated.

```html
<nav class="ls-nav" aria-label="Main">
<a class="ls-brand" href="/"><svg class="ls-brand__mark" viewBox="0 0 32 32" aria-hidden="true"><path class="ls-mark-lilac" d="M15.5 27C9 25.5 4.5 19.5 5 8.5c7 .5 12 6.5 10.5 18.5z"/><path class="ls-mark-sage" d="M16.5 27c-1.5-12 3.5-18 11-21 1 11.5-4 19.5-11 21z"/></svg>Hearth</a>
<a class="ls-nav__item" href="/" aria-current="page">…Today</a>
</nav>
```

### After navigation

On every route change, the page says where you are:

- `document.title` is "Page · App" ("Bills · Hearth"); the app's home is just the app's name.
- Focus moves to the page's `h1` (`tabindex="-1"`), so a screen reader reads the new page from its title and Tab continues from there. Not on the first load, where the browser's own start is right (in the installed app, the launch moves it there when it hands over; see Launch), and not when only the search params change (a filter, a dialog's param).
- Back and Forward restore the scroll position; a new page starts at the top. TanStack Router's `scrollRestoration: true` does both.

```ts
export const APP_NAME = "Hearth";
const TITLE_SEPARATOR = " · ";

export const router = createRouter({ routeTree, scrollRestoration: true });

// Each route sets staticData.title ("Bills"); the home route leaves it out.
router.subscribe("onResolved", ({ fromLocation, toLocation }) => {
  const title = router.state.matches.at(-1)?.staticData.title;
  document.title = title ? `${title}${TITLE_SEPARATOR}${APP_NAME}` : APP_NAME;
  if (!fromLocation || fromLocation.pathname === toLocation.pathname) return; // first load, or only the search params changed
  document.querySelector<HTMLElement>(".ls-page-header__title")?.focus({ preventScroll: true });
});
```

### Back to where you came from

Back on a page returns to the page you came from, as Android's back gesture and the browser's Back do, so a journey across places unwinds the way it went (decided 2 December): Today → tonight's meal on the week → its recipe, then Back to the week and Back to Today. The page header's back link and the phone's top bar Back are the page's one way back, and they always agree with the system's Back.

- Came from: a page reached by a link or a command on another page (Today's "Fish pie tonight", a week slot's recipe, a shopping item's meal, a form that saves and opens the record) came from that page, in whatever place it was. A page reached from the sidebar or the tab bar came from nowhere: switching place starts afresh, and `placeMemory` still returns each place to where you left it.
- The link names that page as it showed when you left it, by its `h1` ("Today", "Meals", "Fish pie"): `a.ls-page-header__area` with its chevron, and on a phone `span.ls-topbar__parent` in the top bar's Back. Its `href` is that page's URL, so it opens in a new tab; a tap goes back through the history to that entry, so the page returns as you left it, with its scroll, tab, filters and any dialog in its URL.
- Search params a page changes for itself on the way (a period, a filter, a dialog) don't move where you came from: the link still names and returns to the page before, while the system's Back steps through them as it does now.
- A top-level page you came to by a link (Today's "Add dinner" opening the week) shows the link in place of its place's name. Reached from the tab bar or sidebar it shows the name, with no link.
- Came from nowhere (the first page after a reload in a new tab, a shared link, a notification, the installed app opening, or after the tab bar): a page one level down links up to its parent in its place ("‹ Recipes"), a forward navigation that moves with `ls-back`; a top-level page shows its place's name.
- A page that replaces its own history entry (a New recipe form landing on the saved recipe) keeps that entry's came-from, so Back from the new recipe returns to where the form was opened, never to the form.
- Motion is Navigation motion's, as for any Back: back to another place fades through (the recipe back to Today), back up the same place slides off (the recipe back to the week). Unsaved changes ask first, as for any navigation.

The wiring, with TanStack Router: the shell's own links (sidebar, tab bar) pass `state={{ lateral: true }}`, and the app keeps where each history entry came from, by the entry's key, in `sessionStorage`, so a reload in the same tab keeps the trail.

```ts
import type { ParsedLocation } from "@tanstack/react-router";

const TRAIL_KEY = "came-from";
export interface CameFrom { readonly key: string; readonly index: number; readonly href: string; readonly title: string }
// Every entry this tab has shown, null where it came from nowhere, so Forward to one never gains a way back.
type Trail = Record<string, CameFrom | null>;

const entry = (location: ParsedLocation) => ({ key: location.state.__TSR_key ?? "", index: location.state.__TSR_index ?? 0 });
const trail: Trail = JSON.parse(sessionStorage.getItem(TRAIL_KEY) ?? "{}");
let leavingTitle = "";

// The page you leave, named as it shows: read before the next page replaces it.
router.subscribe("onBeforeNavigate", () => {
  leavingTitle = document.querySelector(".ls-page-header__title")?.textContent ?? "";
});

router.subscribe("onResolved", ({ fromLocation, toLocation }) => {
  if (!fromLocation) return;
  const from = entry(fromLocation);
  const to = entry(toLocation);
  if (to.key in trail) return; // Back or Forward to an entry already known
  const samePage = fromLocation.pathname === toLocation.pathname;
  const replaced = to.index === from.index;
  if (toLocation.state.lateral) trail[to.key] = null;
  else if (samePage || replaced) trail[to.key] = trail[from.key] ?? null;
  else trail[to.key] = { key: from.key, index: from.index, href: fromLocation.href, title: leavingTitle };
  sessionStorage.setItem(TRAIL_KEY, JSON.stringify(trail));
});

/** Where Back goes from the current entry, or undefined to fall back to the page's parent. */
export const cameFrom = (location: ParsedLocation): CameFrom | undefined => trail[entry(location).key] ?? undefined;

/** The back link's tap: back through the history to that entry, so it returns as it was left. */
export const goBackTo = (location: ParsedLocation, to: CameFrom) => router.history.go(to.index - entry(location).index);
```

### Navigation motion

Every navigation between pages takes its motion from where it lands, never from where the link sits, so a link from one module to another moves the same way as the tab bar (brand book Motion pattern 4). The router chooses it once for every link and for Back and Forward; links don't pass their own types.

Each route says where it sits in `staticData`: its top-level `place` (`"budget"`, matching its tab bar item) and its `depth`, 0 for the place's own pages and tabs and 1 for a page one level down (a recipe, a board). A place's own pages also give `tab`, their tab's place in the page header's row from 0, so moving between them pages the way the tabs lie (#126). `navigationMotion(from, to)` from `@jameswilson1996/ui-tokens/motion.js` turns two of those into the view transition type:

| From → to | Type | Seen as |
| --- | --- | --- |
| Another place, at any depth (the tab bar, Today's "All bills", a shopping item's meal, Back to where any of them came from) | `ls-switch` | Fade through |
| Deeper in the same place | `ls-drill` | Slides in over the old page from the right |
| Shallower in the same place (the page header's back link, Back) | `ls-back` | Slides off to the right, showing the parent |
| Another of the place's own pages (its tabs), with `tab` set | `ls-step-next` or `ls-step-previous` | Only the `ls-tab-panel` pages sideways, the way the tabs lie |
| The same, where a page gives no `tab` | `ls-tab` | Only the `ls-tab-panel` fades through |
| Another page at the same depth below them (one recipe to the next) | `ls-switch` | Fade through |

- A link into another place never drills, even when it lands on a page one level down (Today's "Kitchen snagging" card opening the board): a slide promises that Back returns to the page underneath, and that page belongs to another place. The page header there names where you came from ("‹ Today", Back to where you came from), and going back fades through.
- A link to one record opens that record the way its own place opens it, from any place (decided 2 December, replacing the landing on its list): a dialog record opens its dialog over its list (Today's Council tax opens Bills with `?bill=`, the same URL as a tap on Bills), and a page record opens its page (Today's Fish pie opens the recipe). It fades through like any link into another place, and the dialog rises over the list as it does there. Closing the dialog, or Back, returns to where you came from, so the list is seen only behind the dialog (see Dialog or page in Dialog).
- A link to several things ("2 overdue", "3 cards due") lands on the page that lists them, fades through, then points at those rows: scrolled to the first and each marked with `ls-flash` (pattern 5).
- Changes to the search params only (a dialog's param, a filter, a stepper's period) take no page motion from the router: dialogs and filters have their own, and the stepper's links and a phone board's column tabs pass `viewTransition={{ types: [stepMotion(direction)] }}` themselves.
- Without a router, call `switchView`, `switchPanel` or `drillView` with the type `navigationMotion` gives.

#### While the next page loads

A navigation's motion lands on the finished page, or on its placeholders, never on a page that fills in afterwards (decided 12 November, #99; brand book Motion pattern 4). Arriving twice (a slide into a page holding only its header, then the board appearing; a fade from November to November, then December swapping in) is the page-load sequence the brand book rules out.

- Hold: the current page stays on screen while the next page's main query loads, for up to `motion-wait` (400ms). The tapped link or tab shows it was pressed at once (`:active`, and the sidebar or tab bar's current place changes straight away); nothing else changes.
- Answered in time: the motion runs to the finished page.
- Past `motion-wait`: the motion runs to the page with its placeholders (the route's pending component, the page's real header and components holding `ls-placeholder`s), and the content then replaces them in place with no second motion.
- Search params (a stepper's period, a filter, the board's column on a phone) follow the same rule for the `ls-tab-panel`: the route's loader depends on them, so the panel holds its old content up to `motion-wait`, then pages to the new period or to placeholders. Don't keep the old figures on screen with `placeholderData: keepPreviousData` for a query a navigation waits on: the fade would run to the old period and the new one would swap in after it. A search box's results, which change as you type, keep the old rows instead, with no motion.
- Preload on intent (hover, focus, touch start), so the wait is rare.
- A dialog's param opens the dialog at once, with its own placeholders; the hold is for pages and panels.

The wiring, with TanStack Router and Query: a loader per route that warms the page's main query, `defaultPendingMs` from the token, and preloading on intent. `MOTION_WAIT_MS` comes from `motion.js`, kept equal to the token by a test. The pending component renders the page with its placeholders; it skips `ls-loading`'s own wait, since the router has already waited.

```ts
import { MOTION_WAIT_MS } from "@jameswilson1996/ui-tokens/motion.js";

export const router = createRouter({
  routeTree,
  context: { queryClient },
  scrollRestoration: true,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0, // Query decides what is fresh; the router always asks it
  defaultPendingMs: MOTION_WAIT_MS, // hold the current page this long, then show the pending component
  defaultViewTransition: { /* types from navigationMotion, as above */ },
});

// A route: the loader waits for the page's main query; search params it reads are loaderDeps, so a new period waits too.
export const Route = createFileRoute("/budget/bills")({
  staticData: { title: "Bills", place: "budget", depth: 0 },
  validateSearch: billsSearch, // Zod
  loaderDeps: ({ search }) => ({ month: search.month }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(billsQuery(deps.month)),
  pendingComponent: BillsPending, // the page header and the list with ls-placeholder rows
  component: BillsPage, // reads the same query with useSuspenseQuery, so it never renders half-loaded
});
```

```ts
import { createRouter, type ParsedLocation } from "@tanstack/react-router";
import { navigationMotion, type PagePlace } from "@jameswilson1996/ui-tokens/motion.js";

// Every page route sets both; layout routes leave them out.
declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    title?: string;
    place?: string; // the tab bar item this page belongs to
    depth?: number; // 0 for the place's own pages and tabs, 1 one level down
  }
}

// The deepest matched route's place and depth: the page's own route.
const pageAt = (location: ParsedLocation): PagePlace => {
  const { place = "", depth = 0 } = router.matchRoutes(location).at(-1)?.staticData ?? {};
  return { place, depth };
};

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
  // Runs for every link, navigate() call, and Back and Forward.
  defaultViewTransition: {
    types: ({ fromLocation, toLocation, pathChanged }) =>
      fromLocation && pathChanged ? [navigationMotion(pageAt(fromLocation), pageAt(toLocation))] : false,
  },
});
```

## Signed-out pages

The pages outside the shell: sign in and what can stop it (decided 12 November, #98). No sidebar, no tab bar and no page header; the brand, then one card in the middle of the screen.

`main.ls-auth` (`id="main"`, `tabindex="-1"`) holds `div.ls-auth__panel`: an `ls-brand ls-brand--lg`, then an `ls-card` with `h1.ls-auth__title` (`tabindex="-1"`), an optional `ls-alert` for the state, `p.ls-auth__text`, and one full-width button. An optional `p.ls-auth__foot` under the card holds a line of help.

- Layout: the panel is `dialog-sm` (400px) wide at most, centred on the screen with `page-gutter` and the safe areas around it, and `100dvh` tall at least, so the phone's browser bars never push the button off screen. Taller than the screen, it scrolls.
- Theme: the head's Appearance script runs here too, so the page follows this device's choice or the OS. Appearance itself is in the app (Settings › This device); a signed-out page has no settings.
- Title "Sign in · Hearth" for every state. Focus starts on the `h1` after a redirect inside the app (a session that ended, a sign out); on a fresh load the browser's own start is right. The state's alert sits under the title, so a screen reader reads it next.
- `returnTo`: a session that ends sends the user here with the page they were on as a same-origin path (`?returnTo=/budget/bills`, Zod-validated to start with one `/`). After signing in they land there; otherwise on the app's home.
- Motion (brand book Motion pattern 4): `ls-auth` is captured as the page, like `ls-main`, so signing out or a session ending inside the app fades through (`ls-switch`), and the shell appears or goes at once with the root snapshot. Arriving back from the identity provider is a fresh page load, with no motion.

States and their copy:

| State | Alert | Text | Button |
| --- | --- | --- | --- |
| Sign in | None | "Use the Google account your household invited." | "Continue with Google" |
| Not invited (the API refused the account) | `ls-alert--danger`: "That Google account isn't invited to Hearth." | "Ask someone in your household to invite it, or use another account." | "Use another account" |
| Signed out on another device | `ls-alert--info`: "You signed out on another device." | "Sign in to carry on." | "Continue with Google" |
| Session ended, with `returnTo` | `ls-alert--info`: "Your session ended." | "Sign in to go back to Bills." (the `returnTo` page's title) | "Continue with Google" |
| Sign-in didn't finish (the provider or the way back failed: a state or token check, a timeout) | `ls-alert--danger`: "Sign-in didn't finish." | "Try again. If it happens again, wait a few minutes." | "Continue with Google" |
| Email not verified (the provider says so) | `ls-alert--danger`: "That Google account's email isn't verified." | "Verify it with Google, then sign in again, or use another account." | "Use another account" |
| Too many attempts (the sign-in routes' rate limit) | `ls-alert--warning`: "Too many sign-in attempts." | "Try again in 2 minutes." (from the response's `Retry-After`, rounded up to a minute) | "Continue with Google" |

After the user signs out themself, the plain Sign in state shows, with no alert: they know what they did.

- Cancelling at the provider (#134) returns to the state shown before, with no alert: the person chose to stop, so nothing failed. The app tells a cancel (the provider's `error=access_denied`) from a failure and shows Sign-in didn't finish only for a failure.
- `returnTo` is kept through every state on this page until a sign-in succeeds: a cancel, Sign-in didn't finish, Email not verified, Too many attempts, and Not invited when another account is used. Carry it in the sign-in link's query and in the state sent to the provider.

```html
<main class="ls-auth" id="main" tabindex="-1">
<div class="ls-auth__panel">
<div class="ls-brand ls-brand--lg"><svg class="ls-brand__mark" viewBox="0 0 32 32" aria-hidden="true"><path class="ls-mark-lilac" d="M15.5 27C9 25.5 4.5 19.5 5 8.5c7 .5 12 6.5 10.5 18.5z"/><path class="ls-mark-sage" d="M16.5 27c-1.5-12 3.5-18 11-21 1 11.5-4 19.5-11 21z"/></svg>Hearth</div>
<section class="ls-card" aria-labelledby="auth-title">
<h1 class="ls-auth__title" id="auth-title" tabindex="-1">Sign in</h1>
<div class="ls-alert ls-alert--danger"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg><div>That Google account isn't invited to Hearth.</div></div>
<p class="ls-auth__text">Ask someone in your household to invite it, or use another account.</p>
<a class="ls-btn ls-btn--primary" href="/auth/google?prompt=select_account">Use another account</a>
</section>
<p class="ls-auth__foot">Hearth is for invited households only.</p>
</div>
</main>
```

## Nav

The app's primary sidebar. `nav.ls-nav > a.ls-nav__item`, an 18px Lucide icon then the label; the current page has `aria-current="page"`.

- Consumer provides: the links (TanStack Router `<Link>` sets `aria-current` via `activeProps`).
- Each item links to where its place was left, and tapping the current place goes to its top, then its root (see Tab bar, Where you left each place).
- Five to seven items; group extras under Settings rather than growing the list. Settings is laid out as Settings above describes.
- At 640px and below, when the page also has an `ls-tabbar`, the sidebar is hidden and the tab bar takes over.

Example markup:

```html
<nav class="ls-nav"><a class="ls-nav__item" href="#" aria-current="page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg>Dashboard</a><a class="ls-nav__item" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>Orders</a><a class="ls-nav__item" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>Settings</a></nav>
```

## Tab bar

The app's top-level navigation on a phone: a bar fixed along the bottom edge with up to 5 destinations, each an icon over a short label. The bundle shows it at 640px and below and hides it above, where `ls-nav` is the sidebar. Render both from the same list of routes.

`nav.ls-tabbar[aria-label="Main"] > a.ls-tabbar__item`, each holding a 20px Lucide icon (`aria-hidden="true"`), `span.ls-tabbar__label` and an optional `span.ls-tabbar__badge` count. The current place has `aria-current="page"`.

- 5 items at most, in the same order as the sidebar. The member's name, Settings and Sign out are not tabs: they go in the account menu opened from the page header's account button (see Page header).
- Labels: one word where possible ("Today", "Budget", "Shopping"). A label that doesn't fit is cut with an ellipsis, so keep them short rather than relying on it.
- Long press (#114): the bundle stops the labels being selected. In the installed app, where there is no address bar to open a link in a new tab, the shell also stops Chrome's link menu on the tab bar and the sidebar:

```ts
// Only in the installed app; a desktop browser keeps right-click, Open in new tab.
if (matchMedia("(display-mode: standalone)").matches) {
  document.addEventListener("contextmenu", (e) => {
    if ((e.target as Element).closest(".ls-tabbar, .ls-nav")) e.preventDefault();
  });
}
```

- Where you left each place (#115): one `placeMemory()` from `motion.js` for the app. When a navigation leaves a place, call `leave(place, href, scrollY)`. Each tab bar and sidebar item links to `target(place, root).href`, and once that page renders, scroll to its `scrollY` (with `behavior: "instant"`, since the page fades through already). Tapping the current place calls `reselect(href, root, scrollY)`: `"top"` scrolls the page to the top (`smooth`, or `instant` under reduced motion), and `"root"` navigates to the place's root. Call `forget()` on sign-out. The memory lasts for the tab's session.
- Badge: a count that needs attention (7 items on the list), as a number with the unit in `ls-sr-only` text ("7<span class="ls-sr-only"> items</span>"). Hide it at 0. Above 99, show "99+".
- Each item is at least 44px wide and 56px tall (`tabbar-height` 64px less `space-1` padding), plus `env(safe-area-inset-bottom)` below the bar for the home indicator. The page needs `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` for the safe area to apply.
- While the tab bar shows, the bundle pads `body` by the bar's height so the last line scrolls clear of it, and hides `ls-nav`. `ls-toasts` and a floating primary action sit above the bar; with a floating primary the padding also clears the button (`fab-height` plus `space-4`, #94).
- Switching tabs fades the page through (brand book Motion pattern 4, decided 9 November): the old page fades out over `motion-quick`, then the new one fades in and grows from 96% over `motion-base`, so two pages never show at once. Nothing slides. The sidebar does the same. The tab bar itself never moves and stays above the page throughout, however long the page (#91); its current item changes at once. Each tab keeps its own scroll position and state where the router allows.
- Within a place (a page's `ls-tabs`, a phone board's column tabs, a stepper's period) the page holds still and only the content below the tabs moves (decided 9 November, since fading the whole screen to change Overview to Bills was jarring). It pages sideways the way the tabs lie (decided 28 November, #126): the old content slides out as the new slides in over `motion-travel`, and on a phone a swipe on the panel does the same, following the finger first. Wrap that content in `div.ls-tab-panel ls-swipe`, once per page, mark the navigation `stepMotion(direction)`, and attach `swipeToStep` to the panel on a phone. The bundle names the panel only during these transitions. Without a panel the page swaps at once.
- The router marks these navigations with the `ls-switch` view transition type, and `ls-step-next` or `ls-step-previous` within a place, from each route's place, depth and tab (see Navigation motion in App shell); the bundle animates only those. Without a router, use `switchView` and `switchPanel`. Browsers without View Transitions switch at once, and reduced motion makes the fade 0ms. Browsers with View Transitions but without transition types (Safari 18.0 and 18.1) fade through on every navigation, drill-downs included, since the bundle's fade through is the default for any view transition; apps need no check for them. Only `main.ls-main` moves (see Page motion in App shell), so the tab bar, sidebar and toasts stay still with nothing to add.

```ts
// Fades through to the next tab; update swaps the content. Falls back to an instant swap.
export function switchView(update: () => void) {
  if (!document.startViewTransition) return update();
  document.startViewTransition({ update, types: ["ls-switch"] });
}
```

```ts
// Pages only the ls-tab-panel, for a page's own tabs, a phone board's columns and periods: 1 for the next one, -1 for the previous.
export function switchPanel(direction: 1 | -1, update: () => void) {
  if (!document.startViewTransition) return update();
  document.startViewTransition({ update, types: [stepMotion(direction)] });
}
```
- Consumer provides: the links (TanStack Router `<Link>` with `activeProps={{ "aria-current": "page" }}`) and the counts from the API.

Example markup:

```html
<nav class="ls-tabbar" aria-label="Main">
<a class="ls-tabbar__item" href="#"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/></svg><span class="ls-tabbar__label">Today</span></a>
<a class="ls-tabbar__item" href="#" aria-current="page"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg><span class="ls-tabbar__label">Budget</span></a>
<a class="ls-tabbar__item" href="#"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg><span class="ls-tabbar__label">Meals</span></a>
<a class="ls-tabbar__item" href="#"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg><span class="ls-tabbar__label">Shopping</span><span class="ls-tabbar__badge">7<span class="ls-sr-only"> items</span></span></a>
<a class="ls-tabbar__item" href="#"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg><span class="ls-tabbar__label">Projects</span></a>
</nav>
```

## Quick add

Adds items one after another without leaving the keyboard: the shopping list, a board column's new card. An input and an Add button in one row, and optional suggestion chips under it.

`form.ls-quickadd` holds `div.ls-quickadd__row` (an `input.ls-input` with an `aria-label` and `enterkeyhint="done"`, then a `button.ls-btn.ls-btn--primary[type=submit]` "Add") and, optionally, `div.ls-quickadd__suggestions` with `span.ls-quickadd__label` ("Bought before") and `button.ls-chip` per suggestion.

- Enter or Add submits. The field clears at once and keeps focus, before the server answers, so the next item can be typed straight away. If the command fails, the text comes back into the field with the error in a help line. Never disable the field while a command is in flight: text typed during the wait belongs to the next item.
- The error (#80): `p.ls-help` straight after `ls-quickadd__row`, before `ls-quickadd__suggestions`, with the problem+json message ("Couldn't add Milk. Try again."). Set `data-invalid` on the form, and `aria-invalid="true"` and `aria-describedby` on the input; the input gets the `danger` border and the help line `danger-ink`, as in Field. Render the help line only while there is an error, and clear all three on the next submit.
- Each submit is its own command with its own client-made id and `Idempotency-Key`, so items typed quickly arrive as separate items and a retry is safe.
- The new item appears in the list in place with `ls-enter`. No toast when the new row is on screen; a toast with Undo when it lands somewhere out of view.
- Announcements (#130): the form ends with `p.ls-sr-only` with `role="status"`, a polite live region that is on the page from the start and empty. After each add succeeds it says "Milk added", without a toast, so a screen reader adding items in a burst hears each one land. A failed add's message goes in it too, as well as in the help line, so it is read when it arrives, even after the person has moved on to the next item. Empty it before each message, so the same words twice ("Milk added", "Milk added") are read twice.
- Suggestions: at most 8 chips with a 16px Lucide `plus`, from the API (items bought before, most frequent first). Tapping one adds it at once and the chip goes. They wrap onto as many lines as they need; this is not a filter bar.
- Empty input: Add does nothing and the field keeps focus. Don't disable the button, so it stays findable.
- 36px controls on desktop, 44px on a phone.
- Docked on a phone: a page whose main job is adding in a burst (the shopping list) adds `ls-quickadd--dock`. At 640px and below the form sits fixed on top of the tab bar, `dock-height` (60px) tall, in thumb reach, and its suggestions show only while the field has focus, above it. The bundle lifts the floating primary, the selection bar, timers and toasts by the same height (`--ls-above-tabbar`) and pads the page so its last row clears the dock. While its suggestions show, toasts and the selection bar follow its real top edge, where the browser has anchor positioning (#162). One docked quick add per page; on wider screens it stays in the page where it is written.

```ts
// Clears at once so typing can continue; puts the text back only if the command fails. `status` is the form's live region.
export async function submitQuickAdd(input: HTMLInputElement, status: HTMLElement, add: (name: string) => Promise<void>) {
  const name = input.value.trim();
  if (!name) return;
  input.value = "";
  input.focus();
  try {
    await add(name);
    announce(status, `${name} added`);
  } catch (error) {
    if (!input.value) input.value = name;
    announce(status, `Couldn't add ${name}. Try again.`);
    throw error;
  }
}

// Emptied first and filled on the next frame, so a screen reader reads a repeat of the same words.
const announce = (status: HTMLElement, text: string) => {
  status.textContent = "";
  requestAnimationFrame(() => (status.textContent = text));
};
```

Example markup:

```html
<form class="ls-quickadd">
<div class="ls-quickadd__row"><input class="ls-input" aria-label="Add an item" placeholder="Add an item" enterkeyhint="done" autocomplete="off"><button class="ls-btn ls-btn--primary" type="submit">Add</button></div>
<div class="ls-quickadd__suggestions"><span class="ls-quickadd__label">Bought before</span><button class="ls-chip" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Milk</button><button class="ls-chip" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Bread</button><button class="ls-chip" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Bananas</button><button class="ls-chip" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Washing-up liquid</button></div>
<p class="ls-sr-only" role="status">Bread added</p>
</form>
```

After a failed add:

```html
<form class="ls-quickadd" data-invalid>
<div class="ls-quickadd__row"><input class="ls-input" aria-label="Add an item" value="Milk" enterkeyhint="done" autocomplete="off" aria-invalid="true" aria-describedby="add-error"><button class="ls-btn ls-btn--primary" type="submit">Add</button></div>
<p class="ls-help" id="add-error">Couldn't add Milk. Try again.</p>
<p class="ls-sr-only" role="status">Couldn't add Milk. Try again.</p>
</form>
```

## Filter bar and chips

The one bar of controls above a list: the scope (which month, which week), search, the filters in use as removable chips, a Filter chip that holds every other filter, and the result count. On desktop it is one line. It replaces rows of selects and checkboxes, which push the first result below the first screen on a phone.

`div.ls-filterbar` holds, in order, `div.ls-filterbar__scope` if the list has a scope, `div.ls-filterbar__find` if it has a search, `div.ls-filterbar__row`, the Filter chip and `p.ls-filterbar__count`.

The scope is an `ls-stepper` (see Stepper) in `ls-filterbar__scope`, before the row and outside its sideways scroll, so the stepper and its way back to now are never cut off (#96). On desktop it sits at the start of the bar's line; on a phone it takes a line of its own above the row, and its now link wraps onto two lines if it must, so it fits a 320px screen.

The search (#155) is `div.ls-filterbar__find` holding a Lucide `search` icon (`aria-hidden`) and `input.ls-input.ls-filterbar__search[type=search]` with an `aria-label` ("Search bills") and a placeholder that names what it searches ("Search bills", "Search recipes"). It sits before the row, outside its sideways scroll: 200px on desktop, and on a phone a full-width line of its own, so a search term is never cut off at 140px.

The row holds, in order:

1. Active filters: one `button.ls-chip.ls-chip--active` per filter in use, labelled with its value ("Category: Home") and a 16px Lucide `x`. Activating it removes the filter. Its `aria-label` says so: "Remove filter Category: Home".
2. Quick toggles, at most 2, for filters people flip daily ("Mine", "High priority"): `button.ls-chip[aria-pressed]`.
Then, after the row: the Filter chip, `button.ls-chip.ls-filterbar__filter` with a 16px Lucide `sliders-horizontal` icon, the word "Filter" and, when filters are in use, `span.ls-chip__count` with how many.

- One bar, always. On a phone the scope and the search each take a line of their own above the chips, Filter and the count; never a second row of filters. When the row is wider than the screen it scrolls sideways; it never wraps. The Filter chip stays outside the scrolling part, so it is always in view, and its count shows how many filters are in use when some have scrolled away. A filter that doesn't earn a place in the row lives behind the Filter chip.
- The Filter chip opens the full set of filters as an `ls-form`: in an `ls-popover ls-popover--panel` (320px) below the chip on desktop, and in an `ls-dialog--sheet` on a phone. The same form component goes in either. Each change applies at once and updates the URL, so the list behind updates while the panel is open; the sheet's foot has "Show 3 bills" (closes it) and "Clear all".
- Count: `p.ls-filterbar__count` with `aria-live="polite"`, the result count in words ("3 of 12 bills"). Fill it only while a search or filter is in use; with nothing applied the list's own length says it, so leave the element on the page and empty, which keeps the live region in place and takes no room (#163). It sits at the right end on desktop. On a phone it ends the chips' line when the bar has a search, and takes a line under the row when it hasn't.
- Filter state lives in the URL search params (Zod-validated), so a filtered list can be linked and survives reload. The sheet's open state follows the dialog rules; the popover's does not go in the URL.
- Chips are 32px tall with a 44px hit area. Pressed and active chips use `accent-soft` with `on-accent-soft`. The search is 32px with 13px text with a pointer, and 44px with 16px text on a phone or touch screen like every field (#92), so iOS doesn't zoom on focus.
- Lists with no filters have no filter bar. A list with only a search has a bar with just `ls-filterbar__find` and the count.

```ts
const phone = matchMedia("(max-width: 640px)");

// The Filter chip opens the sheet (a URL param, so Back closes it) on a phone and the popover elsewhere.
export function openFilters(chip: HTMLElement, popover: HTMLElement, openSheet: () => void) {
  if (phone.matches) openSheet();
  else popover.showPopover({ source: chip });
}
```

Example markup:

```html
<div class="ls-filterbar">
<div class="ls-filterbar__scope"><div class="ls-stepper" role="group" aria-label="Month"><button class="ls-stepper__step" type="button" aria-label="Previous month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><span class="ls-stepper__label" aria-live="polite"><span class="ls-stepper__long">December 2026</span><span class="ls-stepper__short" aria-hidden="true">Dec 2026</span></span><button class="ls-stepper__step" type="button" aria-label="Next month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button><button class="ls-stepper__now" type="button">This month</button></div></div>
<div class="ls-filterbar__find"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><input class="ls-input ls-filterbar__search" type="search" aria-label="Search bills" placeholder="Search bills"></div>
<div class="ls-filterbar__row">
<button class="ls-chip ls-chip--active" type="button" aria-label="Remove filter Category: Home">Category: Home<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
<button class="ls-chip" type="button" aria-pressed="false">Overdue</button>
</div>
<button class="ls-chip ls-filterbar__filter" type="button" popovertarget="bill-filters"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/></svg>Filter<span class="ls-chip__count">1<span class="ls-sr-only"> in use</span></span></button>
<p class="ls-filterbar__count" aria-live="polite">3 of 12 bills</p>
</div>
<div class="ls-popover ls-popover--panel" id="bill-filters" popover><form class="ls-form">
<div class="ls-field"><label class="ls-label" for="f-cat">Category</label><select class="ls-select" id="f-cat"><option>Home</option><option>Car</option><option>Subscriptions</option></select></div>
<div class="ls-field"><label class="ls-label" for="f-pay">Paid by</label><select class="ls-select" id="f-pay"><option>Anyone</option><option>Direct debit</option><option>Card</option></select></div>
<label class="ls-check"><input type="checkbox"> Include paid bills</label>
</form></div>
```

### Sorting on a phone

On a phone a list page shows rows, so the table's sortable headers aren't there (#121). A Sort chip at the end of the filter bar (`ls-phone-only`) names the current sort ("Sort: Due date, soonest") and opens an `ls-dialog--sheet` "Sort bills" of `ls-check` radios, one per order: "Due date, soonest first", "Due date, latest first", "Amount, largest first", "Name, A to Z" (decided 28 November). Choosing one applies it and closes the sheet. The sort lives in the URL as it does for the headers, so the same link sorts the same way at any width.

```html
<div class="ls-row"><button class="ls-chip" type="button" aria-haspopup="dialog">Sort: Due date, soonest</button></div>
<div class="ls-card ls-stack" style="max-width: 360px"><h3 class="ls-card__title">Sort bills</h3><div class="ls-stack" role="radiogroup" aria-label="Sort by"><label class="ls-check"><input type="radio" name="bill-sort" checked>Due date, soonest first</label><label class="ls-check"><input type="radio" name="bill-sort">Due date, latest first</label><label class="ls-check"><input type="radio" name="bill-sort">Amount, largest first</label><label class="ls-check"><input type="radio" name="bill-sort">Name, A to Z</label></div></div>
```

## Stepper

Moves a list through time one period at a time: Budget's month, Meals' week. Previous, the current period, Next, and a way back to now when you have stepped away.

`div.ls-stepper[role=group]` with an `aria-label` naming the period ("Month"), holding `button.ls-stepper__step` (Previous), `span.ls-stepper__label`, `button.ls-stepper__step` (Next) and, only when away from the current period, `button.ls-stepper__now`.

- Step buttons hold a 16px Lucide `chevron-left` or `chevron-right` and an `aria-label` with the unit: "Previous month", "Next week". Disable one at the end of the data (no months before the household started).
- Label: `span.ls-stepper__long` ("November 2026", "Week of 9 November") and `span.ls-stepper__short` (`aria-hidden="true"`; "Nov 2026", and a week as its first and last day, "30 Nov–6 Dec", so it never reads as one day). On a phone the short one shows and the long one is read by screen readers, so the stepper leaves room in a filter bar. The label has `aria-live="polite"` so a step is announced.
- Back to now: `ls-stepper__now` in `link` colour, "This month" or "This week". Render it only when the stepper is away from now.
- The period lives in the URL search params (`?month=2026-11`, Zod-validated), so Back steps back and a link opens the same period. A month is a plain calendar month with no time zone; "now" comes from the app's `Clock` in the household's zone.
- Changing period pages the content below sideways (decided 28 November, #126): the old period slides out as the new one slides in from the side it lies on, over `motion-travel`. Navigate with `stepMotion(direction)` from `motion.js` as the view transition type (`ls-step-next` or `ls-step-previous`) and wrap the content in `ls-tab-panel`. The stepper and the header stay still.
- Swipe (#126): on a phone the panel also takes `ls-swipe` and `swipeToStep(panel, { canStep, step })`. A sideways drag moves it with the finger; let go past 56px, or with a flick, and it pages on from there; short of that, or at the first or last period (`canStep` false, where it follows at a quarter of the finger), it settles back over `motion-base`. A drag that starts up or down stays the page's scroll, and a mouse never swipes. `step` navigates without a view transition of its own, since `swipeToStep` starts one. The buttons stay, for the keyboard and so the swipe can be found.

```ts
import { stepMotion, swipeToStep } from "@jameswilson1996/ui-tokens/motion.js";

const go = (direction: 1 | -1) => navigate({ search: { week: addDays(week, 7 * direction) } });
// The buttons: the router's own view transition, typed so it pages.
const onStep = (direction: 1 | -1) =>
  navigate({ search: { week: addDays(week, 7 * direction) }, viewTransition: { types: [stepMotion(direction)] } });
// The swipe: swipeToStep runs the transition, from where the finger let go.
useEffect(() => swipeToStep(panelRef.current!, { canStep: (d) => d < 0 || week < lastWeek, step: go }), [week]);
```
- A number that can be typed (#173), such as servings: `label.ls-stepper__field` holding `input.ls-stepper__input[inputmode=numeric]` and its unit ("servings") in place of the label, with step buttons named "Fewer servings" and "More servings". Focus selects the number; Enter or leaving applies it, and Escape puts the last one back. When it can't be read, `data-invalid` goes on the `ls-stepper` and `aria-invalid` on the input, with an `ls-help` straight after the stepper ("Enter 1 to 99.").
- In a list's filter bar it is the scope and goes in `ls-filterbar__scope`, before the scrolling row (see Filter bar). On a page without filters it can sit alone above the content.
- 36px tall with 30px buttons on desktop; 44px tall with 40px buttons on a phone. On a phone `ls-stepper__now` wraps onto two lines when the stepper would be wider than its line, so a long "This budget month" still fits 288px (#96). Keep it to three words.

Example markup:

```html
<div class="ls-row">
<div class="ls-stepper" role="group" aria-label="Month"><button class="ls-stepper__step" type="button" aria-label="Previous month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><span class="ls-stepper__label" aria-live="polite"><span class="ls-stepper__long">November 2026</span><span class="ls-stepper__short" aria-hidden="true">Nov 2026</span></span><button class="ls-stepper__step" type="button" aria-label="Next month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button></div>
<div class="ls-stepper" role="group" aria-label="Week"><button class="ls-stepper__step" type="button" aria-label="Previous week"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><span class="ls-stepper__label" aria-live="polite"><span class="ls-stepper__long">Week of 23 November</span><span class="ls-stepper__short" aria-hidden="true">23 Nov</span></span><button class="ls-stepper__step" type="button" aria-label="Next week"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button><button class="ls-stepper__now" type="button">This week</button></div>
</div>
```

## Board

Columns of numbered cards that move between stages: a project's To do, In progress and Done. `div.ls-board` holds one `section.ls-column` per stage.

- Column: `div.ls-column__head` with `h2.ls-column__title` wrapping a `button.ls-column__toggle` (`aria-expanded`, `aria-controls` on the cards, a 16px Lucide `chevron-down` that turns when folded) and `span.ls-column__count`; then `ol.ls-column__cards`. A folded column gets `ls-column--folded` and shows only its head. Fold state is per device (local storage), not on the server.
- Card: `article.ls-board__card` in an `li`, with `div.ls-board__top` (`span.ls-board__number` "#4" and an optional badge), `button.ls-board__title` (or a link) and an optional `p.ls-board__meta`. The title's hit area covers the whole card, and it opens the card in an `ls-dialog` with the open state in the URL, growing out of the card (see Opening from a row in Motion utilities). Cards hold no other buttons.
- Desktop: columns sit side by side at `board-column-width` (280px) at least, and open ones share a wide window's spare room up to `board-column-max` (360px), while a folded one stays narrow (#170). With `ls-column--open` a column has no box (Pages without boxes). The board scrolls sideways when they don't fit. The board is `position: relative`, so everything in it, a count's `ls-sr-only` text included, stays inside its scroll and never widens the page (#93).
- Phone (decided 8 November, #26): one column at a time. Changing column pages the board sideways like any tab, by its tab or a swipe on the board (`ls-tab-panel ls-swipe` and `swipeToStep` at 640px and below only, since wider the board scrolls sideways itself); a card's 350ms press still lifts it, and a lifted card takes over from the swipe. The columns become the page header's tab row (`div.ls-tabs.ls-page-header__tabs.ls-board__tabs`, each tab "To do" with `span.ls-tab__count`), sticky at the top as in Page header. The column on screen has `ls-column--current`; the others and the column heads are hidden. The current column lives in the URL (`?column=todo`). The tab row is hidden above 640px, where every column shows.
- Dragging (brand book Motion pattern 1): cards have no handle. A mouse drag starts at once; on touch the card lifts after a 350ms press, with a 15ms vibration where supported, so a swipe still scrolls (`pressToLift`). The lifted card takes `ls-lifted ls-lifted--tilt`, an `ls-drop-slot` opens where it will land (`moveSlot` in Motion utilities), and the column under the pointer gets `ls-column--drop`. On a phone, dragging onto a tab gives it `ls-tab--drop`; holding there for 500ms switches to that column so the card can be placed in it, and letting go on the tab puts the card at the top of that column.
- When the tab hold switches columns on a phone, the card's own column stops being current. The bundle keeps a non-current column that holds `ls-lifted` as a zero-height box (`:has(.ls-lifted)`), so the fixed card stays drawn under the finger. Drag code that measures drop targets skips columns whose height is 0.
- When the columns don't fit, holding a card within 48px of the board's left or right edge scrolls the board that way, faster the nearer the edge; in a column taller than the screen (on a phone, the whole page), the top and bottom edges scroll it up and down the same way. `scrollWhileHeld` does both, as in Motion utilities: pass the board and the page.
- Without dragging: the card's dialog has Move to, which opens an `ls-dialog--sheet` on a phone. It lists the columns as `ls-check` radios, then a Position `ls-select` for the chosen column: "At the top", "At the bottom", then "After #4 Extractor fan noisy" for each card in it (#131). Moving within the card's own column is the same sheet with its column chosen. This is the keyboard and screen reader route, and the one that works with TalkBack and NVDA's browse mode, which have no arrow keys for the handle.
- After a move, the API's new order is the truth; a toast with Undo confirms it.

```ts
import { pressToLift } from "@jameswilson1996/ui-tokens/motion.js";

// Returns a cleanup, so a React effect can return it.
const stopLifting = pressToLift(card, (down) => startDrag(card, down));
```

Example markup (the tab row shows on a phone only):

```html
<div class="ls-tabs ls-board__tabs" role="tablist" aria-label="Columns"><button class="ls-tab" role="tab" aria-selected="true">To do<span class="ls-tab__count">3</span></button><button class="ls-tab ls-tab--drop" role="tab">In progress<span class="ls-tab__count">1</span></button><button class="ls-tab" role="tab">Done<span class="ls-tab__count">0</span></button></div>
<div class="ls-board">
<section class="ls-column ls-column--current" aria-labelledby="todo-title"><div class="ls-column__head"><h2 class="ls-column__title" id="todo-title"><button class="ls-column__toggle" type="button" aria-expanded="true" aria-controls="todo-cards"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>To do</button></h2><span class="ls-column__count">3<span class="ls-sr-only"> cards</span></span></div><ol class="ls-column__cards" id="todo-cards"><li><article class="ls-board__card"><div class="ls-board__top"><span class="ls-board__number">#1</span><span class="ls-badge ls-badge--warning">High priority</span></div><button class="ls-board__title" type="button">Loose socket by the hob</button><p class="ls-board__meta">Electrics · Alex</p></article></li><li><article class="ls-board__card"><div class="ls-board__top"><span class="ls-board__number">#3</span></div><button class="ls-board__title" type="button">Sealant round the sink</button><p class="ls-board__meta">Plumbing</p></article></li><li><article class="ls-board__card"><div class="ls-board__top"><span class="ls-board__number">#4</span></div><button class="ls-board__title" type="button">Extractor fan noisy</button></article></li></ol></section>
<section class="ls-column ls-column--drop" aria-labelledby="doing-title"><div class="ls-column__head"><h2 class="ls-column__title" id="doing-title"><button class="ls-column__toggle" type="button" aria-expanded="true" aria-controls="doing-cards"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>In progress</button></h2><span class="ls-column__count">1<span class="ls-sr-only"> cards</span></span></div><ol class="ls-column__cards" id="doing-cards"><li><article class="ls-board__card"><div class="ls-board__top"><span class="ls-board__number">#2</span></div><button class="ls-board__title" type="button">Cupboard door hinge</button><p class="ls-board__meta">Carpentry · Sam</p></article></li></ol></section>
<section class="ls-column ls-column--folded" aria-labelledby="done-title"><div class="ls-column__head"><h2 class="ls-column__title" id="done-title"><button class="ls-column__toggle" type="button" aria-expanded="false" aria-controls="done-cards"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>Done</button></h2><span class="ls-column__count">0<span class="ls-sr-only"> cards</span></span></div><ol class="ls-column__cards" id="done-cards"></ol></section>
</div>
```

## Week

A week of days with a slot per meal (or per anything that happens once a day): Meals' plan. `ol.ls-week` with an `aria-label` ("Week of 23 November"), holding seven `li.ls-week__day`.

- Day: `h3.ls-week__date` with the short day name and `span.ls-week__dnum`, then `div.ls-week__slots`. Monday first.
- Slot (#168): every slot has the same three columns, so names start and end in one line down the week. `div.ls-week__slot-group` holds `button.ls-week__slot` (or a link), then the slot's button or an empty `span.ls-week__slot-none`. Inside the slot, `span.ls-week__lead` is the 14px icon column: Lucide `book-open` when the meal opens a linked record, `plus` for an empty slot, and nothing for a typed meal. `span.ls-week__text` then holds `span.ls-week__kind` ("Dinner") when a day has more than one slot, `span.ls-week__meal` and an optional `span.ls-week__note`.
- An empty slot is `ls-week__slot--empty` with "Add dinner" as its text and an `aria-label` naming the day ("Add dinner on Wednesday").
- Photo (#179): a planned recipe's photo ends the slot's link, `span.ls-media.ls-media--square.ls-week__photo` (48px). It shows in rows only.
- Today: `ls-week__day--today` with `aria-current="date"`, and `span.ls-badge.ls-badge--accent` "Today" after the date. In rows the date is a filled `accent` circle and the badge is for screen readers; in columns the day has an `accent-soft` fill and the badge shows. Past days get `ls-week__day--past`: their dates and meals turn `ink-muted` at the same weight, and stay tappable.
- A slot with a second control (#158): when the slot opens one thing (the recipe) and a second control does another (change the meal), wrap them in `div.ls-week__slot-group`, the slot first and then `button.ls-btn.ls-btn--ghost.ls-week__slot-action` with a 16px Lucide icon (`pencil`) and an `aria-label` naming the day ("Change Tuesday's dinner"). In columns the group takes the slot's border; each control is its own 44px target, side by side in rows and the button under the meal's name in a column. Never nest a button inside the slot's link.
- Layout: day rows below 1100px, 60px tall at least, with the weekday over the date in a 2rem rail and the slots beside it. Slots have no box of their own there, and two on a day part with a hairline. Seven equal columns at 1100px and wider, each slot in its box.
- Folding the past (#158): below 1100px a run of two or more past days with nothing planned, from the week's start, folds into one row, so today is near the top of a phone's screen. The app marks those days `ls-week__day--folded` and puts `li.ls-week__fold` before them, holding `button.ls-week__fold-toggle[aria-expanded="false"]` with a 16px Lucide `chevron-down` and "<strong>Mon–Wed</strong> · nothing planned" (`aria-controls` naming the days). Pressing it sets `aria-expanded="true"` and the days show; the bundle does the rest. Columns at 1100px and wider never fold. A past day with a meal never folds, and ends the run. With every day folded, the row is the whole week and rounds on all four corners (#160).
- A slot opens its picker (recent meals, then search) in an `ls-dialog--sheet` on a phone and an `ls-dialog` elsewhere, with the open state in the URL (`?slot=2026-11-25.dinner`). Picking fills the slot in place with no animation; a toast with Undo confirms.
- The week shown comes from an `ls-stepper` above it, and lives in the URL. Another week pages sideways, by the buttons or a swipe (Stepper). Days are plain calendar dates with no time zone; "today" comes from the app's `Clock` in the household's zone.
- Slots are 44px tall at least.

Example markup:

```html
<ol class="ls-week" aria-label="Week of 23 November">
<li class="ls-week__day ls-week__day--past"><h3 class="ls-week__date"><span>Mon</span><span class="ls-week__dnum">23</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot" type="button"><span class="ls-week__lead"></span><span class="ls-week__text"><span class="ls-week__kind">Dinner</span><span class="ls-week__meal">Chilli</span><span class="ls-week__note">Leftovers for Tuesday lunch</span></span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day ls-week__day--today" aria-current="date"><h3 class="ls-week__date"><span>Tue</span><span class="ls-week__dnum">24</span><span class="ls-badge ls-badge--accent">Today</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><a class="ls-week__slot" href="#"><span class="ls-week__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span><span class="ls-week__text"><span class="ls-week__kind">Dinner</span><span class="ls-week__meal">Fish pie</span></span></a><button class="ls-btn ls-btn--ghost ls-week__slot-action" type="button" aria-label="Change Tuesday's dinner"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/></svg></button></div></div></li>
<li class="ls-week__day"><h3 class="ls-week__date"><span>Wed</span><span class="ls-week__dnum">25</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot ls-week__slot--empty" type="button" aria-label="Add dinner on Wednesday"><span class="ls-week__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="ls-week__text">Add dinner</span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day"><h3 class="ls-week__date"><span>Thu</span><span class="ls-week__dnum">26</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot" type="button"><span class="ls-week__lead"></span><span class="ls-week__text"><span class="ls-week__kind">Dinner</span><span class="ls-week__meal">Roast chicken</span></span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day"><h3 class="ls-week__date"><span>Fri</span><span class="ls-week__dnum">27</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot ls-week__slot--empty" type="button" aria-label="Add dinner on Friday"><span class="ls-week__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="ls-week__text">Add dinner</span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day"><h3 class="ls-week__date"><span>Sat</span><span class="ls-week__dnum">28</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot" type="button"><span class="ls-week__lead"></span><span class="ls-week__text"><span class="ls-week__kind">Dinner</span><span class="ls-week__meal">Pizza night</span><span class="ls-week__note">Alex cooking</span></span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day"><h3 class="ls-week__date"><span>Sun</span><span class="ls-week__dnum">29</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot ls-week__slot--empty" type="button" aria-label="Add dinner on Sunday"><span class="ls-week__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="ls-week__text">Add dinner</span></button><span class="ls-week__slot-none"></span></div></div></li>
</ol>
```

On a phone on Thursday, with nothing planned Monday to Wednesday:

```html
<ol class="ls-week" aria-label="Week of 23 November">
<li class="ls-week__fold"><button class="ls-week__fold-toggle" type="button" aria-expanded="false" aria-controls="day-mon day-tue day-wed"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg><span><strong>Mon–Wed</strong> · nothing planned</span></button></li>
<li class="ls-week__day ls-week__day--past ls-week__day--folded" id="day-mon"><h3 class="ls-week__date"><span>Mon</span><span class="ls-week__dnum">23</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot ls-week__slot--empty" type="button" aria-label="Add dinner on Monday"><span class="ls-week__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="ls-week__text">Add dinner</span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day ls-week__day--past ls-week__day--folded" id="day-tue"><h3 class="ls-week__date"><span>Tue</span><span class="ls-week__dnum">24</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot ls-week__slot--empty" type="button" aria-label="Add dinner on Tuesday"><span class="ls-week__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="ls-week__text">Add dinner</span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day ls-week__day--past ls-week__day--folded" id="day-wed"><h3 class="ls-week__date"><span>Wed</span><span class="ls-week__dnum">25</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot ls-week__slot--empty" type="button" aria-label="Add dinner on Wednesday"><span class="ls-week__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="ls-week__text">Add dinner</span></button><span class="ls-week__slot-none"></span></div></div></li>
<li class="ls-week__day ls-week__day--today" aria-current="date"><h3 class="ls-week__date"><span>Thu</span><span class="ls-week__dnum">26</span><span class="ls-badge ls-badge--accent">Today</span></h3><div class="ls-week__slots"><div class="ls-week__slot-group"><button class="ls-week__slot" type="button"><span class="ls-week__lead"></span><span class="ls-week__text"><span class="ls-week__kind">Dinner</span><span class="ls-week__meal">Roast chicken</span></span></button><span class="ls-week__slot-none"></span></div></div></li>
</ol>
```

## Agenda

Days in order, each with its dated things from every module (#127), for Upcoming (hearth#316): bills due, meals planned, cards due. `section.ls-agenda` holds, for each day with something on it, `h2.ls-agenda__day` and an `ls-list` of its things.

- Day headings: "Sat 28 Nov" from `formatDay(day, today, { weekday: true })`, and Today's heading takes `ls-agenda__day--today` and an `ls-badge--accent` "Today", as in Week. They stick at the top while their things scroll under them, below a phone's top bar or stuck tab row, and the next day's heading takes over.
- Group the API's things with `groupByDay(items, (item) => item.due)` from `days.js`; each day keeps the API's order. Today comes from the app's `Clock` in the household's zone, and days are plain dates.
- A thing is an `ls-list__row`: its module's 20px Lucide icon in the lead (`receipt` Budget, `utensils` Meals, `kanban` Projects), the title linking to the record, the module and detail in the meta, and its due tone as an `ls-badge` in words ("4 days overdue") in the end. Tapping it opens the record where it lives, fading through like any link to another place.
- Days with nothing on them are left out; an agenda with nothing in it is an `ls-empty` ("Bills, meals and cards with a date show here.").

```html
<section class="ls-agenda" aria-label="Upcoming">
<h2 class="ls-agenda__day ls-agenda__day--today">Sat 28 Nov<span class="ls-badge ls-badge--accent">Today</span></h2>
<ul class="ls-list"><li class="ls-list__row"><div class="ls-list__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div><div class="ls-list__main"><a class="ls-list__title" href="#">Window cleaner</a><p class="ls-list__meta">Budget · £15.00</p></div><div class="ls-list__end"><span class="ls-badge ls-badge--danger">4 days overdue</span></div></li><li class="ls-list__row"><div class="ls-list__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg></div><div class="ls-list__main"><a class="ls-list__title" href="#">Lasagne</a><p class="ls-list__meta">Meals · defrost this morning</p></div></li></ul>
<h2 class="ls-agenda__day">Sun 29 Nov</h2>
<ul class="ls-list"><li class="ls-list__row"><div class="ls-list__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg></div><div class="ls-list__main"><a class="ls-list__title" href="#">Fix the loose socket</a><p class="ls-list__meta">Projects · Kitchen snagging</p></div></li></ul>
<h2 class="ls-agenda__day">Mon 30 Nov</h2>
<ul class="ls-list"><li class="ls-list__row"><div class="ls-list__lead"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div><div class="ls-list__main"><a class="ls-list__title" href="#">Council tax</a><p class="ls-list__meta">Budget · £189.00</p></div><div class="ls-list__end"><span class="ls-badge ls-badge--warning">Due in 2 days</span></div></li></ul>
</section>
```

## Month of events

The Date picker's month grid, filled with what happens on each day (#127): `div.ls-calendar.ls-calendar--events`. The days fill the width, and each takes `span.ls-calendar__n` (the date) and `span.ls-calendar__dots` (`aria-hidden="true"`).

- Dots (decided 28 November): up to three `span.ls-calendar__dot`, one per thing in the order the API gives, coloured by module with `ls-chart__series-1` to `-5` (one module, one colour across the app), then `span.ls-calendar__more` "+2" for the rest. The colour never stands alone: the day's `aria-label` counts its things ("30 November, 4 things"), and the sheet names each with its module.
- Tapping a day opens it in an `ls-dialog--sheet` on a phone and an `ls-dialog` elsewhere, titled with the day, listing its things as in Agenda; the open day is `aria-selected="true"` and lives in the URL (`?day=2026-11-30`).
- The grid comes from `monthGrid(month)` in `days.js`, and each day's things from `groupByDay`. Today (`aria-current="date"`) comes from the `Clock`. Arrow keys move between days as in the Date picker (`calendarKey`), and the month steps with an `ls-stepper` above it, paging like any period.

```html
<div class="ls-calendar ls-calendar--events" style="max-width: 360px"><table class="ls-calendar__grid" role="grid" aria-label="November 2026"><thead><tr><th scope="col" abbr="Monday">M</th><th scope="col" abbr="Tuesday">T</th><th scope="col" abbr="Wednesday">W</th><th scope="col" abbr="Thursday">T</th><th scope="col" abbr="Friday">F</th><th scope="col" abbr="Saturday">S</th><th scope="col" abbr="Sunday">S</th></tr></thead><tbody>
<tr><td class="ls-calendar__day" role="gridcell" tabindex="-1" aria-label="23 November"><span class="ls-calendar__n">23</span><span class="ls-calendar__dots" aria-hidden="true"></span></td><td class="ls-calendar__day" role="gridcell" tabindex="-1" aria-label="24 November, 3 things"><span class="ls-calendar__n">24</span><span class="ls-calendar__dots" aria-hidden="true"><span class="ls-calendar__dot ls-chart__series-2"></span><span class="ls-calendar__dot ls-chart__series-1"></span><span class="ls-calendar__dot ls-chart__series-3"></span></span></td><td class="ls-calendar__day" role="gridcell" tabindex="-1" aria-label="25 November"><span class="ls-calendar__n">25</span><span class="ls-calendar__dots" aria-hidden="true"></span></td><td class="ls-calendar__day" role="gridcell" tabindex="-1" aria-label="26 November, 1 thing"><span class="ls-calendar__n">26</span><span class="ls-calendar__dots" aria-hidden="true"><span class="ls-calendar__dot ls-chart__series-2"></span></span></td><td class="ls-calendar__day" role="gridcell" tabindex="-1" aria-label="27 November"><span class="ls-calendar__n">27</span><span class="ls-calendar__dots" aria-hidden="true"></span></td><td class="ls-calendar__day" role="gridcell" tabindex="0" aria-current="date" aria-label="28 November, 2 things"><span class="ls-calendar__n">28</span><span class="ls-calendar__dots" aria-hidden="true"><span class="ls-calendar__dot ls-chart__series-1"></span><span class="ls-calendar__dot ls-chart__series-2"></span></span></td><td class="ls-calendar__day" role="gridcell" tabindex="-1" aria-label="29 November, 1 thing"><span class="ls-calendar__n">29</span><span class="ls-calendar__dots" aria-hidden="true"><span class="ls-calendar__dot ls-chart__series-3"></span></span></td></tr>
<tr><td class="ls-calendar__day" role="gridcell" tabindex="-1" aria-selected="true" aria-label="30 November, 5 things"><span class="ls-calendar__n">30</span><span class="ls-calendar__dots" aria-hidden="true"><span class="ls-calendar__dot ls-chart__series-1"></span><span class="ls-calendar__dot ls-chart__series-2"></span><span class="ls-calendar__dot ls-chart__series-3"></span><span class="ls-calendar__more">+2</span></span></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
</tbody></table></div>
```

## Days

A run of dated things as a row of days (#121), for a month's bills at a glance on Budget's overview (decided 28 November). `ol.ls-days` (`aria-label` naming the period) holds a `li` per day with something on it, each a `button.ls-days__day`: `span.ls-days__weekday`, the date, and `span.ls-days__dots` (`aria-hidden`) with a `span.ls-days__dot` per thing in its status (`--danger` overdue, `--warning` due soon, `--success` paid, none for upcoming).

- The button's `aria-label` says the day and its things in words ("Tuesday 24 November: Window cleaner, overdue"); status is never the dot alone.
- Today is `aria-current="date"` and ringed. The row scrolls sideways inside itself, starting with today in view.
- A tap opens the day in a sheet on a phone and a dialog elsewhere, listing its things as in Agenda.
- Days come from `groupByDay` in `days.js`; for a list of days with their things in full, use Agenda.

```html
<ol class="ls-days" aria-label="Bills in November" style="max-width: 360px">
<li><button class="ls-days__day" type="button" aria-label="Friday 6 November: Mortgage, paid"><span class="ls-days__weekday">Fri</span>6<span class="ls-days__dots" aria-hidden="true"><span class="ls-days__dot ls-days__dot--success"></span></span></button></li>
<li><button class="ls-days__day" type="button" aria-label="Tuesday 24 November: Window cleaner, overdue"><span class="ls-days__weekday">Tue</span>24<span class="ls-days__dots" aria-hidden="true"><span class="ls-days__dot ls-days__dot--danger"></span></span></button></li>
<li><button class="ls-days__day" type="button" aria-current="date" aria-label="Today, Saturday 28 November: nothing due"><span class="ls-days__weekday">Sat</span>28<span class="ls-days__dots" aria-hidden="true"></span></button></li>
<li><button class="ls-days__day" type="button" aria-label="Monday 30 November: Council tax, due soon"><span class="ls-days__weekday">Mon</span>30<span class="ls-days__dots" aria-hidden="true"><span class="ls-days__dot ls-days__dot--warning"></span></span></button></li>
<li><button class="ls-days__day" type="button" aria-label="Friday 4 December: Broadband and Water, upcoming"><span class="ls-days__weekday">Fri</span>4<span class="ls-days__dots" aria-hidden="true"><span class="ls-days__dot"></span><span class="ls-days__dot"></span></span></button></li>
</ol>
```

## Dialog

A modal window over the current page. A record you check or change in a moment (a bill, a transaction) and filtered lists opened from a summary ("3 bills due this week") open in a dialog, so closing it puts the user back where they were. From 1200px a record in a list opens in the list's Split pane instead. A record you read or work in, a multi-step flow and a form longer than one screen get their own route.

Dialog or page (decided 2 December): the test is how long you stay. A record you check or change in a moment opens in a dialog over its list, so the list stays where it was; a record you read or work in for a while is a page one level down, which gets the top bar, the tab bar, Back to where you came from and an address worth sharing.

| A dialog (a sheet on a phone, the Split pane from 1200px) | A page one level down |
| --- | --- |
| A bill, a transaction, a yearly cost, income | A recipe |
| A shopping item, a board card, a meal slot | A project's board and its costs |
| Filtered lists from a summary, confirms, pickers, Move to | Settings areas |
| Forms that fit one screen (Add bill, Add income) | Forms longer than a screen and multi-step flows (New recipe, New project) |

A link to one record from another page opens it the same way, whichever page the link is on (Navigation motion in App shell).

`dialog.ls-dialog` opened with `showModal()`, holding `header.ls-dialog__header` (an `h2.ls-dialog__title` and a close button), `div.ls-dialog__body` and an optional `footer.ls-dialog__foot` for actions.

- Sizes: default `dialog-md` (560px) for details and short forms, `ls-dialog--sm` (400px) for confirmations, `ls-dialog--lg` (800px) for lists and tables. At 640px wide and below every size fills the screen, except a sheet; a confirm is always a sheet.
- Sheet (`ls-dialog--sheet`): on a phone, a short form or picker rises as a bottom sheet with the page still in view above it. Use it for confirms (Confirm and Unsaved changes below), pickers, filters, Move to, and forms of up to 4 fields (Change income, a meal slot). Anything longer, such as Add bill with More open, stays full screen. Above 640px a sheet is the centred dialog at its size class. See Sheet below.
- The body scrolls and the header and foot stay in view. The page behind does not scroll while the dialog is open.
- Consumer provides: `aria-labelledby` pointing at the title, a close button with `aria-label="Close"` and a 16px Lucide `x` icon, and actions in the foot with the primary first, as in `ls-form__actions`. Delete goes at the far end as `ls-btn ls-btn--danger-text ls-dialog__foot-end` (#175). A form inside the body is an `ls-form`; its submit button sits in the foot with `form="<form id>"`.
- Open state lives in the URL as a search param (`?bill=<id>`, Zod-validated), so a reload or a shared link reopens it. Opening pushes a history entry, and Back closes the dialog.
- Opened by a link from another page (Today's Council tax), the link pushes the list's URL with the param and the same history state an in-app open sets, so closing pops back to the page the link was on and never leaves the user on a list they didn't ask for.
- Escape, a click on the backdrop, the close button and Back all close it. The first three fire the dialog's `close` event. If the app opened the dialog by pushing a history entry (marked in history state), the `close` handler calls `history.back()` to pop that entry. Only when the dialog opened from a deep link or a reload, with no such state, does the handler replace the URL without the param. Either way history ends as it was before the dialog opened; pushing or replacing a URL after an in-app open leaves a duplicate entry, so Back returns to the same page. Set `closedby="any"` for the backdrop click. Where the browser lacks `closedby`, close the dialog when a click's target is the dialog element itself; the dialog has no padding, so that target is always the backdrop.
- Focus: `showModal()` makes the rest of the page inert, so Tab stays inside the dialog. Focus moves to the first focusable element (the close button) or to the element with `autofocus`; put `autofocus` on the first field of a form. On close the browser returns focus to the element that opened the dialog. When it opened from a link with no trigger on the page, move focus to the page's `h1`.
- When the opener has gone by the time the dialog closes (#128), such as a row the dialog's Remove deleted or a card its Move to sent to another column, focus moves to the same control on the row that took its place, else the page's `h1`. Before the command's change removes the row, keep `nextInPlace(row, opener, h1)` from `motion.js`, and focus it on `close` when `opener.isConnected` is false.
- One dialog at a time. A popover inside a dialog is fine.
- Motion is built in: the dialog rises 8px and fades in over `motion-base` and the backdrop fades with it; at 640px and below it, and a sheet, rise from the bottom edge over `motion-travel` while the backdrop fades. Closing is the reverse and quicker (decided 8 November, #54): the dialog fades and drops 8px over `motion-quick` with `ease-exit`, and at 640px and below it slides off the bottom edge over `motion-base`. The bundle holds the dialog in the top layer until the fade ends (`overlay` with `transition-behavior: allow-discrete`); browsers without `overlay` close at once. The `close` event fires at the start, so URL and focus handling don't wait for the motion.
- Opened from a board card or a list row, the dialog grows out of it over `motion-travel` and shrinks back into it on close (#107). See Opening from a row in Motion utilities.
- Keep the `dialog` element on the page while it closes, or the exit never shows (see Leaving in Motion utilities). The example below renders it all the time and calls `close()`. A component that renders the dialog only while it is open calls `close()` first and unmounts it after `afterLeaving(dialog)`.

### Confirm

Deleting or anything else that can't be put back (decided 8 November, #51):

- When the API can restore the item, don't ask: delete at once and offer Undo in the toast ("Gym deleted · Undo"). Undo sends the restore command.
- When it can't (a whole board, a household, anything permanent), confirm first in an `ls-dialog ls-dialog--sm ls-dialog--sheet` (#84): small and centred on desktop, and on a phone a sheet as tall as its content, so the page or form it asks about stays in view above it. It carries the sheet's `ls-dialog__handle` and `dragToClose`, and a drag down cancels.
  - Title: the action and the item, as a question: "Delete Kitchen snagging?"
  - Body: one sentence on what is lost and what stays: "Its 12 cards go too. This can't be undone."
  - Foot: an `ls-btn--danger` that repeats the verb and names the thing ("Delete board"), then Cancel. Cancel has `autofocus`, so Enter never deletes by accident. Escape and the backdrop cancel.
- Never "Are you sure?", and never OK and Cancel as the buttons.

```html
<dialog class="ls-dialog ls-dialog--sm ls-dialog--sheet" id="delete-board" aria-labelledby="delete-board-title" closedby="any">
<div class="ls-dialog__handle" aria-hidden="true"></div>
<header class="ls-dialog__header"><h2 class="ls-dialog__title" id="delete-board-title">Delete Kitchen snagging?</h2><form method="dialog"><button class="ls-btn ls-btn--ghost ls-dialog__close" aria-label="Close"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></form></header>
<div class="ls-dialog__body"><p>Its 12 cards go too. This can't be undone.</p></div>
<footer class="ls-dialog__foot"><button class="ls-btn ls-btn--danger" type="button">Delete board</button><form method="dialog"><button class="ls-btn" autofocus>Cancel</button></form></footer>
</dialog>
```

### Unsaved changes

Leaving a form with changes that weren't saved asks first (#52), with the same confirm (a sheet on a phone, so the form stays in view): "Leave without saving?", "Your changes to Council tax will be lost.", then `ls-btn--danger` "Discard changes" and "Keep editing" (with `autofocus`).

- Ask only when a field differs from what was loaded. A saved or untouched form leaves without asking.
- In-app navigation, Back and closing the form's dialog go through TanStack Router's `useBlocker` with `shouldBlockFn` reading the form's `isDirty`, so the app's own dialog asks. Closing the tab or reloading uses `beforeunload`, where the browser shows its own wording.
- A dialog that holds a form asks before it closes on Escape or the backdrop: handle `cancel` and call `preventDefault()` while the form is dirty, then show the confirm.
- When the session ends (#135), what was typed is kept. The app's navigation to sign-in skips the blocker, since asking "Leave without saving?" when the person chose nothing is wrong. Before it navigates, the open form's values go into `sessionStorage` for this tab, keyed by the page's path and the form's name, with an expiry of 30 minutes. After signing in, the `returnTo` page reopens the form (its dialog param is part of `returnTo`), restores the values, removes the entry, and shows `ls-alert--info` at the top of the form: "Your session ended. We kept what you typed." A command that failed because the session ended is never sent again by itself: the person saves when they are ready. An expired entry is dropped unread.

```tsx
const form = useForm({ /* … */ });
const isDirty = form.useStore((s) => s.isDirty && !s.isSubmitted);
const blocker = useBlocker({ shouldBlockFn: () => isDirty, enableBeforeUnload: () => isDirty, withResolver: true });
// blocker.status === "blocked" opens the confirm; Discard changes calls blocker.proceed(), Keep editing blocker.reset().
```

Keeping a draft through a sign-in round trip (#135):

```ts
const DRAFT_PREFIX = "ls-draft:";
const DRAFT_TTL_MS = 30 * 60 * 1000;
const draftKey = (path: string, form: string) => `${DRAFT_PREFIX}${path}#${form}`;

// Called by the session-ended handler before it navigates to sign-in, which bypasses the blocker.
export function keepDraft(path: string, form: string, values: unknown, now: number) {
  try {
    sessionStorage.setItem(draftKey(path, form), JSON.stringify({ values, expires: now + DRAFT_TTL_MS }));
  } catch {
    // Storage blocked or full: the draft is lost, as before.
  }
}

// Called once when the form mounts; returns the kept values and forgets them.
export function takeDraft<T>(path: string, form: string, now: number): T | null {
  try {
    const key = draftKey(path, form);
    const raw = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if (!raw) return null;
    const { values, expires } = JSON.parse(raw);
    return expires > now ? (values as T) : null;
  } catch {
    return null;
  }
}
```

Example markup:

```html
<button class="ls-btn" type="button" onclick="document.getElementById('bill').showModal()">View council tax</button>
<dialog class="ls-dialog" id="bill" aria-labelledby="bill-title" closedby="any">
<header class="ls-dialog__header"><h2 class="ls-dialog__title" id="bill-title">Council tax</h2><form method="dialog"><button class="ls-btn ls-btn--ghost ls-dialog__close" aria-label="Close"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></form></header>
<div class="ls-dialog__body"><p class="ls-card__meta">Due 1 December · Direct debit</p><p>£164.00 to Leeds City Council for December.</p></div>
<footer class="ls-dialog__foot"><button class="ls-btn ls-btn--primary" type="button">Mark as paid</button><form method="dialog"><button class="ls-btn">Close</button></form></footer>
</dialog>
```

URL-driven dialog with TanStack Router (the route's `validateSearch` adds `bill: z.string().optional()`):

```tsx
function BillDialog() {
  const { bill } = Route.useSearch();
  const navigate = Route.useNavigate();
  const openedInApp = useRouterState({ select: (s) => s.location.state.openedInApp === true });
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    if (bill && !dialog.open) dialog.showModal();
    if (!bill && dialog.open) dialog.close(); // Back removed the param
  }, [bill]);

  const onClose = () => {
    if (!bill) return; // the URL already changed
    // Undo the entry the app pushed; a direct link has none, so drop the param in place.
    if (openedInApp) history.back();
    else navigate({ search: (s) => ({ ...s, bill: undefined }), replace: true });
  };

  return (
    <dialog ref={ref} className="ls-dialog" aria-labelledby="bill-title" closedby="any" onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      …
    </dialog>
  );
}
// Open it: <Link search={(s) => ({ ...s, bill: id })} state={{ openedInApp: true }}>View bill</Link>
```

`openedInApp` needs a `HistoryState` entry in the router's module augmentation.

### Sheet

`ls-dialog--sheet` on the same `dialog.ls-dialog`, with `div.ls-dialog__handle` (`aria-hidden="true"`) as its first child. Everything else is the dialog's: URL param, history, focus, Escape, backdrop click, close button and foot.

- On a phone it is as tall as its content, up to 90% of the screen (`90dvh`), and the body scrolls past that. Its top corners are `radius-lg`; the foot, or the body when there is no foot, clears the home indicator with `env(safe-area-inset-bottom)`.
- The handle is a 24px strip at the top with a 36px bar. Dragging it down moves the sheet with the finger, with no easing; let go past a quarter of the sheet's height and it slides on off the bottom edge from there, otherwise it settles back over `motion-base`. The drag sets `--ls-drag` rather than `translate`, so the closing slide starts where the finger let go. A tap on the page above it (the backdrop) also closes it. Keyboard and screen reader users close it with Escape or the close button, so the handle is hidden from them.
- Keep the close button: not everyone knows to swipe.
- Add `interactive-widget=resizes-content` to the page's viewport meta, so on Android the on-screen keyboard pushes the sheet up instead of covering its fields. iOS scrolls the focused field into view itself.

```ts
// Drags a sheet down by its handle; past a quarter of its height it closes from there, otherwise it settles back.
// The offset goes in --ls-drag, which the bundle reads only while the sheet is open, so the closing slide starts where the finger let go.
export function dragToClose(dialog: HTMLDialogElement, handle: HTMLElement) {
  dialog.addEventListener("close", () => dialog.style.removeProperty("--ls-drag"));
  handle.addEventListener("pointerdown", (down) => {
    const startY = down.clientY;
    let dy = 0;
    handle.setPointerCapture(down.pointerId);
    const move = (e: PointerEvent) => {
      dy = Math.max(0, e.clientY - startY);
      dialog.style.setProperty("--ls-drag", `${dy}px`);
    };
    const release = () => {
      handle.removeEventListener("pointermove", move);
      if (dy > dialog.offsetHeight / 4) return dialog.close();
      dialog.style.removeProperty("--ls-drag");
      const css = getComputedStyle(dialog);
      const duration = parseFloat(css.getPropertyValue("--motion-base"));
      if (duration) dialog.animate([{ translate: `0 ${dy}px` }, { translate: "0 0" }], { duration, easing: css.getPropertyValue("--ease-enter") });
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", release, { once: true });
    handle.addEventListener("pointercancel", release, { once: true });
  });
}
```

Example markup (Change income, two fields):

```html
<button class="ls-btn" type="button" onclick="document.getElementById('income').showModal()">Change income</button>
<dialog class="ls-dialog ls-dialog--sm ls-dialog--sheet" id="income" aria-labelledby="income-title" closedby="any">
<div class="ls-dialog__handle" aria-hidden="true"></div>
<header class="ls-dialog__header"><h2 class="ls-dialog__title" id="income-title">Income</h2><form method="dialog"><button class="ls-btn ls-btn--ghost ls-dialog__close" aria-label="Close"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></form></header>
<div class="ls-dialog__body"><form class="ls-form" id="income-form">
<div class="ls-field"><label class="ls-label" for="inc-you">You, paid the last Friday</label><input class="ls-input" id="inc-you" inputmode="decimal" value="2,100.00" autofocus></div>
<div class="ls-field"><label class="ls-label" for="inc-partner">Partner, paid on the 28th</label><input class="ls-input" id="inc-partner" inputmode="decimal" value="1,450.00"></div>
</form></div>
<footer class="ls-dialog__foot"><button class="ls-btn ls-btn--primary" type="submit" form="income-form">Save income</button><form method="dialog"><button class="ls-btn">Cancel</button></form></footer>
</dialog>
```

## Popover

A small layer anchored to the element that opened it, built on the Popover API. Popovers render in the top layer, so no z-index or `overflow: hidden` ancestor can draw over or clip them. Two uses:

- **Tooltip** (`ls-popover ls-popover--tip`, `popover="hint"`, `role="tooltip"`): one short phrase that names or explains its trigger. Text only, with no links or buttons. The trigger points at it with `aria-describedby`. Browsers without `hint` treat the value as `manual`, which behaves the same apart from light dismiss.
- **Detail card** (`ls-popover`, `popover="auto"`): a few lines about an item, with an optional `h3.ls-popover__title` and `p.ls-popover__meta`, and at most two buttons. Anything longer, or a form, goes in a dialog.

| Input | Tooltip | Detail card |
| --- | --- | --- |
| Pointer hover | Shows 300ms after the pointer enters the trigger; hides when it leaves | Does nothing |
| Keyboard focus | Shows on focus; hides on blur | Enter or Space on the trigger toggles it |
| Tap | A tap on the trigger shows it; a tap anywhere else hides it | A tap on the trigger toggles it; a tap outside closes it |
| Escape | Hides it | Closes it and returns focus to the trigger |

- The detail card's trigger is a `button` with `popovertarget`, so the browser handles toggling, light dismiss, Escape and focus return. The tooltip needs a small handler: `showPopover({ source: trigger })` on `pointerenter` (after the delay), on `focus` and on a touch `pointerdown`, and `hidePopover()` on `pointerleave` and `blur`. The delay comes from one `tooltipTiming()` (motion.js) shared by the app: call its `enter(show)` on `pointerenter`, `focus(show)` on focus and touch, and `leave(hide)` on `pointerleave` and `blur`. The first tooltip waits `motion-wait`; the next shows at once while one is showing or has just closed (#109).
- Motion is built in: a detail card, menu or filter panel rises 8px and fades in over `motion-base`, as a dialog does. Above 640px it grows from 96% at the side nearest its trigger instead (top centre, or bottom centre for `ls-popover--top`) and shrinks back over `motion-quick` (#109). A tooltip and a chart's `ls-popover--at` card only fade in, over `motion-quick`, since they follow the pointer. Closing reverses it over `motion-quick` (#54); browsers without `overlay` close at once. As with a dialog, hide it with `hidePopover()` and unmount it only after `afterLeaving` (see Leaving in Motion utilities).
- A tooltip never holds the only copy of information. An icon-only button keeps its own `aria-label`, and on touch the tooltip appears only when tapped.
- Placement: below the trigger by default, `ls-popover--top` above. Where the browser supports CSS anchor positioning (`position-area`), the popover anchors to its trigger (the `popovertarget` button, or the `source` passed to `showPopover()`), flips above or below, and shifts sideways to stay `popover-offset` (8px) inside the viewport.
- Fallback where `position-area` is missing: compute the position from the trigger and set `--ls-popover-x` and `--ls-popover-y`. Run it on the popover's `toggle` event when `newState` is `"open"`, and on scroll and resize while it is open.

```ts
// Runs only where CSS anchor positioning is missing; the stylesheet reads these two properties.
export function placePopover(popover: HTMLElement, trigger: HTMLElement) {
  if (CSS.supports("position-area: block-end")) return;
  const css = getComputedStyle(popover);
  const offset = parseFloat(css.getPropertyValue("--popover-offset"));
  const t = trigger.getBoundingClientRect();
  const p = popover.getBoundingClientRect();
  const fitsBelow = t.bottom + offset + p.height <= innerHeight - offset;
  const y = fitsBelow ? t.bottom + offset : Math.max(offset, t.top - offset - p.height);
  const x = Math.min(Math.max(offset, t.left + t.width / 2 - p.width / 2), innerWidth - offset - p.width);
  popover.style.setProperty("--ls-popover-x", `${x}px`);
  popover.style.setProperty("--ls-popover-y", `${y}px`);
}
```

Example markup:

```html
<div class="ls-row">
<button class="ls-btn ls-btn--ghost" type="button" aria-label="Paid by direct debit" aria-describedby="dd-tip"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg></button>
<div class="ls-popover ls-popover--tip" id="dd-tip" popover="hint" role="tooltip">Paid by direct debit on the 1st</div>
<button class="ls-btn" type="button" popovertarget="bill-card">Council tax</button>
<div class="ls-popover" id="bill-card" popover><h3 class="ls-popover__title">Council tax</h3><p class="ls-popover__meta">£164.00 · Due 1 December</p></div>
</div>
```

## Page header

The top of every page, laid out the same everywhere: the area name or a back link, the `h1`, one line of current state, the actions on the right, and the page's tabs below. One component, so the main button never moves between pages and no page lacks a heading.

`header.ls-page-header` holds `div.ls-page-header__main` (with `div.ls-page-header__heading` and `div.ls-page-header__actions`) and optional tabs, `div.ls-tabs.ls-page-header__tabs`.

- Area: `span.ls-page-header__area` with the top-level place ("Budget"), or `a.ls-page-header__area` with a 16px Lucide `chevron-left` and the name of the page you came from ("Today", "Meals"), or the parent's ("Projects") on a page one level down you came to from nowhere (App shell, Back to where you came from).
- Going one level down and back (brand book Motion pattern 4): the link into the page moves with the `ls-drill` view transition type and the back link, and the browser's Back to that parent, with `ls-back`. The router picks them from each route's depth (see Navigation motion in App shell), so a link arriving from another place fades through instead. At every width the new page slides over the old from the right in `motion-travel` and Back slides it off in `motion-base` (decided 9 November); only `ls-main` moves, so the sidebar and tab bar stay put beside it. Without a router, use `drillView`.

```ts
// Moves to a page one level down ("in") or back to its parent ("back"); update swaps the content. Falls back to an instant swap.
export function drillView(direction: "in" | "back", update: () => void) {
  if (!document.startViewTransition) return update();
  document.startViewTransition({ update, types: [direction === "in" ? "ls-drill" : "ls-back"] });
}
```

- Title: `h1.ls-page-header__title`, the page's own name ("Bills", "Kitchen snagging"). One per page. On a phone it drops to 22px.
- State: `p.ls-page-header__state`, one line of what is true now, from the API ("£924.50 still to pay in November · 1 overdue"). Status words follow the badge rules: a word, never colour alone. Leave it out if there is nothing to say.
- Actions: at most one primary (`ls-btn--primary ls-page-header__primary`), led by its 16px Lucide icon (`plus` for Add), and everything else under a More button (`ls-btn` with a Lucide `ellipsis` icon and `aria-label="More actions"`) that opens an `ls-popover--menu`. The primary is the last action, followed only by the account button.
- Account: `button.ls-page-header__account` holding an `ls-avatar` with the member's initial, opening an `ls-popover--menu` with their name, Settings and Sign out. It shows on a phone; where the page has an `ls-nav` sidebar, the sidebar holds the account and the button hides above 640px.
- Tabs: an `ls-tabs` row of the page's views (Overview, Bills, Yearly costs), each a route. The row scrolls sideways if the tabs don't fit.
- Controls of the tab's content, such as a week's stepper, go in `div.ls-page-header__bar` after the tabs (#169). On a phone the bar sticks under them, so the content passes under one straight edge; keep it to one line of controls. An agenda's day headings stick below it.
- Desktop shows everything in this order with nothing sticky.
- Phone (640px and below): only the tab row is sticky, 44px tall, at the top of the screen; the area, title, state and actions scroll away once read. A page without tabs has no sticky row. With an `ls-tabbar`, the primary action floats above the bar at the bottom right in thumb reach, and moves up while a toast shows. With its icon it is a round `fab-height` (56px) button showing only the 24px icon, so it covers as little of the rows as it can (#156); its words stay in the button as its name, so a screen reader still hears "Add bill". A primary without an icon stays a 56px pill with its words. The bundle then pads the page's end by the button's height and `space-4` as well as the bar's, so the last line and its links scroll clear of it (#94). Header buttons are 44px.
- Stepping aside on a phone (#156, brand book Motion pattern 3): `stepAside(button)` from `motion.js` adds `ls-page-header__primary--away` while the page scrolls down, and the button drops behind the tab bar and fades over `motion-base`, so it never sits on a row's own action (Mark paid) while you read down the list. Any scroll up brings it back, as do reaching the end of the page, where the padding already clears it, and focusing it. Scrolls under `STEP_ASIDE_JITTER_PX` (8px) do nothing. Under reduced motion it fades where it stands over `motion-fade`. Call it only where the button floats, at 640px and below with a tab bar.
- Empty pages: when the page's empty state offers the same command ("Add your first bill"), mark it `ls-empty--start` (Empty state) and the bundle hides the floating primary on a phone, so the one way to start isn't shown twice.
- `ls-blank--start` does the same for an `ls-blank`.
- The sticky row needs the header's parent to be the scrolling page content, with no `overflow` set on the elements between them.

Menus (`ls-popover ls-popover--menu`, `popover="auto"`, opened by a `popovertarget` button) hold `p.ls-menu__label` and `p.ls-menu__meta` for a heading, `a.ls-menu__item` or `button.ls-menu__item` rows (44px on a phone or touch screen), `hr.ls-menu__sep` between groups, and `ls-menu__item--danger` for Sign out or Delete. They are plain links and buttons reached with Tab, so they take no `role="menu"`. The popover rules apply: Escape and a click outside close it and focus returns to the button.

Example markup:

```html
<header class="ls-page-header">
<div class="ls-page-header__main">
<div class="ls-page-header__heading"><span class="ls-page-header__area">Budget</span><h1 class="ls-page-header__title">Bills</h1><p class="ls-page-header__state"><strong>£924.50</strong> still to pay in November · 1 overdue</p></div>
<div class="ls-page-header__actions">
<button class="ls-btn" type="button" aria-label="More actions" popovertarget="bills-more"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button>
<button class="ls-btn ls-btn--primary ls-page-header__primary" type="button"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Add bill</button>
<button class="ls-page-header__account" type="button" aria-label="Account: Alex" popovertarget="account"><span class="ls-avatar" aria-hidden="true">A</span></button>
</div>
</div>
<div class="ls-tabs ls-page-header__tabs" role="tablist" aria-label="Budget"><button class="ls-tab" role="tab">Overview</button><button class="ls-tab" role="tab" aria-selected="true">Bills</button><button class="ls-tab" role="tab">Yearly costs</button></div>
</header>
<div class="ls-popover ls-popover--menu" id="bills-more" popover><button class="ls-menu__item" type="button">Import statement</button><button class="ls-menu__item" type="button">Export CSV</button></div>
<div class="ls-popover ls-popover--menu" id="account" popover><p class="ls-menu__label">Alex Morgan</p><p class="ls-menu__meta">Wilson house</p><hr class="ls-menu__sep"><a class="ls-menu__item" href="#">Settings</a><button class="ls-menu__item ls-menu__item--danger" type="button">Sign out</button></div>
```

A page one level down, with no tabs:

```html
<header class="ls-page-header">
<div class="ls-page-header__main">
<div class="ls-page-header__heading"><a class="ls-page-header__area" href="#"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>Projects</a><h1 class="ls-page-header__title">Kitchen snagging</h1><p class="ls-page-header__state">3 to do · 1 in progress</p></div>
<div class="ls-page-header__actions"><button class="ls-btn ls-btn--primary ls-page-header__primary" type="button">Add card</button></div>
</div>
</header>
```

### Top bar

On a phone, a page one level down (a recipe, a board) has no sticky tab row, so once its header scrolls away nothing says where you are. `div.ls-topbar` is the first child of `main.ls-main`, before the page header, and shows at 640px and below only (#123).

- It holds `a.ls-topbar__back` (a 22px Lucide `chevron-left`, `aria-label="Back to Bills"`, the same link as the header's area) when the page has a way back: the page you came from, else its parent. Name where it goes in it as `span.ls-topbar__parent` ("‹ Today", "‹ Projects", then drop the `aria-label`, since the words name the link): the header's own area link then hides, so the page shows one way back. The parent's name shows in full up to 40% of the screen, and a longer one ends in an ellipsis; the compact title takes the space between. Then `p.ls-topbar__title` with the page's `h1` text and `aria-hidden="true"`, since the `h1` is already read. A top-level page can have one too, with only the title.
- It sticks at the top, 44px tall, and a tab row sticks under it. The title is 17px and centred. It is the page's, so it moves with the page when you drill in or go back; the shell never holds it.
- Motion (brand book pattern 4): `compactTitle(bar, h1)` from `motion.js` adds `ls-topbar--titled` once the large title has scrolled under the bar, and the compact title rises 8px as it fades in over `motion-quick`, with a hairline under the bar (decided 28 November). Scrolling back down reverses it. Under reduced motion it appears at once.

```ts
import { compactTitle } from "@jameswilson1996/ui-tokens/motion.js";

// In the page component's effect; returns the cleanup.
useEffect(() => compactTitle(barRef.current!, titleRef.current!), []);
```

```ts
import { stepAside } from "@jameswilson1996/ui-tokens/motion.js";

const floats = matchMedia("(max-width: 640px)");

// In the page header's effect: only where the primary floats over the tab bar.
useEffect(() => (floats.matches ? stepAside(primaryRef.current!) : undefined), []);
```

```html
<div class="ls-topbar"><a class="ls-topbar__back" href="#"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg><span class="ls-topbar__parent">Projects</span></a><p class="ls-topbar__title" aria-hidden="true">Kitchen snagging</p></div>
<div class="ls-topbar"><a class="ls-topbar__back" href="#" aria-label="Back to Bills"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></a><p class="ls-topbar__title" aria-hidden="true">Council tax</p></div>
```

## Split

On a wide screen a list page shows the open record in a pane beside the list (#122), as mail apps do, so a third of a 1440px window isn't left empty while a dialog covers the list. For lists of records: Bills, a board's cards, Shopping.

`div.ls-split` holds the list's column and `aside.ls-split__pane` (`aria-labelledby` its title). In the pane, `div.ls-split__body` holds `div.ls-split__head` (`h2.ls-split__title` and a close button) and the record's details and actions: the same content as its dialog.

- Width (decided 28 November): from 1200px (`SPLIT_QUERY` in `motion.js`, for `matchMedia`), the list takes 1 part and the pane 1.3, and the page grows to `wide-width` (#170). Below 1200px the pane is hidden and the record opens in its `ls-dialog` as before. Check the query when the title is tapped, and open the pane or the dialog by it.
- The open record stays the same search param at every width (`?bill=<id>`), so links, Back and a reload work as before, and widening the window moves an open dialog into the pane.
- The open row's title carries `aria-current="true"`, which tints the row `accent-soft`. Focus stays on the row, so the list can be walked with Tab; the pane follows in reading order after the list. Close (and Escape inside the pane) clears the param and returns focus to the row.
- With nothing open, the pane shows `p.ls-split__empty` ("Choose a bill to see it here.").
- The pane sticks while the list scrolls and scrolls by itself when it is taller than the screen. The list keeps its scroll whatever opens.
- Motion (brand book pattern 4): changing the open record fades only the pane's body through, like a tab panel: navigate with the `ls-pane` view transition type, and the bundle names `ls-split__body` for it. The list stays still.
- What stays a dialog at every width: forms that create (Add bill), confirms, and a filtered list opened from a summary. The pane is for reading and acting on one existing record; editing it may open its form in a dialog over the split.

```html
<div class="ls-split">
<div><ul class="ls-list"><li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--warning">10 Nov</span></div><div class="ls-list__main"><a class="ls-list__title" href="#" aria-current="true">Council tax</a><p class="ls-list__meta">Direct debit</p></div><div class="ls-list__end"><span class="ls-list__value">£189.00</span></div></li><li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date">14 Nov</span></div><div class="ls-list__main"><a class="ls-list__title" href="#">Energy</a><p class="ls-list__meta">Direct debit</p></div><div class="ls-list__end"><span class="ls-list__value">£96.40</span></div></li></ul></div>
<aside class="ls-split__pane" aria-labelledby="pane-title"><div class="ls-split__body"><div class="ls-split__head"><h2 class="ls-split__title" id="pane-title">Council tax</h2><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button" aria-label="Close"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><p class="ls-card__meta">Direct debit · due 10 Nov · Due in 2 days</p><dl class="ls-stats"><div class="ls-stat"><dt class="ls-stat__label">Amount</dt><dd class="ls-stat__value"><span class="ls-amount">£189.00</span></dd><dd class="ls-stat__sub">Monthly, paid by Alex</dd></div></dl><div class="ls-form__actions"><button class="ls-btn ls-btn--primary" type="button">Mark paid</button><button class="ls-btn" type="button">Edit</button></div></div></aside>
</div>
```

## Pages without boxes

A page is headings, rows and lines on the page's own background (#178, #179). A card is for something that floats or asks for a decision, such as a form in a pane or an alert. Two borders and two paddings round every list took 60px of a 375px phone.

| Part | Classes |
| --- | --- |
| A page's spacing | `ls-main ls-main--stack`: parts stand 48px apart, 32px on a phone, and the header, statement, line and control line sit closer to what follows. Don't add margins between parts |
| A page of forms, settings or one list | `ls-main--narrow`: the header and the content stop at `narrow-width` (46rem), so the header's actions end where the content does |
| The opening line of a list page | `p.ls-line` under the tabs, in place of `ls-stats`: what matters now, with the figures in `b`. A summary page opens with an `ls-statement` |
| The controls | `div.ls-controls`, below |
| A list | `ul.ls-list.ls-list--open`: rows from edge to edge, with the hover, pressed and selected tints running 8px past the words |
| A group (a day, a month, an aisle) | `section.ls-group` with `h2.ls-group__title` over a strong line, and a count in `ls-count` (#166). `ls-group--side` puts the name in a 10rem column from 641px. While a row is dragged, the group it would land in takes `ls-group--drop`, a dashed outline |
| A section that leads to its own page | An `ls-glance` without `ls-card`, its title `a.ls-card-head__title-link` with a Lucide `chevron-right`, so no "Open the budget" link is needed |
| A row's status beside a date | `span.ls-status` in words, and `ls-status--overdue` in red. The `ls-date` chip carries the tone, so the row needs no badge of the same colour. A flag nothing else says (Safety) keeps its `ls-badge` |
| A table | `ls-table-wrap ls-table-wrap--open` |
| Settings | `section.ls-setting`: see Settings |
| Board columns | `ls-column--open`: the cards keep their boxes, because they are picked up and moved |
| Nothing here, or not found | `ls-blank` with a line drawing: see Empty state |
| A part that failed | `div.ls-failed`: what didn't load, then Try again under it |

**The control line.** One 44px line: the period on the left (an `ls-stepper` with no frame), then `div.ls-controls__end` with the search, Filter and anything else. It replaces a stepper line, a search line and a filter line.

- On a phone search and Filter are icons, `button.ls-iconbtn`, 44px square. From 641px the search is a 240px field and Filter shows its name.
- The end holds `ls-filterbar__find` (the field), `ls-iconbtn ls-controls__close` (Lucide `x`, "Close search"), `ls-iconbtn ls-controls__search` ("Search") and the Filter button. On a phone, Search adds `ls-controls--searching` to the line: the field takes the line's place and focus, and the list under it never moves. Close clears the search, takes the class off and returns focus to Search. A search in use keeps the field open.
- Filter's name is `span.ls-iconbtn__label`, and its count `ls-chip__count` with an `ls-sr-only` " on", so it reads "Filter 2 on". What it opens is as in Filter bar. An `ls-filterbar` with chips stays right where people flip filters daily.

Example pages. A list page:

```html
<main class="ls-main ls-main--stack" id="main" tabindex="-1">
<header class="ls-page-header"><div class="ls-page-header__main"><div class="ls-page-header__heading"><h1 class="ls-page-header__title" tabindex="-1">Bills</h1></div></div><div class="ls-tabs ls-page-header__tabs" role="tablist" aria-label="Budget"><a class="ls-tab" role="tab" href="#" aria-selected="false">Overview</a><a class="ls-tab" role="tab" href="#" aria-selected="true">Bills</a></div></header>
<p class="ls-line"><b>£1,134.99</b> still to pay, <b>2 overdue</b>. Bills come to £1,500.98 a month.</p>
<div class="ls-controls"><div class="ls-stepper" role="group" aria-label="Month"><button class="ls-stepper__step" type="button" aria-label="Previous month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><span class="ls-stepper__label" aria-live="polite">October</span><button class="ls-stepper__step" type="button" aria-label="Next month"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button></div>
<div class="ls-controls__end"><div class="ls-filterbar__find"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><input class="ls-input ls-filterbar__search" type="search" aria-label="Search bills" placeholder="Search bills"></div><button class="ls-iconbtn ls-controls__close" type="button" aria-label="Close search"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button><button class="ls-iconbtn ls-controls__search" type="button" aria-label="Search"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></button><button class="ls-iconbtn" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M7 12h10M10 18h4"/></svg><span class="ls-iconbtn__label">Filter</span><span class="ls-chip__count">2<span class="ls-sr-only"> on</span></span></button></div></div>
<section class="ls-group ls-group--side" aria-labelledby="group-oct"><h2 class="ls-group__title" id="group-oct">October <span class="ls-count">2</span></h2>
<ul class="ls-list ls-list--open">
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--danger">22 Oct</span></div><div class="ls-list__main"><a class="ls-list__title" href="#">Council tax</a><p class="ls-list__meta"><span class="ls-status ls-status--overdue">4 days overdue</span></p></div><div class="ls-list__end"><span class="ls-list__value">£142.00</span><button class="ls-btn ls-btn--sm" type="button">Mark paid</button></div></li>
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--warning">1 Nov</span></div><div class="ls-list__main"><a class="ls-list__title" href="#">Water</a><p class="ls-list__meta"><span class="ls-status">Due in 3 days</span></p></div><div class="ls-list__end"><span class="ls-list__value">£38.20</span><button class="ls-btn ls-btn--sm" type="button">Mark paid</button></div></li>
</ul>
</section>
</main>
```

A summary page:

```html
<main class="ls-main ls-main--stack" id="main" tabindex="-1">
<header class="ls-page-header"><div class="ls-page-header__main"><div class="ls-page-header__heading"><h1 class="ls-page-header__title" tabindex="-1">Today</h1></div></div></header>
<p class="ls-statement">You have <b>2 bills</b> to pay and nothing planned for dinner.</p>
<section class="ls-glance" aria-labelledby="budget-today"><div class="ls-card-head"><h2 class="ls-card__title" id="budget-today"><a class="ls-card-head__title-link" href="#">Budget <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></a></h2></div>
<ul class="ls-list ls-list--open">
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--danger">22 Oct</span></div><div class="ls-list__main"><a class="ls-list__title" href="#">Council tax</a><p class="ls-list__meta"><span class="ls-status ls-status--overdue">4 days overdue</span></p></div><div class="ls-list__end"><span class="ls-list__value">£142.00</span><button class="ls-btn ls-btn--sm" type="button">Mark paid</button></div></li>
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-date ls-date--warning">1 Nov</span></div><div class="ls-list__main"><a class="ls-list__title" href="#">Water</a><p class="ls-list__meta"><span class="ls-status">Due in 3 days</span></p></div><div class="ls-list__end"><span class="ls-list__value">£38.20</span><button class="ls-btn ls-btn--sm" type="button">Mark paid</button></div></li>
</ul>
</section>
<section class="ls-failed"><p>Shopping didn't load. Try again in a minute.</p><button class="ls-btn" type="button">Try again</button></section>
</main>
```

A settings page:

```html
<main class="ls-main ls-main--narrow" id="main" tabindex="-1">
<header class="ls-page-header"><div class="ls-page-header__main"><div class="ls-page-header__heading"><h1 class="ls-page-header__title" tabindex="-1">Settings</h1></div></div></header>
<section class="ls-setting" aria-labelledby="set-notify"><div class="ls-setting__head"><h2 class="ls-setting__title" id="set-notify">Notifications</h2><p class="ls-help">On this phone</p></div>
<fieldset><legend class="ls-sr-only">Tell me about</legend><label class="ls-switch ls-switch--row"><input type="checkbox" role="switch" checked>Bills that are due</label><label class="ls-switch ls-switch--row"><input type="checkbox" role="switch">Shopping changes</label></fieldset></section>
<section class="ls-setting" aria-labelledby="set-house"><div class="ls-setting__head"><h2 class="ls-setting__title" id="set-house">Household</h2></div>
<form class="ls-form"><div class="ls-field"><label class="ls-label" for="house-name">Name</label><input class="ls-input" id="house-name" value="Wilson house"></div><div class="ls-form__actions"><button class="ls-btn ls-btn--primary">Save household</button></div></form></section>
</main>
```

An empty page (`ART.cookbook` goes inside the `svg`; see Line drawings):

```html
<main class="ls-main ls-main--stack" id="main" tabindex="-1">
<header class="ls-page-header"><div class="ls-page-header__main"><div class="ls-page-header__heading"><h1 class="ls-page-header__title" tabindex="-1">Recipes</h1></div></div></header>
<div class="ls-blank ls-blank--start"><svg class="ls-art ls-blank__art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">…</svg><p class="ls-blank__say">No recipes yet</p><p class="ls-lead">Add one from a link, or write your own.</p><button class="ls-btn ls-btn--primary" type="button">Add a recipe</button></div>
</main>
```

## Avatar

`span.ls-avatar`: a 32px circle in `sage` with the member's initial in `on-sage`. Decorative next to a visible name, so `aria-hidden="true"`; a button that holds only an avatar has its own `aria-label` ("Account: Alex").

## Media

A photo at a fixed shape (#124), ahead of Recipes' photos: `div.ls-media` holding one `img` and `span.ls-media__failed` (`aria-hidden="true"`: a 24px Lucide `image-off` and a short line).

- Shape: 4:3 by default, `ls-media--square` (1:1) or `ls-media--wide` (16:9). The box keeps its shape before the image arrives, so nothing on the page moves when it does. Give the `img` its `width` and `height` too.
- Loading: `loading="lazy"` and `decoding="async"` on every `img` below the first screen. The box shows `surface-sunken`, or the photo's main colour when the API sends one: set it as `style="--ls-media-tone: #b5683a"` from the API's field. That colour is the photo's data, so it is the one hex value allowed in markup.
- Arriving: `revealImage(img)` from `motion.js` fades the image in over `motion-base` once it has decoded (`ls-media--loaded`). One the browser already has shows at once (`ls-media--cached`), so a revisited page never fades its photos in again.
- Failed: `ls-media--failed` shows the icon and "Photo didn't load" on `surface-sunken`, never a broken-image glyph. In a row's lead only the icon shows. The `img` stays, so its alt text is still read.
- Dark theme dims photos to 88% (`media-dim`) so they don't glare beside dark surfaces.
- Radius by where it sits: `radius-md` alone; a 44px square with `radius-sm` in an `ls-list__lead`; as the first child of an `ls-card` it runs to the card's top and side edges as its cover.
- A list where some rows have a photo and some don't (#157): a row without one keeps an empty `div.ls-list__lead.ls-list__lead--empty`, 44px wide, so every title starts at the same place. Don't fill it with a placeholder picture or icon. A list where no row has a photo has no leads.
- A record's own photo (#157): a recipe's photo goes in its page header, as `ls-media ls-media--wide` straight after the `h1` and before the state line, inside `ls-page-header__heading`. It is as wide as the heading, held to 40rem on desktop, and the actions stay beside the heading as usual. It is the same photo as the record's card, so it takes `alt=""` when the title says what it is.
- Alt text says what the photo shows that the words beside it don't: "Lasagne in a blue dish, the top browned", never "Image of" or the file name. A photo that only repeats the title next to it, such as a recipe card's cover above its name, is decoration: `alt=""`. A photo the member uploaded and that carries meaning, such as a receipt, gets the alt text they give, or the record's name.

```ts
import { revealImage } from "@jameswilson1996/ui-tokens/motion.js";

useEffect(() => revealImage(imgRef.current!), [src]);
```

```html
<div class="ls-card" style="max-width: 280px"><div class="ls-media ls-media--loaded" style="--ls-media-tone: #b5683a"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" alt="" width="480" height="360" loading="lazy" decoding="async"><span class="ls-media__failed" aria-hidden="true"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"/><path d="M13.5 13.5 6 21"/><path d="M18 12l3 3"/><path d="M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"/><path d="M21 15V5a2 2 0 0 0-2-2H9"/><path d="m2 2 20 20"/></svg><span>Photo didn't load</span></span></div><h3 class="ls-card__title">Lasagne</h3><p class="ls-card__meta">Serves 4 · 1 hr 20</p></div>
<div class="ls-media ls-media--wide ls-media--failed" style="max-width: 280px"><img src="" alt="The finished kitchen, with the new tiles" width="640" height="360" loading="lazy" decoding="async"><span class="ls-media__failed" aria-hidden="true"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"/><path d="M13.5 13.5 6 21"/><path d="M18 12l3 3"/><path d="M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"/><path d="M21 15V5a2 2 0 0 0-2-2H9"/><path d="m2 2 20 20"/></svg><span>Photo didn't load</span></span></div>
```

A list with one row that has no photo, and a recipe's photo in its header:

```html
<ul class="ls-list"><li class="ls-list__row"><div class="ls-list__lead"><div class="ls-media ls-media--square ls-media--loaded" style="--ls-media-tone: #b5683a"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" alt="" width="88" height="88"></div></div><div class="ls-list__main"><a class="ls-list__title" href="#">Lasagne</a><p class="ls-list__meta">1 hr 20 min · Serves 6</p></div></li><li class="ls-list__row"><div class="ls-list__lead ls-list__lead--empty"></div><div class="ls-list__main"><a class="ls-list__title" href="#">Weeknight dal</a><p class="ls-list__meta">35 min · Serves 4</p></div></li></ul>
<header class="ls-page-header"><div class="ls-page-header__main"><div class="ls-page-header__heading"><a class="ls-page-header__area" href="#"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>Recipes</a><h1 class="ls-page-header__title">Lasagne</h1><div class="ls-media ls-media--wide ls-media--loaded" style="--ls-media-tone: #b5683a"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" alt="" width="640" height="360"></div><p class="ls-page-header__state">1 hr 20 min · Serves 6</p></div><div class="ls-page-header__actions"><button class="ls-btn ls-btn--primary ls-page-header__primary" type="button"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>Plan it</button></div></div></header>
```

## Empty state

What a list or page shows when there is nothing in it yet. `div.ls-empty` holds an optional 32px Lucide icon (`aria-hidden="true"`) as its first child, `p.ls-empty__text` and `div.ls-empty__actions`. Only that direct icon is sized; an icon inside an action keeps the button's 16px.

- A whole page with nothing on it, or not found, is an `ls-blank` (#179): `svg.ls-art.ls-blank__art` (Line drawings), `p.ls-blank__say` with one short sentence ("No recipes yet"), an `ls-lead` line and one button, on the left with no box. Its `ls-blank--start` works as `ls-empty--start` does. Not found makes the sentence the page's `h1`. An `ls-empty` is for a list, a section or a card with the rest of the page around it.
- Text: one or two sentences that say what appears here or why it is empty: "Bills you add appear here." The product may speak as "we" ("We'll list next week's meals here once you plan them."). No exclamation marks and no "Nothing to see here".
- One action, the way to start: an `ls-btn` with the same command as the page header's primary ("Add bill"). It stays a default button because the header already holds the page's one primary. An optional second step is a plain link ("Import a statement").
- Mark that first-use state `ls-empty--start`: on a phone, where the primary would float over it, the bundle hides the floating primary, so the page offers one way to start (Page header). Leave the modifier off "Filtered to nothing" and Done, where the primary still applies.
- Filtered to nothing: say so and offer the way back: "No bills match these filters." with a "Clear filters" button. Don't show the first-use text, because the list isn't empty.
- An empty section inside a card (no meals today) is one line of `ink-muted` text, not an `ls-empty`.
- It sits where the list would be, inside the same width. Actions are 44px on a phone.
- Done (#107): when the last item goes (the last step, the last thing to get, every bill this month paid), show `ls-empty ls-empty--done ls-enter` with Lucide `circle-check`, its `circle` and `path` each carrying `pathLength="1"`. The check draws once over `motion-base` in `success-ink`; the text says it's done ("Everything's picked up."). Where the app has a drawing for that moment (`groceries`, `paid`, `rest`), an `ls-blank` with it takes this one's place, and the drawing moves once (brand book Motion, pattern 2). Arriving at a list that is already empty shows the plain empty state.

Example markup:

```html
<div class="ls-stack">
<div class="ls-empty ls-empty--start"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg><p class="ls-empty__text">Bills you add appear here, with what is due this month at the top.</p><div class="ls-empty__actions"><button class="ls-btn" type="button">Add bill</button><a href="#">Import a statement</a></div></div>
<div class="ls-empty ls-empty--done"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" pathLength="1"/><path d="m9 12 2 2 4-4" pathLength="1"/></svg><p class="ls-empty__text">Every bill this month is paid.</p></div>
<div class="ls-empty"><p class="ls-empty__text">No bills match these filters.</p><div class="ls-empty__actions"><button class="ls-btn" type="button">Clear filters</button></div></div>
</div>
```

## Line drawings

29 drawings ship in `@jameswilson1996/ui-tokens/art.js` (#179), for the places where a page would show nothing, or for the end of a list. `ART` maps each name to its markup and `artSvg(name, { swap, square, className })` returns the whole `<svg>`.

| For | Names |
| --- | --- |
| Recipes | `bowl`, `pot`, `pan`, `pasta`, `board`, `roast`, `loaf`, `cake`, `pie`, `salad` |
| Projects | `garden`, `kitchen`, `bathroom`, `loft`, `decorating`, `tram`, `suitcase`, `toolbox`, `room`, `plans` |
| Empty pages, not found and sign-in | `home`, `jar`, `cookbook`, `table`, `basket`, `signpost` |
| Everything done: a finished list, all paid, a free day | `groceries`, `paid`, `rest` |

- It is inline in the page, so the tokens reach it. An `<img>` would lose them. It is hidden from screen readers, and the words beside it say everything.
- `ls-art` sets the line (`ink-muted`), the ground (`art-ground`) and the three fills: sage, lilac and the page's colour. `ls-art--swap` trades sage and lilac, so neighbours differ. `ls-art--square` crops it to 72px, 88px from 641px, with a heavier line, for a record with no photo.
- Which drawing a record gets is the app's business.
- In forced colours the fills go and the line stays.
- The rules for a new one are in the brand book, Illustration. A drawing that moves follows its Motion section, pattern 2.

```tsx
import { ART, ART_VIEWBOX, type ArtName } from "@jameswilson1996/ui-tokens/art.js";

// The markup ships with the package, so nothing in it comes from a person.
export const Art = ({ name, className = "" }: { name: ArtName; className?: string }) => (
  <svg className={`ls-art ${className}`} viewBox={ART_VIEWBOX} preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"
    dangerouslySetInnerHTML={{ __html: ART[name] }} />
);
```

## Setup list

How a new account is guided through its first steps (#132), on the app's home page: a short ordered checklist that ticks itself and can be dismissed. `section.ls-card.ls-setup` (`aria-labelledby` its title) holds `div.ls-setup__head` (`h2.ls-card__title` "Set up Hearth" and a More button), a div `ls-progress` bar ("Getting started", "2 of 5 done"), and the steps as an `ol.ls-list`.

- Steps: up to 6 `ls-list__row`s, each `span.ls-setup__tick` (a 14px Lucide `check`, `aria-hidden`) in the lead, the step in words ("Set your pay day") and one link or `ls-btn--sm` that does it ("Set pay day"). The API decides when a step is done; a done step takes `ls-list__row--done` (the tick fills `success-ink`, the words go muted and struck through, `ls-sr-only` " (done)" after them) and loses its button.
- Order: steps come in the order that makes later ones work: people and settings before records (invite the other person, set the pay day, then add the first bill). A step only one member can do (an owner's) is shown only to them.
- Progress (decided 28 November): the bar under the title fills over `motion-base` as each step is done, and turns `success-ink` with the last (`ls-progress--done`).
- It shows until every step is done or it is dismissed, whatever else is on the page. Dismiss sits in its More menu ("Hide the setup list"), with a toast and Undo; Settings › Household has "Show the setup list" while steps are left.
- Done: when the last step is done, the card's content becomes `ls-empty ls-empty--done` ("Hearth is set up.") and the check draws once (Empty state). After `motion-flash` the card leaves with `ls-leave` and is removed after `afterLeaving`; it never comes back.

```html
<section class="ls-card ls-setup" aria-labelledby="setup-title" style="max-width: 400px">
<div class="ls-setup__head"><h2 class="ls-card__title" id="setup-title">Set up Hearth</h2><button class="ls-btn ls-btn--ghost ls-btn--sm" type="button" aria-label="More for Set up Hearth"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button></div>
<div class="ls-progress"><div class="ls-progress__head"><span class="ls-progress__label" id="setup-progress">Getting started</span><span class="ls-progress__value">2 of 5 done</span></div><div class="ls-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2" aria-labelledby="setup-progress" style="--ls-progress-value: 0.4"><span class="ls-progress__fill"></span></div></div>
<ol class="ls-list">
<li class="ls-list__row ls-list__row--done"><div class="ls-list__lead"><span class="ls-setup__tick"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></div><div class="ls-list__main"><span class="ls-list__title">Invite Sam to the household<span class="ls-sr-only"> (done)</span></span></div></li>
<li class="ls-list__row ls-list__row--done"><div class="ls-list__lead"><span class="ls-setup__tick"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></div><div class="ls-list__main"><span class="ls-list__title">Set your pay day<span class="ls-sr-only"> (done)</span></span></div></li>
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-setup__tick"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></div><div class="ls-list__main"><span class="ls-list__title">Add your first bill</span></div><div class="ls-list__end"><a class="ls-btn ls-btn--sm" href="#">Add bill</a></div></li>
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-setup__tick"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></div><div class="ls-list__main"><span class="ls-list__title">Plan this week's meals</span></div><div class="ls-list__end"><a class="ls-btn ls-btn--sm" href="#">Plan meals</a></div></li>
<li class="ls-list__row"><div class="ls-list__lead"><span class="ls-setup__tick"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></div><div class="ls-list__main"><span class="ls-list__title">Start a shopping list</span></div><div class="ls-list__end"><a class="ls-btn ls-btn--sm" href="#">Add items</a></div></li>
</ol>
</section>
<section class="ls-card ls-setup" aria-label="Set up Hearth" style="max-width: 400px"><div class="ls-empty ls-empty--done"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" pathLength="1"/><path d="m9 12 2 2 4-4" pathLength="1"/></svg><p class="ls-empty__text">Hearth is set up.</p></div></section>
```

Dismissed, the card is gone and Today shows the modules' own cards.

## Loading and errors

Every app shows waiting and failing the same way (decided 8 November, #48). Nothing appears for the first `motion-wait` (400ms), so a fast answer never flashes a loading state.

### Loading

`div.ls-loading` holds placeholders inside the real component: an `ls-list` of rows, a card, a stat. The bundle keeps it hidden for `motion-wait`, then shows it. Each `span.ls-placeholder` is a bar that pulses between full strength and 45% every `motion-pulse` (1.6s); under reduced motion it stays still.

- On a page without boxes the rows are an `ls-list--open`. Bars are drawn in `line`, which shows on the bare page.
- Shape: the same component as the content, so the content lands where the placeholders were and nothing jumps. Bars: `ls-placeholder--title`, `--meta` and `--value` in a list row; plain `ls-placeholder` for a line of text. Show as many rows as fill the first screen, up to 5.
- Screen readers: `role="status"` on `ls-loading` with `ls-sr-only` text naming what is loading ("Loading bills"); the placeholders are `aria-hidden="true"`.
- With TanStack Query: render it while the query `isPending`. A refetch keeps the current content on screen; it never shows placeholders again.
- No shimmer and no spinner for a page or section; the brand book's Never list still applies.

```html
<div class="ls-loading" role="status"><span class="ls-sr-only">Loading bills</span>
<ul class="ls-list" aria-hidden="true">
<li class="ls-list__row"><div class="ls-list__main"><span class="ls-placeholder ls-placeholder--title"></span><span class="ls-placeholder ls-placeholder--meta"></span></div><div class="ls-list__end"><span class="ls-placeholder ls-placeholder--value"></span></div></li>
<li class="ls-list__row"><div class="ls-list__main"><span class="ls-placeholder ls-placeholder--title"></span><span class="ls-placeholder ls-placeholder--meta"></span></div><div class="ls-list__end"><span class="ls-placeholder ls-placeholder--value"></span></div></li>
<li class="ls-list__row"><div class="ls-list__main"><span class="ls-placeholder ls-placeholder--title"></span><span class="ls-placeholder ls-placeholder--meta"></span></div><div class="ls-list__end"><span class="ls-placeholder ls-placeholder--value"></span></div></li>
</ul></div>
```

### Busy button

`aria-busy="true"` on an `ls-btn` (see Button). After `motion-wait` a spinner turns before the label once every `motion-spin` (800ms), three times slower under reduced motion. The side padding gives the spinner its room, so the button keeps its width.

Done (#109): when the command succeeds, remove `aria-busy` and show `span.ls-btn__done` in place of the label for `MOTION_FLASH_MS` (from `motion.js`): a 16px Lucide `check` and the past tense of the label ("Saved", "Added"). Set the button's `min-width` to its width before the swap so it keeps its size, and clear it with the label. The toast still confirms. A command that closes its dialog skips this, since the button leaves with it.

```html
<div class="ls-row"><button class="ls-btn ls-btn--primary" type="submit" aria-busy="true">Save changes</button><button class="ls-btn" type="button">Cancel</button></div>
```

### Couldn't load

A page or section whose query failed shows an `ls-empty` in place of the content, with one Try again button that refetches. A section fails on its own; the rest of the page keeps working. On a page without boxes a failed part is an `ls-failed`, and a page that isn't found is an `ls-blank` with the `signpost` drawing. The same layout covers the other reasons a page has nothing to show:

| Reason | Icon | Text | Action |
| --- | --- | --- | --- |
| The query failed (`5xx`, timeout) | `circle-alert` | "Bills didn't load. Try again in a minute." | Try again |
| Offline (`navigator.onLine` is false, or the request never left) | `wifi-off` | "You're offline. Bills load when you're back online." | Try again |
| Not found (`404`, or an unknown route) | `search-x` | "We can't find that bill. It may have been deleted." | A link back to Bills |
| No access (`403`) | `lock` | "This board belongs to another household." | A link to Today |

- With TanStack Router, the root route's `notFoundComponent` and each route's `errorComponent` render these, so a bad link never shows the router's default.
- Text says what didn't happen and what to do, in the brand book's voice, and names the thing ("Bills", "that bill"). The problem+json `title` may replace the first sentence when it is written for people.

```html
<div class="ls-empty"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg><p class="ls-empty__text">Bills didn't load. Try again in a minute.</p><div class="ls-empty__actions"><button class="ls-btn" type="button">Try again</button></div></div>
```

### A command failed

When the API names a field, the error goes on that field (see Field). Otherwise:

- From a form or dialog: an `ls-alert ls-alert--danger` (`role="alert"`) at the top of the form, above the fields, keeping what was typed: "**That didn't save.** The budget service didn't answer. Try again in a minute." Focus moves to the alert, and it clears on the next submit.
- From a one-tap action (Mark paid, a tick, a drag): an `ls-toast` in place of the success toast, with Try again as its action: "Couldn't mark Council tax paid · Try again". The row goes back to how it was before the tap and is marked with `ls-flash--failed` (danger-soft that fades over `motion-flash`), so you can see which row went back (#109). Remove the class, read `offsetWidth` and add it again to mark it again.
- Wording (#141): the lead says what didn't happen. A form's alert leads with "That didn't save." in bold; a one-tap action's toast is "Couldn't" with the action and the item ("Couldn't mark Council tax paid", "Couldn't move Milk"), and nothing after it, since a toast is one line with Try again. In the alert, the problem's `detail` follows the lead as its own sentence with a full stop, or its `title` when it has no `detail`. Never show a status code, an HTTP reason ("Bad Request") or an exception's text: when the problem has neither, or nothing came back (offline, a timeout), the app's own line follows: "The budget service didn't answer. Try again in a minute."

```html
<div class="ls-alert ls-alert--danger" role="alert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg><div><strong>That didn't save.</strong> The budget service didn't answer. Try again in a minute.</div></div>
<div class="ls-toast"><p class="ls-toast__text">Couldn't mark Council tax paid</p><button class="ls-toast__action" type="button">Try again</button></div>
```

### Someone else changed it

A command sent with `If-Match` comes back `409` when someone saved the same thing first. Refetch it, then:

- Reload the form with the saved values, and keep what the user typed in memory.
- An `ls-alert ls-alert--warning` at the top names who changed it and what the user had: "**Sam changed this bill.** Their amount is shown; yours was £175.00. Save again to use yours."
- Each field that changed gets `data-invalid` and help text saying when: "Changed by Sam at 14:02". One Save then sends the user's values with the new version.

```html
<div class="ls-alert ls-alert--warning" role="alert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/></svg><div><strong>Sam changed this bill.</strong> Their amount is shown; yours was £175.00. Save again to use yours.</div></div>
<div class="ls-field" data-invalid><label class="ls-label" for="amt-c">Amount</label><div class="ls-money"><span class="ls-money__currency" aria-hidden="true">£</span><input class="ls-money__input" id="amt-c" value="189.00" inputmode="decimal" aria-invalid="true" aria-describedby="amt-ch"></div><p class="ls-help" id="amt-ch">Changed by Sam at 14:02</p></div>
```

## Keyboard

Four shortcuts on every page (decided 25 November, #109; `z` added for #129), each with a visible control too:

| Key | Does |
| --- | --- |
| `/` | Focuses the page's search or quick add |
| `n` | Runs the page header's primary action ("Add bill") |
| `z` | Runs the current toast's Undo, or moves focus to its other action ("View") |
| `?` | Opens a dialog listing the shortcuts |

- One `keydown` listener at the app root asks `shortcutFor(event)` from `@jameswilson1996/ui-tokens/keyboard.js` which action a key means. It returns null while typing in a field, inside a dialog, with Ctrl, Cmd or Alt held, on a held-down key, and when something else handled the key. Call `preventDefault()` when you act, so `/` isn't typed into the field it focuses.
- Each page registers its search and primary action; a page without one ignores that key.
- `z` belongs to the app root, beside the toast region: on `"undo"`, call `toastShortcut(region)` from `keyboard.js`. It clicks the current toast's action when its `aria-keyshortcuts` is `z` (Undo), focuses any other action, and returns null when no toast on screen has one, so leave the key alone then. Like the others it is quiet while typing, so a quick add burst never undoes.
- The primary action's tooltip shows its key ("Add bill · N"), and the search field's placeholder ends with "( / )".
- The `?` dialog is an `ls-dialog--sm` with a `dl` of `kbd` and what each does, built from `SHORTCUT_KEYS`.

## Visually hidden text

`ls-sr-only` hides text on screen and keeps it for screen readers: a table heading for an actions column, "(opens in a dialog)" after a link, a count's unit beside a bare number.

- It clips the element to 1px with `clip-path: inset(50%)` and `white-space: nowrap`, and positions it absolutely, so it takes no space. Put it inside a positioned container (`ls-table-wrap` is one) so it cannot widen the page.
- An icon-only button uses `aria-label` instead.
- Don't hide focusable elements with it; a skip link that appears on focus needs its own style.

Example markup:

```html
<a href="#">Council tax<span class="ls-sr-only"> (opens in a dialog)</span></a>
```

## Showing by width

`ls-phone-only` shows an element at 640px and below only, and `ls-wide-only` above 640px only (#121), the same line every phone rule in the system uses. Each only hides, so the element keeps its own display where it shows. For a table's columns between the two, use columns that give way (Table) rather than a breakpoint of the page's own.

```html
<p><span class="ls-wide-only">Shown above 640px.</span><span class="ls-phone-only">Shown at 640px and below.</span></p>
```

## Chart

A chart shows a trend or a comparison that one number can't. Apps draw charts as inline SVG from their own scales, styled only with the `ls-chart` classes and the chart tokens. No chart library: libraries bring their own colours, DOM and motion, and Hearth's spend chart already works as inline SVG. Using one needs an ADR.

### Pick the form

- One figure that answers the question ("£695 short"): an `ls-stat`, not a chart.
- Change over time (spending through the month): a line. A running total is a line from zero.
- Amounts compared across categories or periods (spend by category, month by month): bars, from a zero baseline, sorted by value unless the order means something (months).
- Never a pie, a dual-axis chart (two y-scales), 3D, or a gauge. Two measures of different size are two charts.

### Colour

- Series take `chart-1` to `chart-5` in that order (lilac, sage, amber, sky, rose), through `ls-chart__series-1` to `-5`. A series keeps its colour when a filter hides others: colour follows the entity, never its rank. More than 5 series fold into "Other" or become small multiples.
- The order is validated (dataviz palette checks) against `surface` in both themes: worst adjacent colour-blind separation ΔE 8.9 light and 8.2 dark, normal vision 18.4 and 16.4, every series 3:1 or more on `surface`. Scatter-style charts where any two series can touch take the first 3 only.
- A series that means good or bad (overspent, overdue) uses the status tokens with an icon and a word, never a `chart-` colour.
- Text in a chart (labels, values, legend) is `chart-label`, never a series colour. Gridlines are `chart-grid`; the baseline and crosshair `chart-axis`.

### Never colour alone

- Two or more series: `ul.ls-chart__legend` is always there, with `li.ls-chart__key` per series (a 16px line in the series colour, then the name). Up to 4 series are also labelled directly at the end of their line. Where a series can be picked out (Picking out a series, below), the key is `button.ls-chart__key` inside the `li`, with `data-series` and `aria-pressed`.
- A projected or still-due part of a series is the same colour, dashed (`ls-chart__line--projected`, `ls-chart__key--projected`), and the legend says "still due" or "projected".
- One series needs no legend: the title names it.

### Marks, axes and numbers

- Lines 2px, round joins. Points 8px (`r="4"`) with a 2px `surface` ring. Bars have a 2px `surface` gap between them; their data end has a 4px radius and the baseline end none.
- Horizontal gridlines only, at 4 or 5 round steps; no vertical gridlines, no chart border. The y-axis starts at 0.
- Labels 12px, tabular. Money on an axis in whole units, short ("£3k", `Intl.NumberFormat` with `notation: "compact"`); in tooltips and the table in full ("£2,140.00"). Dates as "8 Nov". Mark today on a time axis with the `ls-chart__crosshair` line and the word "Today".
- Charts draw at once, with no draw-in and no counting up. A bar moves to a new value (#109): draw it at the plot's full height with `ls-chart__bar--scaled` and `style="--ls-bar: 0.42"` (its share of the axis, 0 to 1), and keep the chart mounted across a command or a change of period, so the bar grows or shrinks over `motion-base` from its baseline. The data end's radius scales with it.
- Lines and points move too (decided 28 November, #120): `moveLine(from, to, draw)` from `motion.js` calls `draw` each frame with the values in between, over `motion-base` on `ease-enter`, and with the new values last. Move data values, then scale them, so the axis stays put. A point added or gone draws the new line at once. Keep what was last drawn: a change mid-move starts from there.

```ts
import { moveLine } from "@jameswilson1996/ui-tokens/motion.js";

// series: one array of weekly amounts per series. Draws through state the chart already renders from.
const shown = useRef(series);
useEffect(() => moveLine(shown.current, series, (values) => { shown.current = values; setDrawn(values); }), [series]);
```

### Picking out a series

- Hovering a legend key with a mouse, or focusing it, fades every other series to 35% over `motion-quick`; leaving brings them back. A tap presses the key (`aria-pressed="true"`), so on a phone the pick stays until it is tapped again (#120). `pickFromLegend(legend, onPick)` from `motion.js` does all three and calls `onPick` with the key's `data-series`, or null. The app puts `ls-chart__faded` on each other series' `g`.
- On a bar chart the bar under the pointer, or under the crosshair on keyboard focus, takes `ls-chart__bar--current` and stays full while the rest dim to 60%, alongside its tooltip.
- The tooltip and the table stay the way to read exact values; the fade only points.

### Tooltip

- Every point or bar has a hit target bigger than the mark: `circle.ls-chart__hit` (`r="12"`, 24px) that is focusable (`tabindex="0"`, `role="button"`, an `aria-label` with the date and values).
- Hover, focus or tap shows an `ls-popover ls-popover--at` (detail card, `popover="manual"`) with the date in `ls-popover__title` and each series' value in `ls-popover__meta`. Pointer leave or blur hides it; a tap elsewhere or Escape hides it on touch.
- `showPopover({ source })` takes only HTML elements, so an SVG point can't anchor it. `ls-popover--at` turns off anchor positioning and reads `--ls-popover-x` and `--ls-popover-y`, which `showChartTip` sets from the hit target: above the point, or below when there is no room, kept `popover-offset` inside the viewport.

```ts
// Shows a chart tooltip next to an SVG hit target.
export function showChartTip(tip: HTMLElement, hit: SVGGraphicsElement) {
  tip.showPopover();
  const offset = parseFloat(getComputedStyle(tip).getPropertyValue("--popover-offset"));
  const h = hit.getBoundingClientRect();
  const p = tip.getBoundingClientRect();
  const fitsAbove = h.top - offset - p.height >= offset;
  const y = fitsAbove ? h.top - offset - p.height : h.bottom + offset;
  const x = Math.min(Math.max(offset, h.left + h.width / 2 - p.width / 2), innerWidth - offset - p.width);
  tip.style.setProperty("--ls-popover-x", `${x}px`);
  tip.style.setProperty("--ls-popover-y", `${y}px`);
}
```
- On a line chart a pointer anywhere over the plot snaps the crosshair and tooltip to the nearest day; it never glides between days (tried on the bench, #120).

### Text alternative and empty state

- `figure.ls-chart` with `figcaption.ls-chart__title`. The SVG has `role="img"` and `aria-labelledby` pointing at the title and a `desc` that states the finding in a sentence ("£2,140 spent by 8 November..."). The drawing inside is `aria-hidden`; the hit targets stay outside it so they can be reached.
- `details.ls-chart__table` with `summary` "Show as table" holds an `ls-table` of the same values, for screen readers and anyone who wants the numbers.
- No data yet: `p.ls-chart__empty` in place of the plot, saying what will appear ("Spending shows here once the first bill is paid."). Keep the title; drop the legend and table.
- On a phone the chart is full width at the same aspect; the tooltip opens on tap.

Example markup (November's spending, with today on 8 November):

```html
<div class="ls-stack">
<div class="ls-card">
<figure class="ls-chart">
<figcaption class="ls-chart__title" id="spend-title">Spending in November</figcaption>
<ul class="ls-chart__legend"><li class="ls-chart__key ls-chart__series-1">Spent so far</li><li class="ls-chart__key ls-chart__key--projected ls-chart__series-1">Still due</li><li class="ls-chart__key ls-chart__series-2">Income</li></ul>
<svg class="ls-chart__plot" viewBox="0 0 320 172" role="img" aria-labelledby="spend-title spend-desc">
<desc id="spend-desc">£2,140 spent by 8 November. With £1,755 still due, spending reaches £3,895 by 30 November, £695 more than the £3,200 income.</desc>
<g aria-hidden="true">
<line class="ls-chart__grid" x1="40" x2="310" y1="10" y2="10"/><line class="ls-chart__grid" x1="40" x2="310" y1="45" y2="45"/><line class="ls-chart__grid" x1="40" x2="310" y1="80" y2="80"/><line class="ls-chart__grid" x1="40" x2="310" y1="115" y2="115"/>
<line class="ls-chart__axis" x1="40" x2="310" y1="150" y2="150"/>
<text class="ls-chart__label" x="34" y="14" text-anchor="end">£4k</text><text class="ls-chart__label" x="34" y="49" text-anchor="end">£3k</text><text class="ls-chart__label" x="34" y="84" text-anchor="end">£2k</text><text class="ls-chart__label" x="34" y="119" text-anchor="end">£1k</text><text class="ls-chart__label" x="34" y="154" text-anchor="end">£0</text>
<text class="ls-chart__label" x="40" y="166">1 Nov</text><text class="ls-chart__label" x="105" y="166" text-anchor="middle">Today</text><text class="ls-chart__label" x="310" y="166" text-anchor="end">30 Nov</text>
<line class="ls-chart__crosshair" x1="105.2" x2="105.2" y1="10" y2="150"/>
<line class="ls-chart__line ls-chart__series-2" x1="40" x2="310" y1="38" y2="38"/>
<text class="ls-chart__label" x="44" y="32">Income £3,200</text>
<polyline class="ls-chart__line ls-chart__series-1" points="40,150 58.6,127.6 77.2,103.8 105.2,75.1"/>
<polyline class="ls-chart__line ls-chart__line--projected ls-chart__series-1" points="105.2,75.1 170.3,48.5 291,24 310,13.7"/>
<text class="ls-chart__label" x="306" y="8" text-anchor="end">£3,895</text>
<circle class="ls-chart__point ls-chart__series-1" cx="105.2" cy="75.1" r="4"/>
</g>
<circle class="ls-chart__hit" cx="105.2" cy="75.1" r="12" tabindex="0" role="button" aria-label="8 November: £2,140 spent, £1,755 still due"/>
</svg>
<div class="ls-popover ls-popover--at" id="spend-tip" popover="manual"><h3 class="ls-popover__title">8 November</h3><p class="ls-popover__meta">£2,140.00 spent · £1,755.00 still due</p></div>
<details class="ls-chart__table"><summary>Show as table</summary><div class="ls-table-wrap"><table class="ls-table"><thead><tr><th>Date</th><th class="num">Spent so far</th><th class="num">Still due</th></tr></thead><tbody><tr><td>1 Nov</td><td class="num">£0.00</td><td class="num">£3,895.00</td></tr><tr><td>3 Nov</td><td class="num">£640.00</td><td class="num">£3,255.00</td></tr><tr><td>5 Nov</td><td class="num">£1,320.00</td><td class="num">£2,575.00</td></tr><tr><td>8 Nov</td><td class="num">£2,140.00</td><td class="num">£1,755.00</td></tr></tbody></table></div></details>
</figure>
</div>
<div class="ls-card"><figure class="ls-chart"><figcaption class="ls-chart__title">Spending in December</figcaption><p class="ls-chart__empty">Spending shows here once the first bill is paid.</p></figure></div>
</div>
```

## Motion utilities

Classes for the patterns in the brand book's Motion section. Their durations come from the motion tokens, so they stop under `prefers-reduced-motion` with no extra code.

- `ls-enter`: a new row or item fades in at its place over `motion-base`.
- `ls-leave`: the same item leaving. It fades and drops 8px over `motion-quick` with `ease-exit` and stops taking taps at once; remove it after `afterLeaving`. For an inline alert, a removed chip or a section that goes away. A ticked list row folds with `ls-list__row--leaving` instead, and a toast uses `ls-toast--leaving`.
- `ls-flash`: the row a link pointed at, marked in `accent-soft` and faded back over `motion-flash` (1.2s). Scroll it into view first (`scrollIntoView({ block: "center", behavior })`, with `behavior: "auto"` under reduced motion). To flash it again, remove the class, read `offsetWidth`, and add it back.
- Moving by tap (#131): every list with a drag handle also has Move up, Move down, Move to top and Move to bottom in the row's More menu (or its dialog, for a row whose title opens one). TalkBack has no arrow keys and NVDA's browse mode keeps them, so this is their route. Show only the moves that change something: the first row has no Move up or Move to top. Each is the same command as a drag. Afterwards focus stays on the row's More button in its new place, and the toast says where it went, with Undo: "Milk moved to 2 of 8". The handle's arrow keys stay for keyboard users.
- `ls-drag-handle`: the grip a row is dragged by. On touch a swipe that starts on it scrolls the page, and a 350ms press lifts the row: attach `pressToLift(handle, lift)` (#149). A mouse drag starts at once. Give it an `aria-label` ("Move Milk") and handle Arrow Up and Arrow Down on it.
- `ls-lifted`: the item being dragged. Add it on pick-up after setting `left`, `top` and `width` from the item's rect; the item becomes `position: fixed` above the page. Move it by setting `translate`, never `top`, so it follows the pointer without layout work. Add `ls-lifted--tilt` for board cards.
- `ls-drop-slot`: the dashed placeholder where the item will land. Insert it in the item's place on pick-up, with the item's height, and move it as the pointer moves.
- `ls-dragging`: on `body` while a drag is in progress, for the grabbing cursor and to stop text selection.
- `ls-marker`: the sliding current option in `ls-segmented` and `ls-tabs`, placed by `placeMarker`. See those components.
- `ls-amount` with `ls-amount__old` and `ls-amount__new`: an amount rolling to its new value. See Amounts below.
- `ls-stagger`: a list's first six rows fading in `motion-stagger` apart. Add it with `staggerIn(list)`, which takes it off once they land; never add it by hand, or a re-sort replays it.
- `ls-empty--done`: the done state's check drawing once (Empty state). Call `vibrateTick()` when it appears, and on each tick (#109).
- `ls-launch`: the installed app's launch, handed over by `endLaunch()`, which adds `ls-launch--leaving` where the browser has no view transition types (Launch, under App shell).
- `ls-flash--failed`: the row a failed one-tap command put back (A command failed).
- A count on `ls-tabbar__badge`, `ls-chip__count` or `ls-tab__count` uses the Amount component below, so it rolls when it changes (#109).
- `moveLine` and `pickFromLegend`: a line chart's values moving to new ones, and a series picked out from the legend (Chart, #120). `rollAmount`: an amount rolling outside React.
- `ls-swipe`, `swipeToStep` and `stepMotion`: a page's tabs, a phone board's columns and a period paging sideways, by a tap or a swipe (Tabs, Board, Stepper, #126).
- `compactTitle`: the compact title in a phone's `ls-topbar` (Top bar, #123). `revealImage`: an `ls-media` photo fading in (Media, #124).
- `ls-selectbar--leaving`: the selection bar leaving (Selection, #125).

### Amounts

An amount or count that changed because of a command (a total after Mark paid, "2 bills left", "3 of 8 picked up") rolls (#107): the old one fades out up 4px over `motion-quick` while the new one fades in from 4px below over `motion-base`. The first render, a change of period or filter, and a refetch from another device show the new value at once.

```tsx
import { afterLeaving } from "@jameswilson1996/ui-tokens/motion.js";

// Rolls when `value` changes after mount; the old text stays for motion-quick, hidden from screen readers.
export function Amount({ value }: { value: string }) {
  const [shown, setShown] = useState({ value, old: null as string | null, key: 0 });
  if (shown.value !== value) setShown({ value, old: shown.value, key: shown.key + 1 });
  const oldRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (oldRef.current) afterLeaving(oldRef.current).then(() => setShown((s) => ({ ...s, old: null })));
  }, [shown.key]);
  return (
    <span className="ls-amount">
      {shown.old !== null && <span className="ls-amount__old" aria-hidden="true" ref={oldRef}>{shown.old}</span>}
      <span key={shown.key} className={shown.key ? "ls-amount__new" : undefined}>{shown.value}</span>
    </span>
  );
}
```

Give it a `key` for the period or filter it belongs to, so a change of period remounts it and shows the new figure at once.

- It rolls in place: the old and new values share one grid cell, as wide as the wider, so text beside it never moves. Each keeps the edge its text is read from: the start, and the end in a `.num` cell or an `ls-list__value`. Roll from the value on screen; building the old value from the element's whole text picks up an old value still fading, and quick changes then line up side by side across the screen (#120).
- Outside React, `rollAmount(amount, text)` from `motion.js` does the same, and a newer change drops an old value still fading at once.

### Opening from a row

A board card or a list row whose title opens a dialog grows into it (#107). `openFrom(row, open, () => dialog)` from `motion.js` names the row `ls-origin`, runs `open` inside a view transition of type `ls-origin`, then names the dialog, so the browser morphs the row into the dialog over `motion-travel`. `closeTo(row, close, () => dialog)` does the reverse over `motion-base` with type `ls-origin-back`. The bundle keeps the page, tab bar and toasts out of these two transitions, so the page stays still and only the backdrop fades.

- `open` must leave the dialog open when it returns or its promise resolves: call `showModal()` there, or with React wrap the state change in `flushSync`. With the open state in the URL, await the navigation and then the dialog's mount.
- Where the browser lacks view transition types, or the row is off screen or gone, they only call `open` or `close`, and the dialog rises and leaves its usual way. Keep the usual exit wiring (Leaving) for that case.
- A second call skips the first transition to its end, so closing while the dialog grows works.
- Back and Escape close the dialog through the same `closeTo`. A dialog opened from a deep link has no row, so it rises as usual.
- While the transition runs, taps land on it: the one exception to "nothing blocks the next tap", kept to 200ms.

### Leaving

Everything that arrives with motion leaves with motion (brand book Motion pattern 3): dialogs, sheets, popovers, menus, toasts and items that used `ls-enter`. The exit is in the bundle; the app's part is to keep the element on the page until it has played. Removing an open dialog or popover from the DOM, as a React component does when its URL param goes and it unmounts, cuts the exit off and the element vanishes.

1. Start the exit: `dialog.close()`, `popover.hidePopover()`, or add `ls-leave` (`ls-toast--leaving`, `ls-list__row--leaving`).
2. Wait for `afterLeaving(el)` from `@jameswilson1996/ui-tokens/motion.js`. It resolves when the element's exit animations and transitions end, its `::backdrop` included, and skips endless ones such as a busy spinner inside. Under reduced motion they are 0ms, so it resolves at once.
3. Remove the element (unmount it).

URL, history and focus handling don't wait: do them on `close` as before. An element that holds focus as it leaves passes it on first: `focusAfterLeaving(row, fallback)` for a list row or board card (List), and `nextInPlace` for a dialog whose opener has gone (Dialog). In React, keep the last open value in state, so the component renders until the exit ends:

```tsx
import { afterLeaving } from "@jameswilson1996/ui-tokens/motion.js";

// Renders while `open` is true and on until the element's exit motion has played.
export function useLeaving<T extends HTMLElement>(open: boolean, leave: (el: T) => void) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(open);
  useEffect(() => {
    if (open) return setShown(true);
    const el = ref.current;
    if (!el) return setShown(false);
    let current = true;
    leave(el);
    afterLeaving(el).then(() => current && setShown(false));
    return () => { current = false; };
  }, [open]);
  return { ref, shown };
}
// const { ref, shown } = useLeaving<HTMLDialogElement>(Boolean(bill), (d) => d.open && d.close());
// return shown ? <dialog ref={ref} className="ls-dialog">…</dialog> : null;
```

### A row that moves

A row that stays in its list but lands somewhere else after a command slides to its new place instead of jumping (decided 12 November, #100; brand book Motion pattern 2). The same `capture` and `slideFrom` the drag uses do it, with no drag.

| What changed | Motion |
| --- | --- |
| One row, after its own command (a bill marked paid moves down a date-sorted list; an item added again goes back to To get's place) | The row and the rows between slide to their new places over `motion-base` |
| One row, changed on another device while the list is on screen | The same slide |
| The whole list re-sorted (a column header, a filter, a search) | No slide of rows: it changes at once, or its `ls-tab-panel` moves with the navigation (Navigation motion) |
| A row moves from one list on the page to another (To get to Picked up) | It leaves the first as a ticked row does (`ls-list__row--leaving`) and enters the second with `ls-enter` |

- Capture every row before the change and slide them all after it, so the rows between slide aside as the moved one passes. Rows already in place don't move.
- If the moved row lands outside the screen, add `ls-flash` to it and leave the scroll where it is; the toast says where it went ("Council tax paid. Next due 1 Dec."). Don't scroll to it: the user is still working where they were.
- Several rows changed at once (a refetch after reconnecting) is a re-sort: no slide.
- Under reduced motion `slideFrom` does nothing, so the rows swap at once.

In React, key the rows by id so React keeps each element, capture in the command's handler before the cache changes, and slide in a layout effect once the new order has rendered:

```tsx
import { capture, slideFrom, type Captured } from "@jameswilson1996/ui-tokens/motion.js";

// Slides the list's rows from where they were to their new places after one row moves; null skips the slide (a re-sort).
export function useRowMove(list: React.RefObject<HTMLElement>, rows: unknown[]) {
  const before = useRef<Captured | null>(null);
  useLayoutEffect(() => {
    if (!before.current) return;
    slideFrom(before.current);
    before.current = null;
  }, [rows]);
  return () => { if (list.current) before.current = capture(list.current); }; // call just before the one row's change lands
}

// const beforeMove = useRowMove(listRef, bills);
// markPaid.mutate(bill.id, { onSuccess: (next) => { beforeMove(); queryClient.setQueryData(billsKey, next); } });
```

The row that left the screen:

```ts
// After the slide: a moved row outside the viewport is marked, not scrolled to.
const landedOutside = (row: HTMLElement) => {
  const { top, bottom } = row.getBoundingClientRect();
  return bottom < 0 || top > innerHeight;
};
if (landedOutside(row)) row.classList.add("ls-flash");
```

### Drag helpers

The drag code ships in `@jameswilson1996/ui-tokens/motion.js`, with types. Import it; don't copy it into the app. Every duration and distance below is a named export (`LIFT_DELAY_MS`, `LIFT_VIBRATION_MS`, `MOVE_TOLERANCE_PX`, `EDGE_ZONE_PX`, `MAX_SCROLL_STEP_PX`).

- `moveSlot(list, held, place)`: calls `place()` to move the slot, then slides the list's other items from their old position to their new one over `motion-base`. Nothing slides when the token is 0ms.
- `capture(listOrElements, exclude?)` and `slideFrom(captured)`: the same slide in two steps, for when the app doesn't move the DOM itself. In React, call `capture` before the state change and `slideFrom` in a layout effect; key the rows by id so React keeps their elements.
- `settle(held, drop)`: on release, `drop()` takes the item out of `ls-lifted` and puts it where the slot was, and the item slides from where it was let go into its place over `motion-base`.
- `pressToLift(el, lift)`: for a card with no handle, and for a row's `ls-drag-handle`. A mouse (main button) lifts at once; touch lifts after 350ms with a 15ms vibration, and moving more than 8px first cancels it, since the finger is scrolling. Once a touch has lifted it, the helper cancels the finger's `touchmove` until it is raised, so the page stays still under the drag. Returns a function that removes it.
- `scrollNearEdge(scroller, { x, y }, insets?)`: while the pointer is within 48px of an edge of the scroller's visible part, scrolls it that way on either axis, faster the nearer the edge; returns whether it scrolled. Pass `document.scrollingElement` for the page. The visible part is where the content actually shows (#83): above a fixed `ls-tabbar` and below whatever is stuck to the top: an `ls-topbar`, and the page header's tab row or bar stuck at the top or under the top bar (a board's column tabs on a phone, #152). A docked quick add and running timers count as the bottom edge while they are fixed across the screen (#161). So a held row scrolls the page down before it reaches the tab bar, and over a stuck tab it doesn't scroll, since holding there is for the tab. For another bar the app keeps on screen, pass `insets` (`{ top, bottom }` in px from the viewport's edges).
- `scrollWhileHeld(scrollers, pointer, onScroll, insets?)`: from pick-up to release, runs `scrollNearEdge` on every animation frame for each scroller with the pointer's last position, so it keeps scrolling while the pointer rests, and calls `onScroll` to place the slot again after a scroll. Pass the list or board when it scrolls itself, then `document.scrollingElement`, so a row held near the top or bottom of the screen scrolls a long `ls-list` or a tall column. Returns a function that stops it. Edge scrolling runs under reduced motion, because the user is moving it.

```ts
import { moveSlot, settle, scrollWhileHeld, type Point } from "@jameswilson1996/ui-tokens/motion.js";

// Puts the slot before the first row whose middle is below the pointer.
const placeSlotAt = ({ y }: Point) => {
  const rows = [...list.children].filter((el) => el !== held && el !== slot);
  const next = rows.find((el) => {
    const { top, height } = el.getBoundingClientRect();
    return y < top + height / 2;
  });
  moveSlot(list, held, () => list.insertBefore(slot, next ?? null));
};

let last = { x: down.clientX, y: down.clientY };
const stopScrolling = scrollWhileHeld([list, document.scrollingElement!], () => last, placeSlotAt);
const onMove = (e: PointerEvent) => {
  last = { x: e.clientX, y: e.clientY };
  held.style.translate = `${e.clientX - down.clientX}px ${e.clientY - down.clientY}px`;
  placeSlotAt(last);
};
const onUp = () => {
  stopScrolling();
  settle(held, () => {
    held.classList.remove("ls-lifted");
    held.style.translate = "";
    slot.replaceWith(held);
  });
};
```

Example markup, mid-drag:

```html
<div class="ls-stack">
<div class="ls-drop-slot ls-pad"></div>
<div class="ls-card ls-row"><button class="ls-btn ls-btn--ghost ls-drag-handle" type="button" aria-label="Move Eggs">⋮⋮</button>Eggs</div>
<div class="ls-card ls-row ls-flash">Bananas</div>
</div>
```

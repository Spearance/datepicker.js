# DatePicker

A lightweight, dependency-free vanilla-JS date picker. A single input field, a hidden `<input>` for forms. Dropdown calendar, manual input, range limits, localization, accessibility, and integration with modals and cloned forms. It was created because similar functionality was not available «out of the box» in other popular calendars.

## Table of contents

- [Quick start](#quick-start)
- [Configuration](#configuration)
- [Localization](#localization)
- [Public API](#public-api)
- [Opening and closing](#opening-and-closing)
- [Manual input](#manual-input)
- [Field modes](#field-modes)
- [Range limits](#range-limits)
- [Calendar navigation](#calendar-navigation)
- [Keyboard](#keyboard)
- [Positioning and behavior](#positioning-and-behavior)
- [Modal integration](#modal-integration)
- [Form reset](#form-reset)
- [Lifecycle and cleanup](#lifecycle-and-cleanup)
- [Accessibility](#accessibility)
- [Styling](#styling)
- [Limitations and specifics](#limitations-and-specifics)

## Quick start

```html
<link rel="stylesheet" href="./css/datepicker.css">

<input type="text" class="ui-date" name="birthdate" placeholder="dd.mm.yyyy">

<script type="module">
  import DatePicker from './js/datepicker.js';
  new DatePicker(document.querySelector('input.ui-date'));
</script>
```

### What happens on initialization

- The original `<input>` is wrapped in a `<div class="ui-date-wrapper">`.
- Next to it, a hidden `<input type="hidden">` is created. It takes over the original field's `name` (and the `form` attribute, if it was set explicitly) and stores the value in `YYYY-MM-DD` format. It is this input that gets submitted with the form.
- The visible field displays the date in `DD.MM.YYYY` format.
- A trigger button with a calendar icon appears to the right of the field.
- The original `<input>` receives the `ui-date--initialized` class and the `data-ui-date` attribute — re-initializing the same field is ignored.
- If the field already contains a value, it is parsed. If invalid or out of range — the field is cleared.

### Initializing all calendars at once

```html
<input type="text" class="ui-date" id="a">
<input type="text" class="ui-date" id="b">

<script type="module">
  import DatePicker from './js/datepicker.js';

  DatePicker.initAll();
</script>
```

`initAll()` finds all `input.ui-date:not(.ui-date--initialized)` and creates instances. Already-initialized fields are skipped.

## Configuration

All options are optional. They are passed as the second argument to the constructor or to `initAll(userConfig)`.

| Option | Type | Default | Purpose |
|---|---|---|---|
| `showMonth` | `boolean` | `true` | Show the month select in the calendar header |
| `showYear` | `boolean` | `true` | Show the year select |
| `allowManualInput` | `boolean` | `true` | Allow keyboard input. When `false`, the field can only be filled via the calendar |
| `minDate` | `Date \| string` | `null` | Minimum allowed date |
| `maxDate` | `Date \| string` | `null` | Maximum allowed date |
| `defaultDate` | `Date \| string` | `null` | Default value when the input is empty |
| `onChange` | `function` | `null` | Callback fired on value commit: `(iso, date) => {}` |
| `onDateChange` | `function` | `null` | Callback fired on any valid change: `(iso, date, hiddenInput) => {}` |
| `locale` | `string` | `'ru-RU'` | UI language (`'ru-RU'`, `'en-US'`, …) |
| `firstDayOfWeek` | `number \| null` | `null` | First day of the week: `0` — Sun, `1` — Mon, … When `null`, taken from the locale |

### Formats of `minDate` / `maxDate` / `defaultDate`

- **`Date`** — used as is, time truncated to the start of the day.
- **`'YYYY-MM-DD'`** — parsed as a local date. Invalid dates (e.g. `'2024-02-31'`) are rejected.
- **`'+N'` / `'-N'`** — offset from today by N days (`'+7'` = one week ahead, `'-30'` = 30 days ago).

```js
new DatePicker(input, {
  minDate: '-30',
  maxDate: '+90',
  defaultDate: '+0',
});
```

### Callbacks

**`onChange(isoString, Date)`** — fired on **commit**: selection in the calendar, `Enter` in the field, `blur` with a valid value, `setDate(date)`. Not fired on each keystroke of manual input nor on `setDate(null)`.

**`onDateChange(isoString, Date, hiddenInputElement)`** — fired on any valid value change, including full valid manual input and `blur`. Deduplicated via `#lastFiredISO` — a repeated call with the same ISO string does not fire. Reset when the field is cleared and on `form.reset()`.

```js
new DatePicker(input, {
  onChange(iso, date) {
    console.log('Date committed:', iso);
  },
  onDateChange(iso, date, hidden) {
    hidden.dispatchEvent(new Event('input', { bubbles: true }));
  }
});
```

## Localization

The UI language is set via `locale`. Internally it is a `LANGS` object holding a set of locales. The locale key is the first two characters of a BCP 47 tag (`'ru-RU'` → `'ru'`, `'en-US'` → `'en'`). Unknown locales fall back to `'ru'`.

Built-in locales:

| Key | Months | Weekdays | First day | aria-labels |
|---|---|---|---|---|
| `ru` | `Январь…Декабрь` | `Вс…Сб` | Monday | Russian |
| `en` | `January…December` | `Sun…Sat` | Sunday | English |

The locale affects:
- Month names in the select and in day `aria-label`s (genitive case for `ru`).
- Short weekday names in the header.
- `aria-label`s for the trigger, calendar, nav buttons, and selects.
- The default `firstDayOfWeek` (when not passed explicitly).

```js
new DatePicker(input);                                          // ru-RU, Mon first
new DatePicker(input, { locale: 'en-US' });                     // English, Sun first
new DatePicker(input, { locale: 'en-GB', firstDayOfWeek: 1 });  // English, Mon first
new DatePicker(input, { locale: 'fr-FR' });                     // falls back to ru
```

### Adding a new locale

Find the `LANGS` object in `datepicker.js` and add a key:

```js
de: Object.freeze({
  months: ['Januar','Februar','März','April','Mai','Juni',
           'Juli','August','September','Oktober','November','Dezember'],
  monthsGenitive: [/* the same for German */],
  weekdaysShort: ['So','Mo','Di','Mi','Do','Fr','Sa'],
  firstDayOfWeek: 1,
  texts: Object.freeze({
    triggerLabel: 'Kalender öffnen',
    calendarLabel: 'Datum auswählen',
    monthLabel: 'Monat',
    yearLabel: 'Jahr',
    navPrevLabel: 'Vorheriger Monat',
    navNextLabel: 'Nächster Monat',
    prevChar: '‹',
    nextChar: '›',
  })
}),
```

`new DatePicker(input, { locale: 'de-DE' })` works right away.

### Input/output format

The `DD.MM.YYYY` format for the visible field and the SQL-style `YYYY-MM-DD` for the hidden input do not depend on `locale`. If a different display format is needed (`MM/DD/YYYY` for `en-US`), it is on the TODO list.

## Public API

### Instance methods

```javascript
const picker = new DatePicker(inputElement, userConfig?);
```

Creates an instance. Throws `TypeError` if the argument is not an `HTMLInputElement`.

| Method | Description |
|--------|-------------|
| **`picker.open()`** | Programmatically open the calendar. Does nothing if the field is `disabled` or `readonly`, or if the instance is destroyed. If the original `<input>` has been removed from the DOM, the method calls `destroy()`. Protected against "self-closing": a click that triggered `open()` from an external button does not close the calendar within the same tick (via the `#justOpened` flag + `setTimeout(0)`) |
| **`picker.close()`** | Close the calendar. The calendar is removed from `body` (`#unmountCalendar`) |
| **`picker.toggle()`** | Open if closed; close if open |
| **`picker.getValue()`** | Return the hidden input's value — an ISO string `YYYY-MM-DD` or an empty string |
| **`picker.getDate()`** | Return a `Date` (copy) or `null` |
| **`picker.setDate(date)`** | Set the date. Accepts `Date`, `'DD.MM.YYYY'`, `'YYYY-MM-DD'`; `null` or an invalid value clears the field. Values outside `minDate`/`maxDate` are ignored. Calls `onChange` once. If the calendar is open — it is re-rendered |
| **`picker.destroy()`** | Fully tear down the instance |
| **`picker.hiddenInput`** (getter) | Reference to the hidden `<input type="hidden">` |

### Static methods

| Method | Description |
|--------|-------------|
| **`DatePicker.initAll(userConfig?)`** | Initialize every `input.ui-date` that has no instance yet |
| **`DatePicker.destroyAll()`** | Destroy all active instances |
| **`DatePicker.isAnyOpen()`** | `true` if at least one calendar is currently open. Handy for modals that listen for `Escape` |

---

## Opening and closing

### How to open

- Click on the trigger button (calendar icon).
- Click on the field itself — if `allowManualInput: false`.
- `ArrowDown` while the field is focused — if the field is neither `readonly` nor `disabled`.
- Programmatically — `picker.open()`.

### How to close

- Click outside the calendar (checked via `composedPath()` — resilient to calendar re-renders).
- `Escape` key — intercepted in the capture phase on `document`, suppressed with `stopImmediatePropagation()` so it doesn't close the parent modal.
- Selecting a date in the calendar.
- The field becomes `disabled` or `readonly` — via `MutationObserver`.
- The field scrolls out of view inside a scrollable container.
- Programmatically — `picker.close()` / `picker.destroy()`.
- When the form containing the `<input>` is removed — via the global cleanup observer.

## Manual input

Works with `allowManualInput: true` (the default).

### Auto-mask
- Only digits and dots are entered; other characters are stripped.
- After the 2nd and 5th digit, a dot is inserted automatically (except on `Backspace`).
- Max length — 10 characters (`DD.MM.YYYY`).

### Validation
- Not only the format is checked, but also the **existence** of the date: `31.02.2024`, `30.02.2024`, `31.04.2024`, `29.02.2024` (non-leap year) are rejected — `#parseDisplayDate()` returns `null`.
- On a full valid input (10 characters + an existing date within range), `onDateChange` is fired and the value is synced to the hidden input.
- On a full invalid input — the `ui-date--invalid` class is applied to the input (red border), `#selectedDate` is reset, the hidden input is empty.
- On partial input (fewer than 10 characters) — `#selectedDate` and the hidden input are also reset, to avoid desynchronization between the visible and submitted values.

### Behavior on `blur`
- If a valid date was entered — the field is normalized to `DD.MM.YYYY`, `is-invalid` is removed, `onDateChange` is fired.
- If a partial or invalid value remains in the field — the field is **cleared**, `is-invalid` is removed.

### Keys
- `Enter` — apply the current value (if valid).
- `Escape` — close the calendar (if open).
- `ArrowDown` — open the calendar (if closed).

## Field modes

The field can be in one of five states.

### Normal mode (default)
- Manual input is allowed.
- The calendar opens on trigger click, `↓`, or `open()`.
- Visually: white background.

### Calendar-only — `allowManualInput: false`
- The `ui-date--picker-only` class is applied to the input.
- Keyboard input is blocked via `beforeinput` + `preventDefault()` (including paste, drag-drop, cut).
- The caret is invisible.
- **The calendar opens** on field click, icon click, or `↓`.
- Visually: light-gray background, `pointer` cursor.

### `readonly`
- Set via the HTML `<input readonly>` attribute or programmatically.
- **The calendar does not open** on click, icon click, or `↓`.
- The value cannot be changed manually or through the calendar. Only via `picker.setDate()`.
- The wrapper receives the `is-readonly` class.
- The trigger is visually muted (`opacity: 0.4`, `pointer-events: none`, `cursor: default`).
- Field: gray background, muted text, `cursor: default`.

### `disabled`
- Set via the HTML `<input disabled>` attribute or programmatically.
- The wrapper receives the `is-disabled` class (`opacity: 0.6`, `pointer-events: none`).
- Clicks, keyboard, `open()` — everything is ignored.
- The field is not focusable.
- Field: gray background, `cursor: not-allowed`.

### Destroyed instance
- `destroy()` has been called, or the field was removed from the DOM.
- All methods are no-ops.
- `open()` calls `destroy()` and returns.

### Transitions between modes

A `MutationObserver` on the input watches `disabled` and `readonly`. When they change:
- Classes on the wrapper are updated.
- The calendar is closed if the field becomes `disabled` or `readonly`.

You can change the field state externally (from another script) without calling any methods manually.

## Range limits

Implemented via `minDate` / `maxDate`:

- Dates outside the range get the `is-disabled` class, `disabled`, and a strikethrough.
- The «previous month» / «next month» buttons are disabled if the entire month is out of range.
- The year select is automatically narrowed to `[minYear, maxYear]`, but no less than `currentYear - 50` / `currentYear + 50`.
- `setDate()` with an out-of-range date is silently ignored (no exception thrown).
- Manual out-of-range input: the date is not synced to the hidden input and does not fire `onDateChange`; the field is cleared on `blur`.
- If the `<input value="...">` has an out-of-range value on initialization — the field is cleared so the visible and submitted values match.

## Calendar navigation

- `‹` / `›` buttons — previous/next month.
- Month and year selects in the header — quick jump (can be hidden via `showMonth` / `showYear`).
- First day of the week: from `firstDayOfWeek` or from the locale.
- Weekends (`Sat`, `Sun`) are highlighted in red in the header.
- «Today» is bold and outlined.
- The selected date is filled with the primary color.
- On open, focus is set to the first available day.

### Delegated handlers

`click` and `change` inside the calendar are handled by **a single listener** on the `#calendar` container, not on each day/button/select. `#renderCalendar()` creates no listeners. This matters because rendering happens on every month switch, year change, and `setDate()` while the calendar is open.

- A day click is resolved by `data-date`.
- A `‹` / `›` click is resolved by class.
- A `change` on month/year selects is resolved by element references.

## Keyboard

| Key | Where | Action |
|---|---|---|
| `ArrowDown` | in the field | Open the calendar |
| `Escape` | anywhere while the calendar is open | Close the calendar without letting the event reach the modal |
| `Enter` | in the field (during manual input) | Apply the entered date |
| `Tab` | inside the calendar | Cyclic focus between calendar elements (focus-trap) |

## Positioning and behavior

### Portal in `body`
The calendar is mounted into `document.body` with `position: fixed`. This means:
- **It is not clipped** by ancestors with `overflow: hidden | scroll | auto`.
- It works inside modals, sidebars, and scrollable lists.
- `z-index` is controlled via the CSS variable `--ui-date-z` (default `9999`).

### Lazy mounting
The calendar is created on the first `open()` and removed from `body` on `close()`. No «dead» nodes accumulate in the DOM.

### Positioning
- Below the field if there is enough space in the viewport (plus an 8px gap for the full calendar height).
- Above the field if there is not enough space below and there is more space above.
- Clamped to the right edge (`left` is limited to `innerWidth - width - 8`) and the top edge (no higher than `8px`).
- The calendar width equals the wrapper width but no less than `280px`.

### Reacting to scroll and resize
- `scroll` (in capture phase) and `resize` trigger a position recalc.
- **If the field scrolls out of view** (viewport or the nearest clipping ancestors) — the calendar closes. Clipping ancestors (`overflow !== visible`) are cached on `open()`.

## Modal integration

### `Escape`
The `keydown` handler on `document` is attached in the **capture phase** while the calendar is open. On `Escape`:
1. `!this.#isOpen` is checked — if the calendar is already closed, the handler does not suppress the event.
2. The calendar closes.
3. `e.preventDefault()` — cancels the default `Escape` behavior for `<dialog>`.
4. `e.stopImmediatePropagation()` — the event does not reach the modal.

Result: the first `Escape` closes only the calendar, the second closes the modal.

### If the modal is `<dialog>`
You can add extra protection in the modal code:

```js
dialog.addEventListener('cancel', (e) => {
  if (DatePicker.isAnyOpen()) e.preventDefault();
});
```

### Cloned forms
If the modal form is cloned from a `<template>` and removed on close — `DatePicker` takes care of cleanup:

- On the first instance, a global `MutationObserver` is started on `document.body`.
- On any node removal, a microtask is scheduled that checks all instances for `#input.isConnected`.
- Orphaned instances call `destroy()`: they are removed from the registry, the calendar is removed from `body`, listeners are detached.
- When the registry becomes empty — the global observer is disconnected.

### Programmatic opening from an external button

```js
button.addEventListener('click', () => picker.open());
```

This works: `open()` is protected against «self-closing» by the same click via the `#justOpened` flag, which is reset on the next macrotask.

## Form reset

An `<input>` inside a `<form>` reacts to `form.reset()` — the visible and hidden values are reset to the visible field's `defaultValue`.

How it works:
- A `reset` listener is attached to `#hiddenInput.form`.
- If `e.defaultPrevented` — do nothing.
- Otherwise, `queueMicrotask()` waits for the browser to apply the reset to all fields, then reads the visible `<input>`'s new value (`defaultValue`), parses it, and syncs `#selectedDate`, `#hiddenInput.value`, `#lastFiredISO`, and the classes.
- If after the reset the field is empty or invalid — the calendar closes, `#selectedDate = null`, `hiddenInput.value = ''`.
- If the field has a valid `defaultValue` — it becomes the selected date.

```html
<form>
  <input type="text" class="ui-date" name="birthdate" value="15.05.2024">
</form>
<script>
  form.reset(); // the field resets to 15.05.2024 (or clears if there was no value)
</script>
```

If the field is outside a `<form>` (or created dynamically without a `form` attribute), no listener is attached — call `picker.setDate(null)` manually if needed.

## Lifecycle and cleanup

### What is created on initialization
- `<div class="ui-date-wrapper">` around the original input.
- A hidden `<input type="hidden">` with the original field's `name` (and `form`, if any).
- A trigger button with an icon.
- A `MutationObserver` on the input (watches `disabled` / `readonly`).
- A `beforeinput` listener (only with `allowManualInput: false`).
- A `reset` listener on the form (if the field is inside a form).
- On the first instance — a global cleanup observer on `document.body`.

### What is created on `open()`
- `<div class="ui-date-calendar">` with `role="dialog"` — if not yet created.
- Focus traps.
- Delegated `click` and `change` listeners on the calendar itself (once).
- Two handlers on `document` (click, keydown in capture) and two on `window` (scroll in capture, resize).
- The clipping ancestors cache.

### What is removed on `close()`
- The calendar from `body`.
- Listeners on `document` / `window`.
- The `#clippingAncestors` array.

### What is removed on `destroy()`
- Everything above,
- both `MutationObserver`s,
- the `beforeinput` listener,
- the `reset` listener from the form,
- the wrapper and the hidden input (the original `<input>` is put back in place),
- all marker classes and `data-ui-date`,
- the entry in the static `#instances`.

### No-leak guarantees
- `open()` on an orphaned instance calls `destroy()` immediately.
- `destroy()` is idempotent.
- `initAll()` will not create a second instance for the same `<input>`.
- Global observers live only while at least one active instance exists.

## Accessibility

- The trigger is a `<button type="button">` with `aria-label`, `aria-expanded`, `aria-controls`, `tabindex="-1"`.
- The calendar is `role="dialog"`, `aria-modal="true"`, `aria-label` from the locale.
- The selected day is `aria-selected="true"`.
- Every day has an `aria-label` from the locale: `"12 марта 2026"` (ru) / `"12 March 2026"` (en).
- Empty grid cells are `aria-hidden="true"`.
- Focus trap: `Tab` does not leave the open calendar.
- Visible `:focus-visible` on nav buttons, selects, days.
- Hidden `<input>` is a standard `type="hidden"`, accessible via `form.elements`.

## Styling

All variables are SCSS variables in `datepicker.scss`. Main ones:

```scss
$ui-date-primary: #2563eb;          // accent color
$ui-date-primary-hover: #1d4ed8;    // hover on the selected day
$ui-date-bg: #ffffff;               // calendar background
$ui-date-border: #d1d5db;           // field and calendar border
$ui-date-text: #1f2937;             // main text
$ui-date-text-muted: #6b7280;       // muted text
$ui-date-radius: 8px;               // field and calendar radius
$ui-date-shadow: ...;               // calendar shadow
$ui-date-day-size: 36px;            // day cell size
$ui-date-transition: 150ms ease;    // shared transitions
```

### CSS variables
- `--ui-date-z` — controls the calendar's `z-index`. For modals with a higher `z-index`:
  ```scss
  .my-modal .ui-date-calendar { --ui-date-z: 100000; }
  ```
  or at the document level:
  ```css
  :root { --ui-date-z: 99999; }
  ```

### Ready-made state classes
- On the wrapper: `.is-disabled`, `.is-readonly`, `.is-picker-only`.
- On the input: `.ui-date--initialized`, `.ui-date--picker-only`, `.ui-date--invalid`.
- On the calendar: `.is-open`.

## Limitations and specifics

- **One calendar per `<input>`.** Re-initializing the same field is ignored.
- **Local dates only.** Internally everything is stored as a `Date` with time zeroed out; time zones and date-time are not supported.
- **Hidden input and `name`.** On initialization, `name` is moved from the visible field to the hidden one. If your project expects `name` on the visible field — handle it separately (e.g. via `picker.hiddenInput.form`).
- **Display format is not localized.** `DD.MM.YYYY` for all locales. For `en-US` with `MM/DD/YYYY` — see TODO.
- **`firstDayOfWeek` from the locale** is taken only when the option is not passed explicitly. For `en` the default is Sunday, for `ru` — Monday.
- **`beforeinput`** is supported by all current browsers. In very old ones (IE11) the input blocking in `allowManualInput: false` mode will not work.
- **`<dialog>` and top layer.** A calendar in `body` cannot rise above an open `<dialog>`. Use a regular div backdrop (as in `index.html`) or raise `--ui-date-z` above the `<dialog>` (not always effective due to top layer).
- **Focus trap is scoped to the calendar**, not the whole page. On `open()` focus moves into the calendar.
- **Programmatic `setDate()` does not open the calendar** — it only changes the value and re-renders the grid if the calendar is already open.
- **`onChange` is not fired on `setDate(null)`** nor on clearing the field via `blur`. Clearing is not a «value commit». If you need a clear callback, hook it at the application level.
- **`form.reset()`** works only if the field was inside a `<form>` at initialization time. If the form was recreated (removed and a new one inserted) — the listener is on the old form, not the new one. Call `destroyAll()` + `initAll()` when the form is rebuilt.
- **`reset`** does not fire `onChange` / `onDateChange` — it's a programmatic reset, not a user action.

# Changelog

All notable changes to `simplix-systems/filament-hebrew-datepicker` will be documented in this file.

## 1.2.0 — 2026-12-23

Bundles core 1.14.0, with all of its fixes: joined parashot, 17 Tammuz, the last day of
Chanukah, typing, keyboard, narrow screens
([changelog](https://github.com/simplix-systems/hebrew-date-picker/blob/main/CHANGELOG.md)).
Checked on Filament 4.17, 5.7 and 5.12.

### Please check when upgrading
- An empty field is now **`null`** instead of `''` (or a range with two empty ends), so it
  can be saved to a nullable date column.
- `minDate()` / `maxDate()` are now enforced on the server too. A value outside them, text
  that isn't a date, or a range with only one end fails validation.
- Without `lang()` the field follows the app's locale. It used to be Hebrew always.
- A range is written to the state once, when both days are picked. The first click used
  to write half a range. Closing after one click keeps the previous value.
- If you published the view, publish it again.

### Fixed
- Values from a `date` / `datetime` cast (`2026-06-09T21:00:00.000000Z`) showed the day
  before, or nothing. The state is now in the app's timezone.
- `required()` accepted an empty range.
- Changing the state from the server didn't update an open or inline picker.
- Reactive `disabled()`, `minDate()` and other options kept their first value.
- A `live()` range closed after the first click, and sent two requests.
- In a modal the popup opened behind the modal, and `Esc` closed both.
- An inline field ignored `disabled()`.
- Typing a new day dropped the time.
- The error ring wasn't shown on the field.
- With a custom theme, parts of the field were unstyled without an extra `@source` line.
- The README was cut off in the middle of the options.

### Added
- `minDate()` / `maxDate()` accept date objects.
- `->lang('auto')`, and the translation keys `openPicker`, `popupTitle` and
  `validation.incomplete_range`.

## 1.1.0 and earlier

### Fixed
- **Release workflow tagging.** The `sync-core` release step scanned for
  `v`-prefixed tags (none exist — releases are unprefixed like `1.0.2`), so it
  recomputed `v1.0.0` every run, and created a lightweight tag that
  `--follow-tags` never pushed. It now bumps the real latest tag and pushes an
  annotated tag explicitly, so Packagist actually sees each release.

### Added
- `iconOnly()` — render just a calendar-icon trigger button instead of a text
  field (for places that only need to open the picker). Configurable via
  `defaults.iconOnly`.
- `allowInput()` — toggle free date typing in the field (Gregorian day, single).
  Default on. Off = click-to-open only. Configurable via `defaults.allowInput`.
- Bundled core brings **anchor-tracking popup positioning** (the calendar
  follows the input as the page scrolls instead of staying pinned to the
  viewport; typeable fields keep the input visible) and the **precision-aware
  picker preview** — month/year pickers show only the month + year / the year
  (no day) in the equivalent-date line.
- `presets()` — range mode: quick-range sidebar (today, yesterday, last 7/30
  days, this/last month & year — Hebrew-calendar-aware on the Hebrew tab).
  Configurable via the published config (`defaults.presets`) and translatable
  labels (`preset*` keys in the picker translations).
- `yearOnly()` — pick whole years only (mirrors `monthOnly()`), backed by the core `precision: 'year'`.
- Precision-aware field display: year-only shows just the year, month-only shows month + year.
- Dark mode follows Filament's theme automatically.
- `headerBorder()` — frame the header nav/pills (off by default = borderless).
- Publishable **config** (`filament-hebrew-datepicker-config`) for project-wide defaults, and publishable **translations** (`filament-hebrew-datepicker-translations`) for the picker labels / custom languages.

### Removed / changed
- **Removed the `clean()` method / "clean skin".** The field now uses the core's normal look with `rounded` on and a borderless header by default — and it no longer drops the Shabbat tint or restyles holidays. Migrate `->clean(false)` → `->rounded(false)->headerBorder()`; drop `->clean()` (its look is now the default).

### Changed
- Rebranded to **Simplix Systems**: package `simplix-systems/filament-hebrew-datepicker`, namespace `SimplixSystems\HebrewDatePicker`.
- Core dependency renamed to `@simplix-systems/hebrew-date-picker`.

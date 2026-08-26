# Changelog

All notable changes to `simplix-systems/filament-hebrew-datepicker` will be documented in this file.

## Unreleased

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

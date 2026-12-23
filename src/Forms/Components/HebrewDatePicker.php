<?php

namespace SimplixSystems\HebrewDatePicker\Forms\Components;

use Closure;
use DateTimeInterface;
use Filament\Forms\Components\Concerns\HasPlaceholder;
use Filament\Forms\Components\Field;
use Illuminate\Support\HtmlString;
use SimplixSystems\HebrewDatePicker\StateCasts\HebrewDateStateCast;
use SimplixSystems\HebrewDatePicker\Support\DateValue;

class HebrewDatePicker extends Field
{
    use HasPlaceholder;

    protected string $view = 'filament-hebrew-datepicker::hebrew-date-picker';

    protected string | Closure $calendar = 'hebrew';

    protected bool | Closure $range = false;

    protected bool | Closure $time = false;

    protected bool | Closure $seconds = false;

    protected string | Closure $timeFormat = '24';

    protected string | Closure $timeStyle = 'native';

    protected bool | Closure $diaspora = false;

    protected bool | Closure $monthOnly = false;

    protected bool | Closure $yearOnly = false;

    protected bool | Closure $outsideDays = true;

    /** Circular day cells — on by default for the Filament field (config-overridable). */
    protected bool | Closure $rounded = true;

    /** Border around the header nav/pills — off by default (borderless, Filament-native). */
    protected bool | Closure $headerBorder = false;

    protected string | Closure | null $lang = null;

    protected string | Closure | null $displayCalendar = null;

    protected bool | Closure $holidays = true;

    protected bool | Closure $shabbat = true;

    protected bool | Closure $parasha = true;

    protected bool | Closure $compact = false;

    protected string | Closure $size = 'md';

    protected bool | Closure $closeOnSelect = true;

    /** Range mode: quick-range presets sidebar (today / last 7 days / this Hebrew year…). */
    protected bool | Closure $presets = false;

    /** Render just a calendar-icon button instead of a text field. */
    protected bool | Closure $iconOnly = false;

    /** Allow free date typing in the field (Gregorian day, single). Default true. */
    protected bool | Closure $allowInput = true;

    protected bool | Closure $openOnInputClick = true;

    protected bool | Closure $inline = false;

    protected string | Closure | null $primaryColor = null;

    protected DateTimeInterface | string | Closure | null $minDate = null;

    protected DateTimeInterface | string | Closure | null $maxDate = null;

    /** Show the other-calendar date as a hint after the label. Off by default. */
    protected bool | Closure $showDateHint = false;

    /**
     * Apply package/config defaults. Values from the published config file
     * (config/filament-hebrew-datepicker.php) seed the field; any per-field
     * method call (e.g. ->rounded(false)) still overrides them afterwards.
     */
    protected function setUp(): void
    {
        parent::setUp();

        $d = config('filament-hebrew-datepicker.defaults', []);
        foreach ([
            'calendar', 'range', 'time', 'seconds', 'timeFormat', 'timeStyle',
            'diaspora', 'monthOnly', 'yearOnly', 'outsideDays', 'rounded', 'headerBorder',
            'lang', 'displayCalendar', 'holidays', 'shabbat', 'parasha', 'compact',
            'size', 'closeOnSelect', 'presets', 'iconOnly', 'allowInput', 'openOnInputClick', 'inline', 'primaryColor',
            'minDate', 'maxDate', 'showDateHint',
        ] as $key) {
            if (array_key_exists($key, $d) && property_exists($this, $key)) {
                $this->{$key} = $d[$key];
            }
        }

        // Native Filament hint (rendered after the label) showing the OTHER
        // calendar's date for the selection — off by default. Computed client-side
        // by the Alpine component (altHint), so it lives in that component's scope.
        // A closure, because showDateHint() is called after this method has run.
        $this->hint(static fn (HebrewDatePicker $component): ?HtmlString => $component->hasDateHint()
            ? new HtmlString('<span x-show="hasValue()" x-text="altHint()" x-cloak class="fi-hdp-hint"></span>')
            : null);

        $this->rule(static fn (HebrewDatePicker $component): Closure => static function (string $attribute, mixed $value, Closure $fail) use ($component): void {
            $component->validateValue($value, $fail);
        });
    }

    public function getDefaultStateCasts(): array
    {
        return [
            ...parent::getDefaultStateCasts(),
            app(HebrewDateStateCast::class, [
                'isRange' => $this->isRange(),
                'hasTime' => $this->hasTime(),
                'hasSeconds' => $this->hasSeconds(),
            ]),
        ];
    }

    /**
     * The browser already limits what can be picked or typed; this is the same check
     * on the server, with the app's own validation messages.
     */
    protected function validateValue(mixed $value, Closure $fail): void
    {
        $dates = $this->isRange()
            ? (is_array($value) ? [$value['start'] ?? null, $value['end'] ?? null] : [$value, $value])
            : [$value];

        $filled = array_filter($dates, filled(...));

        if ($filled === []) {
            // An empty range is an array, which the "required" rule accepts.
            if ($this->isRequired()) {
                $fail('validation.required')->translate();
            }

            return;
        }

        if (count($filled) < count($dates)) {
            $fail('filament-hebrew-datepicker::picker.validation.incomplete_range')->translate();

            return;
        }

        $dates = array_map(DateValue::format(...), $dates);

        if (in_array(null, $dates, true) || ($dates[0] > end($dates))) {
            $fail('validation.date')->translate();

            return;
        }

        $min = $this->getMinDate();
        $max = $this->getMaxDate();

        if ($min && ($this->getLastDayFor($dates[0]) < $min)) {
            $fail('validation.after_or_equal')->translate(['date' => $min]);
        } elseif ($max && (end($dates) > $max)) {
            $fail('validation.before_or_equal')->translate(['date' => $max]);
        }
    }

    /**
     * A month / year is stored as its first day, and may be picked when any of its
     * days is allowed. The calendar it was picked in (Gregorian or Hebrew) isn't
     * stored, so the longest month / year of the two counts.
     */
    protected function getLastDayFor(string $date): string
    {
        $days = match ($this->getPrecision()) {
            'month' => 30,
            'year' => 384,
            default => 0,
        };

        return DateValue::parse($date)->addDays($days)->format('Y-m-d');
    }

    /** Which calendar is shown first: 'hebrew' (default) or 'gregorian'. */
    public function calendar(string | Closure $calendar): static
    {
        $this->calendar = $calendar;

        return $this;
    }

    /** Select a start–end range (two calendars). The state becomes ['start' => ..., 'end' => ...]. */
    public function range(bool | Closure $range = true): static
    {
        $this->range = $range;

        return $this;
    }

    /** Add a time picker. The committed value becomes "YYYY-MM-DDTHH:mm". */
    public function time(bool | Closure $time = true): static
    {
        $this->time = $time;

        return $this;
    }

    /** '12' or '24' hour clock. */
    public function timeFormat(string | Closure $timeFormat): static
    {
        $this->timeFormat = $timeFormat;

        return $this;
    }

    /** 'native' | 'dropdown' | 'stepper' | 'clock'. */
    public function timeStyle(string | Closure $timeStyle): static
    {
        $this->timeStyle = $timeStyle;

        return $this;
    }

    /** Also pick seconds (value becomes "YYYY-MM-DDTHH:mm:ss"). Requires time(). */
    public function seconds(bool | Closure $seconds = true): static
    {
        $this->seconds = $seconds;

        return $this;
    }

    /** Use the Diaspora (chutz la'aretz) custom: 2-day Yom Tov + Diaspora parashot. */
    public function diaspora(bool | Closure $diaspora = true): static
    {
        $this->diaspora = $diaspora;

        return $this;
    }

    /** Show the previous/next month's days in the grid (greyed, still selectable). */
    public function outsideDays(bool | Closure $outsideDays = true): static
    {
        $this->outsideDays = $outsideDays;

        return $this;
    }

    /** Round (circular) day cells instead of square. */
    public function rounded(bool | Closure $rounded = true): static
    {
        $this->rounded = $rounded;

        return $this;
    }

    /** Draw a border around the header nav arrows and month/year pills (off by default). */
    public function headerBorder(bool | Closure $headerBorder = true): static
    {
        $this->headerBorder = $headerBorder;

        return $this;
    }

    /**
     * UI language: 'he', 'en', another locale you published translations for, or
     * 'auto' (follows the page's lang attribute). Default: the app's locale.
     */
    public function lang(string | Closure | null $lang): static
    {
        $this->lang = $lang;

        return $this;
    }

    /** Pick whole months only (hides the day grid). */
    public function monthOnly(bool | Closure $monthOnly = true): static
    {
        $this->monthOnly = $monthOnly;

        return $this;
    }

    /** Pick whole years only (shows just the year grid). Takes precedence over monthOnly(). */
    public function yearOnly(bool | Closure $yearOnly = true): static
    {
        $this->yearOnly = $yearOnly;

        return $this;
    }

    /** Calendar shown in the field after selection: 'hebrew' (default) or 'gregorian'. */
    public function displayCalendar(string | Closure | null $displayCalendar): static
    {
        $this->displayCalendar = $displayCalendar;

        return $this;
    }

    public function holidays(bool | Closure $holidays = true): static
    {
        $this->holidays = $holidays;

        return $this;
    }

    public function shabbat(bool | Closure $shabbat = true): static
    {
        $this->shabbat = $shabbat;

        return $this;
    }

    public function parasha(bool | Closure $parasha = true): static
    {
        $this->parasha = $parasha;

        return $this;
    }

    /** Minimal layout (hides the secondary date, subtitle and preview). */
    public function compact(bool | Closure $compact = true): static
    {
        $this->compact = $compact;

        return $this;
    }

    /** 'sm' | 'md' | 'lg'. */
    public function size(string | Closure $size): static
    {
        $this->size = $size;

        return $this;
    }

    public function closeOnSelect(bool | Closure $closeOnSelect = true): static
    {
        $this->closeOnSelect = $closeOnSelect;

        return $this;
    }

    /** Range mode: show the quick-range presets sidebar (today, last 7 days, this Hebrew/civil year…). */
    public function presets(bool | Closure $presets = true): static
    {
        $this->presets = $presets;

        return $this;
    }

    /** Render just a calendar-icon button instead of a text field (trigger-only). */
    public function iconOnly(bool | Closure $iconOnly = true): static
    {
        $this->iconOnly = $iconOnly;

        return $this;
    }

    /** Allow free date typing in the field (Gregorian day, single mode). Off = click-to-open only. */
    public function allowInput(bool | Closure $allowInput = true): static
    {
        $this->allowInput = $allowInput;

        return $this;
    }

    /** Whether clicking the input opens the picker (Gregorian display only; Hebrew always opens). Off = open via the calendar icon. */
    public function openOnInputClick(bool | Closure $openOnInputClick = true): static
    {
        $this->openOnInputClick = $openOnInputClick;

        return $this;
    }

    /** Show the other-calendar date as a hint after the label (off by default). */
    public function showDateHint(bool | Closure $showDateHint = true): static
    {
        $this->showDateHint = $showDateHint;

        return $this;
    }

    /** Earliest selectable date: Carbon / DateTime, or a date string. */
    public function minDate(DateTimeInterface | string | Closure | null $minDate): static
    {
        $this->minDate = $minDate;

        return $this;
    }

    /** Latest selectable date: Carbon / DateTime, or a date string. */
    public function maxDate(DateTimeInterface | string | Closure | null $maxDate): static
    {
        $this->maxDate = $maxDate;

        return $this;
    }

    /** Render the calendar inline instead of in a popup. */
    public function inline(bool | Closure $inline = true): static
    {
        $this->inline = $inline;

        return $this;
    }

    /** Override the accent color (defaults to the Filament primary color). */
    public function primaryColor(string | Closure | null $primaryColor): static
    {
        $this->primaryColor = $primaryColor;

        return $this;
    }

    /** Configuration passed to the JS DatePicker. */
    public function getConfig(): array
    {
        return array_filter([
            'calendar' => $this->evaluate($this->calendar),
            'mode' => $this->isRange() ? 'range' : 'single',
            'precision' => $this->getPrecision(),
            'time' => $this->hasTime(),
            'seconds' => $this->hasSeconds(),
            'timeFormat' => $this->evaluate($this->timeFormat),
            'timeStyle' => $this->evaluate($this->timeStyle),
            'diaspora' => $this->evaluate($this->diaspora),
            'outsideDays' => $this->evaluate($this->outsideDays),
            'rounded' => $this->evaluate($this->rounded),
            'headerBorder' => $this->evaluate($this->headerBorder),
            'lang' => $this->getPickerLang(),
            'locale' => $this->getPickerLocale(),
            'displayCalendar' => $this->evaluate($this->displayCalendar) ?? $this->evaluate($this->calendar),
            'labels' => $this->getPickerLang() === 'auto' ? null : $this->getPickerLabels(),
            'highlightHolidays' => $this->evaluate($this->holidays),
            'highlightShabbat' => $this->evaluate($this->shabbat),
            'showParasha' => $this->evaluate($this->parasha),
            'compact' => $this->evaluate($this->compact),
            'size' => $this->evaluate($this->size),
            'closeOnSelect' => $this->evaluate($this->closeOnSelect),
            'presets' => $this->evaluate($this->presets),
            'iconOnly' => $this->evaluate($this->iconOnly),
            'allowInput' => $this->evaluate($this->allowInput),
            'openOnInputClick' => $this->evaluate($this->openOnInputClick),
            'inline' => $this->evaluate($this->inline),
            'primaryColor' => $this->evaluate($this->primaryColor),
            'min' => $this->getMinDate(),
            'max' => $this->getMaxDate(),
        ], fn ($value) => $value !== null);
    }

    public function isInline(): bool
    {
        return (bool) $this->evaluate($this->inline);
    }

    public function isRange(): bool
    {
        return (bool) $this->evaluate($this->range);
    }

    public function hasTime(): bool
    {
        return (bool) $this->evaluate($this->time);
    }

    public function hasSeconds(): bool
    {
        return (bool) $this->evaluate($this->seconds);
    }

    public function hasDateHint(): bool
    {
        return (bool) $this->evaluate($this->showDateHint);
    }

    /** 'day', 'month' or 'year'. */
    public function getPrecision(): string
    {
        return match (true) {
            (bool) $this->evaluate($this->yearOnly) => 'year',
            (bool) $this->evaluate($this->monthOnly) => 'month',
            default => 'day',
        };
    }

    /** "YYYY-MM-DD", or null when there is no limit. */
    public function getMinDate(): ?string
    {
        return DateValue::format($this->evaluate($this->minDate));
    }

    /** "YYYY-MM-DD", or null when there is no limit. */
    public function getMaxDate(): ?string
    {
        return DateValue::format($this->evaluate($this->maxDate));
    }

    /**
     * The labels in the field's language, from the (publishable) translation files.
     * What a published file doesn't have is filled in from the package's own.
     *
     * @return array<string, mixed>
     */
    public function getPickerLabels(): array
    {
        $key = 'filament-hebrew-datepicker::picker.labels';
        $locale = $this->getLabelsLocale();
        $defaults = (require __DIR__ . '/../../../resources/lang/' . ($this->isRightToLeft($locale) ? 'he' : 'en') . '/picker.php')['labels'];
        $labels = trans($key, [], $locale);

        return is_array($labels) ? [...$defaults, ...$labels] : $defaults;
    }

    /** The JS picker's language — it also sets the direction: 'he' (RTL), 'en' (LTR) or 'auto'. */
    protected function getPickerLang(): string
    {
        if ($this->getLang() === 'auto') {
            return 'auto';
        }

        return $this->isRightToLeft($this->getLabelsLocale()) ? 'he' : 'en';
    }

    /** Locale of the month names, when it isn't simply Hebrew or English. */
    protected function getPickerLocale(): ?string
    {
        $locale = $this->getLabelsLocale();

        return in_array($locale, ['he', 'en'], true) ? null : str_replace('_', '-', $locale);
    }

    protected function getLang(): string
    {
        return $this->evaluate($this->lang) ?? app()->getLocale();
    }

    /** The locale whose labels are used: the field's own if it has any, else 'he' / 'en'. */
    protected function getLabelsLocale(): string
    {
        $lang = $this->getLang();

        if ($lang === 'auto') {
            $lang = app()->getLocale();
        }

        $language = strtolower(strtok($lang, '_-'));

        foreach ([$lang, $language] as $locale) {
            if (app('translator')->hasForLocale('filament-hebrew-datepicker::picker.labels', $locale)) {
                return $locale;
            }
        }

        return $language === 'iw' ? 'he' : 'en';
    }

    protected function isRightToLeft(string $locale): bool
    {
        return in_array(strtolower(strtok($locale, '_-')), ['he', 'iw', 'yi', 'ar', 'fa', 'ur'], true);
    }
}

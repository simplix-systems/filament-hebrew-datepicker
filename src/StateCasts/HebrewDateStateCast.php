<?php

namespace SimplixSystems\HebrewDatePicker\StateCasts;

use Filament\Schemas\Components\StateCasts\Contracts\StateCast;
use SimplixSystems\HebrewDatePicker\Support\DateValue;

/**
 * Keeps the field's state in the one format the picker works with — an ISO string
 * in the app's timezone, or ['start' => ..., 'end' => ...] for a range — whatever it
 * is filled with (Carbon, an Eloquent cast's "2026-06-09T21:00:00.000000Z", …).
 * Nothing chosen is null, so an empty field can be saved to a nullable date column.
 */
class HebrewDateStateCast implements StateCast
{
    public function __construct(
        protected bool $isRange,
        protected bool $hasTime,
        protected bool $hasSeconds,
    ) {}

    public function get(mixed $state): mixed
    {
        return $this->normalize($state);
    }

    public function set(mixed $state): mixed
    {
        return $this->normalize($state);
    }

    protected function normalize(mixed $state): mixed
    {
        if (! $this->isRange) {
            return is_array($state) ? null : $this->normalizeDate($state);
        }

        if (! is_array($state)) {
            return null;
        }

        $range = [
            'start' => $this->normalizeDate($state['start'] ?? null) ?? '',
            'end' => $this->normalizeDate($state['end'] ?? null) ?? '',
        ];

        return ($range['start'] === '') && ($range['end'] === '') ? null : $range;
    }

    /** Text that isn't a date is left as it is, for the validation to report. */
    protected function normalizeDate(mixed $value): mixed
    {
        if (blank($value)) {
            return null;
        }

        return DateValue::format($value, $this->hasTime, $this->hasSeconds) ?? $value;
    }
}

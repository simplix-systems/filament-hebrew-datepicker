<?php

namespace SimplixSystems\HebrewDatePicker\Support;

use DateTimeInterface;
use Illuminate\Support\Carbon;
use Throwable;

class DateValue
{
    /**
     * A date in the picker's format — "YYYY-MM-DD", or "YYYY-MM-DDTHH:mm[:ss]" with
     * time — in the app's timezone. Null when $value isn't a date.
     */
    public static function format(mixed $value, bool $hasTime = false, bool $hasSeconds = false): ?string
    {
        return static::parse($value)?->format(match (true) {
            ! $hasTime => 'Y-m-d',
            $hasSeconds => 'Y-m-d\TH:i:s',
            default => 'Y-m-d\TH:i',
        });
    }

    public static function parse(mixed $value): ?Carbon
    {
        if ($value instanceof DateTimeInterface) {
            return Carbon::instance($value)->setTimezone(config('app.timezone'));
        }

        if (! is_string($value) || blank($value)) {
            return null;
        }

        try {
            // A "…Z" / "+03:00" string is an instant: show it in the app's timezone.
            $date = Carbon::parse($value, config('app.timezone'))->setTimezone(config('app.timezone'));
        } catch (Throwable) {
            return null;
        }

        // PHP rolls "2026-02-31" over to March; that isn't the date that was meant.
        if (preg_match('/^(\d{4})-(\d{2})-(\d{2})/', $value, $parts) && ! checkdate((int) $parts[2], (int) $parts[3], (int) $parts[1])) {
            return null;
        }

        return $date;
    }
}

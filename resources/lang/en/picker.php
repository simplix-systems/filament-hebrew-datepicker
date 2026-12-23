<?php

// Labels passed to the JS date picker. Publish + edit (or add another locale) with:
//   php artisan vendor:publish --tag="filament-hebrew-datepicker-translations"
return [
    'labels' => [
        'gregorianTab' => 'Gregorian',
        'hebrewTab' => 'Hebrew',
        'today' => 'Today',
        'clear' => 'Clear',
        'confirm' => 'OK',
        'rangeStart' => 'From',
        'rangeEnd' => 'To',
        'pickMonth' => 'Pick month',
        'pickYear' => 'Pick year',
        'prevMonth' => 'Previous month',
        'nextMonth' => 'Next month',
        'prevYear' => 'Previous year',
        'nextYear' => 'Next year',
        'jumpPrevYear' => 'Previous year',
        'jumpNextYear' => 'Next year',
        'hebrewPreview' => 'Hebrew',
        'gregorianPreview' => 'Gregorian',
        'openPicker' => 'Open the calendar',
        'popupTitle' => 'Calendar',
        'presetToday' => 'Today',
        'presetYesterday' => 'Yesterday',
        'presetLast7Days' => 'Last 7 days',
        'presetLast30Days' => 'Last 30 days',
        'presetThisMonth' => 'This month',
        'presetLastMonth' => 'Last month',
        'presetThisYear' => 'This year',
        'presetLastYear' => 'Last year',
        'presetCustom' => 'Custom',
        'weekdays' => ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    ],
    'validation' => [
        'incomplete_range' => 'Choose both a start date and an end date.',
    ],
];

<?php

// Labels passed to the JS date picker. Publish + edit (or add another locale) with:
//   php artisan vendor:publish --tag="filament-hebrew-datepicker-translations"
return [
    'labels' => [
        'gregorianTab' => 'לועזי',
        'hebrewTab' => 'עברי',
        'today' => 'היום',
        'clear' => 'נקה',
        'confirm' => 'אישור',
        'rangeStart' => 'מתאריך',
        'rangeEnd' => 'עד תאריך',
        'pickMonth' => 'בחירת חודש',
        'pickYear' => 'בחירת שנה',
        'prevMonth' => 'חודש קודם',
        'nextMonth' => 'חודש הבא',
        'prevYear' => 'שנה קודמת',
        'nextYear' => 'שנה הבאה',
        'jumpPrevYear' => 'שנה אחורה',
        'jumpNextYear' => 'שנה קדימה',
        'hebrewPreview' => 'עברי',
        'gregorianPreview' => 'לועזי',
        'openPicker' => 'פתיחת לוח השנה',
        'popupTitle' => 'לוח שנה',
        'presetToday' => 'היום',
        'presetYesterday' => 'אתמול',
        'presetLast7Days' => '7 הימים האחרונים',
        'presetLast30Days' => '30 הימים האחרונים',
        'presetThisMonth' => 'החודש הזה',
        'presetLastMonth' => 'החודש שעבר',
        'presetThisYear' => 'השנה הזו',
        'presetLastYear' => 'השנה שעברה',
        'presetCustom' => 'מותאם אישית',
        'weekdays' => ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'],
    ],
    'validation' => [
        'incomplete_range' => 'יש לבחור תאריך התחלה ותאריך סיום.',
    ],
];

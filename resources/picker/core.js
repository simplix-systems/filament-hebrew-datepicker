// src/core/config.ts
var DEFAULT_LABELS = {
  gregorianTab: "\u05DC\u05D5\u05E2\u05D6\u05D9",
  hebrewTab: "\u05E2\u05D1\u05E8\u05D9",
  today: "\u05D4\u05D9\u05D5\u05DD",
  clear: "\u05E0\u05E7\u05D4",
  confirm: "\u05D0\u05D9\u05E9\u05D5\u05E8",
  rangeStart: "\u05DE\u05EA\u05D0\u05E8\u05D9\u05DA",
  rangeEnd: "\u05E2\u05D3 \u05EA\u05D0\u05E8\u05D9\u05DA",
  pickMonth: "\u05D1\u05D7\u05D9\u05E8\u05EA \u05D7\u05D5\u05D3\u05E9",
  pickYear: "\u05D1\u05D7\u05D9\u05E8\u05EA \u05E9\u05E0\u05D4",
  prevMonth: "\u05D7\u05D5\u05D3\u05E9 \u05E7\u05D5\u05D3\u05DD",
  nextMonth: "\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D1\u05D0",
  prevYear: "\u05E9\u05E0\u05D4 \u05E7\u05D5\u05D3\u05DE\u05EA",
  nextYear: "\u05E9\u05E0\u05D4 \u05D4\u05D1\u05D0\u05D4",
  jumpPrevYear: "\u05E9\u05E0\u05D4 \u05D0\u05D7\u05D5\u05E8\u05D4",
  jumpNextYear: "\u05E9\u05E0\u05D4 \u05E7\u05D3\u05D9\u05DE\u05D4",
  hebrewPreview: "\u05E2\u05D1\u05E8\u05D9",
  gregorianPreview: "\u05DC\u05D5\u05E2\u05D6\u05D9",
  openPicker: "\u05E4\u05EA\u05D9\u05D7\u05EA \u05DC\u05D5\u05D7 \u05D4\u05E9\u05E0\u05D4",
  popupTitle: "\u05DC\u05D5\u05D7 \u05E9\u05E0\u05D4",
  presetToday: "\u05D4\u05D9\u05D5\u05DD",
  presetYesterday: "\u05D0\u05EA\u05DE\u05D5\u05DC",
  presetLast7Days: "7 \u05D4\u05D9\u05DE\u05D9\u05DD \u05D4\u05D0\u05D7\u05E8\u05D5\u05E0\u05D9\u05DD",
  presetLast30Days: "30 \u05D4\u05D9\u05DE\u05D9\u05DD \u05D4\u05D0\u05D7\u05E8\u05D5\u05E0\u05D9\u05DD",
  presetThisMonth: "\u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D6\u05D4",
  presetLastMonth: "\u05D4\u05D7\u05D5\u05D3\u05E9 \u05E9\u05E2\u05D1\u05E8",
  presetThisYear: "\u05D4\u05E9\u05E0\u05D4 \u05D4\u05D6\u05D5",
  presetLastYear: "\u05D4\u05E9\u05E0\u05D4 \u05E9\u05E2\u05D1\u05E8\u05D4",
  presetCustom: "\u05DE\u05D5\u05EA\u05D0\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA",
  weekdays: ["\u05D0", "\u05D1", "\u05D2", "\u05D3", "\u05D4", "\u05D5", "\u05E9"]
};
var DEFAULT_LABELS_EN = {
  gregorianTab: "Gregorian",
  hebrewTab: "Hebrew",
  today: "Today",
  clear: "Clear",
  confirm: "OK",
  rangeStart: "From",
  rangeEnd: "To",
  pickMonth: "Pick month",
  pickYear: "Pick year",
  prevMonth: "Previous month",
  nextMonth: "Next month",
  prevYear: "Previous year",
  nextYear: "Next year",
  jumpPrevYear: "Previous year",
  jumpNextYear: "Next year",
  hebrewPreview: "Hebrew",
  gregorianPreview: "Gregorian",
  openPicker: "Open the calendar",
  popupTitle: "Calendar",
  presetToday: "Today",
  presetYesterday: "Yesterday",
  presetLast7Days: "Last 7 days",
  presetLast30Days: "Last 30 days",
  presetThisMonth: "This month",
  presetLastMonth: "Last month",
  presetThisYear: "This year",
  presetLastYear: "Last year",
  presetCustom: "Custom",
  weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
};
function langPreset(lang) {
  return lang === "en" ? { labels: { ...DEFAULT_LABELS_EN }, locale: "en-US" } : { labels: { ...DEFAULT_LABELS }, locale: "he-IL" };
}
function defaultSettings() {
  return {
    calendar: "hebrew",
    highlightShabbat: true,
    highlightHolidays: true,
    showParasha: true,
    showTooltips: true,
    outsideDays: true,
    diaspora: false,
    displayCalendar: "hebrew",
    time: false,
    seconds: false,
    timeFormat: "24",
    timeStyle: "normal",
    lang: "he",
    rounded: false,
    headerBorder: true,
    primaryColor: "",
    size: "md",
    compact: false,
    closeOnSelect: true,
    rangeBehavior: "adjust",
    emitPartial: false,
    singleDayRange: false,
    zIndex: null,
    locale: "he-IL"
  };
}
var STATE_KEY = /* @__PURE__ */ Symbol.for("@simplix-systems/hebrew-date-picker:config");
function state() {
  var _a;
  const g = globalThis;
  return (_a = g[STATE_KEY]) != null ? _a : g[STATE_KEY] = { settings: defaultSettings(), labels: {} };
}
var isHebrewLocale = (locale) => /^(he|iw)\b/i.test(locale);
function setGlobalConfig(partial) {
  const { labels, ...settings } = partial;
  const s = state();
  if (labels) s.labels = { ...s.labels, ...labels };
  Object.assign(s.settings, settings);
  return getGlobalConfig();
}
function getGlobalConfig() {
  const { settings, labels } = state();
  const preset = settings.lang === "en" ? DEFAULT_LABELS_EN : DEFAULT_LABELS;
  return { ...defaultSettings(), ...settings, labels: { ...preset, ...labels } };
}
function resetGlobalConfig() {
  const s = state();
  s.settings = defaultSettings();
  s.labels = {};
}
function pageLang(el2) {
  var _a, _b;
  let node = el2 != null ? el2 : null;
  while (node) {
    const l = node.getAttribute("lang");
    if (l && l !== "auto") return l;
    node = (_b = (_a = node.parentElement) != null ? _a : node.getRootNode().host) != null ? _b : null;
  }
  return typeof document !== "undefined" && document.documentElement.lang || "";
}
function resolveLang(lang, el2) {
  if (lang !== "auto") return lang;
  const l = pageLang(el2);
  return !l || isHebrewLocale(l) ? "he" : "en";
}
function resolveLabels(lang, own) {
  const { settings, labels } = state();
  const inherits = settings.lang === "auto" || settings.lang === lang;
  return { ...langPreset(lang).labels, ...inherits ? labels : {}, ...own };
}
function resolveLocale(lang, own) {
  if (own) return own;
  const { locale, lang: globalLang } = state().settings;
  if (lang === "en") return isHebrewLocale(locale) ? "en-US" : locale;
  return isHebrewLocale(locale) || globalLang === "he" ? locale : "he-IL";
}
function watchPageLang(onChange) {
  if (typeof MutationObserver === "undefined" || typeof document === "undefined") return () => {
  };
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"], subtree: true });
  return () => mo.disconnect();
}

// src/core/hebrew.ts
var monthFmtCache = {};
function hebMonthFmt(locale) {
  var _a;
  return (_a = monthFmtCache[locale]) != null ? _a : monthFmtCache[locale] = new Intl.DateTimeFormat(locale + "-u-ca-hebrew", {
    month: "long"
  });
}
var monthNameCache = {};
var G_HUNDREDS = ["", "\u05E7", "\u05E8", "\u05E9", "\u05EA", "\u05EA\u05E7", "\u05EA\u05E8", "\u05EA\u05E9", "\u05EA\u05EA", "\u05EA\u05EA\u05E7"];
var G_TENS = ["", "\u05D9", "\u05DB", "\u05DC", "\u05DE", "\u05E0", "\u05E1", "\u05E2", "\u05E4", "\u05E6"];
var G_ONES = ["", "\u05D0", "\u05D1", "\u05D2", "\u05D3", "\u05D4", "\u05D5", "\u05D6", "\u05D7", "\u05D8"];
function gematriaThree(n) {
  let h = Math.floor(n / 100);
  const rest = n % 100;
  let out = "";
  while (h > 9) {
    out += "\u05EA\u05EA\u05E7";
    h -= 9;
  }
  out += G_HUNDREDS[h];
  const t = Math.floor(rest / 10);
  const o = rest % 10;
  if (t === 1 && o === 5) out += "\u05D8\u05D5";
  else if (t === 1 && o === 6) out += "\u05D8\u05D6";
  else out += G_TENS[t] + G_ONES[o];
  return out;
}
function insertGershayim(s) {
  if (s.length === 0) return s;
  if (s.length === 1) return s + "\u05F3";
  return s.slice(0, -1) + "\u05F4" + s.slice(-1);
}
function hebYearGematria(y) {
  const inThousand = y % 1e3;
  if (inThousand === 0) return String(y);
  return insertGershayim(gematriaThree(inThousand));
}
function hebYearGematriaFull(y) {
  const thousands = Math.floor(y / 1e3);
  const rest = y % 1e3;
  if (thousands < 1 || thousands > 9) return hebYearGematria(y);
  const prefix = G_ONES[thousands] + "\u05F3";
  if (rest === 0) return prefix;
  return prefix + insertGershayim(gematriaThree(rest));
}
function hebDayGematria(d) {
  if (d < 1 || d > 30) return String(d);
  if (d === 15) return "\u05D8\u05F4\u05D5";
  if (d === 16) return "\u05D8\u05F4\u05D6";
  if (d < 10) return G_ONES[d] + "\u05F3";
  if (d === 10) return "\u05D9\u05F3";
  if (d === 20) return "\u05DB\u05F3";
  if (d === 30) return "\u05DC\u05F3";
  const t = Math.floor(d / 10);
  const o = d % 10;
  return G_TENS[t] + "\u05F4" + G_ONES[o];
}
var DAY_MS = 864e5;
var EPOCH_DAY = -2092590;
function dayNumber(date) {
  return (/* @__PURE__ */ new Date(0)).setUTCFullYear(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS;
}
function dateOfDay(day) {
  const utc = new Date(day * DAY_MS);
  const d = new Date(2e3, 0, 1, 12);
  d.setFullYear(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate());
  return d;
}
function moladDay(hebYear) {
  const months = Math.floor((235 * hebYear - 234) / 19);
  const day = 29 * months + Math.floor((12084 + 13753 * months) / 25920);
  const weekday = ((day + 1) % 7 + 7) % 7;
  return weekday === 0 || weekday === 3 || weekday === 5 ? day + 1 : day;
}
function newYearDay(hebYear) {
  const day = moladDay(hebYear);
  if (moladDay(hebYear + 1) - day === 356) return EPOCH_DAY + day + 2;
  if (day - moladDay(hebYear - 1) === 382) return EPOCH_DAY + day + 1;
  return EPOCH_DAY + day;
}
function gregToHebParts(date) {
  const day = dayNumber(date);
  let year = Math.floor((day - EPOCH_DAY) / 365.2468) + 1;
  while (newYearDay(year) > day) year--;
  while (newYearDay(year + 1) <= day) year++;
  let left = day - newYearDay(year);
  const { months } = yearStructure(year);
  let i = 0;
  while (left >= months[i].days) left -= months[i++].days;
  return { year, month: months[i].num, day: left + 1 };
}
function hebMonthName(date, locale = getGlobalConfig().locale) {
  var _a, _b;
  const { month } = gregToHebParts(date);
  const year = month === "Adar" ? 5785 : 5784;
  return (_b = monthNameCache[_a = `${month}|${locale}`]) != null ? _b : monthNameCache[_a] = hebMonthFmt(locale).format(hebToGreg(year, month, 15)).replace(/וון/g, "\u05D5\u05DF");
}
function hebFullString(date, locale) {
  const p = gregToHebParts(date);
  return `${hebDayGematria(p.day)} ${hebMonthName(date, locale)} ${hebYearGematria(p.year)}`;
}
var yearCache = {};
var namedCache = {};
function buildYear(hebYear, locale = getGlobalConfig().locale) {
  var _a, _b;
  return (_b = namedCache[_a = `${hebYear}|${locale}`]) != null ? _b : namedCache[_a] = {
    leap: yearStructure(hebYear).leap,
    months: yearStructure(hebYear).months.map((m) => ({ ...m, name: hebMonthName(m.firstGreg, locale) }))
  };
}
function yearStructure(hebYear) {
  if (yearCache[hebYear]) return yearCache[hebYear];
  let day = newYearDay(hebYear);
  const length = newYearDay(hebYear + 1) - day;
  const leap = length > 355;
  const lengths = [
    ["Tishri", 30],
    ["Heshvan", length % 10 === 5 ? 30 : 29],
    ["Kislev", length % 10 === 3 ? 29 : 30],
    ["Tevet", 29],
    ["Shevat", 30],
    ...leap ? [["Adar I", 30], ["Adar II", 29]] : [["Adar", 29]],
    ["Nisan", 30],
    ["Iyar", 29],
    ["Sivan", 30],
    ["Tamuz", 29],
    ["Av", 30],
    ["Elul", 29]
  ];
  const months = lengths.map(([num, days]) => {
    const month = { num, name: "", firstGreg: dateOfDay(day), days };
    day += days;
    return month;
  });
  return yearCache[hebYear] = { months, leap };
}
function hebToGreg(hebYear, monthNum, day) {
  const m = yearStructure(hebYear).months.find((mm) => mm.num === monthNum);
  if (!m) return null;
  const clamped = Math.max(1, Math.min(m.days, day));
  const d = new Date(m.firstGreg);
  d.setDate(d.getDate() + (clamped - 1));
  return d;
}
function getMonthsForYear(hebYear, locale) {
  return buildYear(hebYear, locale).months;
}
function isLeapYear(hebYear) {
  return yearStructure(hebYear).leap;
}
function sameHebMonthInYear(hebYear, monthNum) {
  var _a, _b;
  const months = yearStructure(hebYear).months;
  return (_b = (_a = months.find((m) => m.num === monthNum)) != null ? _a : months.find((m) => m.num === (monthNum === "Adar" ? "Adar II" : "Adar"))) != null ? _b : months[0];
}
function hebMonthYearLabel(date, locale) {
  const p = gregToHebParts(date);
  return `${hebMonthName(date, locale)} ${hebYearGematria(p.year)}`;
}

// src/core/jewish-events.ts
var NAMES_LOCALE = "he-IL";
var HOLIDAYS = {
  Tishri: {
    1: { name: "\u05E8\u05D0\u05E9 \u05D4\u05E9\u05E0\u05D4 \u05D0\u05F3", type: "yomtov" },
    2: { name: "\u05E8\u05D0\u05E9 \u05D4\u05E9\u05E0\u05D4 \u05D1\u05F3", type: "yomtov" },
    3: { name: "\u05E6\u05D5\u05DD \u05D2\u05D3\u05DC\u05D9\u05D4", type: "fast" },
    10: { name: "\u05D9\u05D5\u05DD \u05D4\u05DB\u05D9\u05E4\u05D5\u05E8\u05D9\u05DD", type: "yomtov" },
    15: { name: "\u05E1\u05D5\u05DB\u05D5\u05EA \u05D0\u05F3", type: "yomtov" },
    16: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E1\u05D5\u05DB\u05D5\u05EA", type: "cholhamoed" },
    17: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E1\u05D5\u05DB\u05D5\u05EA", type: "cholhamoed" },
    18: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E1\u05D5\u05DB\u05D5\u05EA", type: "cholhamoed" },
    19: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E1\u05D5\u05DB\u05D5\u05EA", type: "cholhamoed" },
    20: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E1\u05D5\u05DB\u05D5\u05EA", type: "cholhamoed" },
    21: { name: "\u05D4\u05D5\u05E9\u05E2\u05E0\u05D0 \u05E8\u05D1\u05D4", type: "cholhamoed" },
    22: { name: "\u05E9\u05DE\u05D9\u05E0\u05D9 \u05E2\u05E6\u05E8\u05EA / \u05E9\u05DE\u05D7\u05EA \u05EA\u05D5\u05E8\u05D4", type: "yomtov" }
  },
  Tevet: {
    10: { name: "\u05E2\u05E9\u05E8\u05D4 \u05D1\u05D8\u05D1\u05EA", type: "fast" }
  },
  Shevat: {
    15: { name: "\u05D8\u05F4\u05D5 \u05D1\u05E9\u05D1\u05D8", type: "minor" }
  },
  Adar: {
    13: { name: "\u05EA\u05E2\u05E0\u05D9\u05EA \u05D0\u05E1\u05EA\u05E8", type: "fast" },
    14: { name: "\u05E4\u05D5\u05E8\u05D9\u05DD", type: "minor" },
    15: { name: "\u05E9\u05D5\u05E9\u05DF \u05E4\u05D5\u05E8\u05D9\u05DD", type: "minor" }
  },
  "Adar I": {
    14: { name: "\u05E4\u05D5\u05E8\u05D9\u05DD \u05E7\u05D8\u05DF", type: "minor" },
    15: { name: "\u05E9\u05D5\u05E9\u05DF \u05E4\u05D5\u05E8\u05D9\u05DD \u05E7\u05D8\u05DF", type: "minor" }
  },
  "Adar II": {
    13: { name: "\u05EA\u05E2\u05E0\u05D9\u05EA \u05D0\u05E1\u05EA\u05E8", type: "fast" },
    14: { name: "\u05E4\u05D5\u05E8\u05D9\u05DD", type: "minor" },
    15: { name: "\u05E9\u05D5\u05E9\u05DF \u05E4\u05D5\u05E8\u05D9\u05DD", type: "minor" }
  },
  Nisan: {
    14: { name: "\u05E2\u05E8\u05D1 \u05E4\u05E1\u05D7", type: "minor" },
    15: { name: "\u05E4\u05E1\u05D7 \u05D0\u05F3", type: "yomtov" },
    16: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E4\u05E1\u05D7", type: "cholhamoed" },
    17: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E4\u05E1\u05D7", type: "cholhamoed" },
    18: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E4\u05E1\u05D7", type: "cholhamoed" },
    19: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E4\u05E1\u05D7", type: "cholhamoed" },
    20: { name: "\u05D7\u05D5\u05D4\u05F4\u05DE \u05E4\u05E1\u05D7", type: "cholhamoed" },
    21: { name: "\u05E9\u05D1\u05D9\u05E2\u05D9 \u05E9\u05DC \u05E4\u05E1\u05D7", type: "yomtov" }
  },
  Iyar: {
    14: { name: "\u05E4\u05E1\u05D7 \u05E9\u05E0\u05D9", type: "minor" },
    18: { name: "\u05DC\u05F4\u05D2 \u05D1\u05E2\u05D5\u05DE\u05E8", type: "minor" }
  },
  Sivan: {
    6: { name: "\u05E9\u05D1\u05D5\u05E2\u05D5\u05EA", type: "yomtov" }
  },
  Tamuz: {
    17: { name: "\u05D9\u05F4\u05D6 \u05D1\u05EA\u05DE\u05D5\u05D6", type: "fast" }
  },
  Av: {
    9: { name: "\u05EA\u05E9\u05E2\u05D4 \u05D1\u05D0\u05D1", type: "fast" },
    15: { name: "\u05D8\u05F4\u05D5 \u05D1\u05D0\u05D1", type: "minor" }
  }
};
var HOLIDAYS_DIASPORA = {
  Tishri: {
    16: { name: "\u05E1\u05D5\u05DB\u05D5\u05EA \u05D1\u05F3", type: "yomtov" },
    22: { name: "\u05E9\u05DE\u05D9\u05E0\u05D9 \u05E2\u05E6\u05E8\u05EA", type: "yomtov" },
    23: { name: "\u05E9\u05DE\u05D7\u05EA \u05EA\u05D5\u05E8\u05D4", type: "yomtov" }
  },
  Nisan: {
    16: { name: "\u05E4\u05E1\u05D7 \u05D1\u05F3", type: "yomtov" },
    22: { name: "\u05D0\u05D7\u05E8\u05D5\u05DF \u05E9\u05DC \u05E4\u05E1\u05D7", type: "yomtov" }
  },
  Sivan: {
    7: { name: "\u05E9\u05D1\u05D5\u05E2\u05D5\u05EA \u05D1\u05F3", type: "yomtov" }
  }
};
var CHANUKAH_DAYS = ["\u05D0\u05F3", "\u05D1\u05F3", "\u05D2\u05F3", "\u05D3\u05F3", "\u05D4\u05F3", "\u05D5\u05F3", "\u05D6\u05F3", "\u05D7\u05F3"];
function getChanukah(p) {
  if (p.month !== "Kislev" && p.month !== "Tevet") return null;
  let day = p.day;
  if (p.month === "Tevet") day += getMonthsForYear(p.year).find((m) => m.num === "Kislev").days;
  const nth = CHANUKAH_DAYS[day - 25];
  return nth ? { name: `\u05D7\u05E0\u05D5\u05DB\u05D4 ${nth}`, type: "chanukah" } : null;
}
function getHoliday(date, opts = {}) {
  const p = gregToHebParts(date);
  const monthHolidays = HOLIDAYS[p.month];
  let holiday = monthHolidays && monthHolidays[p.day] || getChanukah(p);
  if (opts.diaspora) {
    const d = HOLIDAYS_DIASPORA[p.month];
    if (d && d[p.day]) holiday = d[p.day];
  }
  if (date.getDay() === 6) {
    if (p.month === "Tishri" && p.day === 3 || p.month === "Tamuz" && p.day === 17 || p.month === "Av" && p.day === 9 || (p.month === "Adar" || p.month === "Adar II") && p.day === 13) {
      holiday = null;
    }
  } else {
    if (date.getDay() === 0) {
      if (p.month === "Tishri" && p.day === 4) {
        const prev = new Date(date);
        prev.setDate(prev.getDate() - 1);
        if (prev.getDay() === 6) return { name: "\u05E6\u05D5\u05DD \u05D2\u05D3\u05DC\u05D9\u05D4 (\u05E0\u05D3\u05D7\u05D4)", type: "fast" };
      }
      if (p.month === "Tamuz" && p.day === 18) {
        const prev = new Date(date);
        prev.setDate(prev.getDate() - 1);
        if (prev.getDay() === 6) return { name: "\u05D9\u05F4\u05D6 \u05D1\u05EA\u05DE\u05D5\u05D6 (\u05E0\u05D3\u05D7\u05D4)", type: "fast" };
      }
      if (p.month === "Av" && p.day === 10) {
        const prev = new Date(date);
        prev.setDate(prev.getDate() - 1);
        if (prev.getDay() === 6) return { name: "\u05EA\u05E9\u05E2\u05D4 \u05D1\u05D0\u05D1 (\u05E0\u05D3\u05D7\u05D4)", type: "fast" };
      }
    }
    if (date.getDay() === 4) {
      if ((p.month === "Adar" || p.month === "Adar II") && p.day === 11) {
        const d13 = new Date(date);
        d13.setDate(d13.getDate() + 2);
        if (d13.getDay() === 6) return { name: "\u05EA\u05E2\u05E0\u05D9\u05EA \u05D0\u05E1\u05EA\u05E8 (\u05DE\u05D5\u05E7\u05D3\u05DD)", type: "fast" };
      }
    }
  }
  return holiday;
}
function getRoshChodesh(date) {
  const p = gregToHebParts(date);
  if (p.day === 1) {
    if (p.month === "Tishri") return null;
    return { name: "\u05E8\u05D0\u05E9 \u05D7\u05D5\u05D3\u05E9 " + hebMonthName(date, NAMES_LOCALE), type: "roshchodesh" };
  }
  if (p.day === 30) {
    const next = new Date(date);
    next.setDate(next.getDate() + 1);
    const np = gregToHebParts(next);
    if (np.day === 1 && np.month !== "Tishri") {
      return { name: "\u05E8\u05D0\u05E9 \u05D7\u05D5\u05D3\u05E9 " + hebMonthName(next, NAMES_LOCALE), type: "roshchodesh" };
    }
  }
  return null;
}
var PARASHOT = [
  null,
  "\u05D1\u05E8\u05D0\u05E9\u05D9\u05EA",
  "\u05E0\u05D7",
  "\u05DC\u05DA \u05DC\u05DA",
  "\u05D5\u05D9\u05E8\u05D0",
  "\u05D7\u05D9\u05D9 \u05E9\u05E8\u05D4",
  "\u05EA\u05D5\u05DC\u05D3\u05D5\u05EA",
  "\u05D5\u05D9\u05E6\u05D0",
  "\u05D5\u05D9\u05E9\u05DC\u05D7",
  "\u05D5\u05D9\u05E9\u05D1",
  "\u05DE\u05E7\u05E5",
  "\u05D5\u05D9\u05D2\u05E9",
  "\u05D5\u05D9\u05D7\u05D9",
  "\u05E9\u05DE\u05D5\u05EA",
  "\u05D5\u05D0\u05E8\u05D0",
  "\u05D1\u05D0",
  "\u05D1\u05E9\u05DC\u05D7",
  "\u05D9\u05EA\u05E8\u05D5",
  "\u05DE\u05E9\u05E4\u05D8\u05D9\u05DD",
  "\u05EA\u05E8\u05D5\u05DE\u05D4",
  "\u05EA\u05E6\u05D5\u05D4",
  "\u05DB\u05D9 \u05EA\u05E9\u05D0",
  "\u05D5\u05D9\u05E7\u05D4\u05DC",
  "\u05E4\u05E7\u05D5\u05D3\u05D9",
  "\u05D5\u05D9\u05E7\u05E8\u05D0",
  "\u05E6\u05D5",
  "\u05E9\u05DE\u05D9\u05E0\u05D9",
  "\u05EA\u05D6\u05E8\u05D9\u05E2",
  "\u05DE\u05E6\u05D5\u05E8\u05E2",
  "\u05D0\u05D7\u05E8\u05D9 \u05DE\u05D5\u05EA",
  "\u05E7\u05D3\u05D5\u05E9\u05D9\u05DD",
  "\u05D0\u05DE\u05D5\u05E8",
  "\u05D1\u05D4\u05E8",
  "\u05D1\u05D7\u05D5\u05E7\u05D5\u05EA\u05D9",
  "\u05D1\u05DE\u05D3\u05D1\u05E8",
  "\u05E0\u05E9\u05D0",
  "\u05D1\u05D4\u05E2\u05DC\u05D5\u05EA\u05DA",
  "\u05E9\u05DC\u05D7",
  "\u05E7\u05E8\u05D7",
  "\u05D7\u05D5\u05E7\u05EA",
  "\u05D1\u05DC\u05E7",
  "\u05E4\u05D9\u05E0\u05D7\u05E1",
  "\u05DE\u05D8\u05D5\u05EA",
  "\u05DE\u05E1\u05E2\u05D9",
  "\u05D3\u05D1\u05E8\u05D9\u05DD",
  "\u05D5\u05D0\u05EA\u05D7\u05E0\u05DF",
  "\u05E2\u05E7\u05D1",
  "\u05E8\u05D0\u05D4",
  "\u05E9\u05D5\u05E4\u05D8\u05D9\u05DD",
  "\u05DB\u05D9 \u05EA\u05E6\u05D0",
  "\u05DB\u05D9 \u05EA\u05D1\u05D5\u05D0",
  "\u05E0\u05E6\u05D1\u05D9\u05DD",
  "\u05D5\u05D9\u05DC\u05DA",
  "\u05D4\u05D0\u05D6\u05D9\u05E0\u05D5",
  "\u05D5\u05D6\u05D0\u05EA \u05D4\u05D1\u05E8\u05DB\u05D4"
];
function pad2(n) {
  return String(n).padStart(2, "0");
}
function toISOlocal(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function festivalShabbatLabel(date, diaspora) {
  const p = gregToHebParts(date);
  if (p.month === "Tishri") {
    if (p.day === 1 || p.day === 2) return "\u05E9\u05D1\u05EA \u05E8\u05D0\u05E9 \u05D4\u05E9\u05E0\u05D4";
    if (p.day === 10) return "\u05E9\u05D1\u05EA \u05D9\u05D5\u05DD \u05D4\u05DB\u05D9\u05E4\u05D5\u05E8\u05D9\u05DD";
    if (p.day === 15) return "\u05E9\u05D1\u05EA \u05E1\u05D5\u05DB\u05D5\u05EA";
    if (diaspora && p.day === 16) return "\u05E9\u05D1\u05EA \u05E1\u05D5\u05DB\u05D5\u05EA";
    if (p.day >= 16 && p.day <= 21) return "\u05E9\u05D1\u05EA \u05D7\u05D5\u05DC \u05D4\u05DE\u05D5\u05E2\u05D3 \u05E1\u05D5\u05DB\u05D5\u05EA";
    if (p.day === 22) return "\u05E9\u05D1\u05EA \u05E9\u05DE\u05D9\u05E0\u05D9 \u05E2\u05E6\u05E8\u05EA";
    if (diaspora && p.day === 23) return "\u05E9\u05D1\u05EA \u05E9\u05DE\u05D7\u05EA \u05EA\u05D5\u05E8\u05D4";
  }
  if (p.month === "Nisan") {
    if (p.day === 15) return "\u05E9\u05D1\u05EA \u05E4\u05E1\u05D7";
    if (diaspora && p.day === 16) return "\u05E9\u05D1\u05EA \u05E4\u05E1\u05D7";
    if (p.day >= 16 && p.day <= 20) return "\u05E9\u05D1\u05EA \u05D7\u05D5\u05DC \u05D4\u05DE\u05D5\u05E2\u05D3 \u05E4\u05E1\u05D7";
    if (p.day === 21) return "\u05E9\u05D1\u05EA \u05E9\u05D1\u05D9\u05E2\u05D9 \u05E9\u05DC \u05E4\u05E1\u05D7";
    if (diaspora && p.day === 22) return "\u05E9\u05D1\u05EA \u05D0\u05D7\u05E8\u05D5\u05DF \u05E9\u05DC \u05E4\u05E1\u05D7";
  }
  if (p.month === "Sivan") {
    if (p.day === 6) return "\u05E9\u05D1\u05EA \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA";
    if (diaspora && p.day === 7) return "\u05E9\u05D1\u05EA \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA";
  }
  return null;
}
var yearParashaCache = {};
function buildYearParashot(hebYear, diaspora) {
  const cacheKey = `${hebYear}:${diaspora ? "d" : "i"}`;
  if (yearParashaCache[cacheKey]) return yearParashaCache[cacheKey];
  const on = (year, month, day) => hebToGreg(year, month, day);
  const simchatTorah = diaspora ? 23 : 22;
  const endDate = on(hebYear + 1, "Tishri", simchatTorah);
  const result = {};
  const shabbatot = [];
  const cur = on(hebYear, "Tishri", simchatTorah);
  cur.setDate(cur.getDate() + 1);
  while (cur.getDay() !== 6) cur.setDate(cur.getDate() + 1);
  for (; cur <= endDate; cur.setDate(cur.getDate() + 7)) {
    const fest = festivalShabbatLabel(cur, diaspora);
    if (fest) result[toISOlocal(cur)] = fest;
    else shabbatot.push(new Date(cur));
  }
  const leap = isLeapYear(hebYear);
  const pesach = on(hebYear, "Nisan", 15);
  const beforePesach = shabbatot.filter((d) => d < pesach).length;
  const segments = [
    // A leap year joins nothing before the summer, so its anchor is the count itself.
    { before: pesach, last: leap ? beforePesach : 25, pairs: [22] },
    // Pesach → Tisha B'Av. The spring pairs exist only in a common year; the
    // summer ones (Matot-Masei, then Chukat-Balak) fill what is still missing.
    { before: on(hebYear, "Av", 10), last: 44, pairs: leap ? [42, 39] : springPairs(hebYear, diaspora) },
    { before: new Date(endDate.getTime() + 1), last: 53, pairs: [51] }
  ];
  let para = 1;
  let i = 0;
  for (const seg of segments) {
    let end = i;
    while (end < shabbatot.length && shabbatot[end] < seg.before) end++;
    const missing = seg.last - para + 1 - (end - i);
    const joined = new Set(seg.pairs.slice(0, Math.max(0, missing)));
    for (; i < end && para <= 53; i++) {
      const pair = joined.has(para);
      result[toISOlocal(shabbatot[i])] = pair ? `${PARASHOT[para]}-${PARASHOT[para + 1]}` : PARASHOT[para];
      para += pair ? 2 : 1;
    }
  }
  yearParashaCache[cacheKey] = result;
  return result;
}
function springPairs(hebYear, diaspora) {
  const pesachOnShabbat = hebToGreg(hebYear, "Nisan", 15).getDay() === 6;
  return !diaspora && pesachOnShabbat ? [27, 29, 42, 39, 32] : [27, 29, 32, 42, 39];
}
function getParasha(date, opts = {}) {
  if (date.getDay() !== 6) return null;
  const diaspora = !!opts.diaspora;
  const p = gregToHebParts(date);
  const stDay = diaspora ? 23 : 22;
  let cycleYear = p.year;
  if (p.month === "Tishri" && p.day <= stDay) cycleYear = p.year - 1;
  const schedule = buildYearParashot(cycleYear, diaspora);
  return schedule[toISOlocal(date)] || null;
}
function getDayEvents(date, opts = {}) {
  const out = [];
  const holiday = getHoliday(date, opts);
  if (holiday) out.push(holiday);
  const rc = getRoshChodesh(date);
  if (rc) out.push(rc);
  if (date.getDay() === 6) {
    const parasha = getParasha(date, opts);
    const name = !parasha ? "\u05E9\u05D1\u05EA" : parasha.startsWith("\u05E9\u05D1\u05EA") ? parasha : "\u05E9\u05D1\u05EA " + parasha;
    out.push({ name, type: "shabbat" });
  }
  return out;
}

// src/core/dates.ts
function pad(n) {
  return String(n).padStart(2, "0");
}
function splitISO(s) {
  const m = String(s).match(/^(-?\d+)-(\d{1,2})-(\d{1,2})/);
  if (!m) return null;
  return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
}
function parseISO(s) {
  if (!s) return null;
  const p = splitISO(s);
  if (!p || !p[1] || !p[2] || isNaN(p[0])) return null;
  const d = new Date(p[0], p[1] - 1, p[2]);
  d.setFullYear(p[0]);
  return d;
}
function toISO(date) {
  if (!date) return "";
  const y = date.getFullYear();
  const ys = y < 0 ? "-" + String(-y).padStart(4, "0") : String(y).padStart(4, "0");
  return `${ys}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
var MIN_DATE = (() => {
  const d = new Date(2e3, 8, 7);
  d.setFullYear(-3760);
  return d;
})();
var MIN_ISO = toISO(MIN_DATE);
function clampToMin(d) {
  return d.getTime() < MIN_DATE.getTime() ? new Date(MIN_DATE) : d;
}
function gregMonthNames(locale = getGlobalConfig().locale) {
  const fmt = new Intl.DateTimeFormat(locale, { month: "long" });
  return Array.from({ length: 12 }, (_, i) => fmt.format(new Date(2021, i, 1)));
}
function realDate(y, month, day) {
  const d = new Date(2e3, month - 1, day);
  d.setFullYear(y, month - 1, day);
  return d.getMonth() === month - 1 && d.getDate() === day ? d : null;
}
function makeISO(y, month, day) {
  return toISO(realDate(y, month, day));
}
function splitDateTime(value) {
  const s = String(value != null ? value : "").trim();
  const m = s.match(
    /^(-?\d+-\d{1,2}-\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s*(Z|[+-]\d{2}:?\d{2})?)?$/i
  );
  if (!m || !parseISO(m[1])) return { date: "", time: "" };
  if (m[5]) {
    const instant = new Date(s.replace(" ", "T"));
    if (!isNaN(instant.getTime())) {
      const t = [instant.getHours(), instant.getMinutes(), instant.getSeconds()];
      return { date: toISO(instant), time: t.map(pad).join(":") };
    }
  }
  const date = toISO(parseISO(m[1]));
  return { date, time: m[2] ? `${m[2].padStart(2, "0")}:${m[3]}:${m[4] || "00"}` : "" };
}
function isOutOfRange(first, last, min, max) {
  if (compareISO(last, MIN_ISO) < 0) return true;
  const lo = splitDateTime(min).date;
  const hi = splitDateTime(max).date;
  return !!lo && compareISO(last, lo) < 0 || !!hi && compareISO(first, hi) > 0;
}
function isBlocked(first, last, rules) {
  var _a, _b;
  if ((_a = rules.isDateDisabled) == null ? void 0 : _a.call(rules, first)) return true;
  return !!((_b = rules.disabledDates) == null ? void 0 : _b.some((d) => {
    const [from, to] = typeof d === "string" ? [d, d] : [d.start, d.end];
    return compareISO(from, first) <= 0 && compareISO(last, to) <= 0;
  }));
}
function compareISO(a, b) {
  if (a === b) return 0;
  if (!a) return -1;
  if (!b) return 1;
  const pa = splitISO(a);
  const pb = splitISO(b);
  if (pa && pb) {
    for (let i = 0; i < 3; i++) {
      if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1;
    }
  }
  return a < b ? -1 : a > b ? 1 : 0;
}

// src/core/calendar-view.ts
var YEAR_BLOCK = 20;
var EVENT_TYPE_CLASS = {
  yomtov: "hdp-evt-yomtov",
  cholhamoed: "hdp-evt-cholhamoed",
  fast: "hdp-evt-fast",
  minor: "hdp-evt-minor",
  chanukah: "hdp-evt-chanukah",
  roshchodesh: "hdp-evt-roshchodesh",
  shabbat: "hdp-evt-shabbat"
};
var CalendarView = class {
  constructor(root, opt) {
    this.gridView = null;
    /** Last day-cell click, for manual double-click detection. */
    this.lastClick = null;
    this.onLeave = () => {
      if (this.opt.rangeStart && !this.opt.rangeEnd) {
        if (this.opt.onHoverEnd) this.opt.onHoverEnd();
        else this.clearPreview();
      }
    };
    // ===== Keyboard =====
    this.onKey = (e) => {
      if (e.key === "Enter") {
        if (e.target !== this.root) return;
        e.preventDefault();
        if (this.gridView === "years" && this.opt.precision !== "year") this.showGrid("months");
        else if (this.gridView === "months" && this.opt.precision === "day") this.showGrid(null);
        else this.commit();
        return;
      }
      const move = this.keyTarget(e);
      if (!move) return;
      e.preventDefault();
      move();
    };
    var _a;
    this.root = root;
    this.opt = opt;
    const value = parseISO(opt.value);
    this.selected = value ? toISO(value) : null;
    this.moveTo(value != null ? value : this.clampToLimits((_a = parseISO(opt.openOn)) != null ? _a : /* @__PURE__ */ new Date()));
    this.gridView = this.baseView();
    this.root.classList.add("hdp-cal");
    this.root.classList.add(opt.type === "hebrew" ? "hdp-cal-hebrew" : "hdp-cal-greg");
    this.root.tabIndex = 0;
    this.root.addEventListener("keydown", this.onKey);
    this.root.addEventListener("mouseleave", this.onLeave);
    this.render();
  }
  destroy() {
    this.root.removeEventListener("keydown", this.onKey);
    this.root.removeEventListener("mouseleave", this.onLeave);
    this.root.innerHTML = "";
    hideTip();
  }
  /** The date under the cursor, at the view's precision. */
  getISO() {
    const { precision, type } = this.opt;
    if (precision === "day") return toISO(this.greg);
    return snapToPrecision(toISO(this.greg), precision, type);
  }
  /** Select a date and show it, or clear the selection (keeping the visible month). */
  setValue(iso) {
    const d = parseISO(iso);
    this.selected = d ? toISO(d) : null;
    if (d) {
      this.moveTo(d);
      this.gridView = this.baseView();
    }
    this.render();
  }
  /** Whether the day — or, at a coarser precision, its month / year — is selectable. */
  canPick(iso) {
    return isPickable(iso, this.opt);
  }
  /** The grid this picker picks from: days, or months / years at that precision. */
  baseView() {
    return this.opt.precision === "month" ? "months" : this.opt.precision === "year" ? "years" : null;
  }
  focus() {
    this.root.focus({ preventScroll: true });
  }
  /** Handle a key as if it was pressed inside the grid (used by the input layer
   * while focus is still on the field). */
  pressKey(key, shiftKey = false) {
    this.focus();
    this.root.dispatchEvent(new KeyboardEvent("keydown", { key, shiftKey, cancelable: true }));
  }
  /** Change options in place, keeping the visible month and the selection. */
  update(options) {
    Object.assign(this.opt, options);
    this.render();
  }
  /** Update the highlighted range without changing the visible month. */
  setRange(start, end) {
    this.opt.rangeStart = start;
    this.opt.rangeEnd = end;
    this.render();
  }
  /** Public: highlight the prospective range [a, b] on this calendar's cells
   * (used by the picker to mirror the hover preview across both calendars). */
  previewFrom(aIso, bIso) {
    this.applyPreview(aIso, bIso);
  }
  /** Public: clear any hover preview, restoring the committed range highlight. */
  clearPreviewPublic() {
    this.clearPreview();
  }
  applyRange(cell, iso) {
    const a = this.opt.rangeStart || "";
    const b = this.opt.rangeEnd || "";
    if (a && b) {
      const lo = compareISO(a, b) <= 0 ? a : b;
      const hi = lo === a ? b : a;
      if (iso === lo) cell.classList.add("is-range-start");
      if (iso === hi) cell.classList.add("is-range-end");
      if (iso === lo && iso === hi) cell.classList.add("is-range-single");
      if (compareISO(iso, lo) > 0 && compareISO(iso, hi) < 0) {
        cell.classList.add("is-in-range");
      }
    } else if (a && iso === a) {
      cell.classList.add("is-range-start");
    }
  }
  applyPreview(aIso, bIso) {
    const lo = compareISO(aIso, bIso) <= 0 ? aIso : bIso;
    const hi = lo === aIso ? bIso : aIso;
    this.root.querySelectorAll(".hdp-cell").forEach((cell) => {
      const ds = cell.dataset.iso;
      if (!ds) return;
      cell.classList.remove("is-in-range", "is-range-end", "is-range-start", "is-range-single");
      if (ds === lo) cell.classList.add("is-range-start");
      if (ds === hi && hi !== lo) cell.classList.add("is-range-end");
      if (compareISO(ds, lo) > 0 && compareISO(ds, hi) < 0) cell.classList.add("is-in-range");
    });
  }
  clearPreview() {
    this.root.querySelectorAll(".hdp-cell").forEach((cell) => {
      const ds = cell.dataset.iso;
      if (!ds) return;
      cell.classList.remove("is-in-range", "is-range-end", "is-range-start", "is-range-single");
      this.applyRange(cell, ds);
    });
  }
  // ===== Cursor & limits =====
  moveTo(d) {
    this.greg = d;
    this.heb = { ...gregToHebParts(d) };
  }
  /** Mouse browsing: any month down to the calendar's floor can be looked at. */
  browse(d) {
    this.moveTo(clampToMin(d));
    this.render();
  }
  /** Keyboard: the cursor never leaves [min, max]. */
  step(d) {
    this.moveTo(this.clampToLimits(d));
    const selects = this.gridView === this.baseView() && this.opt.markSelected !== false && !this.opt.readonly;
    if (selects && this.canPick(toISO(this.greg))) {
      this.selected = this.getISO();
      this.render();
      if (this.opt.onChange) this.opt.onChange(this.selected);
    } else {
      this.render();
    }
  }
  clampToLimits(d) {
    const iso = toISO(d);
    const lo = splitDateTime(this.opt.min).date;
    const hi = splitDateTime(this.opt.max).date;
    if (lo && compareISO(iso, lo) < 0) return clampToMin(parseISO(lo));
    if (hi && compareISO(iso, hi) > 0) return clampToMin(parseISO(hi));
    return clampToMin(d);
  }
  /** Whether a month / year cell is closed: it can't be picked, or — when it only
   * leads to a finer view — it has no day inside [min, max]. */
  isUnitDisabled(date, unit) {
    if (this.opt.precision === unit) return !this.canPick(toISO(date));
    return isOutOfRange(...this.span(date, unit), this.opt.min, this.opt.max);
  }
  span(d, unit) {
    return unitSpan(d, unit, this.opt.type);
  }
  /** The cursor moved `n` months, keeping its day (clamped to the month). */
  monthsAway(n) {
    if (this.opt.type === "gregorian") {
      const total = this.greg.getFullYear() * 12 + this.greg.getMonth() + n;
      return makeGreg(Math.floor(total / 12), (total % 12 + 12) % 12, this.greg.getDate());
    }
    let at = { year: this.heb.year, month: this.heb.month };
    for (let i = 0; i < Math.abs(n); i++) at = neighborHebMonth(at, n < 0 ? -1 : 1);
    return hebToGreg(at.year, at.month, this.heb.day);
  }
  /** The cursor moved `n` years, keeping its month and day (clamped). */
  yearsAway(n) {
    if (this.opt.type === "gregorian") {
      return makeGreg(this.greg.getFullYear() + n, this.greg.getMonth(), this.greg.getDate());
    }
    const year = Math.max(1, this.heb.year + n);
    return hebToGreg(year, sameHebMonthInYear(year, this.heb.month).num, this.heb.day);
  }
  cursorYear() {
    return this.opt.type === "gregorian" ? this.greg.getFullYear() : this.heb.year;
  }
  // ===== Day interaction =====
  wireDay(cell, iso) {
    cell.dataset.iso = iso;
    this.applyRange(cell, iso);
    cell.addEventListener("mouseenter", () => {
      if (this.opt.onDblPick && this.opt.rangeStart && !this.opt.rangeEnd) {
        if (this.opt.onHover) this.opt.onHover(iso);
        else this.applyPreview(this.opt.rangeStart, iso);
      }
    });
    cell.addEventListener("mousedown", (e) => {
      e.preventDefault();
      this.focus();
    });
    cell.onclick = (e) => {
      e.stopPropagation();
      if (this.opt.readonly || !this.canPick(iso)) return;
      this.activate(iso, () => {
        this.moveTo(parseISO(iso));
        this.commit();
      });
    };
  }
  /** Run a day's single-click action, detecting a double-click (same day within
   * ~350ms) and dispatching onDblPick instead — robust across grid rebuilds. */
  activate(iso, single) {
    const now = Date.now();
    if (this.lastClick && this.lastClick.iso === iso && now - this.lastClick.t < 350) {
      this.lastClick = null;
      if (this.opt.onDblPick) {
        this.opt.onDblPick(iso);
        return;
      }
    }
    this.lastClick = { iso, t: now };
    single();
  }
  /** Pick what the cursor stands on, if it may be picked. */
  commit() {
    if (this.opt.readonly || !this.canPick(toISO(this.greg))) return;
    const iso = this.getISO();
    this.selected = iso;
    this.render();
    this.opt.onPick(iso);
  }
  // ===== Rendering =====
  render() {
    var _a;
    const active = (_a = this.root.getRootNode().activeElement) != null ? _a : null;
    const keepFocus = !!active && this.root.contains(active);
    hideTip();
    this.root.innerHTML = "";
    if (this.gridView === "months") this.renderMonths();
    else if (this.gridView === "years") this.renderYears();
    else this.renderDays();
    this.renderPreview();
    if (keepFocus) this.focus();
  }
  makeHeader(titleNodes, onPrev, onNext, prevTip, nextTip, yearNav) {
    const head = el("div", "hdp-head");
    const navBtn = (cls, html, tip, fn) => {
      const b = el("button", cls);
      b.type = "button";
      b.innerHTML = html;
      b.setAttribute("aria-label", tip);
      if (this.opt.showTooltips) b.title = tip;
      b.onclick = (e) => {
        e.stopPropagation();
        fn();
      };
      return b;
    };
    if (yearNav) head.appendChild(navBtn("hdp-nav hdp-nav-year", "&#171;", yearNav.prevTip, yearNav.onPrev));
    head.appendChild(navBtn("hdp-nav", "&#8249;", prevTip, onPrev));
    const title = el("div", "hdp-title");
    titleNodes.forEach((n) => title.appendChild(n));
    head.appendChild(title);
    head.appendChild(navBtn("hdp-nav", "&#8250;", nextTip, onNext));
    if (yearNav) head.appendChild(navBtn("hdp-nav hdp-nav-year", "&#187;", yearNav.nextTip, yearNav.onNext));
    this.root.appendChild(head);
  }
  pill(text, tip, onClick) {
    const b = el("button", "hdp-pill");
    b.type = "button";
    b.textContent = text;
    if (this.opt.showTooltips) b.title = tip;
    b.onclick = (e) => {
      e.stopPropagation();
      onClick();
    };
    return b;
  }
  showGrid(view) {
    this.gridView = view;
    this.render();
  }
  yearText(y) {
    return this.opt.type === "gregorian" ? String(y) : hebYearGematria(y);
  }
  yearPill() {
    return this.pill(this.yearText(this.cursorYear()), this.opt.labels.pickYear, () => this.showGrid("years"));
  }
  weekdayRow() {
    const wk = el("div", "hdp-weekdays");
    this.opt.labels.weekdays.forEach((w) => {
      const c = el("div", "hdp-wd");
      c.textContent = w;
      wk.appendChild(c);
    });
    this.root.appendChild(wk);
  }
  decorateDayCell(cell, date) {
    if (date.getDay() === 6 && this.opt.highlightShabbat) {
      cell.classList.add("hdp-shabbat");
    }
    if (this.opt.highlightHolidays || this.opt.showParasha) {
      const events = getDayEvents(date, { diaspora: this.opt.diaspora });
      const display = [];
      for (const ev of events) {
        if (ev.type === "shabbat") {
          if (this.opt.showParasha) display.push(ev);
        } else if (this.opt.highlightHolidays) {
          display.push(ev);
          cell.classList.add("hdp-holiday");
          const typeClass = EVENT_TYPE_CLASS[ev.type];
          if (typeClass) cell.classList.add(typeClass);
        }
      }
      if (display.length) {
        attachTip(cell, display);
      }
      if (this.opt.highlightHolidays && events.some((e) => e.type !== "shabbat")) {
        const dot = el("span", "hdp-dot");
        cell.appendChild(dot);
      }
    }
  }
  // ----- Day grid -----
  renderDays() {
    const L = this.opt.labels;
    const greg = this.opt.type === "gregorian";
    const monthOf = (d) => greg ? gregMonthNames(this.opt.locale)[d.getMonth()] : getMonthsForYear(gregToHebParts(d).year, this.opt.locale).find((m) => m.num === gregToHebParts(d).month).name;
    const prevYear = this.cursorYear() - 1;
    const named = (label, name) => greg ? label : `${label} - ${name}`;
    this.makeHeader(
      [this.pill(monthOf(this.greg), L.pickMonth, () => this.showGrid("months")), this.yearPill()],
      () => this.browse(this.monthsAway(-1)),
      () => this.browse(this.monthsAway(1)),
      `${named(L.prevMonth, monthOf(this.monthsAway(-1)))} (PgUp)`,
      `${named(L.nextMonth, monthOf(this.monthsAway(1)))} (PgDn)`,
      {
        onPrev: () => this.browse(this.yearsAway(-1)),
        onNext: () => this.browse(this.yearsAway(1)),
        prevTip: `${named(L.jumpPrevYear, this.yearText(prevYear))} (Shift+PgUp)`,
        nextTip: `${named(L.jumpNextYear, this.yearText(prevYear + 2))} (Shift+PgDn)`
      }
    );
    const [firstISO, lastISO] = this.span(this.greg, "month");
    const first = parseISO(firstISO);
    const last = parseISO(lastISO);
    const sub = el("div", "hdp-sub");
    sub.textContent = greg ? this.gregHebSubtitle(first, last) : this.hebGregSubtitle(first, last);
    this.root.appendChild(sub);
    this.weekdayRow();
    const grid = el("div", "hdp-grid");
    const lead = first.getDay();
    const monthDays = greg ? last.getDate() : gregToHebParts(last).day;
    const total = Math.ceil((lead + monthDays) / 7) * 7;
    const todayISO = toISO(/* @__PURE__ */ new Date());
    const cursorISO = toISO(this.greg);
    for (let i = 0; i < total; i++) {
      const offset = i - lead;
      const inMonth = offset >= 0 && offset < monthDays;
      if (!inMonth && !this.opt.outsideDays) {
        grid.appendChild(el("div", "hdp-cell is-blank"));
        continue;
      }
      const date = new Date(first);
      date.setDate(first.getDate() + offset);
      const iso = toISO(date);
      const cell = el("button", "hdp-cell");
      cell.type = "button";
      cell.tabIndex = -1;
      if (!inMonth) cell.classList.add("is-outside");
      if (inMonth && this.opt.markSelected !== false && iso === this.selected) cell.classList.add("is-selected");
      if (iso === cursorISO) cell.classList.add("is-cursor");
      if (iso === todayISO) cell.classList.add("is-today");
      if (!this.canPick(iso)) {
        cell.classList.add("is-disabled");
        cell.setAttribute("aria-disabled", "true");
      }
      const gematria = hebDayGematria(gregToHebParts(date).day);
      cell.innerHTML = greg ? `<span class="hdp-num">${date.getDate()}</span><span class="hdp-gem-sm">${gematria}</span>` : `<span class="hdp-gem">${gematria}</span><span class="hdp-num">${date.getDate()}</span>`;
      this.decorateDayCell(cell, date);
      this.wireDay(cell, iso);
      grid.appendChild(cell);
    }
    this.root.appendChild(grid);
  }
  gregHebSubtitle(first, last) {
    const start = gregToHebParts(first);
    const end = gregToHebParts(last);
    const name = (p) => getMonthsForYear(p.year, this.opt.locale).find((m) => m.num === p.month).name;
    if (start.year === end.year && start.month === end.month) {
      return `${name(start)} ${hebYearGematriaFull(start.year)}`;
    }
    const from = start.year === end.year ? "" : ` ${hebYearGematriaFull(start.year)}`;
    return `${name(start)}${from} \u2013 ${name(end)} ${hebYearGematriaFull(end.year)}`;
  }
  hebGregSubtitle(first, last) {
    const ms = gregMonthNames(this.opt.locale);
    if (first.getFullYear() === last.getFullYear() && first.getMonth() === last.getMonth()) {
      return `${ms[first.getMonth()]} ${first.getFullYear()}`;
    }
    const from = first.getFullYear() === last.getFullYear() ? "" : ` ${first.getFullYear()}`;
    return `${ms[first.getMonth()]}${from} \u2013 ${ms[last.getMonth()]} ${last.getFullYear()}`;
  }
  // ----- Months / years grids -----
  /** One cell of the months / years grid. Picks at the picker's own precision,
   * otherwise opens the next, finer view. */
  unitCell(text, date, unit, disabled) {
    const isPick = this.opt.precision === unit;
    const marked = isPick ? parseISO(this.selected) : this.greg;
    const c = el("button", "hdp-mycell");
    c.type = "button";
    c.tabIndex = -1;
    c.textContent = text;
    if (date && marked && this.sameUnit(marked, date, unit)) c.classList.add("is-selected");
    if (date && isPick) this.applyUnitRange(c, date, unit);
    if (date && this.sameUnit(this.greg, date, unit)) c.classList.add("is-cursor");
    if (!date || disabled) {
      c.classList.add("is-disabled");
      c.disabled = true;
      return c;
    }
    c.onclick = (e) => {
      e.stopPropagation();
      this.moveTo(clampToMin(date));
      if (isPick) this.commit();
      else this.showGrid(unit === "year" ? "months" : null);
    };
    return c;
  }
  /** Range mode at month / year precision: mark the endpoints and what's between. */
  applyUnitRange(cell, date, unit) {
    const [a, b] = [parseISO(this.opt.rangeStart), parseISO(this.opt.rangeEnd)];
    if (!a) return;
    if (this.sameUnit(a, date, unit) || b && this.sameUnit(b, date, unit)) cell.classList.add("is-selected");
    else if (b && date > a && date < b) cell.classList.add("is-in-range");
  }
  sameUnit(a, b, unit) {
    if (this.opt.type === "gregorian") {
      return a.getFullYear() === b.getFullYear() && (unit === "year" || a.getMonth() === b.getMonth());
    }
    const x = gregToHebParts(a);
    const y = gregToHebParts(b);
    return x.year === y.year && (unit === "year" || x.month === y.month);
  }
  renderMonths() {
    const L = this.opt.labels;
    const greg = this.opt.type === "gregorian";
    const year = this.cursorYear();
    const yearTip = (label, y) => greg ? label : `${label} - ${hebYearGematria(y)}`;
    this.makeHeader(
      [this.yearPill()],
      () => this.browse(this.yearsAway(-1)),
      () => this.browse(this.yearsAway(1)),
      `${yearTip(L.prevYear, year - 1)} (PgUp)`,
      `${yearTip(L.nextYear, year + 1)} (PgDn)`
    );
    const grid = el("div", "hdp-mygrid hdp-mygrid-m");
    const cells = greg ? gregMonthNames(this.opt.locale).map((n, i) => [n, makeGreg(year, i, this.greg.getDate())]) : getMonthsForYear(year, this.opt.locale).map((m) => [m.name, hebToGreg(year, m.num, this.heb.day)]);
    cells.forEach(([name, date]) => {
      grid.appendChild(this.unitCell(name, date, "month", this.isUnitDisabled(date, "month")));
    });
    this.root.appendChild(grid);
  }
  renderYears() {
    const greg = this.opt.type === "gregorian";
    const start = this.blockStart();
    const text = (y) => greg ? String(y) : hebYearGematriaFull(Math.max(1, y));
    const label = el("div", "hdp-title-text");
    label.textContent = `${text(start)} \u2013 ${text(start + YEAR_BLOCK - 1)}`;
    this.makeHeader(
      [label],
      () => this.pageYears(-1, (d) => this.browse(d)),
      () => this.pageYears(1, (d) => this.browse(d)),
      "PgUp",
      "PgDn"
    );
    const grid = el("div", "hdp-mygrid hdp-mygrid-y");
    const limited = this.opt.precision === "year" || !!(this.opt.min || this.opt.max);
    for (let y = start; y < start + YEAR_BLOCK; y++) {
      const date = y < this.firstYear() ? null : this.yearsAway(y - this.cursorYear());
      const disabled = !date || limited && this.isUnitDisabled(date, "year");
      grid.appendChild(this.unitCell(this.yearText(y), date, "year", disabled));
    }
    this.root.appendChild(grid);
  }
  /** Start year of the 20-year block the cursor is in (aligned to YEAR_BLOCK). */
  blockStart() {
    return Math.floor(this.cursorYear() / YEAR_BLOCK) * YEAR_BLOCK;
  }
  /** Page a whole 20-year block, never past the one holding the Hebrew epoch. */
  pageYears(dir, move) {
    if (this.blockStart() + dir * YEAR_BLOCK + YEAR_BLOCK - 1 < this.firstYear()) return;
    move(this.yearsAway(dir * YEAR_BLOCK));
  }
  /** The year of the Hebrew epoch — the picker's hard floor. */
  firstYear() {
    return this.opt.type === "gregorian" ? MIN_DATE.getFullYear() : 1;
  }
  // ===== Preview =====
  /** The other calendar's equivalent of the selection, at the picker's precision:
   * a full day, month + year, or just the year. */
  renderPreview() {
    const { precision, type, locale, labels } = this.opt;
    const node = el("div", "hdp-preview");
    let date = this.greg;
    if (this.opt.markSelected !== false) {
      date = parseISO(this.selected);
      if (date && precision !== "day" && this.sameUnit(date, this.greg, precision)) date = this.greg;
    }
    let text = "\u2014";
    if (date && type === "gregorian") {
      if (precision === "year") text = hebYearGematriaFull(gregToHebParts(date).year);
      else if (precision === "month") text = hebMonthYearLabel(date, locale);
      else text = hebFullString(date, locale);
    } else if (date) {
      if (precision === "year") text = String(date.getFullYear());
      else if (precision === "month") {
        text = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(date);
      } else {
        const spelled = { day: "numeric", month: "short", year: "numeric" };
        text = date.toLocaleDateString(locale, /^(he|iw)\b/i.test(locale) ? void 0 : spelled);
      }
    }
    node.textContent = `${type === "gregorian" ? labels.hebrewPreview : labels.gregorianPreview}: ${text}`;
    this.root.appendChild(node);
  }
  /** What a navigation key does in the current view, or null for other keys. */
  keyTarget(e) {
    const next = this.isRTL() ? "ArrowLeft" : "ArrowRight";
    const prev = this.isRTL() ? "ArrowRight" : "ArrowLeft";
    const page = e.key === "PageUp" ? -1 : 1;
    const to = (d) => () => this.step(d);
    if (this.gridView === "years") {
      const start = this.blockStart();
      const move = (n) => to(this.yearsAway(n));
      switch (e.key) {
        case prev:
          return move(-1);
        case next:
          return move(1);
        case "ArrowUp":
          return move(-4);
        // 4 columns
        case "ArrowDown":
          return move(4);
        case "Home":
          return move(start - this.cursorYear());
        case "End":
          return move(start + YEAR_BLOCK - 1 - this.cursorYear());
        case "PageUp":
        case "PageDown":
          return () => this.pageYears(page, (d) => this.step(d));
      }
      return null;
    }
    if (this.gridView === "months") {
      const count = this.opt.type === "gregorian" ? 12 : getMonthsForYear(this.heb.year).length;
      const index = this.opt.type === "gregorian" ? this.greg.getMonth() : getMonthsForYear(this.heb.year).findIndex((m) => m.num === this.heb.month);
      switch (e.key) {
        case prev:
          return to(this.monthsAway(-1));
        case next:
          return to(this.monthsAway(1));
        case "ArrowUp":
          return to(this.monthsAway(-3));
        // 3 columns
        case "ArrowDown":
          return to(this.monthsAway(3));
        case "Home":
          return to(this.monthsAway(-index));
        case "End":
          return to(this.monthsAway(count - 1 - index));
        case "PageUp":
        case "PageDown":
          return to(this.yearsAway(page));
      }
      return null;
    }
    const days = (n) => {
      const d = new Date(this.greg);
      d.setDate(d.getDate() + n);
      return to(d);
    };
    switch (e.key) {
      case prev:
        return days(-1);
      case next:
        return days(1);
      case "ArrowUp":
        return days(-7);
      case "ArrowDown":
        return days(7);
      case "Home":
        return to(parseISO(this.span(this.greg, "month")[0]));
      case "End":
        return to(parseISO(this.span(this.greg, "month")[1]));
      case "PageUp":
      case "PageDown":
        return to(e.shiftKey ? this.yearsAway(page) : this.monthsAway(page));
    }
    return null;
  }
  isRTL() {
    var _a;
    const dir = (_a = this.root.closest("[dir]")) == null ? void 0 : _a.dir;
    return (dir || getComputedStyle(this.root).direction) !== "ltr";
  }
};
function unitSpan(d, unit, type) {
  if (type === "gregorian") {
    const y = d.getFullYear();
    if (unit === "year") return [makeISO(y, 1, 1), makeISO(y, 12, 31)];
    const m = d.getMonth();
    return [makeISO(y, m + 1, 1), toISO(makeGreg(y, m, 31))];
  }
  const p = gregToHebParts(d);
  const months = getMonthsForYear(p.year);
  const from = unit === "year" ? months[0] : months.find((m) => m.num === p.month);
  const to = unit === "year" ? months[months.length - 1] : from;
  return [toISO(from.firstGreg), toISO(hebToGreg(p.year, to.num, to.days))];
}
function isPickable(iso, opt) {
  const d = parseISO(iso);
  if (!d) return false;
  const [first, last] = opt.precision === "day" ? [iso, iso] : unitSpan(d, opt.precision, opt.type);
  return !isOutOfRange(first, last, opt.min, opt.max) && !isBlocked(first, last, opt);
}
function snapToPrecision(iso, precision, type) {
  const d = parseISO(iso);
  return !d || precision === "day" ? iso : unitSpan(d, precision, type)[0];
}
function neighborHebMonth(at, dir) {
  const list = getMonthsForYear(at.year);
  const idx = list.findIndex((m) => m.num === at.month) + dir;
  if (idx >= list.length) return { year: at.year + 1, month: getMonthsForYear(at.year + 1)[0].num };
  if (idx >= 0) return { year: at.year, month: list[idx].num };
  if (at.year <= 1) return at;
  const prev = getMonthsForYear(at.year - 1);
  return { year: at.year - 1, month: prev[prev.length - 1].num };
}
var tipEl = null;
function ensureTip(cell) {
  var _a;
  if (!tipEl) {
    tipEl = document.createElement("div");
    tipEl.className = "hdp-tip";
    tipEl.setAttribute("role", "tooltip");
  }
  const host = (_a = cell.closest("[popover], dialog")) != null ? _a : document.body;
  if (tipEl.parentElement !== host) host.appendChild(tipEl);
  tipEl.style.setProperty("--hdp-z-index", getComputedStyle(cell).getPropertyValue("--hdp-z-index"));
  return tipEl;
}
function hideTip() {
  if (tipEl) tipEl.classList.remove("is-visible");
}
function removeTip() {
  if (tipEl) {
    tipEl.remove();
    tipEl = null;
  }
}
function attachTip(cell, events) {
  const show = () => {
    const tip = ensureTip(cell);
    tip.innerHTML = "";
    events.forEach((e) => {
      const row = document.createElement("div");
      row.className = "hdp-tip-row hdp-tip-" + e.type;
      if (e.type !== "shabbat") {
        const dot = document.createElement("span");
        dot.className = "hdp-tip-dot";
        row.appendChild(dot);
      }
      const txt = document.createElement("span");
      txt.textContent = e.name;
      row.appendChild(txt);
      tip.appendChild(row);
    });
    tip.classList.add("is-visible");
    const r = cell.getBoundingClientRect();
    const tr = tip.getBoundingClientRect();
    let top = r.top - tr.height - 8;
    if (top < 4) top = r.bottom + 8;
    let left = r.left + r.width / 2 - tr.width / 2;
    left = Math.max(6, Math.min(left, window.innerWidth - tr.width - 6));
    tip.style.top = top + "px";
    tip.style.left = left + "px";
  };
  const hide = () => {
    if (tipEl) tipEl.classList.remove("is-visible");
  };
  cell.addEventListener("mouseenter", show);
  cell.addEventListener("mouseleave", hide);
  cell.addEventListener("focus", show, true);
  cell.addEventListener("blur", hide, true);
}
function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}
function isLeapGreg(y) {
  return y % 4 === 0 && y % 100 !== 0 || y % 400 === 0;
}
function makeGreg(y, m, day) {
  const lengths = [31, isLeapGreg(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const d = new Date(2e3, m, Math.min(day, lengths[m]));
  d.setFullYear(y);
  return d;
}

// src/core/time-clock.ts
var NS = "http://www.w3.org/2000/svg";
function svg(tag, attrs) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  return e;
}
function ce(tag, cls) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  return e;
}
var SIZE = 220;
var C = SIZE / 2;
var R_OUTER = 90;
var R_INNER = 58;
function buildClockTime(p) {
  const wrap = ce("div", "hdp-clock");
  const withSec = !!p.seconds;
  let mode = "hours";
  const pad3 = (n) => String(n).padStart(2, "0");
  const parse = () => {
    const a = (p.get() || "00:00").split(":").map((n) => parseInt(n, 10));
    return [isNaN(a[0]) ? 0 : a[0], isNaN(a[1]) ? 0 : a[1], isNaN(a[2]) ? 0 : a[2]];
  };
  const store = (h, m, s) => {
    const H = (h % 24 + 24) % 24;
    const M = (m % 60 + 60) % 60;
    const S = (s % 60 + 60) % 60;
    p.set(withSec ? `${pad3(H)}:${pad3(M)}:${pad3(S)}` : `${pad3(H)}:${pad3(M)}`);
    render();
  };
  function numNode(label, angleDeg, radius, active, onPick) {
    const rad = angleDeg * Math.PI / 180;
    const x = C + radius * Math.cos(rad);
    const y = C + radius * Math.sin(rad);
    const g = svg("g", { class: "hdp-clock-num" + (active ? " is-active" : "") });
    g.setAttribute("tabindex", "-1");
    const circ = svg("circle", { cx: x, cy: y, r: 15, class: "hdp-clock-numbg" });
    const txt = svg("text", {
      x,
      y,
      "text-anchor": "middle",
      "dominant-baseline": "central",
      class: "hdp-clock-txt"
    });
    txt.textContent = label;
    g.appendChild(circ);
    g.appendChild(txt);
    g.onclick = (e) => {
      e.stopPropagation();
      onPick();
    };
    return g;
  }
  function render() {
    wrap.innerHTML = "";
    const [hh, mm, ss] = parse();
    const dispH = p.is12 ? (hh + 11) % 12 + 1 : hh;
    const ampm = hh < 12 ? "AM" : "PM";
    const head = ce("div", "hdp-clock-head");
    const digit = (text, on, onClick) => {
      const b = ce("button", "hdp-clock-digit" + (on ? " is-active" : ""));
      b.type = "button";
      b.textContent = text;
      b.onclick = (e) => {
        e.stopPropagation();
        onClick();
      };
      return b;
    };
    const colon = () => {
      const c = ce("span", "hdp-clock-colon");
      c.textContent = ":";
      return c;
    };
    head.appendChild(digit(pad3(dispH), mode === "hours", () => {
      mode = "hours";
      render();
    }));
    head.appendChild(colon());
    head.appendChild(digit(pad3(mm), mode === "minutes", () => {
      mode = "minutes";
      render();
    }));
    if (withSec) {
      head.appendChild(colon());
      head.appendChild(digit(pad3(ss), mode === "seconds", () => {
        mode = "seconds";
        render();
      }));
    }
    if (p.is12) {
      const ap = ce("div", "hdp-clock-ampm");
      ["AM", "PM"].forEach((t) => {
        const b = ce("button", "hdp-clock-ap" + (ampm === t ? " is-active" : ""));
        b.type = "button";
        b.textContent = t;
        b.onclick = (e) => {
          e.stopPropagation();
          const base = hh % 12;
          store(t === "PM" ? base + 12 : base, mm, ss);
        };
        ap.appendChild(b);
      });
      head.appendChild(ap);
    }
    wrap.appendChild(head);
    const s = svg("svg", { width: SIZE, height: SIZE, viewBox: `0 0 ${SIZE} ${SIZE}`, class: "hdp-clock-dial" });
    s.appendChild(svg("circle", { cx: C, cy: C, r: C - 4, class: "hdp-clock-face" }));
    s.appendChild(svg("circle", { cx: C, cy: C, r: 3, class: "hdp-clock-center" }));
    let handAngle = null;
    let handR = R_OUTER;
    const hand = svg("line", { x1: C, y1: C, x2: C, y2: C, class: "hdp-clock-hand" });
    s.appendChild(hand);
    const setHand = (angleDeg, r) => {
      handAngle = angleDeg;
      handR = r;
    };
    if (mode === "minutes" || mode === "seconds") {
      s.onclick = (e) => {
        const rect = s.getBoundingClientRect();
        const scale = rect.width ? SIZE / rect.width : 1;
        const x = (e.clientX - rect.left) * scale - C;
        const y = (e.clientY - rect.top) * scale - C;
        let ang = Math.atan2(y, x) * 180 / Math.PI;
        ang = (ang + 90 + 360) % 360;
        const val = Math.round(ang / 6) % 60;
        if (mode === "minutes") store(hh, val, ss);
        else store(hh, mm, val);
      };
    }
    if (mode === "hours") {
      for (let pos = 1; pos <= 12; pos++) {
        const ang = pos * 30 - 90;
        const outActive = p.is12 ? dispH === pos : hh === pos;
        s.appendChild(numNode(String(pos).padStart(2, "0"), ang, R_OUTER, outActive, () => {
          if (p.is12) {
            const base = pos % 12;
            store(ampm === "PM" ? base + 12 : base, mm, ss);
          } else {
            store(pos, mm, ss);
          }
          mode = "minutes";
          render();
        }));
        if (outActive) setHand(ang, R_OUTER);
        if (!p.is12) {
          const innVal = pos === 12 ? 0 : pos + 12;
          const innActive = hh === innVal;
          s.appendChild(numNode(String(innVal).padStart(2, "0"), ang, R_INNER, innActive, () => {
            store(innVal, mm, ss);
            mode = "minutes";
            render();
          }));
          if (innActive) setHand(ang, R_INNER);
        }
      }
    } else {
      const cur = mode === "minutes" ? mm : ss;
      const exactAng = (cur * 6 - 90) * Math.PI / 180;
      s.appendChild(svg("circle", {
        cx: C + R_OUTER * Math.cos(exactAng),
        cy: C + R_OUTER * Math.sin(exactAng),
        r: 16,
        class: "hdp-clock-sel"
      }));
      const nearest = Math.round(cur / 5) * 5 % 60;
      const d = Math.abs(cur - nearest);
      const covered = Math.min(d, 60 - d) <= 2;
      for (let pos = 0; pos < 12; pos++) {
        const v = pos * 5;
        const ang = pos * 30 - 90;
        const onValue = mode === "minutes" ? (vv) => store(hh, vv, ss) : (vv) => store(hh, mm, vv);
        s.appendChild(numNode(String(v).padStart(2, "0"), ang, R_OUTER, v === nearest && covered, () => onValue(v)));
      }
      setHand(cur * 6 - 90, R_OUTER);
    }
    if (handAngle !== null) {
      const rad = handAngle * Math.PI / 180;
      hand.setAttribute("x2", String(C + handR * Math.cos(rad)));
      hand.setAttribute("y2", String(C + handR * Math.sin(rad)));
    }
    wrap.appendChild(s);
    if (mode !== "hours") {
      const fine = ce("div", "hdp-clock-fine");
      const cur = mode === "minutes" ? mm : ss;
      const apply = (v) => mode === "minutes" ? store(hh, v, ss) : store(hh, mm, v);
      const minus = ce("button", "hdp-clock-fine-btn");
      minus.type = "button";
      minus.textContent = "\u2212";
      minus.onclick = (e) => {
        e.stopPropagation();
        apply(cur - 1);
      };
      const val = ce("input", "hdp-clock-fine-val");
      val.type = "text";
      val.inputMode = "numeric";
      val.value = pad3(cur);
      val.onclick = (e) => e.stopPropagation();
      val.onchange = (e) => {
        e.stopPropagation();
        let n = parseInt(e.target.value, 10);
        if (isNaN(n)) n = 0;
        apply((n % 60 + 60) % 60);
      };
      const plus = ce("button", "hdp-clock-fine-btn");
      plus.type = "button";
      plus.textContent = "+";
      plus.onclick = (e) => {
        e.stopPropagation();
        apply(cur + 1);
      };
      const lbl = ce("span", "hdp-clock-fine-label");
      lbl.textContent = mode === "minutes" ? "min" : "sec";
      fine.appendChild(minus);
      fine.appendChild(val);
      fine.appendChild(plus);
      fine.appendChild(lbl);
      wrap.appendChild(fine);
    }
  }
  render();
  return wrap;
}

// src/core/value.ts
function isoOf(v, time) {
  if (!(v instanceof Date)) return v || "";
  if (isNaN(v.getTime())) return "";
  const p = (n) => String(n).padStart(2, "0");
  return toISO(v) + (time ? `T${p(v.getHours())}:${p(v.getMinutes())}:${p(v.getSeconds())}` : "");
}
function toISOValue(value, time) {
  if (!value) return null;
  if (typeof value === "string" || value instanceof Date) return isoOf(value, time) || null;
  const range2 = { start: isoOf(value.start, time), end: isoOf(value.end, time) };
  return range2.start || range2.end ? range2 : null;
}
function resultValue(r) {
  if ("iso" in r) return r.iso || null;
  return r.start || r.end ? { start: r.start, end: r.end } : null;
}

// src/core/picker.ts
var same = (a, b) => !!a && a.join() === b.join();
function toRGB(color) {
  const probe = document.createElement("span");
  probe.style.color = color;
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  if (/^rgba?\(/.test(computed)) return (computed.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx || !computed) return null;
  ctx.fillStyle = computed;
  ctx.fillRect(0, 0, 1, 1);
  return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
}
function onPrimaryColor(color) {
  try {
    const rgb = toRGB(color);
    if (!rgb || rgb.length < 3) return "#ffffff";
    const yiq = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1e3;
    return yiq >= 150 ? "#111827" : "#ffffff";
  } catch {
    return "#ffffff";
  }
}
var openOn = /* @__PURE__ */ new WeakMap();
var returningFocusTo = null;
var popupCount = 0;
var TAB_STOPS = "button, input, select, [tabindex]";
var MIN_POPUP_H = 300;
var GAP = 6;
var EDGE = 8;
var DatePicker = class {
  constructor(options = {}) {
    /** What the app knows the value to be: the last one it gave or was told of. */
    this.known = ["", "", "", ""];
    /** The last value this picker reported, until the app sets another. */
    this.reported = null;
    this.views = [];
    this.startISO = "";
    this.endISO = "";
    this.startTime = "";
    this.endTime = "";
    /** The element the picker belongs to: the inline container or the popup anchor. */
    this.host = null;
    this.isOpen = false;
    this.previewClearTimer = null;
    this.detachers = [];
    this.stopLangWatch = null;
    /** Rebuild the time controls from the current value. */
    this.timeRefreshers = [];
    /** Which range column the user last interacted with ('start' = leading, 'end' = trailing). */
    this.lastFocusedCol = "start";
    /** The quick-range presets sidebar (range mode, `presets` option). */
    this.presetsEl = null;
    this.presetsKey = "";
    this.okButton = null;
    this.todayButton = null;
    /** Popup: whether the panel sits above the anchor (decided once at open, then
     * reused while repositioning so the side never jitters mid-scroll). */
    this.placeAbove = false;
    /** Popup: how far the panel is pushed over the anchor when neither side has room. */
    this.overlap = 0;
    this.focusBack = null;
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F;
    const g = getGlobalConfig();
    this.own = { ...options };
    this.langOption = (_a = options.lang) != null ? _a : g.lang;
    this.lang = resolveLang(this.langOption);
    this.opt = {
      calendar: (_b = options.calendar) != null ? _b : g.calendar,
      mode: (_c = options.mode) != null ? _c : "single",
      precision: (_d = options.precision) != null ? _d : "day",
      inline: (_e = options.inline) != null ? _e : false,
      min: (_f = options.min) != null ? _f : null,
      max: (_g = options.max) != null ? _g : null,
      disabled: (_h = options.disabled) != null ? _h : false,
      readonly: (_i = options.readonly) != null ? _i : false,
      highlightShabbat: (_j = options.highlightShabbat) != null ? _j : g.highlightShabbat,
      highlightHolidays: (_k = options.highlightHolidays) != null ? _k : g.highlightHolidays,
      showParasha: (_l = options.showParasha) != null ? _l : g.showParasha,
      showTooltips: (_m = options.showTooltips) != null ? _m : g.showTooltips,
      outsideDays: (_n = options.outsideDays) != null ? _n : g.outsideDays,
      diaspora: (_o = options.diaspora) != null ? _o : g.diaspora,
      time: (_p = options.time) != null ? _p : g.time,
      seconds: (_q = options.seconds) != null ? _q : g.seconds,
      timeFormat: (_r = options.timeFormat) != null ? _r : g.timeFormat,
      timeStyle: (_s = options.timeStyle) != null ? _s : g.timeStyle,
      rounded: (_t = options.rounded) != null ? _t : g.rounded,
      headerBorder: (_u = options.headerBorder) != null ? _u : g.headerBorder,
      primaryColor: (_v = options.primaryColor) != null ? _v : g.primaryColor,
      theme: (_w = options.theme) != null ? _w : "light",
      size: (_x = options.size) != null ? _x : g.size,
      compact: (_y = options.compact) != null ? _y : g.compact,
      closeOnSelect: (_z = options.closeOnSelect) != null ? _z : g.closeOnSelect,
      presets: (_A = options.presets) != null ? _A : false,
      rangeBehavior: (_B = options.rangeBehavior) != null ? _B : g.rangeBehavior,
      emitPartial: (_C = options.emitPartial) != null ? _C : g.emitPartial,
      singleDayRange: (_D = options.singleDayRange) != null ? _D : g.singleDayRange,
      keepAnchorVisible: (_E = options.keepAnchorVisible) != null ? _E : false,
      autoFocus: (_F = options.autoFocus) != null ? _F : true,
      labels: resolveLabels(this.lang, options.labels),
      locale: resolveLocale(this.lang, options.locale),
      onSelect: options.onSelect,
      onRangeStart: options.onRangeStart,
      onClear: options.onClear,
      onOpen: options.onOpen,
      onClose: options.onClose
    };
    this.type = this.opt.calendar;
    this.datesKey = JSON.stringify(options.disabledDates);
    this.shownRule = options.isDateDisabled;
    this.known = this.parseValue(options.value);
    this.load(this.known);
  }
  // ===== Value state =====
  /** A value as endpoints + times. */
  parseValue(given) {
    const value = toISOValue(given, this.opt.time);
    const [start, end] = value && typeof value === "object" ? [value.start, value.end] : [value, ""];
    const time = (t) => (t || "00:00:00").slice(0, this.opt.seconds ? 8 : 5);
    const a = splitDateTime(start);
    const b = splitDateTime(end);
    return [a.date, time(a.time), b.date, time(b.time)];
  }
  load([startISO, startTime, endISO, endTime]) {
    Object.assign(this, { startISO, startTime, endISO, endTime });
  }
  snapshot() {
    return [this.startISO, this.startTime, this.endISO, this.endTime];
  }
  /** Range mode: one end is picked, the other isn't yet. */
  get isHalf() {
    return this.opt.mode === "range" && !this.startISO !== !this.endISO;
  }
  // ===== Mounting =====
  /** Render inline into a container element. Returns this. */
  mount(container) {
    this.opt.inline = true;
    this.host = container;
    this.applyLang();
    this.buildPanel();
    container.appendChild(this.panel);
    this.refreshContrast();
    this.watchLang();
    return this;
  }
  /**
   * Set --hdp-on-primary (dark/white) from the RESOLVED --hdp-primary, whether
   * it came from the primaryColor option or a stylesheet/theme (e.g. Filament).
   * Runs once the panel is in the DOM so the CSS variable is resolvable. Call it
   * after the page's own theme changed the accent color of an inline picker.
   */
  refreshContrast() {
    if (typeof getComputedStyle === "undefined" || !this.panel) return;
    const primary = getComputedStyle(this.panel).getPropertyValue("--hdp-primary").trim();
    if (primary) this.panel.style.setProperty("--hdp-on-primary", onPrimaryColor(primary));
  }
  /** Whether the popup is currently open. */
  get opened() {
    return this.isOpen;
  }
  /** `id` of the panel ('' before it is built). */
  get panelId() {
    var _a, _b;
    return (_b = (_a = this.panel) == null ? void 0 : _a.id) != null ? _b : "";
  }
  /** Open as a popup anchored to `anchor`. Returns this. */
  open(anchor) {
    var _a, _b, _c, _d;
    if (this.opt.disabled || this.opt.readonly || anchor === returningFocusTo) return this;
    this.close();
    (_a = openOn.get(anchor)) == null ? void 0 : _a.close();
    this.opt.inline = false;
    this.host = anchor;
    this.applyLang();
    this.buildPanel();
    const opener = document.activeElement;
    this.attachPopup(anchor);
    this.isOpen = true;
    openOn.set(anchor, this);
    this.refreshContrast();
    this.place("side");
    this.watchLang();
    const listen = (target, type, fn, capture = false) => {
      target.addEventListener(type, fn, capture);
      this.detachers.push(() => target.removeEventListener(type, fn, capture));
    };
    listen(window, "scroll", () => this.place("follow"), true);
    listen(window, "resize", () => this.place("side"));
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => this.place("size"));
      ro.observe(this.panel);
      this.detachers.push(() => ro.disconnect());
    }
    const openedAt = performance.now();
    const outside = (e) => {
      const path = e.composedPath();
      if (e.timeStamp < openedAt || path.includes(this.panel) || path.includes(anchor)) return;
      this.close("outside");
    };
    listen(document, "mousedown", outside, true);
    let watching = false;
    const watchFocus = () => {
      if (!watching) listen(document, "focusin", outside, true);
      watching = true;
    };
    const timer = setTimeout(watchFocus, 0);
    this.detachers.push(() => clearTimeout(timer));
    listen(document, "keydown", (e) => {
      watchFocus();
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        this.close("escape");
      } else if (e.key === "Tab" && this.leavesPanel(e)) {
        this.close("tab");
      }
    }, true);
    this.focusBack = opener && anchor.contains(opener) ? opener : anchor.matches(TAB_STOPS) ? anchor : (_b = anchor.querySelector("input")) != null ? _b : anchor.querySelector(TAB_STOPS);
    if (this.opt.autoFocus) this.focus();
    (_d = (_c = this.opt).onOpen) == null ? void 0 : _d.call(_c);
    return this;
  }
  /** Move keyboard focus into the calendar grid. */
  focus() {
    var _a;
    (_a = this.views[0]) == null ? void 0 : _a.focus();
  }
  /** Move focus into the calendar grid and act on `key` there. */
  pressKey(key, shiftKey = false) {
    var _a;
    (_a = this.views[0]) == null ? void 0 : _a.pressKey(key, shiftKey);
  }
  /** Add the panel to the page. Around a modal dialog, <body> is inert (or behind
   * a focus trap), so the panel goes INSIDE the dialog — as a popover, which
   * keeps the dialog's own overflow / transforms from clipping it. */
  attachPopup(anchor) {
    var _a;
    const popover = typeof this.panel.showPopover === "function";
    const modal = anchor.closest(popover ? 'dialog[open], [aria-modal="true"]' : "dialog[open]");
    const given = this.own.appendTo;
    const place = typeof given === "string" ? document.querySelector(given) : given;
    const parent = (_a = place != null ? place : modal) != null ? _a : document.body;
    this.applyZIndex();
    parent.appendChild(this.panel);
    if (parent !== document.body && popover && (modal || this.zIndex === null)) {
      this.panel.setAttribute("popover", "manual");
      this.panel.showPopover();
    }
  }
  get zIndex() {
    var _a;
    return (_a = this.own.zIndex) != null ? _a : getGlobalConfig().zIndex;
  }
  applyZIndex() {
    this.panel.style.setProperty("--hdp-z-index", this.zIndex === null ? "" : String(this.zIndex));
  }
  /** Whether this Tab press moves past the panel's first / last control. */
  leavesPanel(e) {
    const active = document.activeElement;
    if (!this.panel.contains(active)) return false;
    const stops = [...this.panel.querySelectorAll(TAB_STOPS)].filter(
      (el2) => el2.tabIndex >= 0 && !el2.disabled && el2.getClientRects().length > 0
    );
    return active === (e.shiftKey ? stops[0] : stops[stops.length - 1]);
  }
  /** Close the popup (a no-op when it isn't open). */
  close(reason = "api") {
    if (!this.isOpen) return;
    const { singleDayRange, disabled, readonly } = this.opt;
    if (singleDayRange && reason !== "escape" && !disabled && !readonly) {
      this.completeRange();
      if (!this.isOpen) return;
    }
    this.load(this.known);
    const hadFocus = this.panel.contains(document.activeElement);
    this.teardown();
    this.panel.remove();
    if (hadFocus && reason !== "outside" && reason !== "api") this.returnFocus();
    if (this.opt.onClose) this.opt.onClose(reason);
  }
  returnFocus() {
    const el2 = this.focusBack;
    if (!el2 || !el2.isConnected) return;
    const touch = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
    if (touch && el2.tagName === "INPUT" && el2.inputMode !== "none") return;
    returningFocusTo = this.host;
    el2.focus({ preventScroll: true });
    returningFocusTo = null;
  }
  /** Remove everything (inline or popup). */
  destroy() {
    this.teardown();
    if (this.panel) this.panel.remove();
  }
  teardown() {
    var _a;
    this.isOpen = false;
    if (this.host && openOn.get(this.host) === this) openOn.delete(this.host);
    if (this.previewClearTimer !== null) {
      clearTimeout(this.previewClearTimer);
      this.previewClearTimer = null;
    }
    this.detachers.forEach((d) => d());
    this.detachers = [];
    (_a = this.stopLangWatch) == null ? void 0 : _a.call(this);
    this.stopLangWatch = null;
    this.views.forEach((v) => v.destroy());
    this.views = [];
    this.timeRefreshers = [];
    removeTip();
  }
  // ===== Language & theme =====
  /** Re-resolve language-dependent options. Returns whether the language changed. */
  applyLang() {
    const lang = resolveLang(this.langOption, this.host);
    if (lang === this.lang) return false;
    this.lang = lang;
    this.opt.labels = resolveLabels(lang, this.own.labels);
    this.opt.locale = resolveLocale(lang, this.own.locale);
    return true;
  }
  watchLang() {
    if (this.langOption !== "auto" || this.stopLangWatch || !this.host) return;
    this.stopLangWatch = watchPageLang(() => this.syncLang());
  }
  syncLang() {
    if (!this.applyLang() || !this.panel) return;
    this.applyDir();
    this.renderPanel();
  }
  applyDir() {
    const ltr = this.lang === "en";
    this.panel.dir = ltr ? "ltr" : "rtl";
    this.panel.classList.toggle("hdp-ltr", ltr);
  }
  /** Switch the UI language at runtime ('he' | 'en' | 'auto'); flips RTL/LTR and
   * labels. Labels given to this picker are kept. */
  setLang(lang) {
    var _a;
    this.langOption = lang;
    if (lang !== "auto") {
      (_a = this.stopLangWatch) == null ? void 0 : _a.call(this);
      this.stopLangWatch = null;
    }
    this.syncLang();
    this.watchLang();
  }
  /** Switch the color theme at runtime ('light' | 'dark' | 'auto'). */
  setTheme(theme) {
    if (theme === this.opt.theme) return;
    this.opt.theme = theme;
    if (this.panel) {
      this.panel.classList.toggle("hdp-dark", theme === "dark");
      this.panel.classList.toggle("hdp-theme-auto", theme === "auto");
      this.refreshContrast();
    }
  }
  /** Enable / disable the picker at runtime. Disabling closes an open popup. */
  setDisabled(disabled) {
    this.opt.disabled = disabled;
    if (disabled) this.close();
    if (this.panel) this.applyDisabled();
  }
  applyDisabled() {
    this.panel.classList.toggle("hdp-disabled", this.opt.disabled);
    this.panel.toggleAttribute("inert", this.opt.disabled);
  }
  /** Make the picker read-only (or not) at runtime. Closes an open popup. */
  setReadonly(readonly) {
    if (readonly === this.opt.readonly) return;
    this.opt.readonly = readonly;
    if (readonly) this.close();
    if (!this.panel) return;
    this.panel.classList.toggle("hdp-readonly", readonly);
    this.renderPanel();
  }
  /**
   * Change some options in place: `presets`, `disabledDates`, `isDateDisabled`,
   * `appendTo`, `zIndex`, `disabled` and `readonly`. An open popup stays open, on
   * the month it shows.
   */
  update(options) {
    var _a;
    if ("disabled" in options && !!options.disabled !== this.opt.disabled) this.setDisabled(!!options.disabled);
    if ("readonly" in options) this.setReadonly(!!options.readonly);
    Object.assign(this.own, options);
    this.opt.presets = (_a = this.own.presets) != null ? _a : false;
    if (!this.panel) return;
    if (!this.opt.inline) this.applyZIndex();
    const { disabledDates, isDateDisabled } = this.own;
    const datesKey = JSON.stringify(disabledDates);
    if (datesKey !== this.datesKey || isDateDisabled !== this.shownRule) {
      this.datesKey = datesKey;
      this.shownRule = isDateDisabled;
      this.views.forEach((v) => v.update({ disabledDates, isDateDisabled }));
    }
    this.refreshPresets();
    this.refreshActions();
  }
  getValue() {
    return this.result();
  }
  /**
   * Programmatically set the picker's value while it stays open, WITHOUT
   * reopening or stealing focus (so it can mirror an external input the user is
   * typing into). Accepts an ISO date/datetime or a Date, a {start,end} range, or
   * null to clear. Does not emit `onSelect`. Setting the value it already has
   * changes nothing — the visible month stays put, and so does a range that is
   * only half picked.
   */
  setValue(value) {
    const next = this.parseValue(value);
    const clears = !next[0] && !next[2] && !same(this.snapshot(), next);
    if (same(this.known, next) && !clears) return;
    this.known = next;
    this.reported = null;
    this.load(next);
    this.showValue();
  }
  /** Show the current value in the calendars and time controls. */
  showValue() {
    var _a, _b;
    (_a = this.views[0]) == null ? void 0 : _a.setValue(this.startISO || null);
    if (this.opt.mode === "range") {
      (_b = this.views[1]) == null ? void 0 : _b.setValue(this.endISO || null);
      this.refreshRange();
    }
    this.timeRefreshers.forEach((refresh) => refresh());
  }
  // ===== Build =====
  buildPanel() {
    this.panel = document.createElement("div");
    this.panel.className = "hdp" + (this.opt.inline ? " hdp-inline" : " hdp-popup") + " hdp-size-" + this.opt.size + (this.opt.compact ? " hdp-compact" : "") + (this.opt.rounded ? " hdp-rounded" : "") + (this.opt.headerBorder ? "" : " hdp-head-plain") + (this.opt.theme === "dark" ? " hdp-dark" : "") + (this.opt.theme === "auto" ? " hdp-theme-auto" : "");
    this.panel.id = `hdp-panel-${++popupCount}`;
    if (!this.opt.inline) this.panel.setAttribute("role", "dialog");
    this.applyDir();
    this.applyDisabled();
    this.panel.classList.toggle("hdp-readonly", this.opt.readonly);
    ["click", "mousedown", "keydown", "input", "change"].forEach(
      (type) => this.panel.addEventListener(type, (e) => {
        if (!this.opt.disabled) return;
        e.stopImmediatePropagation();
        if (e.key !== "Tab") e.preventDefault();
      }, true)
    );
    if (this.opt.primaryColor) {
      this.panel.style.setProperty("--hdp-primary", this.opt.primaryColor);
      this.panel.style.setProperty(
        "--hdp-primary-soft",
        `color-mix(in srgb, ${this.opt.primaryColor} 14%, transparent)`
      );
    }
    this.renderPanel();
  }
  renderPanel() {
    this.panel.innerHTML = "";
    if (!this.opt.inline) this.panel.setAttribute("aria-label", this.opt.labels.popupTitle);
    this.views.forEach((v) => v.destroy());
    this.views = [];
    this.timeRefreshers = [];
    const tabs = document.createElement("div");
    tabs.className = "hdp-tabs";
    const order = this.opt.calendar === "hebrew" ? ["hebrew", "gregorian"] : ["gregorian", "hebrew"];
    order.forEach((t) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hdp-tab" + (this.type === t ? " is-active" : "");
      b.textContent = t === "gregorian" ? this.opt.labels.gregorianTab : this.opt.labels.hebrewTab;
      b.onclick = (e) => {
        e.stopPropagation();
        this.type = t;
        this.renderPanel();
      };
      tabs.appendChild(b);
    });
    this.panel.appendChild(tabs);
    const body = document.createElement("div");
    body.className = "hdp-body" + (this.opt.mode === "range" ? " hdp-range" : "");
    this.panel.appendChild(body);
    this.presetsEl = null;
    if (this.opt.mode === "range") {
      body.appendChild(this.buildRangeColumn("start"));
      body.appendChild(this.buildRangeColumn("end"));
      this.refreshPresets();
    } else {
      const col = document.createElement("div");
      col.className = "hdp-col";
      const grid = document.createElement("div");
      col.appendChild(grid);
      this.views.push(this.makeView(grid, (iso) => {
        this.startISO = iso;
        this.emit();
        if (!this.opt.time && this.opt.closeOnSelect) this.close("select");
      }, {
        value: this.startISO || null,
        // Arrow keys move the selection; it is committed by Enter or OK.
        onChange: (iso) => {
          this.startISO = iso;
        },
        // Double-clicking a day always picks it and closes — even when
        // closeOnSelect is false or a time picker is shown.
        onDblPick: (iso) => this.onSingleDbl(iso)
      }));
      if (this.opt.time) {
        this.addTimeControl(col, () => this.startTime, (t) => {
          this.startTime = t;
          this.emitTime();
        });
      }
      body.appendChild(col);
    }
    this.panel.appendChild(this.buildActions());
    this.refreshActions();
  }
  // ===== Quick-range presets (range mode) =====
  /** Resolve the preset list (custom array or the built-ins) to static ranges,
   * evaluated against the ACTIVE calendar tab. */
  resolvedPresets() {
    const list = Array.isArray(this.opt.presets) ? this.opt.presets : builtinPresets(this.opt.labels);
    const { min, max } = this.opt;
    const lo = splitDateTime(min).date;
    const hi = splitDateTime(max).date;
    return list.map((p) => {
      let { start, end } = typeof p.range === "function" ? p.range(this.type) : p.range;
      let disabled = isOutOfRange(start, end, min, max);
      if (!disabled) {
        if (lo && compareISO(start, lo) < 0) start = lo;
        if (hi && compareISO(end, hi) > 0) end = hi;
        const free = this.cutBlockedEnds(start, end);
        if (free) [start, end] = free;
        else disabled = true;
      }
      return { label: p.label, start, end, disabled: disabled || this.opt.readonly };
    });
  }
  /** Move the ends of a range inward past blocked days; null when all are blocked. */
  cutBlockedEnds(start, end) {
    if (this.opt.precision !== "day" || !(this.own.disabledDates || this.own.isDateDisabled)) return [start, end];
    const free = (iso) => this.canPick(iso);
    while (compareISO(start, end) <= 0 && !free(start)) start = toISO(shiftDays(parseISO(start), 1));
    while (compareISO(start, end) <= 0 && !free(end)) end = toISO(shiftDays(parseISO(end), -1));
    return compareISO(start, end) <= 0 ? [start, end] : null;
  }
  canPick(iso) {
    const { min, max, precision } = this.opt;
    const { disabledDates, isDateDisabled } = this.own;
    return isPickable(iso, { type: this.type, precision, min, max, disabledDates, isDateDisabled });
  }
  /** Show the presets sidebar as the options (and today's date) have it now. An
   * unchanged list is left alone, so a hover or focus in it survives. */
  refreshPresets() {
    var _a;
    if (this.opt.mode !== "range") return;
    const list = this.opt.presets ? this.resolvedPresets() : null;
    const key = JSON.stringify(list);
    if (this.presetsEl && key === this.presetsKey) return;
    this.presetsKey = key;
    (_a = this.presetsEl) == null ? void 0 : _a.remove();
    this.presetsEl = null;
    if (!list) return;
    this.presetsEl = this.buildPresets(list);
    this.panel.querySelector(".hdp-body").prepend(this.presetsEl);
    this.updatePresetActive();
  }
  buildPresets(presets) {
    const wrap = ce2("div", "hdp-presets");
    const list = wrap.appendChild(ce2("div", "hdp-presets-list"));
    presets.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hdp-preset";
      b.textContent = p.label;
      b.dataset.start = p.start;
      b.dataset.end = p.end;
      b.disabled = p.disabled;
      if (this.opt.showTooltips) b.title = this.rangeText(p.start, p.end);
      b.onclick = (e) => {
        e.stopPropagation();
        this.applyPreset(p.start, p.end);
      };
      list.appendChild(b);
    });
    const custom = document.createElement("button");
    custom.type = "button";
    custom.className = "hdp-preset hdp-preset-custom";
    custom.textContent = this.opt.labels.presetCustom;
    custom.onclick = (e) => {
      var _a;
      e.stopPropagation();
      (_a = this.views[0]) == null ? void 0 : _a.focus();
    };
    list.appendChild(custom);
    return wrap;
  }
  applyPreset(start, end) {
    this.startISO = start;
    this.endISO = end;
    this.showValue();
    this.emit();
    if (!this.opt.time && this.opt.closeOnSelect) this.close("select");
  }
  /** Highlight the preset matching the committed range (or "custom" when none). */
  updatePresetActive() {
    var _a;
    if (!this.presetsEl) return;
    const complete = !!this.startISO && !!this.endISO;
    const [a, b] = complete ? this.sortedRange() : ["", ""];
    let matched = false;
    this.presetsEl.querySelectorAll(".hdp-preset").forEach((item) => {
      if (item.classList.contains("hdp-preset-custom")) return;
      const on = complete && item.dataset.start === a && item.dataset.end === b;
      item.classList.toggle("is-active", on);
      if (on) matched = true;
    });
    (_a = this.presetsEl.querySelector(".hdp-preset-custom")) == null ? void 0 : _a.classList.toggle("is-active", complete && !matched);
  }
  buildRangeColumn(which) {
    const col = document.createElement("div");
    col.className = "hdp-col";
    const track = () => {
      this.lastFocusedCol = which;
    };
    col.addEventListener("mousedown", track, true);
    col.addEventListener("focusin", track);
    const label = document.createElement("div");
    label.className = "hdp-col-label";
    label.textContent = which === "start" ? this.opt.labels.rangeStart : this.opt.labels.rangeEnd;
    col.appendChild(label);
    const grid = document.createElement("div");
    col.appendChild(grid);
    const [lo, hi] = this.rangeForDisplay();
    this.views.push(
      this.makeView(grid, (iso) => this.onRangeClick(iso, which), {
        value: (which === "start" ? this.startISO : this.endISO) || null,
        openOn: which === "start" ? null : this.nextMonthISO(this.startISO),
        rangeStart: lo,
        rangeEnd: hi,
        onDblPick: (iso) => this.onRangeDbl(iso),
        markSelected: false,
        // Mirror the hover preview across BOTH calendars (not just the one the
        // pointer is over): hovering a day in either grid highlights the whole
        // prospective range in both.
        onHover: (iso) => this.previewAll(iso),
        onHoverEnd: () => this.scheduleClearPreview()
      })
    );
    if (this.opt.time) {
      const getT = which === "start" ? () => this.startTime : () => this.endTime;
      const setT = which === "start" ? (t) => {
        this.startTime = t;
        this.emitTime();
      } : (t) => {
        this.endTime = t;
        this.emitTime();
      };
      this.addTimeControl(col, getT, setT);
    }
    return col;
  }
  // Range selection has two phases:
  //  1) BEFORE a full range exists — a click *sequence*: the first click sets
  //     the start, the second sets the end. This works within a single calendar
  //     (click day A then day B in the same grid) or across both.
  //  2) AFTER a full range exists, by `rangeBehavior`:
  //     'adjust'  — *column-aware*: a click in the start calendar moves the START
  //                 (keeping the end), a click in the end calendar moves the END.
  //                 So clicking inside an existing range shrinks it from that side
  //                 instead of wiping it.
  //     'restart' — the click is the first one of a new range.
  // Endpoints are normalised so start ≤ end.
  onRangeClick(iso, which) {
    var _a, _b;
    const complete = !!this.startISO && !!this.endISO;
    if (complete && this.opt.rangeBehavior === "restart") {
      this.startISO = iso;
      this.endISO = "";
    } else if (complete ? which === "start" : !this.startISO) {
      this.startISO = iso;
    } else {
      this.endISO = iso;
    }
    if (this.startISO && this.endISO && compareISO(this.startISO, this.endISO) > 0) {
      const t = this.startISO;
      this.startISO = this.endISO;
      this.endISO = t;
    }
    this.refreshRange();
    if (this.isHalf) (_b = (_a = this.opt).onRangeStart) == null ? void 0 : _b.call(_a, this.combine(this.startISO, this.startTime));
    this.emit();
    if (!this.isHalf && !this.opt.time && this.opt.closeOnSelect) this.close("select");
  }
  onRangeDbl(iso) {
    this.startISO = iso;
    this.endISO = iso;
    this.refreshRange();
    this.confirm();
  }
  // Single mode: double-clicking a day picks it and closes the popup, even when
  // closeOnSelect is false or a time picker is shown.
  onSingleDbl(iso) {
    this.startISO = iso;
    this.confirm();
  }
  // For highlighting: when only one endpoint is chosen, that endpoint is the
  // range start and the end is null (so the views know we're mid-pick and can
  // show the hover preview). When both are set, return them sorted.
  rangeForDisplay() {
    if (this.startISO && this.endISO) {
      const [a, b] = this.sortedRange();
      return [a, b];
    }
    return [this.startISO || this.endISO || null, null];
  }
  refreshRange() {
    const [lo, hi] = this.rangeForDisplay();
    this.views.forEach((v) => v.setRange(lo, hi));
    this.refreshActions();
    this.updatePresetActive();
  }
  // Show the prospective range (start → hovered) on BOTH calendars while the
  // pointer is over either grid (mid-pick: a start is chosen, no end yet).
  previewAll(iso) {
    if (this.previewClearTimer !== null) {
      clearTimeout(this.previewClearTimer);
      this.previewClearTimer = null;
    }
    const bothSet = !!this.startISO && !!this.endISO;
    const anchor = this.startISO || this.endISO;
    if (anchor && !bothSet) {
      this.views.forEach((v) => v.previewFrom(anchor, iso));
    }
  }
  // Defer the clear so moving the pointer from one calendar to the other (which
  // fires mouseleave then mouseenter) doesn't flash the highlight off.
  scheduleClearPreview() {
    if (this.previewClearTimer !== null) clearTimeout(this.previewClearTimer);
    this.previewClearTimer = setTimeout(() => {
      this.views.forEach((v) => v.clearPreviewPublic());
      this.previewClearTimer = null;
    }, 60);
  }
  makeView(host, onPick, viewOpts) {
    return new CalendarView(host, {
      type: this.type,
      precision: this.opt.precision,
      labels: this.opt.labels,
      locale: this.opt.locale,
      highlightShabbat: this.opt.highlightShabbat,
      highlightHolidays: this.opt.highlightHolidays,
      showParasha: this.opt.showParasha,
      showTooltips: this.opt.showTooltips,
      outsideDays: this.opt.outsideDays,
      diaspora: this.opt.diaspora,
      min: this.opt.min,
      max: this.opt.max,
      disabledDates: this.own.disabledDates,
      isDateDisabled: this.own.isDateDisabled,
      readonly: this.opt.readonly,
      onPick,
      ...viewOpts
    });
  }
  timeStyleNorm() {
    switch (this.opt.timeStyle) {
      case "native":
        return "native";
      case "stepper":
        return "stepper";
      case "clock":
      case "mobile":
        return "clock";
      default:
        return "dropdown";
    }
  }
  /** Append a time control that can be rebuilt when the value changes from outside. */
  addTimeControl(col, get, set) {
    const build = () => {
      const el2 = this.buildTimeControl(get, set);
      el2.toggleAttribute("inert", this.opt.readonly);
      return el2;
    };
    let node = build();
    col.appendChild(node);
    this.timeRefreshers.push(() => {
      const fresh = build();
      node.replaceWith(fresh);
      node = fresh;
    });
  }
  // Time picker control (per column). Styles: native | dropdown | stepper | clock.
  buildTimeControl(get, set) {
    const is12 = this.opt.timeFormat === "12";
    const withSec = this.opt.seconds;
    const style = this.timeStyleNorm();
    if (style === "clock") return buildClockTime({ is12, seconds: withSec, get, set });
    if (style === "native") return buildNativeTime(get, set, withSec);
    const wrap = ce2("div", "hdp-time hdp-time-" + style);
    const parse = () => {
      const p = (get() || "").split(":").map((n) => parseInt(n, 10));
      return [isNaN(p[0]) ? 0 : p[0], isNaN(p[1]) ? 0 : p[1], isNaN(p[2]) ? 0 : p[2]];
    };
    const p22 = (n) => String(n).padStart(2, "0");
    const store = (h, m, s) => {
      const H = (h % 24 + 24) % 24;
      const M = (m % 60 + 60) % 60;
      const S = (s % 60 + 60) % 60;
      set(withSec ? `${p22(H)}:${p22(M)}:${p22(S)}` : `${p22(H)}:${p22(M)}`);
      render();
    };
    const colonNode = () => {
      const c = ce2("span", "hdp-time-colon");
      c.textContent = ":";
      return c;
    };
    const render = () => {
      wrap.innerHTML = "";
      const [hh, mm, ss] = parse();
      const dispHour = is12 ? (hh + 11) % 12 + 1 : hh;
      const ampm = hh < 12 ? "AM" : "PM";
      if (style === "stepper") {
        wrap.appendChild(stepper(
          dispHour,
          (delta) => store(hh + delta, mm, ss),
          (v) => store(is12 ? to24(v, ampm) : v, mm, ss),
          is12 ? 1 : 0,
          is12 ? 12 : 23
        ));
        wrap.appendChild(colonNode());
        wrap.appendChild(stepper(mm, (delta) => store(hh, mm + delta, ss), (v) => store(hh, v, ss), 0, 59));
        if (withSec) {
          wrap.appendChild(colonNode());
          wrap.appendChild(stepper(ss, (delta) => store(hh, mm, ss + delta), (v) => store(hh, mm, v), 0, 59));
        }
        if (is12) {
          const t = ce2("button", "hdp-time-ampm");
          t.type = "button";
          t.textContent = ampm;
          t.onclick = (e) => {
            e.stopPropagation();
            store((hh + 12) % 24, mm, ss);
          };
          wrap.appendChild(t);
        }
      } else {
        const hourSel = sel(
          range(is12 ? 1 : 0, is12 ? 12 : 23).map((v) => [String(v).padStart(2, "0"), v]),
          dispHour,
          (v) => store(is12 ? to24(Number(v), ampm) : Number(v), mm, ss)
        );
        const minSel = sel(
          range(0, 59).map((v) => [String(v).padStart(2, "0"), v]),
          mm,
          (v) => store(hh, Number(v), ss)
        );
        wrap.appendChild(hourSel);
        wrap.appendChild(colonNode());
        wrap.appendChild(minSel);
        if (withSec) {
          wrap.appendChild(colonNode());
          wrap.appendChild(sel(
            range(0, 59).map((v) => [String(v).padStart(2, "0"), v]),
            ss,
            (v) => store(hh, mm, Number(v))
          ));
        }
        if (is12) {
          wrap.appendChild(sel([["AM", "AM"], ["PM", "PM"]], ampm, (v) => {
            store(to24(dispHour, String(v)), mm, ss);
          }));
        }
      }
    };
    render();
    return wrap;
  }
  buildActions() {
    const actions = document.createElement("div");
    actions.className = "hdp-actions";
    const L = this.opt.labels;
    const clear = btn("hdp-btn hdp-btn-ghost", L.clear, () => {
      var _a, _b;
      const had = this.known[0] || this.known[2];
      this.load(this.parseValue(null));
      this.showValue();
      if (had) {
        this.emit();
        (_b = (_a = this.opt).onClear) == null ? void 0 : _b.call(_a);
      }
      this.close("select");
    });
    const today = btn("hdp-btn hdp-btn-ghost", L.today, () => {
      var _a, _b;
      const iso = snapToPrecision(toISO(/* @__PURE__ */ new Date()), this.opt.precision, this.type);
      if (this.opt.mode === "range") {
        const complete = !!this.startISO && !!this.endISO;
        const which = !complete ? this.startISO ? "end" : "start" : this.opt.rangeBehavior === "restart" ? "start" : this.lastFocusedCol;
        const viewIdx = which === "start" ? 0 : this.views.length - 1;
        (_a = this.views[viewIdx]) == null ? void 0 : _a.setValue(iso);
        this.onRangeClick(iso, which);
      } else {
        this.startISO = iso;
        (_b = this.views[0]) == null ? void 0 : _b.setValue(iso);
        this.emit();
      }
    });
    const ok = btn("hdp-btn hdp-btn-primary", L.confirm, () => this.confirm());
    if (this.opt.showTooltips) ok.title = `${L.confirm} (Enter)`;
    clear.disabled = this.opt.readonly;
    this.okButton = ok;
    this.todayButton = today;
    actions.appendChild(clear);
    actions.appendChild(today);
    const spacer = document.createElement("div");
    spacer.style.flex = "1";
    actions.appendChild(spacer);
    if (this.opt.mode === "range") {
      const hint = document.createElement("div");
      hint.className = "hdp-range-hint";
      actions.appendChild(hint);
    }
    actions.appendChild(ok);
    return actions;
  }
  /** What the action bar shows for the current value and options. */
  refreshActions() {
    const { readonly, emitPartial, singleDayRange } = this.opt;
    if (this.todayButton) this.todayButton.disabled = readonly || !this.canPick(toISO(/* @__PURE__ */ new Date()));
    if (this.okButton) this.okButton.disabled = readonly || this.isHalf && !emitPartial && !singleDayRange;
    const hint = this.panel.querySelector(".hdp-range-hint");
    if (!hint) return;
    if (this.isHalf) hint.textContent = this.rangeText(this.startISO || this.endISO, "\u2026");
    else hint.textContent = this.startISO ? this.rangeText(...this.sortedRange()) : "";
  }
  /** "start → end", with the arrow pointing along the reading direction. */
  rangeText(a, b) {
    return `${a} ${this.lang === "en" ? "\u2192" : "\u2190"} ${b}`;
  }
  sortedRange() {
    if (compareISO(this.startISO, this.endISO) <= 0) return [this.startISO, this.endISO];
    return [this.endISO, this.startISO];
  }
  combine(date, time) {
    if (!date) return "";
    return this.opt.time ? `${date}T${time}` : date;
  }
  result() {
    if (this.opt.mode === "range") {
      let aDT = this.combine(this.startISO, this.startTime);
      let bDT = this.combine(this.endISO, this.endTime);
      if (aDT && bDT && compareISO(aDT, bDT) > 0) {
        const t = aDT;
        aDT = bDT;
        bDT = t;
      }
      return { start: aDT, end: bDT, type: this.type };
    }
    return { iso: this.combine(this.startISO, this.startTime), type: this.type };
  }
  /** Report the value. Half a range is reported only with `emitPartial`. */
  emit() {
    var _a, _b;
    if (this.isHalf && !this.opt.emitPartial) return;
    this.known = this.reported = this.snapshot();
    (_b = (_a = this.opt).onSelect) == null ? void 0 : _b.call(_a, this.result());
  }
  /** A time was chosen; without a date there is nothing to report yet. */
  emitTime() {
    if (this.startISO || this.endISO) this.emit();
  }
  /** `singleDayRange`: take the only day picked as both ends. */
  completeRange() {
    if (!this.isHalf) return;
    this.startISO = this.endISO = this.startISO || this.endISO;
    this.refreshRange();
    this.emit();
  }
  /** OK / double-click: report the value, unless that was just done, and close. */
  confirm() {
    if (this.opt.singleDayRange) this.completeRange();
    if (!same(this.reported, this.snapshot())) this.emit();
    this.close("select");
  }
  /** What the end calendar opens on: the month after `base` in the active calendar. */
  nextMonthISO(base) {
    var _a;
    const [, last] = unitSpan((_a = parseISO(base)) != null ? _a : /* @__PURE__ */ new Date(), "month", this.type);
    return toISO(shiftDays(parseISO(last), 1));
  }
  // ===== Popup positioning =====
  // The panel is fixed-positioned and re-placed on every scroll/resize, tracking
  // the anchor's LIVE rect. Because `top` is derived from the anchor each time
  // (and NOT clamped to the viewport), the panel scrolls WITH the anchor and
  // leaves the screen gradually as the anchor does — instead of staying pinned
  // to the viewport edge in the user's face.
  //
  // `what`: 'side'   — opening / viewport resize: pick above or below, then size;
  //         'size'   — the panel's content changed: keep the side;
  //         'follow' — the page scrolled: just track the anchor.
  place(what) {
    const anchor = this.host;
    if (!anchor || !this.isOpen) return;
    const style = this.panel.style;
    const r = anchor.getBoundingClientRect();
    const vh = window.innerHeight;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    if (what !== "follow") {
      style.maxHeight = "";
      const full = this.panel.offsetHeight;
      const below = vh - r.bottom - GAP - EDGE;
      const above = r.top - GAP - EDGE;
      if (what === "side") {
        const wanted = this.opt.keepAnchorVisible ? Math.min(full, 200) : full;
        this.placeAbove = below < wanted && above > below;
      }
      const room = this.placeAbove ? above : below;
      this.overlap = 0;
      if (full > room && (full > vh - 2 * EDGE || full - room > this.pageScrollRoom())) {
        const height2 = Math.min(full, Math.max(room, Math.min(MIN_POPUP_H, vh - 2 * EDGE)));
        style.maxHeight = height2 + "px";
        this.overlap = height2 - room;
      }
    }
    const height = this.panel.offsetHeight;
    const top = this.placeAbove ? r.top - GAP - height + this.overlap : r.bottom + GAP - this.overlap;
    const width = this.panel.offsetWidth;
    const rtl = getComputedStyle(anchor).direction === "rtl";
    const left = Math.max(EDGE, Math.min(rtl ? r.right - width : r.left, vw - width - EDGE));
    style.position = "fixed";
    style.top = top + "px";
    style.left = left + "px";
  }
  /** How far the page can still scroll to reveal a panel that sticks out. */
  pageScrollRoom() {
    const doc = document.documentElement;
    const locked = [doc, document.body].some((el2) => getComputedStyle(el2).overflowY === "hidden");
    if (locked || this.placeAbove || this.panel.parentElement !== document.body) return 0;
    return doc.scrollHeight - window.innerHeight - window.scrollY;
  }
};
function startOfToday() {
  const n = /* @__PURE__ */ new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function shiftDays(d, n) {
  const out = new Date(d);
  out.setDate(out.getDate() + n);
  return out;
}
function hebSameDayLastYear() {
  const t = startOfToday();
  const p = gregToHebParts(t);
  if (p.year - 1 < 1) return t;
  const m = sameHebMonthInYear(p.year - 1, p.month);
  return hebToGreg(p.year - 1, m.num, p.day) || t;
}
function hebThisMonthSpan() {
  const p = gregToHebParts(startOfToday());
  const m = sameHebMonthInYear(p.year, p.month);
  const first = hebToGreg(p.year, m.num, 1) || startOfToday();
  return { start: toISO(first), end: toISO(shiftDays(first, m.days - 1)) };
}
function gregThisMonthSpan() {
  const t = startOfToday();
  return {
    start: toISO(new Date(t.getFullYear(), t.getMonth(), 1)),
    end: toISO(new Date(t.getFullYear(), t.getMonth() + 1, 0))
  };
}
function gregSameDayLastYear() {
  const t = startOfToday();
  const y = t.getFullYear() - 1;
  const lastD = new Date(y, t.getMonth() + 1, 0).getDate();
  return new Date(y, t.getMonth(), Math.min(t.getDate(), lastD));
}
function hebLastMonthSpan() {
  const p = gregToHebParts(startOfToday());
  let year = p.year;
  let months = getMonthsForYear(year);
  let idx = months.findIndex((m2) => m2.num === p.month);
  if (idx < 0) idx = 0;
  idx -= 1;
  if (idx < 0) {
    year -= 1;
    months = getMonthsForYear(year);
    idx = months.length - 1;
  }
  const m = months[idx];
  return { start: toISO(m.firstGreg), end: toISO(shiftDays(m.firstGreg, m.days - 1)) };
}
function hebLastYearSpan() {
  const year = gregToHebParts(startOfToday()).year - 1;
  const months = getMonthsForYear(year);
  const last = months[months.length - 1];
  return {
    start: toISO(months[0].firstGreg),
    end: toISO(shiftDays(last.firstGreg, last.days - 1))
  };
}
function gregLastMonthSpan() {
  const t = startOfToday();
  return {
    start: toISO(new Date(t.getFullYear(), t.getMonth() - 1, 1)),
    end: toISO(new Date(t.getFullYear(), t.getMonth(), 0))
  };
}
function gregLastYearSpan() {
  const y = startOfToday().getFullYear() - 1;
  return { start: toISO(new Date(y, 0, 1)), end: toISO(new Date(y, 11, 31)) };
}
function builtinPresets(L) {
  const rolling = (start) => ({
    start: toISO(start),
    end: toISO(startOfToday())
  });
  return [
    { label: L.presetToday, range: () => {
      const t = toISO(startOfToday());
      return { start: t, end: t };
    } },
    { label: L.presetYesterday, range: () => {
      const y = toISO(shiftDays(startOfToday(), -1));
      return { start: y, end: y };
    } },
    { label: L.presetLast7Days, range: () => rolling(shiftDays(startOfToday(), -6)) },
    { label: L.presetLast30Days, range: () => rolling(shiftDays(startOfToday(), -29)) },
    { label: L.presetThisMonth, range: (cal) => cal === "hebrew" ? hebThisMonthSpan() : gregThisMonthSpan() },
    { label: L.presetLastMonth, range: (cal) => cal === "hebrew" ? hebLastMonthSpan() : gregLastMonthSpan() },
    { label: L.presetThisYear, range: (cal) => rolling(cal === "hebrew" ? hebSameDayLastYear() : gregSameDayLastYear()) },
    { label: L.presetLastYear, range: (cal) => cal === "hebrew" ? hebLastYearSpan() : gregLastYearSpan() }
  ];
}
function ce2(tag, cls) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  return e;
}
function range(a, b) {
  const out = [];
  for (let i = a; i <= b; i++) out.push(i);
  return out;
}
function to24(displayHour, ampm) {
  const base = displayHour % 12;
  return ampm === "PM" ? base + 12 : base;
}
function sel(options, value, onChange) {
  const s = document.createElement("select");
  s.className = "hdp-time-sel";
  options.forEach(([label, val]) => {
    const o = document.createElement("option");
    o.value = String(val);
    o.textContent = label;
    if (val === value) o.selected = true;
    s.appendChild(o);
  });
  s.onchange = (e) => {
    e.stopPropagation();
    const raw = e.target.value;
    const num = Number(raw);
    onChange(isNaN(num) || raw === "AM" || raw === "PM" ? raw : num);
  };
  s.onclick = (e) => e.stopPropagation();
  return s;
}
function stepper(value, step, setVal, min, max) {
  const col = ce2("div", "hdp-time-spin");
  const up = ce2("button", "hdp-time-step");
  up.type = "button";
  up.textContent = "\u25B2";
  up.onclick = (e) => {
    e.stopPropagation();
    step(1);
  };
  const val = ce2("input", "hdp-time-val");
  val.type = "text";
  val.inputMode = "numeric";
  val.value = String(value).padStart(2, "0");
  val.onclick = (e) => e.stopPropagation();
  val.onchange = (e) => {
    e.stopPropagation();
    let n = parseInt(e.target.value, 10);
    if (isNaN(n)) n = min;
    n = Math.max(min, Math.min(max, n));
    setVal(n);
  };
  const down = ce2("button", "hdp-time-step");
  down.type = "button";
  down.textContent = "\u25BC";
  down.onclick = (e) => {
    e.stopPropagation();
    step(-1);
  };
  col.appendChild(up);
  col.appendChild(val);
  col.appendChild(down);
  return col;
}
function buildNativeTime(get, set, withSec = false) {
  const wrap = ce2("div", "hdp-time hdp-time-native");
  const inp = ce2("input", "hdp-time-input");
  inp.type = "time";
  inp.step = withSec ? "1" : "60";
  const [h, m, s] = (get() || "00:00").split(":");
  const p = (x) => (x || "00").padStart(2, "0");
  inp.value = withSec ? `${p(h)}:${p(m)}:${p(s)}` : `${p(h)}:${p(m)}`;
  inp.onclick = (e) => e.stopPropagation();
  inp.onchange = (e) => {
    e.stopPropagation();
    if (inp.value) set(inp.value);
  };
  wrap.appendChild(inp);
  return wrap;
}
function btn(cls, text, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls;
  b.textContent = text;
  b.onclick = (e) => {
    e.stopPropagation();
    onClick();
  };
  return b;
}

// src/core/date-input.ts
var CAL_ICON = '<svg class="hdp-cal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
var p2 = (n) => String(n).padStart(2, "0");
var NAV_KEYS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];
var FIELDS = [
  { len: 2, min: 1, max: 31, sep: "/" },
  { len: 2, min: 1, max: 12, sep: "/" },
  { len: 4, min: 0, max: 9999, sep: " " },
  { len: 2, min: 0, max: 23, sep: ":" },
  { len: 2, min: 0, max: 59, sep: ":" },
  { len: 2, min: 0, max: 59, sep: "" }
];
function maskDate(text, fields = 3) {
  const clean = text.replace(/[^\d/.\-:\s]/g, "");
  if (!/\d/.test(clean)) return "";
  const parts = clean.split(/\D+/);
  let out = "";
  for (let i = 0; i < parts.length && i < fields; i++) {
    const { len, min, max, sep } = FIELDS[i];
    let part = parts[i];
    const isLast = i === parts.length - 1;
    if (part.length > len) {
      if (isLast) parts.push(part.slice(len));
      part = part.slice(0, len);
    } else if (part && part.length < len && i === parts.length - 2 && !parts[i + 1]) {
      part = part.padStart(len, "0");
    }
    if (part.length === len) part = String(Math.min(max, Math.max(min, +part))).padStart(len, "0");
    out += part;
    const more = i < parts.length - 1;
    const autoSep = part.length === len && sep !== " ";
    if (i < fields - 1 && (more || autoSep)) out += sep;
  }
  return out;
}
var TIME = "(?:[T\\s,]+(\\d{1,2}):(\\d{2})(?::(\\d{2}))?)?";
var DMY = new RegExp(`^(\\d{1,2})[/.\\-](\\d{1,2})[/.\\-](\\d{4})${TIME}$`);
function parseDateText(text) {
  const s = text.trim();
  const m = s.match(DMY);
  if (!m) {
    const iso = splitDateTime(s);
    return iso.date ? iso : null;
  }
  const date = makeISO(+m[3], +m[2], +m[1]);
  if (!date || +(m[4] || 0) > 23 || +(m[5] || 0) > 59 || +(m[6] || 0) > 59) return null;
  return { date, time: m[4] ? `${m[4].padStart(2, "0")}:${m[5]}:${m[6] || "00"}` : "" };
}
function formatValue(given, opt) {
  const value = toISOValue(given, !!opt.time);
  if (!value) return "";
  if (typeof value === "object") {
    return `${formatValue(value.start, opt)} \u2013 ${formatValue(value.end, opt)}`;
  }
  const { date, time } = splitDateTime(value);
  const d = parseISO(date);
  if (!d) return "";
  const hebrew = opt.calendar === "hebrew";
  const year = String(d.getFullYear()).padStart(4, "0");
  if (opt.precision === "year") return hebrew ? hebYearGematriaFull(gregToHebParts(d).year) : year;
  if (opt.precision === "month") {
    return hebrew ? hebMonthYearLabel(d, opt.locale) : `${p2(d.getMonth() + 1)}/${year}`;
  }
  const day = hebrew ? hebFullString(d, opt.locale) : `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${year}`;
  return opt.time && time ? `${day} ${time.slice(0, opt.seconds ? 8 : 5)}` : day;
}
function findDates(text) {
  const one = /(?:\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[/.\-]\d{1,2}[/.\-]\d{4})(?:[T ]\d{1,2}:\d{2}(?::\d{2})?)?/g;
  return (text.match(one) || []).map(parseDateText).filter((d) => !!d);
}
var DateInput = class {
  constructor(opt = {}) {
    this.els = null;
    /** The element mount() created (attach() leaves the page's elements alone). */
    this.built = null;
    this.picker = null;
    this.disposers = [];
    /** Attributes set on the field from the options, to remove them again. */
    this.attrs = [];
    /** The field's classes without the ones from `inputAttrs`. */
    this.baseClass = "";
    this.opt = opt;
    this.value = toISOValue(opt.value, this.setting("time"));
    this.isRange = opt.mode === "range";
    this.iconOnly = opt.iconOnly === true;
    const gregDisplay = this.setting("displayCalendar") === "gregorian";
    this.editable = !this.iconOnly && opt.allowInput !== false && gregDisplay && this.precision === "day" && !this.isRange;
    this.openByInputClick = !gregDisplay || opt.openOnInputClick !== false;
  }
  /** Build the field inside `host`. */
  mount(host) {
    const wrap = document.createElement("span");
    this.built = wrap;
    if (this.iconOnly) {
      wrap.className = "hdp-field hdp-field-icononly";
      wrap.innerHTML = `<button class="hdp-icon-btn" type="button">${CAL_ICON}</button>`;
    } else {
      wrap.className = "hdp-field";
      wrap.innerHTML = CAL_ICON + '<input class="hdp-input" type="text" /><button class="hdp-clear" type="button" tabindex="-1">\xD7</button>';
    }
    host.appendChild(wrap);
    this.on(wrap, "change", (e) => e.stopPropagation());
    return this.attach({
      anchor: wrap,
      input: wrap.querySelector(".hdp-input"),
      trigger: wrap.querySelector(".hdp-icon-btn, .hdp-cal-icon"),
      clear: wrap.querySelector(".hdp-clear")
    });
  }
  /** Drive a field whose elements already exist in the page. */
  attach(els) {
    var _a, _b, _c;
    this.els = els;
    const { input, trigger, clear } = els;
    if (trigger) {
      this.on(trigger, "click", (e) => {
        e.stopPropagation();
        if (this.picker) this.close();
        else this.openAndFocus();
      });
    }
    if (clear) {
      this.on(clear, "mousedown", (e) => e.preventDefault());
      this.on(clear, "click", (e) => {
        e.stopPropagation();
        this.commit(null);
        this.close();
      });
    }
    if (input) this.attachInput(input);
    if (((_a = this.opt.lang) != null ? _a : getGlobalConfig().lang) === "auto") {
      this.disposers.push(watchPageLang(() => this.refresh()));
    }
    this.baseClass = (_c = (_b = this.fieldEl()) == null ? void 0 : _b.getAttribute("class")) != null ? _c : "";
    this.applyField();
    this.setExpanded(false);
    this.refresh();
    return this;
  }
  attachInput(input) {
    input.setAttribute("role", "combobox");
    input.inputMode = this.editable ? "numeric" : "none";
    if (this.editable) input.dir = "ltr";
    if (this.openByInputClick) {
      this.on(input, "focus", () => this.open());
      this.on(input, "click", () => this.editable ? this.open() : this.openAndFocus());
    }
    this.on(input, "paste", (e) => {
      var _a;
      if (this.opt.readonly) return;
      const pasted = this.parsePasted(((_a = e.clipboardData) == null ? void 0 : _a.getData("text")) || "");
      if (!pasted) return;
      e.preventDefault();
      this.commit(pasted);
    });
    if (this.editable) {
      this.on(input, "input", (e) => this.onType((e.inputType || "").startsWith("delete")));
      this.on(input, "blur", () => this.settleText());
      this.on(input, "keydown", (e) => {
        const key = e.key;
        if (key === "Enter") {
          e.preventDefault();
          this.settleText();
          this.close();
        } else if (key === "ArrowDown") {
          e.preventDefault();
          this.openAndFocus();
        }
      });
    } else {
      this.on(input, "beforeinput", (e) => {
        if (e.inputType !== "insertLineBreak") e.preventDefault();
      });
      this.on(input, "input", () => this.refresh());
      this.on(input, "keydown", (e) => this.onOutputKey(e));
    }
  }
  on(el2, type, fn) {
    el2.addEventListener(type, fn);
    this.disposers.push(() => el2.removeEventListener(type, fn));
  }
  /** Programmatically set the value (e.g. from a framework model). Echoing back
   * the value it already has leaves the field and an open calendar untouched. */
  setValue(v) {
    var _a;
    const next = toISOValue(v, this.setting("time"));
    if (JSON.stringify(next) === JSON.stringify(this.value)) return;
    this.value = next;
    this.refresh();
    (_a = this.picker) == null ? void 0 : _a.setValue(next);
  }
  getValue() {
    return this.value;
  }
  /** Enable / disable the field at runtime. */
  setDisabled(disabled) {
    this.update({ disabled });
  }
  /** Make the field read-only (or not) at runtime. */
  setReadonly(readonly) {
    this.update({ readonly });
  }
  /**
   * Change some options in place, without closing an open popup or losing typed
   * text: the field's own attributes (`placeholder`, `name`, `id`, `required`,
   * `inputAttrs`…) and what `DatePicker.update()` takes. `disabled` / `readonly`
   * do close the popup.
   */
  update(options) {
    var _a;
    const { disabled, readonly } = this.opt;
    this.opt = { ...this.opt, ...options };
    (_a = this.picker) == null ? void 0 : _a.update(options);
    this.applyField();
    if (!!disabled !== !!this.opt.disabled || !!readonly !== !!this.opt.readonly) this.refresh();
    else this.refreshNames();
  }
  destroy() {
    var _a, _b;
    (_a = this.picker) == null ? void 0 : _a.destroy();
    this.picker = null;
    this.disposers.forEach((d) => d());
    this.disposers = [];
    (_b = this.built) == null ? void 0 : _b.remove();
    this.built = null;
    this.els = null;
  }
  /** Open the calendar popup (focus stays where it is). */
  open() {
    var _a, _b;
    if (this.picker || !this.els || this.opt.disabled || this.opt.readonly) return;
    const picker = new DatePicker({
      ...this.opt,
      inline: false,
      value: this.value,
      autoFocus: false,
      // Typeable field: keep the input itself in view.
      keepAnchorVisible: this.editable,
      onOpen: void 0,
      // called below, once this field knows its popup
      onClose: (reason) => {
        var _a2, _b2;
        this.picker = null;
        this.setExpanded(false);
        (_b2 = (_a2 = this.opt).onClose) == null ? void 0 : _b2.call(_a2, reason);
      },
      onSelect: (r) => {
        var _a2, _b2;
        this.value = resultValue(r);
        this.refresh();
        (_b2 = (_a2 = this.opt).onSelect) == null ? void 0 : _b2.call(_a2, r);
      }
    });
    picker.open(this.els.anchor);
    if (!picker.opened) return;
    this.picker = picker;
    this.setExpanded(true, picker.panelId);
    (_b = (_a = this.opt).onOpen) == null ? void 0 : _b.call(_a);
  }
  close() {
    var _a;
    (_a = this.picker) == null ? void 0 : _a.close();
  }
  // ---- internals ----
  openAndFocus() {
    var _a;
    this.open();
    (_a = this.picker) == null ? void 0 : _a.focus();
  }
  /** An option that also has a global default. */
  setting(key) {
    var _a;
    return (_a = this.opt[key]) != null ? _a : getGlobalConfig()[key];
  }
  get precision() {
    var _a;
    return (_a = this.opt.precision) != null ? _a : "day";
  }
  /** Put the field's own options on its element: the input, or the icon button. */
  applyField() {
    var _a, _b, _c;
    const { input, trigger } = (_a = this.els) != null ? _a : {};
    const { disabled, readonly, id, name, required, placeholder, autocomplete = "off", inputAttrs } = this.opt;
    if (input) {
      input.disabled = !!disabled;
      input.readOnly = !!readonly;
    }
    trigger == null ? void 0 : trigger.toggleAttribute("disabled", !!(disabled || readonly));
    (_b = this.built) == null ? void 0 : _b.classList.toggle("is-disabled", !!disabled);
    (_c = this.built) == null ? void 0 : _c.classList.toggle("is-readonly", !!readonly);
    const field = this.fieldEl();
    if (!field) return;
    const own = input ? { id, name, required, placeholder, autocomplete } : { id };
    const attrs = Object.entries({ ...own, ...inputAttrs }).filter(
      ([k, v]) => v != null && (v !== false || k.startsWith("aria-"))
    );
    const names = attrs.map(([k]) => k);
    this.attrs.filter((k) => !names.includes(k)).forEach((k) => field.removeAttribute(k));
    this.attrs = names;
    attrs.forEach(([k, v]) => field.setAttribute(k, v === true && !k.startsWith("aria-") ? "" : String(v)));
    if (this.baseClass) field.setAttribute("class", `${this.baseClass} ${(inputAttrs == null ? void 0 : inputAttrs.class) || ""}`.trim());
  }
  /** The element that stands for the field: the input, or the icon-only button. */
  fieldEl() {
    var _a, _b, _c, _d;
    return (_d = (_c = (_a = this.els) == null ? void 0 : _a.input) != null ? _c : this.iconOnly ? (_b = this.els) == null ? void 0 : _b.trigger : null) != null ? _d : null;
  }
  /** Tell assistive technology whether the calendar is open, and which one it is. */
  setExpanded(open, panelId = "") {
    const el2 = this.fieldEl();
    if (!el2) return;
    el2.setAttribute("aria-haspopup", "dialog");
    el2.setAttribute("aria-expanded", String(open));
    if (open) el2.setAttribute("aria-controls", panelId);
    else el2.removeAttribute("aria-controls");
  }
  /** Keys on a non-typeable field: drive the calendar, never edit the text. */
  onOutputKey(e) {
    if (e.ctrlKey || e.metaKey) return;
    if (NAV_KEYS.includes(e.key)) {
      e.preventDefault();
      if (this.picker) this.picker.pressKey(e.key, e.shiftKey);
      else this.openAndFocus();
    } else if (e.key === "Enter") {
      if (!this.picker) return;
      e.preventDefault();
      this.picker.pressKey("Enter");
    } else if (e.key === " ") {
      e.preventDefault();
      this.openAndFocus();
    } else if (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
    }
  }
  onType(deleting) {
    var _a, _b;
    const input = this.els.input;
    if (!deleting) {
      const before = input.value;
      const caret = (_a = input.selectionStart) != null ? _a : before.length;
      const fields = this.setting("time") ? this.setting("seconds") ? 6 : 5 : 3;
      const masked = maskDate(before, fields);
      if (masked !== before) {
        input.value = masked;
        let at = masked.length;
        if (/\d/.test(before.slice(caret))) {
          let digits = before.slice(0, caret).replace(/\D/g, "").length;
          for (at = 0; at < masked.length && digits > 0; at++) if (/\d/.test(masked[at])) digits--;
        }
        input.setSelectionRange(at, at);
      }
    }
    (_b = this.els.clear) == null ? void 0 : _b.classList.toggle("is-shown", !!input.value);
    const complete = /^\d{2}\/\d{2}\/\d{4}( \d{2}:\d{2}(:\d{2})?)?$/.test(input.value);
    const typed = complete ? this.parseOne(input.value) : null;
    this.markInvalid(complete && !typed);
    if (typed) this.commit(typed, false);
  }
  /** The user is done with the text: take it over, or restore the value's text. */
  settleText() {
    const text = this.els.input.value;
    if (text === this.text()) return;
    const typed = text.trim() ? this.parseOne(text) : null;
    if (typed || !text.trim()) this.commit(typed);
    else this.refresh();
  }
  /** Text → a value this field accepts (exists, inside [min, max]), or null. */
  parseOne(text) {
    const parsed = parseDateText(text);
    return parsed && this.accept(parsed, typeof this.value === "string" ? this.value : "");
  }
  parsePasted(text) {
    if (!this.isRange) return this.parseOne(text);
    const found = findDates(text);
    if (found.length !== 2) return null;
    const now = this.value && typeof this.value === "object" ? this.value : { start: "", end: "" };
    const [a, b] = [this.accept(found[0], now.start), this.accept(found[1], now.end)];
    if (!a || !b) return null;
    return compareISO(a, b) <= 0 ? { start: a, end: b } : { start: b, end: a };
  }
  accept(parsed, current) {
    const type = this.setting("calendar");
    const precision = this.precision;
    if (!isPickable(parsed.date, { ...this.opt, precision, type })) return null;
    const date = snapToPrecision(parsed.date, precision, type);
    if (!this.setting("time")) return date;
    const time = parsed.time || splitDateTime(current).time || "00:00:00";
    return `${date}T${time.slice(0, this.setting("seconds") ? 8 : 5)}`;
  }
  /** Take over a value chosen in the field itself, and report it if it is new. */
  commit(v, rewriteText = true) {
    var _a, _b, _c, _d, _e;
    const changed = JSON.stringify(v) !== JSON.stringify(this.value);
    if (changed) this.value = v;
    if (rewriteText) this.refresh();
    if (!changed) return;
    (_a = this.picker) == null ? void 0 : _a.setValue(v);
    (_c = (_b = this.opt).onSelect) == null ? void 0 : _c.call(_b, this.result());
    if (!v) (_e = (_d = this.opt).onClear) == null ? void 0 : _e.call(_d);
  }
  result() {
    const type = this.setting("calendar");
    if (this.isRange) {
      const { start, end } = this.value && typeof this.value === "object" ? this.value : { start: "", end: "" };
      return { start, end, type };
    }
    return { iso: typeof this.value === "string" ? this.value : "", type };
  }
  hasValue() {
    return !!this.value;
  }
  uiLang() {
    var _a;
    return resolveLang(this.setting("lang"), (_a = this.els) == null ? void 0 : _a.anchor);
  }
  /** The value as shown in the field. */
  text() {
    return formatValue(this.value, {
      calendar: this.setting("displayCalendar"),
      precision: this.precision,
      time: this.setting("time"),
      seconds: this.setting("seconds"),
      locale: resolveLocale(this.uiLang(), this.opt.locale)
    });
  }
  markInvalid(invalid) {
    var _a, _b;
    const input = (_a = this.els) == null ? void 0 : _a.input;
    const given = (_b = this.opt.inputAttrs) == null ? void 0 : _b["aria-invalid"];
    if (invalid || given) input == null ? void 0 : input.setAttribute("aria-invalid", String(invalid || given));
    else input == null ? void 0 : input.removeAttribute("aria-invalid");
  }
  /** Show the value in the field. */
  refresh() {
    var _a;
    if (!this.els) return;
    if (this.els.input) this.els.input.value = this.text();
    this.markInvalid(false);
    (_a = this.els.clear) == null ? void 0 : _a.classList.toggle("is-shown", this.hasValue() && !this.opt.disabled && !this.opt.readonly);
    this.refreshNames();
  }
  /** The accessible names, in the field's language. */
  refreshNames() {
    var _a;
    if (!this.els) return;
    const { trigger, clear } = this.els;
    const labels = resolveLabels(this.uiLang(), this.opt.labels);
    clear == null ? void 0 : clear.setAttribute("aria-label", labels.clear);
    if (this.iconOnly && trigger) {
      const name = ((_a = this.opt.inputAttrs) == null ? void 0 : _a["aria-label"]) || this.opt.placeholder || labels.openPicker;
      trigger.setAttribute("aria-label", String(name));
      const text = this.text();
      if (text) trigger.setAttribute("title", text);
      else trigger.removeAttribute("title");
      trigger.classList.toggle("is-selected", this.hasValue());
    }
  }
};

export { CalendarView, DEFAULT_LABELS, DEFAULT_LABELS_EN, DateInput, DatePicker, MIN_DATE, MIN_ISO, buildYear, compareISO, formatValue, getDayEvents, getGlobalConfig, getHoliday, getMonthsForYear, getParasha, getRoshChodesh, gregMonthNames, gregToHebParts, hebDayGematria, hebFullString, hebMonthName, hebMonthYearLabel, hebToGreg, hebYearGematria, hebYearGematriaFull, isLeapYear, langPreset, parseISO, resetGlobalConfig, resolveLang, resolveLocale, resultValue, sameHebMonthInYear, setGlobalConfig, splitDateTime, toISO };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map
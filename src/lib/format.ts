import { localeMeta, type Locale } from "@/i18n/config";

/** BCP 47 tag with the locale's numbering system, e.g. "ar-u-nu-arab". */
export function intlLocale(locale: Locale) {
  return `${locale}-u-nu-${localeMeta[locale].numberingSystem}`;
}

export function formatNumber(locale: Locale, value: number) {
  return new Intl.NumberFormat(intlLocale(locale)).format(value);
}

export function formatCurrency(locale: Locale, value: number, currency = "USD") {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(locale: Locale, value: number, { signed = false } = {}) {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "percent",
    maximumFractionDigits: 1,
    signDisplay: signed ? "exceptZero" : "auto",
  }).format(value);
}

export function formatDate(locale: Locale, date: Date | string) {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    dateStyle: "medium",
  }).format(typeof date === "string" ? new Date(date) : date);
}

export function formatRelativeHours(locale: Locale, hoursAgo: number) {
  return new Intl.RelativeTimeFormat(intlLocale(locale), { numeric: "auto" }).format(-hoursAgo, "hour");
}

export function monthNames(locale: Locale, format: "short" | "long" = "short") {
  const formatter = new Intl.DateTimeFormat(intlLocale(locale), { month: format, timeZone: "UTC" });
  return Array.from({ length: 12 }, (_, i) => formatter.format(new Date(Date.UTC(2026, i, 1))));
}

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

// The design writes ratings as "۴.۶" with a plain dot, which Intl's fa-IR output ("۴٫۶") does not.
export function formatRating(value: number): string {
  return toPersianDigits(value.toFixed(1));
}

const persianDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Tehran",
});

export function formatDate(iso: string): string {
  return persianDate.format(new Date(iso));
}

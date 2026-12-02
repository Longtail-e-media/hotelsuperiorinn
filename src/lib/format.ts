// CMS dates are date-only ISO strings, so format in UTC or a negative-offset timezone shows the previous day.
const fmt = (value: string, opts: Intl.DateTimeFormatOptions) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });
};

export const dayOf = (value: string) => fmt(value, { day: "2-digit" });
export const monthYearOf = (value: string) => fmt(value, { month: "short", year: "numeric" });
export const longDate = (value: string) => fmt(value, { month: "long", day: "numeric", year: "numeric" });
export const shortDate = (value: string) => fmt(value, { month: "short", day: "numeric" });
export const shortDateYear = (value: string) => fmt(value, { month: "short", day: "numeric", year: "numeric" });

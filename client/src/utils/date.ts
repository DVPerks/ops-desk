export function getStartOfWeek(date: Date = new Date()): Date {
  const startOfWeek = new Date(date);
  const daysSinceMonday = (date.getDay() + 6) % 7;

  startOfWeek.setDate(date.getDate() - daysSinceMonday);
  startOfWeek.setHours(0, 0, 0, 0);

  return startOfWeek;
}

export function getLocalDateKey(date: Date): string {
  // Return a local calendar date in YYYY-MM-DD format.
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatLocalDate(
  dateKey: string,
  options: Intl.DateTimeFormatOptions,
  locale: string = "en-US"
): string {
  const date = new Date(`${dateKey}T00:00:00`);

  return date.toLocaleDateString(locale, options);
}
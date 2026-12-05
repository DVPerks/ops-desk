

export function getStartOfWeek(date: Date = new Date()): Date {
  const startOfWeek = new Date(date);
  const daysSinceMonday = (date.getDay() + 6) % 7;

  startOfWeek.setDate(date.getDate() - daysSinceMonday);
  startOfWeek.setHours(0, 0, 0, 0);

  return startOfWeek;
}
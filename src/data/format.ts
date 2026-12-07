const englishDate = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function isoDay(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function formatDay(date: Date) {
  return englishDate.format(date);
}

const dateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function courseTimestamp(value) {
  if (!value) return NaN;
  const hasOffset = /(?:Z|[+-]\d{2}:\d{2})$/.test(value);
  return Date.parse(hasOffset ? value : `${value}+07:00`);
}

export function formatCourseDate(value) {
  const timestamp = courseTimestamp(value);
  if (!Number.isFinite(timestamp)) return '—';
  const { year, month, day, hour, minute } = Object.fromEntries(dateTime.formatToParts(timestamp).map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day} ${hour}:${minute}`;
}

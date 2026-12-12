const dateTime = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh',
});

export function courseTimestamp(value) {
  return value ? Date.parse(`${value}+07:00`) : NaN;
}

export function formatCourseDate(value) {
  const timestamp = courseTimestamp(value);
  return Number.isFinite(timestamp) ? dateTime.format(timestamp) : '—';
}

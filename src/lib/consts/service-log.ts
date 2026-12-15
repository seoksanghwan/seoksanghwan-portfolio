export const SERVICE_LOG_START_YEAR = 2019;

const serviceLogYearFormat = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
});

export function getServiceLogYear(date = new Date()) {
  return Number(serviceLogYearFormat.format(date));
}

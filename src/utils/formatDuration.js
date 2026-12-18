export function formatDuration(minutes) {
  if (!minutes || typeof minutes !== 'number') return 'Flexible';
  return `${minutes} min`;
}

export function formatAccessPeriod(value, unit) {
  if (!value && !unit) return '';
  if (unit === 'Class') {
    return value === 1 ? 'One Class' : `${value} Classes`;
  }
  return `${value} ${value === 1 ? unit : `${unit}s`}`;
}

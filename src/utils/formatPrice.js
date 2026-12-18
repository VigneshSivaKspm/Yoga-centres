const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatPrice(amount, currency = 'INR') {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '';
  if (currency === 'INR') {
    return inrFormatter.format(amount);
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

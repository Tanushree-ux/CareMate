/**
 * Format number → Indian Rupee string  e.g. ₹1,499.00
 */
export function formatCurrency(amount) {
  if (amount === null || amount === undefined) return '₹0.00'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount))
}

/**
 * Format number → compact Indian Rupee  e.g. ₹10.5K
 */
export function formatCurrencyCompact(amount) {
  if (amount === null || amount === undefined) return '₹0'
  const num = Number(amount)
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`
  if (num >= 1000)   return `₹${(num / 1000).toFixed(1)}K`
  return `₹${num.toFixed(0)}`
}

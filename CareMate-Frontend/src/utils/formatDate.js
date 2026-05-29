import { format, formatDistanceToNow, isToday, isYesterday, parseISO } from 'date-fns'

/**
 * Format ISO date string → "25 Mar 2026"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—'
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : new Date(dateStr)
    return format(date, 'd MMM yyyy')
  } catch {
    return '—'
  }
}

/**
 * Format ISO datetime → "25 Mar 2026, 10:30 AM"
 */
export function formatDateTime(dateStr) {
  if (!dateStr) return '—'
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : new Date(dateStr)
    return format(date, 'd MMM yyyy, hh:mm a')
  } catch {
    return '—'
  }
}

/**
 * Format ISO date → relative label e.g. "Today", "Yesterday", "3 days ago"
 */
export function formatRelativeDate(dateStr) {
  if (!dateStr) return '—'
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : new Date(dateStr)
    if (isToday(date)) return 'Today'
    if (isYesterday(date)) return 'Yesterday'
    return formatDistanceToNow(date, { addSuffix: true })
  } catch {
    return '—'
  }
}

/**
 * Format for input[type="date"] → "2026-03-25"
 */
export function formatDateInput(dateStr) {
  if (!dateStr) return ''
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : new Date(dateStr)
    return format(date, 'yyyy-MM-dd')
  } catch {
    return ''
  }
}

/**
 * Format month label → "March 2026"
 */
export function formatMonthYear(dateStr) {
  if (!dateStr) return '—'
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : new Date(dateStr)
    return format(date, 'MMMM yyyy')
  } catch {
    return '—'
  }
}

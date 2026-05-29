export const BOOKING_STATUS = {
  PENDING:     'PENDING',
  ACCEPTED:    'ACCEPTED',
  REJECTED:    'REJECTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED:   'COMPLETED',
  CANCELLED:   'CANCELLED',
}

export const BOOKING_STATUS_LABELS = {
  PENDING:     'Pending',
  ACCEPTED:    'Accepted',
  REJECTED:    'Rejected',
  IN_PROGRESS: 'In Progress',
  COMPLETED:   'Completed',
  CANCELLED:   'Cancelled',
}

// Tailwind classes for each status badge
export const BOOKING_STATUS_COLORS = {
  PENDING:     'bg-warning-50 text-warning-600 border-warning-200',
  ACCEPTED:    'bg-primary-50 text-primary-700 border-primary-200',
  REJECTED:    'bg-danger-50 text-danger-600 border-danger-200',
  IN_PROGRESS: 'bg-teal-50 text-teal-700 border-teal-200',
  COMPLETED:   'bg-success-50 text-success-700 border-success-200',
  CANCELLED:   'bg-neutral-100 text-neutral-500 border-neutral-200',
}

// Allowed next states from nurse perspective
export const NURSE_BOOKING_TRANSITIONS = {
  PENDING:     ['ACCEPTED', 'REJECTED'],
  ACCEPTED:    ['IN_PROGRESS'],
  IN_PROGRESS: ['COMPLETED'],
  COMPLETED:   [],
  REJECTED:    [],
  CANCELLED:   [],
}

export const PAYMENT_STATUS = {
  PENDING:    'PENDING',
  PROCESSING: 'PROCESSING',
  SUCCESS:    'SUCCESS',
  FAILED:     'FAILED',
  REFUNDED:   'REFUNDED',
  CANCELLED:  'CANCELLED',
}

export const PAYMENT_STATUS_LABELS = {
  PENDING:    'Pending',
  PROCESSING: 'Processing',
  SUCCESS:    'Paid',
  FAILED:     'Failed',
  REFUNDED:   'Refunded',
  CANCELLED:  'Cancelled',
}

export const PAYMENT_STATUS_COLORS = {
  PENDING:    'bg-warning-50 text-warning-600 border-warning-200',
  PROCESSING: 'bg-primary-50 text-primary-700 border-primary-200',
  SUCCESS:    'bg-success-50 text-success-700 border-success-200',
  FAILED:     'bg-danger-50 text-danger-600 border-danger-200',
  REFUNDED:   'bg-neutral-100 text-neutral-500 border-neutral-200',
  CANCELLED:  'bg-neutral-100 text-neutral-500 border-neutral-200',
}

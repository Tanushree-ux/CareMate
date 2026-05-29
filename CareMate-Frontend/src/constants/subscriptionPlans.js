export const SUBSCRIPTION_PLANS = [
  {
    value: 'BASIC',
    label: 'Basic Plan',
    price: 0,
    discountPercent: 0,
    color: 'neutral',
    features: [
      'Limited access to nurses',
      'Basic support',
      'Standard booking',
    ],
    popular: false,
  },
  {
    value: 'STANDARD',
    label: 'Standard Plan',
    price: 499,
    discountPercent: 5,
    color: 'primary',
    features: [
      'Access to verified nurses',
      'Priority support',
      'Monthly health reports',
      '5% discount on bookings',
    ],
    popular: false,
  },
  {
    value: 'PLUS',
    label: 'Plus Plan',
    price: 799,
    discountPercent: 10,
    color: 'teal',
    features: [
      'Premium nurses',
      '24/7 support',
      'Weekly health reports',
      'Emergency services',
      '10% discount on bookings',
    ],
    popular: true,
  },
  {
    value: 'PREMIUM',
    label: 'Premium Plan',
    price: 1499,
    discountPercent: 15,
    color: 'warning',
    features: [
      'Dedicated nurse',
      '24/7 premium support',
      'Daily health monitoring',
      'Emergency priority',
      '15% discount on bookings',
    ],
    popular: false,
  },
]

export const PAYMENT_STATUS = {
  PENDING:    'PENDING',
  PROCESSING: 'PROCESSING',
  SUCCESS:    'SUCCESS',
  FAILED:     'FAILED',
  REFUNDED:   'REFUNDED',
  CANCELLED:  'CANCELLED',
}

export const PAYMENT_STATUS_COLORS = {
  PENDING:    'bg-warning-50 text-warning-600',
  PROCESSING: 'bg-primary-50 text-primary-700',
  SUCCESS:    'bg-success-50 text-success-700',
  FAILED:     'bg-danger-50 text-danger-600',
  REFUNDED:   'bg-neutral-100 text-neutral-500',
  CANCELLED:  'bg-neutral-100 text-neutral-500',
}

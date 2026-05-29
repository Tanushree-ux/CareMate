import clsx from 'clsx'
import { BOOKING_STATUS_LABELS, BOOKING_STATUS_COLORS } from '@/constants/bookingStatus'

export default function BookingStatusBadge({ status }) {
  if (!status) return null
  return (
    <span className={clsx('badge', BOOKING_STATUS_COLORS[status] || 'bg-neutral-100 text-neutral-600 border-neutral-200')}>
      {BOOKING_STATUS_LABELS[status] || status}
    </span>
  )
}

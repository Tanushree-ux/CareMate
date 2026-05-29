import { Link } from 'react-router-dom'
import { Eye, XCircle, Calendar, Clock } from 'lucide-react'
import BookingStatusBadge from '@/components/shared/BookingStatusBadge'
import { formatDate } from '@/utils/formatDate'
import { formatCurrency } from '@/utils/formatCurrency'
import * as R from '@/constants/routes'

export default function PatientBookingCard({ booking, onCancel }) {
  const canCancel = booking.status === 'PENDING'
  return (
    <div className="card hover:shadow-card-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
        <div>
          <p className="font-semibold text-neutral-900">{booking.nurseName}</p>
          <p className="text-xs text-neutral-500">{booking.nurseEmail}</p>
        </div>
        <BookingStatusBadge status={booking.status} />
      </div>
      <div className="text-xs text-neutral-500 space-y-1 mb-3">
        <p className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(booking.startDate)} → {formatDate(booking.endDate)}</p>
        <p className="flex items-center gap-1"><Clock className="w-3 h-3" />{booking.bookingDuration?.replace(/_/g, ' ')}</p>
        <p>{booking.serviceCategory?.replace(/_/g, ' ')}</p>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
        <span className="font-semibold text-neutral-900">{formatCurrency(booking.totalAmount)}</span>
        <div className="flex gap-2">
          {canCancel && (
            <button onClick={() => onCancel?.(booking.id)} className="btn btn-sm bg-danger-50 text-danger-600 border border-danger-200 hover:bg-danger-100">
              <XCircle className="w-3.5 h-3.5" /> Cancel
            </button>
          )}
          <Link to={R.PATIENT_BOOKING_DETAIL.replace(':id', booking.id)} className="btn btn-secondary btn-sm">
            <Eye className="w-3.5 h-3.5" /> View
          </Link>
        </div>
      </div>
    </div>
  )
}

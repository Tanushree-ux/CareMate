import { Link } from 'react-router-dom'
import { Eye, Calendar, User, Clock } from 'lucide-react'
import BookingStatusBadge from '@/components/shared/BookingStatusBadge'
import { formatDate } from '@/utils/formatDate'
import { formatCurrency } from '@/utils/formatCurrency'
import * as R from '@/constants/routes'

export default function BookingCard({ booking, actions }) {
  return (
    <div className="card hover:shadow-card-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm flex-shrink-0">
            {booking.patientName?.[0]}
          </div>
          <div>
            <p className="font-semibold text-neutral-900 text-sm">{booking.patientName}</p>
            <p className="text-xs text-neutral-500">{booking.patientMobile}</p>
          </div>
        </div>
        <BookingStatusBadge status={booking.status} />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs text-neutral-600 mb-3">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3 text-neutral-400" />
          {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3 text-neutral-400" />
          {booking.bookingDuration?.replace(/_/g, ' ')}
        </span>
        <span className="col-span-2 text-neutral-500 truncate">
          {booking.serviceCategory?.replace(/_/g, ' ')}
        </span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
        <span className="font-semibold text-neutral-900">{formatCurrency(booking.totalAmount)}</span>
        <div className="flex items-center gap-2">
          {actions}
          <Link to={R.NURSE_BOOKING_DETAIL.replace(':id', booking.id)} className="btn btn-secondary btn-sm">
            <Eye className="w-3.5 h-3.5" /> View
          </Link>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import BookingStatusBadge from '@/components/shared/BookingStatusBadge'
import { formatDate } from '@/utils/formatDate'
import { formatCurrency } from '@/utils/formatCurrency'
import EmptyState from '@/components/shared/EmptyState'
import { BookOpen } from 'lucide-react'
import * as R from '@/constants/routes'

export default function AdminBookingTable({ bookings = [] }) {
  if (!bookings.length) return <EmptyState icon={BookOpen} title="No bookings found" />
  return (
    <div className="space-y-3">
      {bookings.map(b => (
        <div key={b.id} className="card flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <BookingStatusBadge status={b.status} />
              <span className="text-xs text-neutral-400">#{b.id}</span>
            </div>
            <p className="text-sm font-semibold text-neutral-900">{b.patientName} → {b.nurseName}</p>
            <p className="text-xs text-neutral-500">{b.serviceCategory?.replace(/_/g,' ')} · {formatDate(b.startDate)} – {formatDate(b.endDate)}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-semibold text-neutral-900">{formatCurrency(b.totalAmount)}</p>
            <Link to={R.ADMIN_BOOKING_DETAIL.replace(':id', b.id)} className="btn btn-secondary btn-sm mt-2">
              <Eye className="w-3.5 h-3.5" /> View
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}

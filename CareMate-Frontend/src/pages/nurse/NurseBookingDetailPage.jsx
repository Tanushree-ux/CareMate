import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import BackButton from '@/components/shared/BackButton'
import { ArrowLeft } from 'lucide-react'
import { getNurseBookingById } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import BookingStatusBadge from '@/components/shared/BookingStatusBadge'
import CareReportForm from '@/components/nurse/CareReportForm'
import { formatDate, formatDateTime } from '@/utils/formatDate'
import { formatCurrency } from '@/utils/formatCurrency'
import * as R from '@/constants/routes'
import toast from 'react-hot-toast'

export default function NurseBookingDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchBooking = () => {
    getNurseBookingById(id)
      .then(r => setBooking(r.data?.data))
      .catch(e => toast.error(extractErrorMessage(e)))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchBooking() }, [id])

  if (loading) return <PageLoader />
  if (!booking) return <div className="text-center py-16 text-neutral-500">Booking not found</div>

  const F = ({ label, value }) => (
    <div><p className="text-xs text-neutral-500 mb-0.5">{label}</p><p className="text-sm font-medium text-neutral-900">{value || '—'}</p></div>
  )

  return (
    <div className="animate-fade-in-up max-w-2xl space-y-5">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-teal-600 to-primary-700 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">Booking Detail</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Booking details and care report</p>
      </div>
      <BackButton />
      <div className="card">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h2 className="font-bold text-neutral-900">Booking #{booking.id}</h2>
          <BookingStatusBadge status={booking.status} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <F label="Patient"     value={booking.patientName} />
          <F label="Mobile"      value={booking.patientMobile} />
          <F label="Service"     value={booking.serviceCategory?.replace(/_/g,' ')} />
          <F label="Duration"    value={booking.bookingDuration?.replace(/_/g,' ')} />
          <F label="Start Date"  value={formatDate(booking.startDate)} />
          <F label="End Date"    value={formatDate(booking.endDate)} />
          <F label="Amount"      value={formatCurrency(booking.totalAmount)} />
          <F label="Accepted"    value={formatDateTime(booking.acceptedAt)} />
          {booking.completedAt && <F label="Completed" value={formatDateTime(booking.completedAt)} />}
        </div>
        {booking.patientNotes && (
          <div className="mt-4 p-3 bg-primary-50 rounded-xl">
            <p className="text-xs font-medium text-primary-700 mb-1">Patient Notes</p>
            <p className="text-sm text-primary-900">{booking.patientNotes}</p>
          </div>
        )}
        {booking.serviceDescription && (
          <div className="mt-3 p-3 bg-neutral-50 rounded-xl">
            <p className="text-xs font-medium text-neutral-700 mb-1">Service Description</p>
            <p className="text-sm text-neutral-700">{booking.serviceDescription}</p>
          </div>
        )}
      </div>

      {booking.careReport && (
        <div className="card">
          <p className="font-semibold text-neutral-800 mb-2">Care Report Submitted</p>
          <p className="text-sm text-neutral-700 whitespace-pre-line leading-relaxed">{booking.careReport}</p>
        </div>
      )}

      {booking.status === 'COMPLETED' && !booking.careReport && (
        <CareReportForm bookingId={booking.id} onSuccess={fetchBooking} />
      )}
    </div>
  )
}

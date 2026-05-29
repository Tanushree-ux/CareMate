import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import BackButton from '@/components/shared/BackButton'
import { ArrowLeft } from 'lucide-react'
import { getPatientById, getPatientBookings } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import BookingStatusBadge from '@/components/shared/BookingStatusBadge'
import Pagination from '@/components/shared/Pagination'
import { formatDate } from '@/utils/formatDate'
import { formatCurrency } from '@/utils/formatCurrency'
import * as R from '@/constants/routes'
import clsx from 'clsx'

export default function AdminPatientDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)
  const [bookings, setBookings] = useState({ content: [], totalPages: 0 })
  const [bPage, setBPage]     = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getPatientById(id), getPatientBookings(id, { page: bPage, size: 5 })])
      .then(([p, b]) => {
        setPatient(p.data?.data)
        const d = b.data?.data
        setBookings({ content: d?.content || [], totalPages: d?.totalPages || 0 })
      })
      .catch(e => console.error(extractErrorMessage(e)))
      .finally(() => setLoading(false))
  }, [id, bPage])

  if (loading) return <PageLoader />
  if (!patient) return <div className="text-center py-16"><p className="text-neutral-500">Patient not found</p></div>

  const Field = ({ label, value }) => (
    <div><p className="text-xs text-neutral-500 mb-0.5">{label}</p><p className="text-sm font-medium text-neutral-900">{value || '—'}</p></div>
  )

  return (
    <div className="animate-fade-in-up max-w-2xl space-y-5">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-primary-600 to-violet-600 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">Patient Detail</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Patient profile and bookings</p>
      </div>
      <BackButton />

      <div className="card-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xl flex-shrink-0">
            {patient.fullName?.[0]}
          </div>
          <div>
            <h2 className="font-bold text-neutral-900 text-xl">{patient.fullName}</h2>
            <p className="text-sm text-neutral-500">{patient.email}</p>
            <span className={clsx('badge mt-1', patient.active ? 'bg-success-50 text-success-700 border-success-200' : 'bg-neutral-100 text-neutral-500 border-neutral-200')}>
              {patient.active ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-100">
          <Field label="Mobile" value={patient.mobileNumber} />
          <Field label="Age" value={patient.age} />
          <Field label="Category" value={patient.category?.replace(/_/g,' ')} />
          <Field label="Family Contact" value={patient.familyContactName} />
          <Field label="Family Mobile" value={patient.familyContactMobile} />
          <Field label="Joined" value={formatDate(patient.createdAt)} />
          <div className="sm:col-span-3"><Field label="Address" value={patient.address} /></div>
        </div>
      </div>

      {/* Bookings */}
      <div className="card">
        <h3 className="font-semibold text-neutral-800 mb-4">Booking History</h3>
        {bookings.content.length === 0 ? (
          <p className="text-sm text-neutral-400 text-center py-4">No bookings yet</p>
        ) : (
          <div className="space-y-3">
            {bookings.content.map(b => (
              <div key={b.id} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
                <div>
                  <div className="flex items-center gap-2 mb-0.5"><BookingStatusBadge status={b.status} /><span className="text-xs text-neutral-400">#{b.id}</span></div>
                  <p className="text-xs text-neutral-600">{b.nurseName} · {formatDate(b.startDate)}</p>
                </div>
                <p className="font-medium text-neutral-900">{formatCurrency(b.totalAmount)}</p>
              </div>
            ))}
          </div>
        )}
        <Pagination pageNumber={bPage} totalPages={bookings.totalPages} onPageChange={setBPage} />
      </div>
    </div>
  )
}

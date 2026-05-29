import { useState } from 'react'
import { Link } from 'react-router-dom'
import usePatientBookings from '@/hooks/usePatientBookings'
import TabNav from '@/components/shared/TabNav'
import PatientBookingCard from '@/components/patient/PatientBookingCard'
import CancelBookingModal from '@/components/patient/CancelBookingModal'
import Pagination from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import { BookOpen, Plus } from 'lucide-react'
import * as R from '@/constants/routes'

const TABS = [
  { value: 'all',     label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'active',  label: 'Active' },
  { value: 'history', label: 'History' },
]

export default function PatientBookingsPage() {
  const [tab, setTab]       = useState('all')
  const [page, setPage]     = useState(0)
  const [cancelId, setCancelId] = useState(null)
  const [cancelling, setCancelling] = useState(false)
  const { data, loading, cancel } = usePatientBookings(tab, page)

  const handleConfirmCancel = async () => {
    setCancelling(true)
    await cancel(cancelId)
    setCancelling(false)
    setCancelId(null)
  }

  if (loading && !data.content.length) return <PageLoader />

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="page-header">
        <div>
          <h2 className="page-title">My Bookings</h2>
          <p className="text-neutral-500 text-sm mt-0.5">{data.totalElements} booking{data.totalElements !== 1 ? 's' : ''}</p>
        </div>
        <Link to={R.PATIENT_CREATE_BOOKING} className="btn btn-primary btn-sm">
          <Plus className="w-4 h-4" /> New Booking
        </Link>
      </div>

      <TabNav tabs={TABS} activeTab={tab} onChange={t => { setTab(t); setPage(0) }} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {data.content.length === 0 && !loading ? (
          <div className="col-span-2">
            <EmptyState icon={BookOpen} title="No bookings yet" description="Book a nurse to get started."
              action={<Link to={R.PATIENT_CREATE_BOOKING} className="btn btn-primary">Book a Nurse</Link>} />
          </div>
        ) : data.content.map(b => (
          <PatientBookingCard key={b.id} booking={b} onCancel={setCancelId} />
        ))}
      </div>

      <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={setPage} />
      <CancelBookingModal open={!!cancelId} loading={cancelling} onConfirm={handleConfirmCancel} onCancel={() => setCancelId(null)} />
    </div>
  )
}
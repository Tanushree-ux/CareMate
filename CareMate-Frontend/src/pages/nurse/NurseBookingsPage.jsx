import { useState } from 'react'
import useNurseBookings from '@/hooks/useNurseBookings'
import TabNav from '@/components/shared/TabNav'
import BookingCard from '@/components/nurse/BookingCard'
import BookingActionButtons from '@/components/nurse/BookingActionButtons'
import Pagination from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import ConfirmModal from '@/components/shared/ConfirmModal'
import { BookOpen } from 'lucide-react'

const TABS = [
  { value: 'all',      label: 'All' },
  { value: 'pending',  label: 'Pending' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'active',   label: 'Active' },
  { value: 'history',  label: 'History' },
  { value: 'rejected', label: 'Rejected' },
]

export default function NurseBookingsPage() {
  const [tab, setTab]         = useState('all')
  const [page, setPage]       = useState(0)
  const [modal, setModal]     = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const { data, loading, actionLoading, doAction } = useNurseBookings(tab, page)

  const handleAction = (id, action) => setModal({ id, action })

  const confirmAction = async () => {
    if (!modal) return
    if (modal.action === 'reject') await doAction(modal.id, 'reject', { reason: rejectReason || 'Unable to accept' })
    else await doAction(modal.id, modal.action)
    setModal(null); setRejectReason('')
  }

  if (loading && !data.content.length) return <PageLoader />

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="page-header">
        <div>
          <h2 className="page-title">Bookings</h2>
          <p className="text-neutral-500 text-sm mt-0.5">{data.totalElements} total booking{data.totalElements !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <TabNav tabs={TABS} activeTab={tab} onChange={t => { setTab(t); setPage(0) }} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {data.content.length === 0 && !loading ? (
          <div className="col-span-2"><EmptyState icon={BookOpen} title="No bookings" description="No bookings in this category yet." /></div>
        ) : data.content.map(b => (
          <BookingCard key={b.id} booking={b}
            actions={<BookingActionButtons booking={b} onAction={handleAction} loading={actionLoading} />} />
        ))}
      </div>

      <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={setPage} />

      {modal?.action === 'reject' ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-3xl shadow-card-lg w-full max-w-sm p-6 border border-neutral-100">
            <h3 className="font-bold text-neutral-900 mb-1 font-display">Reject Booking</h3>
            <p className="text-sm text-neutral-500 mb-4">Provide a reason to help the patient reschedule.</p>
            <textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)} rows={3} className="input resize-none mb-4" placeholder="Reason for rejection (optional)" />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setModal(null)} className="btn btn-secondary">Cancel</button>
              <button onClick={confirmAction} disabled={actionLoading} className="btn btn-danger">Reject</button>
            </div>
          </div>
        </div>
      ) : (
        <ConfirmModal open={!!modal} title={`${modal?.action?.charAt(0).toUpperCase() ?? ''}${modal?.action?.slice(1) ?? ''} Booking`}
          message={`Are you sure you want to ${modal?.action} this booking?`}
          confirmLabel={modal?.action?.charAt(0).toUpperCase() + (modal?.action?.slice(1) ?? '')}
          variant="warning" loading={actionLoading} onConfirm={confirmAction} onCancel={() => setModal(null)} />
      )}
    </div>
  )
}
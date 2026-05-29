import { useState } from 'react'
import useAdminBookings from '@/hooks/useAdminBookings'
import TabNav from '@/components/shared/TabNav'
import AdminBookingTable from '@/components/admin/AdminBookingTable'
import Pagination from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { BookOpen } from 'lucide-react'

const TABS = [
  { value: '',            label: 'All' },
  { value: 'PENDING',     label: 'Pending' },
  { value: 'ACCEPTED',    label: 'Accepted' },
  { value: 'IN_PROGRESS', label: 'Active' },
  { value: 'COMPLETED',   label: 'Completed' },
  { value: 'CANCELLED',   label: 'Cancelled' },
  { value: 'REJECTED',    label: 'Rejected' },
]

export default function AdminBookingsPage() {
  const [status, setStatus] = useState('')
  const [page, setPage]     = useState(0)
  const { data, loading }   = useAdminBookings(status, page)

  if (loading && !data.content.length) return <PageLoader />

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-5 text-white flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-black font-display">Booking Management</p>
          <p className="text-primary-200 text-xs">{data.totalElements} total booking{data.totalElements !== 1 ? 's' : ''}</p>
        </div>
      </div>
      <TabNav tabs={TABS} activeTab={status} onChange={s => { setStatus(s); setPage(0) }} />
      <AdminBookingTable bookings={data.content} />
      <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={setPage} />
    </div>
  )
}
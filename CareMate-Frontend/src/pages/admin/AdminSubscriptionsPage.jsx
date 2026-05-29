import { useState, useEffect } from 'react'
import { getAllSubscriptions, getActiveSubscriptions } from '@/api/admin.api'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import AdminSubscriptionTable from '@/components/admin/AdminSubscriptionTable'
import Pagination from '@/components/shared/Pagination'
import TabNav from '@/components/shared/TabNav'
import { CreditCard } from 'lucide-react'

const TABS = [{ value: 'all', label: 'All' }, { value: 'active', label: 'Active Only' }]

export default function AdminSubscriptionsPage() {
  const [tab, setTab]   = useState('all')
  const [page, setPage] = useState(0)
  const [data, setData] = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const fn = tab === 'active' ? getActiveSubscriptions : getAllSubscriptions
    fn({ page, size: 10 })
      .then(r => { const d = r.data?.data; setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0 }) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [tab, page])

  if (loading) return <PageLoader />

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-violet-600 to-primary-700 rounded-2xl p-5 text-white flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-black font-display">Subscription Management</p>
          <p className="text-violet-200 text-xs">{data.totalElements} subscription{data.totalElements !== 1 ? 's' : ''}</p>
        </div>
      </div>
      <TabNav tabs={TABS} activeTab={tab} onChange={t => { setTab(t); setPage(0) }} />
      <AdminSubscriptionTable subscriptions={data.content} />
      <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={setPage} />
    </div>
  )
}
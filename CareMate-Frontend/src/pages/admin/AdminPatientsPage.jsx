import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Power, PowerOff, Users } from 'lucide-react'
import useAdminPatients from '@/hooks/useAdminPatients'
import TabNav from '@/components/shared/TabNav'
import PatientStatusModal from '@/components/admin/PatientStatusModal'
import Pagination from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import { formatDate } from '@/utils/formatDate'
import * as R from '@/constants/routes'
import clsx from 'clsx'

const TABS = [{ value: 'all', label: 'All' }, { value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]

export default function AdminPatientsPage() {
  const [tab, setTab]   = useState('all')
  const [page, setPage] = useState(0)
  const [modal, setModal] = useState(null)
  const [acting, setActing] = useState(false)
  const { data, loading, doActivate, doDeactivate } = useAdminPatients(tab, page)

  const handleAction = async (actionData) => {
    setActing(true)
    try {
      if (modal.type === 'activate') await doActivate(modal.id)
      else await doDeactivate(modal.id, actionData)
      setModal(null)
    } catch {} finally { setActing(false) }
  }

  if (loading && !data.content.length) return <PageLoader />

  return (
    <div className="space-y-5 animate-fade-in-up">
      <TabNav tabs={TABS} activeTab={tab} onChange={t => { setTab(t); setPage(0) }} />
      <p className="text-sm text-neutral-500 font-medium">{data.totalElements} patient{data.totalElements !== 1 ? 's' : ''}</p>

      {data.content.length === 0 ? (
        <EmptyState icon={Users} title="No patients found" />
      ) : (
        <div className="space-y-3">
          {data.content.map(p => (
            <div key={p.id} className="card hover:shadow-card-md transition-all flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-black text-sm flex-shrink-0 font-display">
                {p.fullName?.[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <p className="font-bold text-neutral-900 font-display">{p.fullName}</p>
                  <span className={clsx('badge', p.active ? 'bg-success-50 text-success-700 border-success-200' : 'bg-neutral-100 text-neutral-500 border-neutral-200')}>
                    {p.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-xs text-neutral-500">{p.email} · {p.category?.replace(/_/g,' ')}</p>
                <p className="text-xs text-neutral-400">Joined {formatDate(p.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link to={R.ADMIN_PATIENT_DETAIL.replace(':id', p.id)} className="btn btn-secondary btn-sm"><Eye className="w-3.5 h-3.5" /></Link>
                {p.active
                  ? <button onClick={() => setModal({ type: 'deactivate', id: p.id, name: p.fullName })} className="btn btn-sm bg-neutral-100 text-neutral-600 hover:bg-neutral-200"><PowerOff className="w-3.5 h-3.5" /></button>
                  : <button onClick={() => setModal({ type: 'activate', id: p.id, name: p.fullName })} className="btn btn-sm bg-success-50 text-success-700 border border-success-200"><Power className="w-3.5 h-3.5" /></button>
                }
              </div>
            </div>
          ))}
        </div>
      )}
      <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={setPage} />
      <PatientStatusModal open={!!modal} type={modal?.type} patientName={modal?.name} onConfirm={handleAction} onCancel={() => setModal(null)} loading={acting} />
    </div>
  )
}
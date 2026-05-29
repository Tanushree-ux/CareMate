import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Power, PowerOff, UserCheck } from 'lucide-react'
import useAdminNurses from '@/hooks/useAdminNurses'
import TabNav from '@/components/shared/TabNav'
import NurseVerificationQueue from '@/components/admin/NurseVerificationQueue'
import NurseVerifyRejectModal from '@/components/admin/NurseVerifyRejectModal'
import NurseActivateDeactivateModal from '@/components/admin/NurseActivateDeactivateModal'
import Pagination from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import { NURSE_VERIFICATION_COLORS, NURSE_VERIFICATION_LABELS } from '@/constants/nurseStatus'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import { formatDate } from '@/utils/formatDate'
import * as R from '@/constants/routes'
import clsx from 'clsx'

const TABS = [
  { value: 'all',      label: 'All Nurses' },
  { value: 'pending',  label: 'Pending Verification' },
  { value: 'verified', label: 'Verified' },
  { value: 'rejected', label: 'Rejected' },
]

export default function AdminNursesPage() {
  const [tab, setTab]   = useState('all')
  const [page, setPage] = useState(0)
  const [vModal, setVModal] = useState(null)
  const [aModal, setAModal] = useState(null)
  const [acting, setActing] = useState(false)
  const { data, loading, doVerify, doReject, doActivate, doDeactivate } = useAdminNurses(tab, page)

  const handleVerifyAction = async ({ reason, remarks }) => {
    setActing(true)
    try {
      if (vModal.type === 'verify') await doVerify(vModal.id, { remarks })
      else await doReject(vModal.id, { reason, remarks })
      setVModal(null)
    } catch {} finally { setActing(false) }
  }

  const handleActivateAction = async (data) => {
    setActing(true)
    try {
      if (aModal.type === 'activate') await doActivate(aModal.id)
      else await doDeactivate(aModal.id, data)
      setAModal(null)
    } catch {} finally { setActing(false) }
  }

  if (loading && !data.content.length) return <PageLoader />

  return (
    <div className="space-y-5 animate-fade-in-up">
      <TabNav tabs={TABS} activeTab={tab} onChange={t => { setTab(t); setPage(0) }} />
      <p className="text-sm text-neutral-500 font-medium">{data.totalElements} nurse{data.totalElements !== 1 ? 's' : ''}</p>

      {tab === 'pending' ? (
        <NurseVerificationQueue nurses={data.content}
          onVerify={id => setVModal({ id, type: 'verify' })}
          onReject={id => setVModal({ id, type: 'reject' })} />
      ) : data.content.length === 0 ? (
        <EmptyState icon={UserCheck} title="No nurses found" />
      ) : (
        <div className="space-y-3">
          {data.content.map(nurse => (
            <div key={nurse.id} className="card hover:shadow-card-md transition-all flex items-center gap-4">
              <img src={getProfileImageUrl(nurse.profileImagePath, nurse.fullName)} alt={nurse.fullName}
                className="w-11 h-11 rounded-full object-cover flex-shrink-0 border-2 border-neutral-100"
                onError={e => { e.target.src = getProfileImageUrl(null, nurse.fullName) }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <p className="font-bold text-neutral-900 font-display">{nurse.fullName}</p>
                  <span className={clsx('badge', NURSE_VERIFICATION_COLORS[nurse.verificationStatus])}>
                    {NURSE_VERIFICATION_LABELS[nurse.verificationStatus]}
                  </span>
                  {!nurse.isActive && <span className="badge bg-neutral-100 text-neutral-500 border-neutral-200">Inactive</span>}
                </div>
                <p className="text-xs text-neutral-500">{nurse.email} · {nurse.nurseType?.replace(/_/g,' ')}</p>
                <p className="text-xs text-neutral-400">Joined {formatDate(nurse.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link to={R.ADMIN_NURSE_DETAIL.replace(':id', nurse.id)} className="btn btn-secondary btn-sm">
                  <Eye className="w-3.5 h-3.5" />
                </Link>
                {nurse.verificationStatus === 'PENDING_VERIFICATION' && (
                  <button onClick={() => setVModal({ id: nurse.id, type: 'verify' })} className="btn btn-sm bg-success-50 text-success-700 border border-success-200 hover:bg-success-100">Verify</button>
                )}
                {nurse.isActive
                  ? <button onClick={() => setAModal({ id: nurse.id, type: 'deactivate', name: nurse.fullName })} className="btn btn-sm bg-neutral-100 text-neutral-600 hover:bg-neutral-200"><PowerOff className="w-3.5 h-3.5" /></button>
                  : <button onClick={() => setAModal({ id: nurse.id, type: 'activate', name: nurse.fullName })} className="btn btn-sm bg-success-50 text-success-700 border border-success-200"><Power className="w-3.5 h-3.5" /></button>
                }
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={setPage} />
      <NurseVerifyRejectModal open={!!vModal} type={vModal?.type} onConfirm={handleVerifyAction} onCancel={() => setVModal(null)} loading={acting} />
      <NurseActivateDeactivateModal open={!!aModal} type={aModal?.type} nurseName={aModal?.name} onConfirm={handleActivateAction} onCancel={() => setAModal(null)} loading={acting} />
    </div>
  )
}
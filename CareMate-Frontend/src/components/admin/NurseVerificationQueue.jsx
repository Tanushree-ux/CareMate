import { Link } from 'react-router-dom'
import { Eye, CheckCircle, XCircle } from 'lucide-react'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import { formatDate } from '@/utils/formatDate'
import EmptyState from '@/components/shared/EmptyState'
import { UserCheck } from 'lucide-react'
import * as R from '@/constants/routes'

export default function NurseVerificationQueue({ nurses, onVerify, onReject }) {
  if (!nurses?.length) return (
    <EmptyState icon={UserCheck} title="No nurses pending verification" description="All submissions have been reviewed." />
  )
  return (
    <div className="space-y-3">
      {nurses.map(nurse => (
        <div key={nurse.id} className="card flex items-center gap-4">
          <img src={getProfileImageUrl(nurse.profileImagePath, nurse.fullName)} alt={nurse.fullName}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            onError={e => { e.target.src = getProfileImageUrl(null, nurse.fullName) }} />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-neutral-900">{nurse.fullName}</p>
            <p className="text-xs text-neutral-500">{nurse.email} · {nurse.nurseType?.replace(/_/g,' ')}</p>
            <p className="text-xs text-neutral-400">License: {nurse.licenseNumber} · Submitted {formatDate(nurse.createdAt)}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link to={R.ADMIN_NURSE_DETAIL.replace(':id', nurse.id)} className="btn btn-secondary btn-sm">
              <Eye className="w-3.5 h-3.5" />
            </Link>
            <button onClick={() => onVerify(nurse.id)} className="btn btn-sm bg-success-50 text-success-700 border border-success-200">
              <CheckCircle className="w-3.5 h-3.5" /> Verify
            </button>
            <button onClick={() => onReject(nurse.id)} className="btn btn-sm bg-danger-50 text-danger-600 border border-danger-200">
              <XCircle className="w-3.5 h-3.5" /> Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

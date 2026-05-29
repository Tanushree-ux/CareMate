import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShieldCheck, ExternalLink } from 'lucide-react'
import { getNurseById, getNurseVerificationLogs } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import NurseAuditLogTable from '@/components/admin/NurseAuditLogTable'
import { NURSE_VERIFICATION_COLORS, NURSE_VERIFICATION_LABELS } from '@/constants/nurseStatus'
import { getProfileImageUrl, getDocumentUrl } from '@/utils/imageHelpers'
import { formatDate } from '@/utils/formatDate'
import * as R from '@/constants/routes'
import clsx from 'clsx'
import BackButton from '../../components/shared/BackButton.jsx'

export default function AdminNurseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [nurse, setNurse]   = useState(null)
  const [logs, setLogs]     = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getNurseById(id), getNurseVerificationLogs(id)])
      .then(([n, l]) => { setNurse(n.data?.data); setLogs(l.data?.data || []) })
      .catch(e => console.error(extractErrorMessage(e)))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <PageLoader />
  if (!nurse) return <div className="text-center py-16 text-neutral-500">Nurse not found</div>

  const F = ({ label, value }) => (
    <div>
      <p className="text-xs text-neutral-500 mb-0.5">{label}</p>
      <p className="text-sm font-medium text-neutral-900">{value || '—'}</p>
    </div>
  )

  return (
    <div className="animate-fade-in-up max-w-2xl space-y-5">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-teal-600 to-primary-700 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">Nurse Detail</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Nurse profile and audit trail</p>
      </div>
      <BackButton />

      {/* Profile card */}
      <div className="card-md">
        <div className="flex items-start gap-4">
          <img src={getProfileImageUrl(nurse.profileImagePath, nurse.fullName)} alt={nurse.fullName}
            className="w-20 h-20 rounded-2xl object-cover flex-shrink-0 bg-neutral-100"
            onError={e => { e.target.src = getProfileImageUrl(null, nurse.fullName) }} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h2 className="font-bold text-neutral-900 text-xl">{nurse.fullName}</h2>
              <span className={clsx('badge', NURSE_VERIFICATION_COLORS[nurse.verificationStatus])}>
                <ShieldCheck className="w-3 h-3 mr-1" />
                {NURSE_VERIFICATION_LABELS[nurse.verificationStatus]}
              </span>
              {!nurse.isActive && (
                <span className="badge bg-danger-50 text-danger-600 border-danger-200">Inactive</span>
              )}
            </div>
            <p className="text-sm text-neutral-500">{nurse.email}</p>
            <p className="text-xs text-neutral-400 mt-0.5">Joined {formatDate(nurse.createdAt)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5 pt-4 border-t border-neutral-100">
          <F label="Mobile"        value={nurse.mobileNumber} />
          <F label="Age"           value={nurse.age} />
          <F label="Gender"        value={nurse.gender} />
          <F label="Nurse Type"    value={nurse.nurseType?.replace(/_/g,' ')} />
          <F label="Specialization" value={nurse.specialization} />
          <F label="Experience"    value={`${nurse.experience} years`} />
          <F label="License No."   value={nurse.licenseNumber} />
          <F label="State Council" value={nurse.stateNursingCouncil?.replace(/_/g,' ')} />
          <F label="Status"        value={nurse.status} />
          <div className="sm:col-span-3"><F label="Address" value={nurse.address} /></div>
        </div>

        {nurse.licenseDocumentPath && (
          <a href={getDocumentUrl(nurse.licenseDocumentPath)} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-4 text-sm text-primary-600 hover:underline">
            <ExternalLink className="w-3.5 h-3.5" /> View License Document
          </a>
        )}
      </div>

      {/* Audit log */}
      <div className="card">
        <h3 className="font-semibold text-neutral-800 mb-4">Verification Audit Trail</h3>
        <NurseAuditLogTable logs={logs} />
      </div>
    </div>
  )
}

import { useState } from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function NurseVerifyRejectModal({ open, type, onConfirm, onCancel, loading }) {
  const [reason, setReason]   = useState('')
  const [remarks, setRemarks] = useState('')

  if (!open) return null

  const isReject = type === 'reject'

  const handleSubmit = (e) => {
    e.preventDefault()
    onConfirm({ reason: isReject ? reason : undefined, remarks: remarks || undefined })
    setReason(''); setRemarks('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-2xl shadow-card-lg w-full max-w-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          {isReject
            ? <XCircle className="w-6 h-6 text-danger-600" />
            : <CheckCircle className="w-6 h-6 text-success-600" />
          }
          <h3 className="font-bold text-neutral-900 text-lg capitalize">{type} Nurse License</h3>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          {isReject && (
            <div>
              <label className="label">Rejection Reason <span className="text-danger-500">*</span></label>
              <textarea value={reason} onChange={e => setReason(e.target.value)} rows={2} className="input resize-none"
                placeholder="e.g. Certificate image is blurry and unreadable." required />
            </div>
          )}
          <div>
            <label className="label">Admin Remarks <span className="text-neutral-400 font-normal">(optional)</span></label>
            <textarea value={remarks} onChange={e => setRemarks(e.target.value)} rows={2} className="input resize-none"
              placeholder={isReject ? "e.g. Please re-upload a clear photo." : "e.g. License verified against council records."} />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={() => { onCancel(); setReason(''); setRemarks('') }} className="btn btn-secondary">Cancel</button>
            <button type="submit" disabled={loading || (isReject && !reason)} className={`btn ${isReject ? 'btn-danger' : 'btn-primary'}`}>
              {loading ? <LoadingSpinner size="sm" /> : (isReject ? 'Reject' : 'Verify')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

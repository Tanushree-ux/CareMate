import { useState } from 'react'
import { Power, PowerOff } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function NurseActivateDeactivateModal({ open, type, nurseName, onConfirm, onCancel, loading }) {
  const [reason, setReason] = useState('')
  if (!open) return null

  const isDeactivate = type === 'deactivate'

  const handleSubmit = (e) => {
    e.preventDefault()
    onConfirm(isDeactivate ? { reason } : undefined)
    setReason('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-2xl shadow-card-lg w-full max-w-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          {isDeactivate ? <PowerOff className="w-5 h-5 text-danger-600" /> : <Power className="w-5 h-5 text-success-600" />}
          <h3 className="font-bold text-neutral-900">{isDeactivate ? 'Deactivate' : 'Activate'} Account</h3>
        </div>
        <p className="text-sm text-neutral-600 mb-4">{nurseName}</p>
        <form onSubmit={handleSubmit}>
          {isDeactivate && (
            <div className="mb-4">
              <label className="label">Reason <span className="text-danger-500">*</span></label>
              <textarea value={reason} onChange={e => setReason(e.target.value)} rows={2} className="input resize-none"
                placeholder="e.g. Multiple complaints received from patients." required />
            </div>
          )}
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={() => { onCancel(); setReason('') }} className="btn btn-secondary">Cancel</button>
            <button type="submit" disabled={loading || (isDeactivate && !reason)} className={`btn ${isDeactivate ? 'btn-danger' : 'btn-primary'}`}>
              {loading ? <LoadingSpinner size="sm" /> : (isDeactivate ? 'Deactivate' : 'Activate')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

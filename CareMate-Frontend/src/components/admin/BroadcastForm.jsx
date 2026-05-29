import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { broadcastSchema } from '@/utils/validationSchemas'
import { Megaphone } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'

const AUDIENCES = [
  { value: 'NURSES',   label: 'All Nurses' },
  { value: 'PATIENTS', label: 'All Patients' },
  { value: 'ALL',      label: 'Everyone (Nurses + Patients)' },
]

export default function BroadcastForm({ onSubmit, loading, error, onDismissError }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: yupResolver(broadcastSchema) })

  const handleFormSubmit = async (data) => {
    await onSubmit(data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <ApiErrorAlert message={error} onDismiss={onDismissError} />
      <div>
        <label className="label">Target Audience</label>
        <select {...register('targetAudience')} className={`input ${errors.targetAudience ? 'input-error' : ''}`}>
          <option value="">Select audience</option>
          {AUDIENCES.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
        </select>
        {errors.targetAudience && <p className="field-error">{errors.targetAudience.message}</p>}
      </div>
      <div>
        <label className="label">Notification Title</label>
        <input {...register('title')} className={`input ${errors.title ? 'input-error' : ''}`}
          placeholder="e.g. Platform Maintenance Notice" />
        {errors.title && <p className="field-error">{errors.title.message}</p>}
      </div>
      <div>
        <label className="label">Message</label>
        <textarea {...register('message')} rows={4} className={`input resize-none ${errors.message ? 'input-error' : ''}`}
          placeholder="CareMate will undergo scheduled maintenance on Sunday 23rd March from 2AM – 4AM IST." />
        {errors.message && <p className="field-error">{errors.message.message}</p>}
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center py-3">
        {loading ? <LoadingSpinner size="sm" /> : <><Megaphone className="w-4 h-4" /> Send Broadcast</>}
      </button>
    </form>
  )
}

import { Check, X, Play, CheckCircle } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import clsx from 'clsx'

export default function BookingActionButtons({ booking, onAction, loading }) {
  const { status, id } = booking

  if (status === 'PENDING') return (
    <div className="flex gap-2">
      <button onClick={() => onAction(id, 'accept')} disabled={loading}
        className="btn btn-sm bg-success-50 text-success-700 border border-success-200 hover:bg-success-100">
        {loading ? <LoadingSpinner size="sm" /> : <Check className="w-3.5 h-3.5" />} Accept
      </button>
      <button onClick={() => onAction(id, 'reject')} disabled={loading}
        className="btn btn-sm bg-danger-50 text-danger-600 border border-danger-200 hover:bg-danger-100">
        <X className="w-3.5 h-3.5" /> Reject
      </button>
    </div>
  )

  if (status === 'ACCEPTED') return (
    <button onClick={() => onAction(id, 'start')} disabled={loading}
      className="btn btn-primary btn-sm">
      {loading ? <LoadingSpinner size="sm" /> : <Play className="w-3.5 h-3.5" />} Start
    </button>
  )

  if (status === 'IN_PROGRESS') return (
    <button onClick={() => onAction(id, 'complete')} disabled={loading}
      className="btn btn-sm bg-teal-600 text-white hover:bg-teal-700">
      {loading ? <LoadingSpinner size="sm" /> : <CheckCircle className="w-3.5 h-3.5" />} Complete
    </button>
  )

  return null
}

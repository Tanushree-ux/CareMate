import { Trash2 } from 'lucide-react'
import RatingStars from '@/components/shared/RatingStars'
import { formatRelativeDate } from '@/utils/formatDate'
import EmptyState from '@/components/shared/EmptyState'
import { Star } from 'lucide-react'

export default function AdminReviewTable({ reviews = [], onDelete }) {
  if (!reviews.length) return <EmptyState icon={Star} title="No reviews found" />
  return (
    <div className="space-y-3">
      {reviews.map(r => (
        <div key={r.id} className="card">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <p className="font-semibold text-neutral-900 text-sm">{r.patientName}</p>
                <span className="text-xs text-neutral-400">→ {r.nurseName}</span>
                <RatingStars rating={r.rating} size="sm" />
              </div>
              <p className="text-sm text-neutral-700 line-clamp-2">{r.comment}</p>
              {r.nurseReply && (
                <p className="text-xs text-neutral-400 mt-1 italic">Reply: "{r.nurseReply}"</p>
              )}
              <p className="text-xs text-neutral-400 mt-1">{formatRelativeDate(r.createdAt)}</p>
            </div>
            <button onClick={() => onDelete(r.id)}
              className="btn btn-sm bg-danger-50 text-danger-600 border border-danger-200 hover:bg-danger-100 flex-shrink-0">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

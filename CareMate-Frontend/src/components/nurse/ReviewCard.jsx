import { MessageSquare } from 'lucide-react'
import RatingStars from '@/components/shared/RatingStars'
import { formatRelativeDate } from '@/utils/formatDate'

export default function ReviewCard({ review, onReply }) {
  return (
    <div className="card">
      <div className="flex items-start justify-between mb-2 gap-3">
        <div>
          <p className="font-semibold text-neutral-900 text-sm">{review.patientName}</p>
          <RatingStars rating={review.rating} size="sm" />
        </div>
        <span className="text-xs text-neutral-400 flex-shrink-0">{formatRelativeDate(review.createdAt)}</span>
      </div>

      <p className="text-sm text-neutral-700 leading-relaxed mb-3">{review.comment}</p>

      {review.nurseReply ? (
        <div className="pl-4 border-l-2 border-primary-200 bg-primary-50 rounded-r-lg p-3">
          <p className="text-xs font-semibold text-primary-700 mb-1">Your reply</p>
          <p className="text-sm text-primary-800">{review.nurseReply}</p>
        </div>
      ) : onReply ? (
        <button onClick={() => onReply(review.id)}
          className="text-xs text-primary-600 hover:underline flex items-center gap-1 mt-1">
          <MessageSquare className="w-3 h-3" /> Reply to this review
        </button>
      ) : null}
    </div>
  )
}

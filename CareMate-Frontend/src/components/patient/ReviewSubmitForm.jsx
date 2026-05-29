import { useState } from 'react'
import { Star } from 'lucide-react'
import RatingStars from '@/components/shared/RatingStars'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { submitReview } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

export default function ReviewSubmitForm({ bookingId, nurseName, onSuccess }) {
  const [rating, setRating]   = useState(0)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!rating) { toast.error('Please select a rating'); return }
    if (!comment.trim()) { toast.error('Please write a review'); return }
    setLoading(true)
    try {
      await submitReview(bookingId, { rating, comment })
      toast.success('Review submitted! Thank you.')
      onSuccess?.()
    } catch (err) { toast.error(extractErrorMessage(err)) }
    finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-sm text-neutral-600">Rate your experience with <strong>{nurseName}</strong></p>
      <div>
        <label className="label">Your Rating</label>
        <RatingStars rating={rating} interactive onChange={setRating} size="lg" />
        {!rating && <p className="field-error mt-1">Please select a star rating</p>}
      </div>
      <div>
        <label className="label">Your Review (max 1000 characters)</label>
        <textarea
          value={comment}
          onChange={e => setComment(e.target.value)}
          maxLength={1000}
          rows={4}
          className="input resize-none"
          placeholder="Share your honest experience to help other patients..."
          required
        />
        <p className="text-xs text-neutral-400 text-right mt-1">{comment.length}/1000</p>
      </div>
      <button type="submit" disabled={loading || !rating} className="btn btn-primary w-full justify-center">
        {loading ? <LoadingSpinner size="sm" /> : <><Star className="w-4 h-4" /> Submit Review</>}
      </button>
    </form>
  )
}

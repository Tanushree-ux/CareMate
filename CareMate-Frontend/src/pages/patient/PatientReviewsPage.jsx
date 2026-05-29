import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { getPatientReviews } from '@/api/patient.api'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import Pagination from '@/components/shared/Pagination'
import RatingStars from '@/components/shared/RatingStars'
import { formatRelativeDate } from '@/utils/formatDate'
import * as R from '@/constants/routes'

export default function PatientReviewsPage() {
  const [reviews, setReviews] = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [page, setPage]       = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getPatientReviews({ page, size: 10 })
      .then(r => { const d = r.data?.data; setReviews({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0 }) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [page])

  if (loading) return <PageLoader />

  return (
    <div className="max-w-2xl space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl p-5 text-white flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
          <Star className="w-5 h-5 text-white fill-white" />
        </div>
        <div>
          <p className="font-black font-display">My Reviews</p>
          <p className="text-warning-100 text-xs">{reviews.totalElements} review{reviews.totalElements !== 1 ? 's' : ''} submitted</p>
        </div>
      </div>

      {reviews.content.length === 0 ? (
        <EmptyState icon={Star} title="No reviews yet"
          description="Complete a booking and rate your nurse from the booking detail page."
          action={<Link to={R.PATIENT_BOOKINGS} className="btn btn-secondary">My Bookings</Link>} />
      ) : reviews.content.map(r => (
        <div key={r.id} className="card hover:shadow-card-md transition-all">
          <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
            <div>
              <p className="font-bold text-neutral-900 font-display">Nurse: {r.nurseName}</p>
              <RatingStars rating={r.rating} size="sm" />
            </div>
            <span className="text-xs text-neutral-400 bg-neutral-50 px-2 py-1 rounded-lg">{formatRelativeDate(r.createdAt)}</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">{r.comment}</p>
          {r.nurseReply && (
            <div className="mt-3 pl-4 border-l-4 border-teal-300 bg-teal-50 rounded-r-xl p-3">
              <p className="text-xs font-bold text-teal-700 mb-0.5">Nurse replied:</p>
              <p className="text-sm text-teal-800">{r.nurseReply}</p>
            </div>
          )}
        </div>
      ))}
      <Pagination pageNumber={page} totalPages={reviews.totalPages} onPageChange={setPage} />
    </div>
  )
}
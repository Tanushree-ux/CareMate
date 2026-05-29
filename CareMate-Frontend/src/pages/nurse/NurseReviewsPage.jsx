import { useState } from 'react'
import { Star } from 'lucide-react'
import useNurseReviews from '@/hooks/useNurseReviews'
import ReviewCard from '@/components/nurse/ReviewCard'
import ReviewReplyForm from '@/components/nurse/ReviewReplyForm'
import ReviewStatsWidget from '@/components/nurse/ReviewStatsWidget'
import Pagination from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'

export default function NurseReviewsPage() {
  const [page, setPage]       = useState(0)
  const [replyId, setReplyId] = useState(null)
  const [replyLoading, setReplyLoading] = useState(false)
  const { reviews, stats, loading, reply } = useNurseReviews(page)

  if (loading) return <PageLoader />

  const handleReply = async (reviewId, data) => {
    setReplyLoading(true)
    try { await reply(reviewId, data); setReplyId(null) }
    catch {} finally { setReplyLoading(false) }
  }

  return (
    <div className="max-w-2xl space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl p-5 text-white flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
          <Star className="w-5 h-5 text-white fill-white" />
        </div>
        <div>
          <p className="font-black font-display">My Reviews</p>
          <p className="text-warning-100 text-xs">{reviews.totalElements ?? 0} total reviews</p>
        </div>
      </div>

      <ReviewStatsWidget stats={stats} />

      {reviews.content.length === 0 ? (
        <EmptyState icon={Star} title="No reviews yet" description="Patient reviews will appear here after you complete bookings." />
      ) : reviews.content.map(r => (
        <div key={r.id}>
          <ReviewCard review={r} onReply={!r.nurseReply ? setReplyId : null} />
          {replyId === r.id && (
            <ReviewReplyForm reviewId={r.id} onSubmit={handleReply} onCancel={() => setReplyId(null)} loading={replyLoading} />
          )}
        </div>
      ))}
      <Pagination pageNumber={page} totalPages={reviews.totalPages} onPageChange={setPage} />
    </div>
  )
}
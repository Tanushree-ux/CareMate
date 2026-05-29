import { useState, useEffect } from 'react'
import { Star } from 'lucide-react'
import { getAllReviews, deleteReview } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import AdminReviewTable from '@/components/admin/AdminReviewTable'
import ConfirmModal from '@/components/shared/ConfirmModal'
import Pagination from '@/components/shared/Pagination'
import toast from 'react-hot-toast'

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [page, setPage]       = useState(0)
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const fetch = async (p = page) => {
    setLoading(true)
    getAllReviews({ page: p, size: 10 })
      .then(r => { const d = r.data?.data; setReviews({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0 }) })
      .catch(e => toast.error(extractErrorMessage(e)))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetch(page) }, [page])

  const handleDelete = async () => {
    setDeleting(true)
    try { await deleteReview(deleteId); toast.success('Review deleted'); setDeleteId(null); fetch(page) }
    catch (e) { toast.error(extractErrorMessage(e)) }
    finally { setDeleting(false) }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl p-5 text-white flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
          <Star className="w-5 h-5 text-white fill-white" />
        </div>
        <div>
          <p className="font-black font-display">Review Management</p>
          <p className="text-warning-100 text-xs">{reviews.totalElements} total review{reviews.totalElements !== 1 ? 's' : ''}</p>
        </div>
      </div>
      <AdminReviewTable reviews={reviews.content} onDelete={setDeleteId} />
      <Pagination pageNumber={page} totalPages={reviews.totalPages} onPageChange={setPage} />
      <ConfirmModal open={!!deleteId} title="Delete Review" message="Permanently delete this review? This cannot be undone."
        confirmLabel="Delete" variant="danger" loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  )
}
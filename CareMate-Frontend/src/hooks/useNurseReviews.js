import { useState, useEffect, useCallback } from 'react'
import { getNurseReviews, getNurseReviewStats, replyToReview } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

export default function useNurseReviews(page = 0) {
  const [reviews, setReviews] = useState({ content: [], totalPages: 0 })
  const [stats, setStats]     = useState(null)
  const [loading, setLoading] = useState(true)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const [r, s] = await Promise.all([getNurseReviews({ page, size: 10 }), getNurseReviewStats()])
      const d = r.data?.data
      setReviews({ content: d?.content || [], totalPages: d?.totalPages || 0, pageNumber: d?.pageNumber || 0 })
      setStats(s.data?.data)
    } catch (e) { toast.error(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [page])

  useEffect(() => { fetch() }, [fetch])

  const reply = async (id, data) => {
    try { await replyToReview(id, data); toast.success('Reply posted'); fetch() }
    catch (e) { toast.error(extractErrorMessage(e)); throw e }
  }

  return { reviews, stats, loading, reply, refetch: fetch }
}

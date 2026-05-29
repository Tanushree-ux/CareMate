import { useState, useEffect, useCallback } from 'react'
import { getAllBookings, getBookingsByStatus } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'

export default function useAdminBookings(status = '', page = 0) {
  const [data, setData]       = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const res = status ? await getBookingsByStatus(status, { page, size: 10 }) : await getAllBookings({ page, size: 10 })
      const d = res.data?.data
      setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0, pageNumber: d?.pageNumber || 0 })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [status, page])

  useEffect(() => { fetch() }, [fetch])
  return { data, loading, error, refetch: fetch }
}

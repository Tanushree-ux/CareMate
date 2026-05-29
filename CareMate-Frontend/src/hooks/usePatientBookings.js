import { useState, useEffect, useCallback } from 'react'
import {
  getPatientBookings, getPatientPendingBookings,
  getPatientActiveBookings, getPatientBookingHistory, cancelBooking,
} from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

const FETCHERS = {
  all:     getPatientBookings,
  pending: getPatientPendingBookings,
  active:  getPatientActiveBookings,
  history: getPatientBookingHistory,
}

export default function usePatientBookings(tab = 'all', page = 0) {
  const [data, setData]         = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  const fetch = useCallback(async () => {
    try {
      setLoading(true); setError(null)
      const fn = FETCHERS[tab] || getPatientBookings
      const res = await fn({ page, size: 10 })
      const d = res.data?.data
      setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0, pageNumber: d?.pageNumber || 0 })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [tab, page])

  useEffect(() => { fetch() }, [fetch])

  const cancel = async (id) => {
    try { await cancelBooking(id); toast.success('Booking cancelled'); fetch() }
    catch (e) { toast.error(extractErrorMessage(e)) }
  }

  return { data, loading, error, cancel, refetch: fetch }
}

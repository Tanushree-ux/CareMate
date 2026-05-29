import { useState, useEffect, useCallback } from 'react'
import {
  getNurseBookings, getPendingBookings, getAcceptedBookings,
  getActiveBookings, getBookingHistory, getRejectedBookings,
  acceptBooking, rejectBooking, startBooking, completeBooking,
} from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

const FETCHERS = {
  all:      getNurseBookings,
  pending:  getPendingBookings,
  accepted: getAcceptedBookings,
  active:   getActiveBookings,
  history:  getBookingHistory,
  rejected: getRejectedBookings,
}

export default function useNurseBookings(tab = 'all', page = 0, size = 10) {
  const [data, setData]       = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [actionLoading, setActionLoading] = useState(false)

  const fetch = useCallback(async () => {
    try {
      setLoading(true); setError(null)
      const fn = FETCHERS[tab] || getNurseBookings
      const res = await fn({ page, size })
      const d = res.data?.data
      setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0, pageNumber: d?.pageNumber || 0 })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [tab, page, size])

  useEffect(() => { fetch() }, [fetch])

  const doAction = async (id, action, payload) => {
    try {
      setActionLoading(true)
      const actions = { accept: acceptBooking, reject: rejectBooking, start: startBooking, complete: completeBooking }
      await actions[action](id, payload)
      toast.success(`Booking ${action}ed successfully`)
      fetch()
    } catch (e) { toast.error(extractErrorMessage(e)) }
    finally { setActionLoading(false) }
  }

  return { data, loading, error, actionLoading, refetch: fetch, doAction }
}

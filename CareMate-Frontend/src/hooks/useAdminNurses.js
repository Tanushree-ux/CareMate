import { useState, useEffect, useCallback } from 'react'
import { getAllNurses, getPendingNurses, getVerifiedNurses, getRejectedNurses, verifyNurse, rejectNurse, activateNurse, deactivateNurse } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

const FETCHERS = { all: getAllNurses, pending: getPendingNurses, verified: getVerifiedNurses, rejected: getRejectedNurses }

export default function useAdminNurses(tab = 'all', page = 0) {
  const [data, setData]       = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const fn = FETCHERS[tab] || getAllNurses
      const res = await fn({ page, size: 10 })
      const d = res.data?.data
      setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0, pageNumber: d?.pageNumber || 0 })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [tab, page])

  useEffect(() => { fetch() }, [fetch])

  const doVerify     = async (id, d) => { try { await verifyNurse(id, d); toast.success('Nurse verified'); fetch() } catch (e) { toast.error(extractErrorMessage(e)); throw e } }
  const doReject     = async (id, d) => { try { await rejectNurse(id, d); toast.success('Nurse rejected'); fetch() } catch (e) { toast.error(extractErrorMessage(e)); throw e } }
  const doActivate   = async (id)    => { try { await activateNurse(id); toast.success('Account activated'); fetch() } catch (e) { toast.error(extractErrorMessage(e)) } }
  const doDeactivate = async (id, d) => { try { await deactivateNurse(id, d); toast.success('Account deactivated'); fetch() } catch (e) { toast.error(extractErrorMessage(e)) } }

  return { data, loading, error, doVerify, doReject, doActivate, doDeactivate, refetch: fetch }
}

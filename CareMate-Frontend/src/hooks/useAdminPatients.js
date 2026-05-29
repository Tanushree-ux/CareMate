import { useState, useEffect, useCallback } from 'react'
import { getAllPatients, getActivePatients, getInactivePatients, activatePatient, deactivatePatient } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

const FETCHERS = { all: getAllPatients, active: getActivePatients, inactive: getInactivePatients }

export default function useAdminPatients(tab = 'all', page = 0) {
  const [data, setData]       = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const res = await (FETCHERS[tab] || getAllPatients)({ page, size: 10 })
      const d = res.data?.data
      setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0, pageNumber: d?.pageNumber || 0 })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [tab, page])

  useEffect(() => { fetch() }, [fetch])

  const doActivate   = async (id)    => { try { await activatePatient(id); toast.success('Account activated'); fetch() } catch (e) { toast.error(extractErrorMessage(e)) } }
  const doDeactivate = async (id, d) => { try { await deactivatePatient(id, d); toast.success('Account deactivated'); fetch() } catch (e) { toast.error(extractErrorMessage(e)) } }

  return { data, loading, error, doActivate, doDeactivate, refetch: fetch }
}

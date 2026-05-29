import { useState, useEffect } from 'react'
import { getPatientDashboard } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'

export default function usePatientDashboard() {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)
  const fetch = async () => {
    try { setLoading(true); const r = await getPatientDashboard(); setData(r.data?.data) }
    catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }
  useEffect(() => { fetch() }, [])
  return { data, loading, error, refetch: fetch }
}

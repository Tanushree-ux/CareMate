import { useState, useEffect } from 'react'
import { getNurseDashboard } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'

export default function useNurseDashboard() {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  const fetch = async () => {
    try {
      setLoading(true); setError(null)
      const res = await getNurseDashboard()
      setData(res.data?.data)
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])
  return { data, loading, error, refetch: fetch }
}

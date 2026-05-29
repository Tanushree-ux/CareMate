import { useState, useEffect } from 'react'
import { getNurseEarnings, getNurseMonthlyEarnings, getNurseEarningsBreakdown } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'

export default function useNurseEarnings() {
  const [earnings, setEarnings]   = useState(null)
  const [monthly, setMonthly]     = useState([])
  const [breakdown, setBreakdown] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState(null)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true)
        const [e, m, b] = await Promise.all([
          getNurseEarnings(), getNurseMonthlyEarnings(), getNurseEarningsBreakdown(),
        ])
        setEarnings(e.data?.data)
        setMonthly(m.data?.data || [])
        setBreakdown(b.data?.data || [])
      } catch (err) { setError(extractErrorMessage(err)) }
      finally { setLoading(false) }
    }
    fetchAll()
  }, [])

  return { earnings, monthly, breakdown, loading, error }
}

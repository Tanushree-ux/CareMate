import { useState, useEffect } from 'react'
import { getNurseBookingStats } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'

export default function useNurseStats() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    getNurseBookingStats()
      .then(r => setStats(r.data?.data))
      .catch(e => setError(extractErrorMessage(e)))
      .finally(() => setLoading(false))
  }, [])
  return { stats, loading, error }
}

import { useState, useCallback } from 'react'
import { getPricingPreview } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'

/**
 * Hook for fetching pricing preview.
 * Usage: const { pricing, loading, fetch } = usePricingPreview()
 * Call fetch({ nurseId, bookingDuration, startDate, endDate })
 */
export default function usePricingPreview() {
  const [pricing, setPricing]   = useState(null)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)

  const fetch = useCallback(async (params) => {
    if (!params.nurseId || !params.bookingDuration || !params.startDate || !params.endDate) {
      setPricing(null); return
    }
    try {
      setLoading(true); setError(null)
      const r = await getPricingPreview(params)
      setPricing(r.data?.data)
    } catch (e) {
      setError(extractErrorMessage(e))
      setPricing(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const clear = () => { setPricing(null); setError(null) }

  return { pricing, loading, error, fetch, clear }
}

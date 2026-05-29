import { useState, useEffect, useCallback } from 'react'
import { searchNurses } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import useDebounce from './useDebounce'

export default function useNurseSearch() {
  const [filters, setFilters] = useState({ serviceCategory: '', nurseType: '', gender: '', bookingDuration: '', minExperience: '', minRating: '' })
  const [page, setPage]       = useState(0)
  const [data, setData]       = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)
  const debouncedFilters      = useDebounce(filters, 500)

  const fetch = useCallback(async () => {
    try {
      setLoading(true); setError(null)
      const params = { page, size: 12 }
      Object.entries(debouncedFilters).forEach(([k, v]) => { if (v) params[k] = v })
      const res = await searchNurses(params)
      const d = res.data?.data
      setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0 })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [debouncedFilters, page])

  useEffect(() => { fetch() }, [fetch])

  const updateFilter = (key, value) => { setFilters((f) => ({ ...f, [key]: value })); setPage(0) }
  const clearFilters = () => { setFilters({ serviceCategory: '', nurseType: '', gender: '', bookingDuration: '', minExperience: '', minRating: '' }); setPage(0) }

  return { data, loading, error, filters, updateFilter, clearFilters, page, setPage }
}

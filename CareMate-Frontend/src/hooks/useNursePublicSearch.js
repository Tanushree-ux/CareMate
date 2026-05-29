import { useState, useEffect, useCallback } from 'react'
import { searchNursesPublic } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import useDebounce from './useDebounce'

/**
 * Public nurse search — uses /nurse/search (no auth needed)
 */
export default function useNursePublicSearch() {
  const [filters, setFilters] = useState({
    serviceCategory: '', nurseType: '', gender: '',
    bookingDuration: '', minExperience: '', minRating: '',
  })
  const [page, setPage]       = useState(0)
  const [data, setData]       = useState({ content: [], totalPages: 0, totalElements: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)
  const debounced             = useDebounce(filters, 500)

  const fetch = useCallback(async () => {
    try {
      setLoading(true); setError(null)
      const params = { page, size: 12 }
      Object.entries(debounced).forEach(([k, v]) => { if (v) params[k] = v })
      const res = await searchNursesPublic(params)
      const d = res.data?.data
      setData({ content: d?.content || [], totalPages: d?.totalPages || 0, totalElements: d?.totalElements || 0 })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }, [debounced, page])

  useEffect(() => { fetch() }, [fetch])

  const updateFilter = (key, val) => { setFilters(f => ({ ...f, [key]: val })); setPage(0) }
  const clearFilters = () => {
    setFilters({ serviceCategory: '', nurseType: '', gender: '', bookingDuration: '', minExperience: '', minRating: '' })
    setPage(0)
  }

  return { data, loading, error, filters, updateFilter, clearFilters, page, setPage }
}

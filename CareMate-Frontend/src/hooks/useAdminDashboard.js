import { useState, useEffect } from 'react'
import { getAdminDashboard, getAdminBookingStats, getAdminRevenueStats, getAdminNurseStats } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'

export default function useAdminDashboard() {
  const [dashboard, setDashboard]   = useState(null)
  const [bookingStats, setBooking]  = useState(null)
  const [revenueStats, setRevenue]  = useState(null)
  const [nurseStats, setNurseStats] = useState(null)
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true)
        const [d, b, r, n] = await Promise.all([
          getAdminDashboard(), getAdminBookingStats(), getAdminRevenueStats(), getAdminNurseStats(),
        ])
        setDashboard(d.data?.data)
        setBooking(b.data?.data)
        setRevenue(r.data?.data)
        setNurseStats(n.data?.data)
      } catch (e) { setError(extractErrorMessage(e)) }
      finally { setLoading(false) }
    }
    fetchAll()
  }, [])

  return { dashboard, bookingStats, revenueStats, nurseStats, loading, error }
}

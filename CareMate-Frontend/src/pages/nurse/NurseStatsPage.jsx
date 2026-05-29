import { useEffect, useState } from 'react'
import { getNurseBookingStats } from '@/api/nurse.api'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import StatsCard from '@/components/shared/StatsCard'
import { formatCurrency } from '@/utils/formatCurrency'
import { BookOpen, CheckCircle, XCircle, Clock, TrendingUp, Activity, BarChart2 } from 'lucide-react'

export default function NurseStatsPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { getNurseBookingStats().then(r => setStats(r.data?.data)).finally(() => setLoading(false)) }, [])
  if (loading) return <PageLoader />

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="bg-gradient-to-r from-primary-600 to-violet-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <BarChart2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-primary-200 text-sm font-medium">Booking Analytics</p>
            <p className="text-xl font-black font-display">{stats?.totalBookings ?? 0} total bookings</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        <StatsCard label="Total Bookings"     value={stats?.totalBookings ?? 0}     icon={BookOpen}    color="primary" />
        <StatsCard label="Completed"          value={stats?.completedBookings ?? 0} icon={CheckCircle} color="success" />
        <StatsCard label="Pending"            value={stats?.pendingBookings ?? 0}   icon={Clock}       color="warning" />
        <StatsCard label="Rejected"           value={stats?.rejectedBookings ?? 0}  icon={XCircle}     color="danger" />
        <StatsCard label="Active"             value={stats?.activeBookings ?? 0}    icon={Activity}    color="teal" />
        <StatsCard label="Revenue This Month" value={formatCurrency(stats?.revenueThisMonth)} icon={TrendingUp} color="success" />
      </div>

      {stats?.acceptanceRate !== undefined && (
        <div className="card">
          <p className="text-sm font-bold text-neutral-700 mb-3 font-display">Acceptance Rate</p>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-3 bg-neutral-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-success-500 to-teal-500 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(stats.acceptanceRate, 100)}%` }} />
            </div>
            <span className="text-xl font-black text-success-700 w-16 text-right font-display">{stats.acceptanceRate?.toFixed(1)}%</span>
          </div>
          <p className="text-xs text-neutral-400 mt-2">Based on accepted vs total pending bookings</p>
        </div>
      )}

      {stats?.topServiceCategories?.length > 0 && (
        <div className="card">
          <h3 className="font-bold text-neutral-800 mb-4 font-display">Top Service Categories</h3>
          <div className="space-y-3">
            {stats.topServiceCategories.map((c, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-black text-neutral-400 w-5">#{i+1}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-neutral-700">{c.category?.replace(/_/g,' ')}</span>
                    <span className="text-xs font-bold text-neutral-900">{c.count}</span>
                  </div>
                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary-400 to-teal-400 rounded-full"
                      style={{ width: `${stats.totalBookings ? (c.count/stats.totalBookings)*100 : 0}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
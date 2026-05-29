import useAdminDashboard from '@/hooks/useAdminDashboard'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import AdminRevenueChart from '@/components/admin/AdminRevenueChart'
import AdminBookingStatsWidget from '@/components/admin/AdminBookingStatsWidget'
import AdminNurseStatsWidget from '@/components/admin/AdminNurseStatsWidget'
import StatsCard from '@/components/shared/StatsCard'
import { formatCurrency } from '@/utils/formatCurrency'
import { DollarSign, TrendingUp, TrendingDown, Calendar, Award, BarChart2 } from 'lucide-react'

export default function AdminRevenueStatsPage() {
  const { revenueStats: r, bookingStats, nurseStats, loading } = useAdminDashboard()
  if (loading) return <PageLoader />
  return (
    <div className="space-y-7 animate-fade-in-up">
      <div className="bg-gradient-to-r from-success-600 to-teal-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <BarChart2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-success-200 text-sm font-medium">Total Platform Revenue</p>
            <p className="text-3xl font-black font-display">{formatCurrency(r?.totalRevenue)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard label="This Month"        value={formatCurrency(r?.revenueThisMonth)}  icon={TrendingUp}  color="success" />
        <StatsCard label="Last Month"        value={formatCurrency(r?.revenueLastMonth)}  icon={TrendingDown} color="neutral" />
        <StatsCard label="This Year"         value={formatCurrency(r?.revenueThisYear)}   icon={Calendar}    color="teal" />
        <StatsCard label="Avg Booking Value" value={formatCurrency(r?.averageBookingValue)} icon={Award}     color="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-bold text-neutral-800 mb-4 font-display">Booking Statistics</h3>
          <AdminBookingStatsWidget stats={bookingStats} />
        </div>
        <div className="card">
          <h3 className="font-bold text-neutral-800 mb-4 font-display">Nurse Analytics</h3>
          <AdminNurseStatsWidget stats={nurseStats} />
        </div>
      </div>
    </div>
  )
}
import { Link } from 'react-router-dom'
import { TrendingUp, AlertCircle } from 'lucide-react'
import useAdminDashboard from '@/hooks/useAdminDashboard'
import AdminDashboardKPIs from '@/components/admin/AdminDashboardKPIs'
import AdminBookingStatsWidget from '@/components/admin/AdminBookingStatsWidget'
import AdminNurseStatsWidget from '@/components/admin/AdminNurseStatsWidget'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { formatCurrency } from '@/utils/formatCurrency'
import * as R from '@/constants/routes'

export default function AdminDashboardPage() {
  const { dashboard: d, bookingStats, nurseStats, revenueStats: r, loading } = useAdminDashboard()
  if (loading) return <PageLoader />
  return (
    <div className="space-y-7 animate-fade-in-up">
      <div>
        <h2 className="text-2xl font-black text-neutral-900 font-display mb-0.5">Admin Dashboard</h2>
        <p className="text-neutral-500 text-sm">Platform overview and key metrics</p>
      </div>

      {/* Alert for pending verifications */}
      {d?.pendingVerificationNurses > 0 && (
        <div className="flex items-center gap-4 bg-warning-50 border-2 border-warning-200 rounded-2xl px-5 py-4">
          <AlertCircle className="w-5 h-5 text-warning-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-bold text-warning-900 text-sm">{d.pendingVerificationNurses} nurse license{d.pendingVerificationNurses !== 1 ? 's' : ''} pending verification</p>
            <p className="text-warning-700 text-xs mt-0.5">Review submissions to maintain platform quality.</p>
          </div>
          <Link to={R.ADMIN_NURSES} className="btn btn-sm bg-warning-600 text-white hover:bg-warning-700 flex-shrink-0">Review Now</Link>
        </div>
      )}

      <AdminDashboardKPIs dashboard={d} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-neutral-900 font-display">Booking Stats</h3>
            <Link to={R.ADMIN_BOOKINGS} className="text-xs text-primary-600 font-semibold hover:underline">View all →</Link>
          </div>
          <AdminBookingStatsWidget stats={bookingStats} />
        </div>
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-neutral-900 font-display">Nurse Overview</h3>
            <Link to={R.ADMIN_NURSES} className="text-xs text-primary-600 font-semibold hover:underline">Manage →</Link>
          </div>
          <AdminNurseStatsWidget stats={nurseStats} />
        </div>
      </div>

      {r && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'This Month Revenue', value: formatCurrency(r.revenueThisMonth), change: r.revenueLastMonth ? Math.round(((r.revenueThisMonth - r.revenueLastMonth) / r.revenueLastMonth) * 100) : null },
            { label: 'Last Month Revenue', value: formatCurrency(r.revenueLastMonth) },
            { label: 'Avg Booking Value',  value: formatCurrency(r.averageBookingValue) },
          ].map(item => (
            <div key={item.label} className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-5 text-white">
              <p className="text-primary-200 text-xs font-bold uppercase tracking-wider mb-2">{item.label}</p>
              <p className="text-2xl font-black font-display">{item.value}</p>
              {item.change !== null && item.change !== undefined && (
                <p className={`text-xs mt-1 font-semibold ${item.change >= 0 ? 'text-teal-300' : 'text-rose-300'}`}>
                  {item.change >= 0 ? '↑' : '↓'} {Math.abs(item.change)}% vs last month
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
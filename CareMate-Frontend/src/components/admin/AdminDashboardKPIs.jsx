import { Users, UserCheck, BookOpen, DollarSign, Star, CreditCard, Activity, Clock } from 'lucide-react'
import StatsCard from '@/components/shared/StatsCard'
import { formatCurrency } from '@/utils/formatCurrency'

export default function AdminDashboardKPIs({ dashboard: d }) {
  if (!d) return null
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard label="Total Nurses"   value={d.totalNurses ?? 0}   icon={UserCheck}  color="teal"    subtext={`${d.verifiedNurses ?? 0} verified`} />
        <StatsCard label="Total Patients" value={d.totalPatients ?? 0} icon={Users}      color="primary" subtext={`${d.activePatients ?? 0} active`} />
        <StatsCard label="Total Bookings" value={d.totalBookings ?? 0} icon={BookOpen}   color="warning" subtext={`${d.activeBookings ?? 0} active now`} />
        <StatsCard label="Total Revenue"  value={formatCurrency(d.totalRevenue)} icon={DollarSign} color="success" subtext={`${formatCurrency(d.revenueThisMonth)} this month`} />
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard label="Pending Verify" value={d.pendingVerificationNurses ?? 0} icon={Clock}     color="warning" subtext="awaiting review" />
        <StatsCard label="Active Bookings" value={d.activeBookings ?? 0}            icon={Activity}  color="teal" />
        <StatsCard label="Platform Rating" value={d.platformAverageRating ? `${d.platformAverageRating.toFixed(1)} / 5` : '—'} icon={Star} color="violet" subtext={`${d.totalReviews ?? 0} reviews`} />
        <StatsCard label="Active Subs"     value={d.totalActiveSubscriptions ?? 0} icon={CreditCard} color="primary" subtext="paid subscribers" />
      </div>
    </div>
  )
}
import { BookOpen, CheckCircle, Clock, DollarSign, Star, Activity, TrendingUp, Bell } from 'lucide-react'
import StatsCard from '@/components/shared/StatsCard'
import { formatCurrency } from '@/utils/formatCurrency'

export default function NurseDashboardStats({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard label="Total Bookings"  value={data.totalBookings ?? 0}     icon={BookOpen}    color="primary" />
        <StatsCard label="Active Now"      value={data.activeBookings ?? 0}    icon={Activity}    color="teal" />
        <StatsCard label="Completed"       value={data.completedBookings ?? 0} icon={CheckCircle} color="success" />
        <StatsCard label="Pending"         value={data.pendingBookings ?? 0}   icon={Clock}       color="warning" />
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        <StatsCard label="Total Earnings"  value={formatCurrency(data.totalEarnings)}   icon={DollarSign}  color="success" />
        <StatsCard label="This Month"      value={formatCurrency(data.monthlyEarnings)} icon={TrendingUp}  color="primary" />
        <StatsCard label="Avg Rating"      value={data.averageRating ? `${data.averageRating.toFixed(1)} ★` : 'N/A'} icon={Star} color="warning" subtext={`${data.totalReviews ?? 0} reviews`} />
      </div>
    </div>
  )
}
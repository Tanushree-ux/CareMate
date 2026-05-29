import { BookOpen, CheckCircle, XCircle, Clock, Activity, DollarSign } from 'lucide-react'
import StatsCard from '@/components/shared/StatsCard'
import { formatCurrency } from '@/utils/formatCurrency'

export default function AdminBookingStatsWidget({ stats }) {
  if (!stats) return null
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      <StatsCard label="Total Bookings"   value={stats.totalBookings ?? 0}     icon={BookOpen}    color="primary" />
      <StatsCard label="Pending"          value={stats.pendingBookings ?? 0}   icon={Clock}       color="warning" />
      <StatsCard label="Active"           value={stats.activeBookings ?? 0}    icon={Activity}    color="teal" />
      <StatsCard label="Completed"        value={stats.completedBookings ?? 0} icon={CheckCircle} color="success" />
      <StatsCard label="Cancelled"        value={stats.cancelledBookings ?? 0} icon={XCircle}     color="danger" />
      <StatsCard label="Revenue"          value={formatCurrency(stats.totalRevenue)} icon={DollarSign} color="success" />
    </div>
  )
}

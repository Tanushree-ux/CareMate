import { BookOpen, Activity, CheckCircle, XCircle, DollarSign, Bell, Heart, CreditCard } from 'lucide-react'
import StatsCard from '@/components/shared/StatsCard'
import { formatCurrency } from '@/utils/formatCurrency'

export default function PatientDashboardStats({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard label="Total Bookings" value={data.totalBookings ?? 0}    icon={BookOpen}    color="primary" />
        <StatsCard label="Active"         value={data.activeBookings ?? 0}   icon={Activity}    color="teal" />
        <StatsCard label="Completed"      value={data.completedBookings ?? 0} icon={CheckCircle} color="success" />
        <StatsCard label="Cancelled"      value={data.cancelledBookings ?? 0} icon={XCircle}     color="danger" />
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard label="Amount Spent"   value={formatCurrency(data.totalAmountSpent)} icon={DollarSign}  color="warning" />
        <StatsCard label="Notifications"  value={data.unreadNotifications ?? 0}         icon={Bell}        color="primary" />
        <StatsCard label="Favourites"     value={data.favouriteNursesCount ?? 0}        icon={Heart}       color="rose" />
        <div className="bg-gradient-to-br from-violet-500 to-violet-700 rounded-2xl p-4 border-l-4 border-l-violet-600 text-white">
          <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center mb-2">
            <CreditCard className="w-4 h-4 text-white" />
          </div>
          <p className="text-violet-200 text-xs font-bold uppercase tracking-wider">Subscription</p>
          <p className="text-xl font-black font-display">{data.currentSubscriptionPlan || 'BASIC'}</p>
        </div>
      </div>
    </div>
  )
}
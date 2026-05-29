import { Link } from 'react-router-dom'
import { Bell, ArrowRight, Calendar, BookOpen, DollarSign, Star } from 'lucide-react'
import useNurseDashboard from '@/hooks/useNurseDashboard'
import useNurseProfile from '@/hooks/useNurseProfile'
import NurseDashboardStats from '@/components/nurse/NurseDashboardStats'
import StatusToggle from '@/components/nurse/StatusToggle'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import { useAuth } from '@/context/AuthContext'
import * as R from '@/constants/routes'

export default function NurseDashboardPage() {
  const { data, loading, error } = useNurseDashboard()
  const { profile, changeStatus } = useNurseProfile()
  const { email } = useAuth()
  if (loading) return <PageLoader />
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-teal-600 via-teal-700 to-primary-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="relative z-10">
          <p className="text-teal-200 text-sm font-medium mb-1">Welcome back!</p>
          <h2 className="text-2xl font-black font-display mb-3">{email?.split('@')[0]}</h2>
          <StatusToggle currentStatus={profile?.status} onChange={changeStatus} />
        </div>
      </div>

      <ApiErrorAlert message={error} />
      <NurseDashboardStats data={data} />

      {data?.unreadNotifications > 0 && (
        <Link to={R.NURSE_NOTIFICATIONS}
          className="flex items-center gap-3 bg-primary-50 border-2 border-primary-200 rounded-2xl px-5 py-3.5 hover:bg-primary-100 transition-colors group">
          <div className="w-9 h-9 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Bell className="w-4 h-4 text-primary-600" />
          </div>
          <span className="font-semibold text-primary-800 text-sm flex-1">
            {data.unreadNotifications} unread notification{data.unreadNotifications !== 1 ? 's' : ''}
          </span>
          <ArrowRight className="w-4 h-4 text-primary-400 group-hover:translate-x-1 transition-transform" />
        </Link>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'My Schedule', to: R.NURSE_SCHEDULE,    icon: Calendar,  color: 'bg-teal-50 text-teal-700 border-teal-200' },
          { label: 'Bookings',    to: R.NURSE_BOOKINGS,    icon: BookOpen,  color: 'bg-primary-50 text-primary-700 border-primary-200' },
          { label: 'Earnings',    to: R.NURSE_EARNINGS,    icon: DollarSign,color: 'bg-success-50 text-success-700 border-success-200' },
          { label: 'Reviews',     to: R.NURSE_REVIEWS,     icon: Star,      color: 'bg-warning-50 text-warning-700 border-warning-200' },
        ].map(item => (
          <Link key={item.to} to={item.to}
            className={`border-2 ${item.color} rounded-2xl p-4 text-center hover:shadow-card transition-all duration-200 group`}>
            <item.icon className="w-5 h-5 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs font-bold">{item.label}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
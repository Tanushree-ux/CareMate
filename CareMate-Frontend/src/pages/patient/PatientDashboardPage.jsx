import { Link } from 'react-router-dom'
import { Search, BookOpen, Heart, CreditCard, Bell, ArrowRight } from 'lucide-react'
import usePatientDashboard from '@/hooks/usePatientDashboard'
import PatientDashboardStats from '@/components/patient/PatientDashboardStats'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import { useAuth } from '@/context/AuthContext'
import * as R from '@/constants/routes'

export default function PatientDashboardPage() {
  const { data, loading, error } = usePatientDashboard()
  const { email } = useAuth()
  if (loading) return <PageLoader />
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-teal-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="relative z-10 flex items-start justify-between flex-wrap gap-3">
          <div>
            <p className="text-primary-200 text-sm font-medium mb-1">Welcome back!</p>
            <h2 className="text-2xl font-black font-display">{email?.split('@')[0]}</h2>
            {data?.currentSubscriptionPlan && data.currentSubscriptionPlan !== 'BASIC' && (
              <span className="inline-block mt-2 text-xs font-bold bg-white/20 px-3 py-1 rounded-full">
                {data.currentSubscriptionPlan} Plan Active ✓
              </span>
            )}
          </div>
          <Link to={R.PATIENT_CREATE_BOOKING}
            className="btn bg-white text-primary-700 hover:bg-primary-50 shadow-md flex-shrink-0 font-bold">
            Book a Nurse <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <ApiErrorAlert message={error} />
      <PatientDashboardStats data={data} />

      {data?.unreadNotifications > 0 && (
        <Link to={R.PATIENT_NOTIFICATIONS}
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
          { label: 'Find a Nurse',  to: R.PATIENT_BROWSE_NURSES,  icon: Search,    color: 'bg-primary-50 text-primary-700 border-primary-200' },
          { label: 'My Bookings',   to: R.PATIENT_BOOKINGS,        icon: BookOpen,  color: 'bg-teal-50 text-teal-700 border-teal-200' },
          { label: 'Favourites',    to: R.PATIENT_FAVOURITES,      icon: Heart,     color: 'bg-rose-50 text-rose-700 border-rose-200' },
          { label: 'Subscription',  to: R.PATIENT_SUBSCRIPTION,    icon: CreditCard,color: 'bg-violet-50 text-violet-700 border-violet-200' },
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
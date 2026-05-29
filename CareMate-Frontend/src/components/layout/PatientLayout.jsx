import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { LayoutDashboard, User, Search, BookOpen, Star, Heart, CreditCard, Bell } from 'lucide-react'
import * as R from '@/constants/routes'
import Sidebar from './Sidebar'
import MobileSidebar from './MobileSidebar'
import Topbar from './Topbar'

const NAV = [
  { to: R.PATIENT_DASHBOARD,      label: 'Dashboard',     icon: LayoutDashboard },
  { to: R.PATIENT_PROFILE,        label: 'My Profile',    icon: User },
  { to: R.PATIENT_BROWSE_NURSES,  label: 'Find Nurses',   icon: Search },
  { to: R.PATIENT_BOOKINGS,       label: 'My Bookings',   icon: BookOpen },
  { to: R.PATIENT_REVIEWS,        label: 'My Reviews',    icon: Star },
  { to: R.PATIENT_FAVOURITES,     label: 'Favourites',    icon: Heart },
  { to: R.PATIENT_SUBSCRIPTION,   label: 'Subscription',  icon: CreditCard },
  { to: R.PATIENT_NOTIFICATIONS,  label: 'Notifications', icon: Bell },
]

const getTitle = (pathname) => {
  if (pathname.includes('/patient/nurses/') && pathname.includes('/')) return 'Nurse Profile'
  if (pathname.includes('/patient/bookings/new'))    return 'Book a Nurse'
  if (pathname.includes('/patient/bookings/'))       return 'Booking Details'
  if (pathname.includes('/patient/pricing'))         return 'Pricing Preview'
  const TITLES = {
    [R.PATIENT_DASHBOARD]:      'Dashboard',
    [R.PATIENT_PROFILE]:        'My Profile',
    [R.PATIENT_BROWSE_NURSES]:  'Find a Nurse',
    [R.PATIENT_BOOKINGS]:       'My Bookings',
    [R.PATIENT_REVIEWS]:        'My Reviews',
    [R.PATIENT_FAVOURITES]:     'Favourite Nurses',
    [R.PATIENT_SUBSCRIPTION]:   'Subscription Plans',
    [R.PATIENT_NOTIFICATIONS]:  'Notifications',
  }
  return TITLES[pathname] || 'CareMate'
}

export default function PatientLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar navItems={NAV} />
      </div>
      <MobileSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} navItems={NAV} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={getTitle(location.pathname)} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

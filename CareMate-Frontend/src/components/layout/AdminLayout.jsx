import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Users, UserCheck, BookOpen,
  Star, CreditCard, BarChart2, Megaphone,
} from 'lucide-react'
import * as R from '@/constants/routes'
import Sidebar from './Sidebar'
import MobileSidebar from './MobileSidebar'
import Topbar from './Topbar'

const NAV = [
  { to: R.ADMIN_DASHBOARD,     label: 'Dashboard',      icon: LayoutDashboard },
  { to: R.ADMIN_NURSES,        label: 'Nurses',         icon: UserCheck },
  { to: R.ADMIN_PATIENTS,      label: 'Patients',       icon: Users },
  { to: R.ADMIN_BOOKINGS,      label: 'Bookings',       icon: BookOpen },
  { to: R.ADMIN_REVIEWS,       label: 'Reviews',        icon: Star },
  { to: R.ADMIN_SUBSCRIPTIONS, label: 'Subscriptions',  icon: CreditCard },
  { to: R.ADMIN_REVENUE,       label: 'Revenue & Stats',icon: BarChart2 },
  { to: R.ADMIN_BROADCAST,     label: 'Broadcast',      icon: Megaphone },
]

const TITLES = {
  [R.ADMIN_DASHBOARD]:     'Admin Dashboard',
  [R.ADMIN_NURSES]:        'Nurse Management',
  [R.ADMIN_PATIENTS]:      'Patient Management',
  [R.ADMIN_BOOKINGS]:      'Booking Management',
  [R.ADMIN_REVIEWS]:       'Review Management',
  [R.ADMIN_SUBSCRIPTIONS]: 'Subscription Management',
  [R.ADMIN_REVENUE]:       'Revenue & Analytics',
  [R.ADMIN_BROADCAST]:     'Broadcast Notification',
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const title = TITLES[location.pathname] || 'Admin Panel'

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar navItems={NAV} />
      </div>
      <MobileSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} navItems={NAV} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

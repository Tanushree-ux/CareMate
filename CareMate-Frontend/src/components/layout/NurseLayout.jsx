import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, User, ShieldCheck, CalendarDays,
  BookOpen, Star, DollarSign, Bell, BarChart2,
} from 'lucide-react'
import * as R from '@/constants/routes'
import Sidebar from './Sidebar'
import MobileSidebar from './MobileSidebar'
import Topbar from './Topbar'

const NAV = [
  { to: R.NURSE_DASHBOARD,    label: 'Dashboard',      icon: LayoutDashboard },
  { to: R.NURSE_PROFILE,      label: 'My Profile',     icon: User },
  { to: R.NURSE_LICENSE,      label: 'License',        icon: ShieldCheck },
  { to: R.NURSE_SCHEDULE,     label: 'My Schedule',    icon: CalendarDays },
  { to: R.NURSE_BOOKINGS,     label: 'Bookings',       icon: BookOpen },
  { to: R.NURSE_REVIEWS,      label: 'Reviews',        icon: Star },
  { to: R.NURSE_EARNINGS,     label: 'Earnings',       icon: DollarSign },
  { to: R.NURSE_STATS,        label: 'Stats',          icon: BarChart2 },
  { to: R.NURSE_NOTIFICATIONS,label: 'Notifications',  icon: Bell },
]

const TITLES = {
  [R.NURSE_DASHBOARD]:    'Dashboard',
  [R.NURSE_PROFILE]:      'My Profile',
  [R.NURSE_LICENSE]:      'License & Verification',
  [R.NURSE_SCHEDULE]:     'My Schedule',
  [R.NURSE_BOOKINGS]:     'Bookings',
  [R.NURSE_REVIEWS]:      'Reviews',
  [R.NURSE_EARNINGS]:     'Earnings',
  [R.NURSE_STATS]:        'Stats & Analytics',
  [R.NURSE_NOTIFICATIONS]:'Notifications',
}

export default function NurseLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const title = TITLES[location.pathname] || 'CareMate'

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar navItems={NAV} />
      </div>
      {/* Mobile sidebar */}
      <MobileSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} navItems={NAV} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

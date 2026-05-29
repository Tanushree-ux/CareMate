import { Menu } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import NotificationBell from '@/components/shared/NotificationBell'
import { ROLES } from '@/utils/roleHelpers'

const ROLE_COLORS = {
  NURSE:   'from-teal-500 to-teal-700',
  PATIENT: 'from-primary-500 to-primary-700',
  ADMIN:   'from-neutral-700 to-neutral-900',
}

export default function Topbar({ title, onMenuClick }) {
  const { email, role } = useAuth()
  const showNotifications = role !== ROLES.ADMIN
  const gradient = ROLE_COLORS[role] || ROLE_COLORS.PATIENT

  return (
    <header className="h-14 bg-white border-b border-neutral-100 flex items-center px-4 gap-3 sticky top-0 z-30 shadow-sm">
      <button onClick={onMenuClick}
        className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-neutral-100 transition-colors">
        <Menu className="w-5 h-5 text-neutral-600" />
      </button>
      <h1 className="text-base font-bold text-neutral-800 flex-1 truncate font-display">{title}</h1>
      <div className="flex items-center gap-2.5">
        {showNotifications && <NotificationBell />}
        <div className="flex items-center gap-2 px-2 py-1 rounded-xl hover:bg-neutral-50 cursor-default transition-colors">
          <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xs font-black flex-shrink-0`}>
            {email?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className="text-sm text-neutral-700 hidden sm:block max-w-[140px] truncate font-medium">{email}</span>
        </div>
      </div>
    </header>
  )
}
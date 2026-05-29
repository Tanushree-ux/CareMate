import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut, ChevronLeft } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '@/context/AuthContext'
import toast from 'react-hot-toast'

export default function Sidebar({ navItems, onClose }) {
  const { logout, email, role } = useAuth()
  const navigate = useNavigate()

  const roleColors = {
    NURSE:   { bg: 'from-teal-500 to-teal-700',    accent: 'text-teal-600',   activeBg: 'bg-teal-50 text-teal-700',    dot: 'bg-teal-500' },
    PATIENT: { bg: 'from-primary-500 to-primary-700', accent: 'text-primary-600', activeBg: 'bg-primary-50 text-primary-700', dot: 'bg-primary-500' },
    ADMIN:   { bg: 'from-neutral-700 to-neutral-900', accent: 'text-neutral-600',  activeBg: 'bg-neutral-100 text-neutral-900',  dot: 'bg-neutral-500' },
  }
  const colors = roleColors[role] || roleColors.PATIENT

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  return (
    <aside className="flex flex-col h-full bg-white border-r border-neutral-100 w-64 shadow-sm">
      {/* Brand */}
      <div className={`bg-gradient-to-br ${colors.bg} px-5 py-5`}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
              <rect x="13" y="4" width="6" height="24" rx="2" fill="white"/>
              <rect x="4" y="13" width="24" height="6" rx="2" fill="white"/>
            </svg>
          </div>
          <span className="text-lg font-black text-white tracking-tight font-display">CareMate</span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className={`w-2 h-2 rounded-full ${colors.dot} ring-2 ring-white/50`} />
          <span className="text-white/80 text-xs font-medium capitalize">{role?.toLowerCase() ?? 'User'} Portal</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150',
                isActive
                  ? colors.activeBg + ' shadow-sm'
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
              )}
            >
              {({ isActive }) => (
                <>
                  <div className={clsx('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors',
                    isActive ? 'bg-white shadow-sm' : 'bg-neutral-100 group-hover:bg-neutral-200'
                  )}>
                    <Icon className={clsx('w-3.5 h-3.5', isActive ? colors.accent : 'text-neutral-500')} />
                  </div>
                  {item.label}
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-neutral-100 p-4 space-y-2">
        <div className="flex items-center gap-2 px-3 py-2 bg-neutral-50 rounded-xl">
          <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${colors.bg} flex items-center justify-center text-white text-xs font-black flex-shrink-0`}>
            {email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-neutral-400 truncate">{email}</p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold text-neutral-500 hover:bg-danger-50 hover:text-danger-600 transition-all duration-150">
          <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center">
            <LogOut className="w-3.5 h-3.5" />
          </div>
          Sign Out
        </button>
      </div>
    </aside>
  )
}
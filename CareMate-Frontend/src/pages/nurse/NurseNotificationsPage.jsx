import { useState, useEffect } from 'react'
import { Bell, CheckCheck, BellOff } from 'lucide-react'
import { getNurseNotifications, markNurseNotificationRead, markAllNurseNotificationsRead } from '@/api/nurse.api'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import NotificationItem from '@/components/shared/NotificationItem'
import Pagination from '@/components/shared/Pagination'
import toast from 'react-hot-toast'

export default function NurseNotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [page, setPage]             = useState(0)
  const [loading, setLoading]       = useState(true)

  const fetch = async (p = 0) => {
    try {
      setLoading(true)
      const r = await getNurseNotifications({ page: p, size: 20 })
      const d = r.data?.data
      setNotifications(d?.content || [])
      setTotalPages(d?.totalPages || 0)
    } catch { toast.error('Failed to load notifications') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch(page) }, [page])

  const handleRead = async (id) => {
    await markNurseNotificationRead(id)
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
  }

  const handleMarkAll = async () => {
    await markAllNurseNotificationsRead()
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
    toast.success('All notifications marked as read')
  }

  const unreadCount = notifications.filter(n => !n.isRead).length
  if (loading) return <PageLoader />

  return (
    <div className="max-w-2xl animate-fade-in-up">
      <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-5 text-white mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-black font-display">Notifications</p>
            <p className="text-primary-200 text-xs">{unreadCount} unread</p>
          </div>
        </div>
        {unreadCount > 0 && (
          <button onClick={handleMarkAll} className="btn btn-sm bg-white/20 text-white hover:bg-white/30 border-0">
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        )}
      </div>
      {notifications.length === 0
        ? <EmptyState icon={BellOff} title="All caught up!" description="No notifications yet. You'll see booking alerts and updates here." />
        : <div className="bg-white rounded-2xl border border-neutral-100 shadow-card p-2 space-y-1">
            {notifications.map(n => <NotificationItem key={n.id} notification={n} onRead={handleRead} />)}
          </div>
      }
      <Pagination pageNumber={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  )
}
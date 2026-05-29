import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { useAuth } from './AuthContext'
import { getNurseNotifications, markAllNurseNotificationsRead } from '@/api/nurse.api'
import { getPatientNotifications, markAllPatientNotificationsRead } from '@/api/patient.api'
import { NOTIFICATION_POLL_INTERVAL } from '@/config/env'
import { ROLES } from '@/utils/roleHelpers'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const { isAuthenticated, role } = useAuth()
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifications, setNotifications] = useState([])
  const intervalRef = useRef(null)

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated || role === ROLES.ADMIN) return
    try {
      const fetchFn = role === ROLES.NURSE ? getNurseNotifications : getPatientNotifications
      const res = await fetchFn({ page: 0, size: 20 })
      const data = res.data?.data
      const items = data?.content ?? []
      setNotifications(items)
      setUnreadCount(items.filter((n) => !n.isRead).length)
    } catch {
      // silent fail — notifications are non-critical
    }
  }, [isAuthenticated, role])

  const markAllRead = useCallback(async () => {
    if (!isAuthenticated) return
    try {
      const fn = role === ROLES.NURSE ? markAllNurseNotificationsRead : markAllPatientNotificationsRead
      await fn()
      setUnreadCount(0)
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
    } catch {
      // silent
    }
  }, [isAuthenticated, role])

  const refreshNotifications = fetchNotifications

  useEffect(() => {
    if (!isAuthenticated || role === ROLES.ADMIN) return
    fetchNotifications()
    intervalRef.current = setInterval(fetchNotifications, NOTIFICATION_POLL_INTERVAL)
    return () => clearInterval(intervalRef.current)
  }, [isAuthenticated, role, fetchNotifications])

  return (
    <NotificationContext.Provider value={{ unreadCount, notifications, markAllRead, refreshNotifications }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const ctx = useContext(NotificationContext)
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider')
  return ctx
}

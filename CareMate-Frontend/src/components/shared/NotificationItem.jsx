import clsx from 'clsx'
import { Bell, Calendar, Star, CreditCard, User, AlertCircle } from 'lucide-react'
import { formatRelativeDate } from '@/utils/formatDate'

const TYPE_ICONS = {
  NEW_BOOKING:           Calendar,
  BOOKING_ACCEPTED:      Calendar,
  BOOKING_REJECTED:      Calendar,
  BOOKING_COMPLETED:     Calendar,
  BOOKING_CANCELLED:     Calendar,
  REVIEW_RECEIVED:       Star,
  PAYMENT_RECEIVED:      CreditCard,
  SUBSCRIPTION_EXPIRING: AlertCircle,
  SUBSCRIPTION_EXPIRED:  AlertCircle,
  PROFILE_UPDATED:       User,
  GENERAL:               Bell,
}

export default function NotificationItem({ notification, onRead }) {
  const Icon = TYPE_ICONS[notification.type] || Bell
  return (
    <div
      onClick={() => !notification.isRead && onRead?.(notification.id)}
      className={clsx(
        'flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-colors',
        notification.isRead ? 'bg-white hover:bg-neutral-50' : 'bg-primary-50 hover:bg-primary-100'
      )}
    >
      <div className={clsx('w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0',
        notification.isRead ? 'bg-neutral-100' : 'bg-primary-100'
      )}>
        <Icon className={clsx('w-4 h-4', notification.isRead ? 'text-neutral-500' : 'text-primary-600')} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={clsx('text-sm font-medium truncate', notification.isRead ? 'text-neutral-700' : 'text-neutral-900')}>
          {notification.title}
        </p>
        <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2">{notification.message}</p>
        <p className="text-xs text-neutral-400 mt-1">{formatRelativeDate(notification.createdAt)}</p>
      </div>
      {!notification.isRead && <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-1.5" />}
    </div>
  )
}

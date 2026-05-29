import { formatDate } from '@/utils/formatDate'
import EmptyState from '@/components/shared/EmptyState'
import { CreditCard } from 'lucide-react'
import clsx from 'clsx'

const PLAN_COLORS = {
  BASIC:    'bg-neutral-100 text-neutral-600',
  STANDARD: 'bg-primary-50 text-primary-700',
  PLUS:     'bg-teal-50 text-teal-700',
  PREMIUM:  'bg-warning-50 text-warning-700',
}

export default function AdminSubscriptionTable({ subscriptions = [] }) {
  if (!subscriptions.length) return <EmptyState icon={CreditCard} title="No subscriptions found" />
  return (
    <div className="space-y-3">
      {subscriptions.map(s => (
        <div key={s.id} className="card flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <p className="font-semibold text-neutral-900">{s.patientName}</p>
              <span className={clsx('badge border-0 text-xs', PLAN_COLORS[s.plan] || PLAN_COLORS.BASIC)}>{s.plan}</span>
              {s.isActive && <span className="badge bg-success-50 text-success-700 border-success-200">Active</span>}
            </div>
            <p className="text-xs text-neutral-500">{s.patientEmail}</p>
            <p className="text-xs text-neutral-400 mt-0.5">
              {formatDate(s.startDate)} – {s.endDate ? formatDate(s.endDate) : 'Ongoing'}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-bold text-neutral-900">₹{s.price || 0}</p>
            <p className="text-xs text-neutral-400">/month</p>
          </div>
        </div>
      ))}
    </div>
  )
}

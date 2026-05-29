import { Check, Zap } from 'lucide-react'
import clsx from 'clsx'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

const COLOR_MAP = {
  neutral: { border: 'border-neutral-200', badge: 'bg-neutral-100 text-neutral-700' },
  primary: { border: 'border-primary-300', badge: 'bg-primary-600 text-white' },
  teal:    { border: 'border-teal-400',    badge: 'bg-teal-600 text-white' },
  warning: { border: 'border-warning-400', badge: 'bg-warning-500 text-white' },
}

export default function SubscriptionCard({ plan, isActive, onSubscribe, loading }) {
  const colors = COLOR_MAP[plan.color] || COLOR_MAP.neutral
  return (
    <div className={clsx('card relative flex flex-col border-2 transition-shadow hover:shadow-card-md', colors.border, isActive && 'ring-2 ring-primary-400 ring-offset-2')}>
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-xs font-bold px-3 py-0.5 rounded-full">
          Most Popular
        </span>
      )}
      <div className="flex-1">
        <p className="font-bold text-neutral-900 text-lg mb-1">{plan.label}</p>
        <p className="text-3xl font-bold text-neutral-900 mb-0.5">
          {plan.price === 0 ? 'Free' : `₹${plan.price}`}
          {plan.price > 0 && <span className="text-sm font-normal text-neutral-500">/month</span>}
        </p>
        {plan.discountPercent > 0 && (
          <p className="text-xs text-teal-600 font-semibold mb-3">{plan.discountPercent}% discount on all bookings</p>
        )}
        <ul className="space-y-2 mt-3">
          {plan.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-neutral-600">
              <Check className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />{f}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5">
        {isActive ? (
          <div className="text-center py-2 bg-primary-50 rounded-xl text-sm font-semibold text-primary-700">
            ✓ Current Plan
          </div>
        ) : plan.value !== 'BASIC' ? (
          <button onClick={() => onSubscribe(plan.value)} disabled={loading} className="btn btn-primary w-full justify-center">
            {loading ? <LoadingSpinner size="sm" /> : <><Zap className="w-4 h-4" /> Activate Plan</>}
          </button>
        ) : (
          <div className="text-center py-2 text-sm text-neutral-400">Default plan</div>
        )}
      </div>
    </div>
  )
}

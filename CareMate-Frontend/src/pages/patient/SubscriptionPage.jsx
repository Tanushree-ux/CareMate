import { useState } from 'react'
import useSubscription from '@/hooks/useSubscription'
import SubscriptionPlansGrid from '@/components/patient/SubscriptionPlansGrid'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import ConfirmModal from '@/components/shared/ConfirmModal'
import { formatDate } from '@/utils/formatDate'
import { CreditCard } from 'lucide-react'

export default function SubscriptionPage() {
  const { subscription, history, loading, subscribe, cancel } = useSubscription()
  const [subscribing, setSubscribing] = useState(null)
  const [confirmCancel, setConfirmCancel] = useState(false)
  const [cancelling, setCancelling] = useState(false)

  if (loading) return <PageLoader />

  const handleSubscribe = async (plan) => {
    setSubscribing(plan)
    try { await subscribe({ plan }) } catch {} finally { setSubscribing(null) }
  }

  const handleCancel = async () => {
    setCancelling(true)
    await cancel()
    setCancelling(false)
    setConfirmCancel(false)
  }

  return (
    <div className="animate-fade-in-up space-y-8">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-violet-600 to-primary-700 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">Subscription Plans</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Choose the right plan for you</p>
      </div>
      {subscription && (
        <div className="card border-2 border-primary-200 bg-primary-50 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Current Plan</p>
              <p className="text-lg font-bold text-neutral-900">{subscription.plan}</p>
              {subscription.expiryDate && (
                <p className="text-xs text-neutral-500">Expires {formatDate(subscription.expiryDate)}</p>
              )}
            </div>
          </div>
          <button onClick={() => setConfirmCancel(true)} className="btn btn-sm bg-danger-50 text-danger-600 border border-danger-200">
            Cancel Plan
          </button>
        </div>
      )}

      <div>
        <h3 className="font-semibold text-neutral-800 mb-5">Available Plans</h3>
        <SubscriptionPlansGrid
          currentPlan={subscription?.plan}
          onSubscribe={handleSubscribe}
          loading={!!subscribing}
        />
      </div>

      {history.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-neutral-800 mb-4">Subscription History</h3>
          <div className="space-y-2">
            {history.map((h, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-neutral-900">{h.plan}</p>
                  <p className="text-xs text-neutral-500">{formatDate(h.startDate)} – {formatDate(h.endDate)}</p>
                </div>
                <span className={`badge ${h.isActive ? 'bg-success-50 text-success-700 border-success-200' : 'bg-neutral-100 text-neutral-500 border-neutral-200'}`}>
                  {h.isActive ? 'Active' : 'Expired'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmModal
        open={confirmCancel}
        title="Cancel Subscription"
        message="Your plan benefits will end immediately. Are you sure?"
        confirmLabel="Cancel Subscription"
        variant="danger"
        loading={cancelling}
        onConfirm={handleCancel}
        onCancel={() => setConfirmCancel(false)}
      />
    </div>
  )
}

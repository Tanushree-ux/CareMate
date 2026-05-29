import { SUBSCRIPTION_PLANS } from '@/constants/subscriptionPlans'
import SubscriptionCard from './SubscriptionCard'

export default function SubscriptionPlansGrid({ currentPlan, onSubscribe, loading }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
      {SUBSCRIPTION_PLANS.map(plan => (
        <SubscriptionCard
          key={plan.value}
          plan={plan}
          isActive={currentPlan === plan.value}
          onSubscribe={onSubscribe}
          loading={loading}
        />
      ))}
    </div>
  )
}

import { Calculator } from 'lucide-react'
import { formatCurrency } from '@/utils/formatCurrency'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function PricingPreviewCard({ pricing, loading }) {
  return (
    <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Calculator className="w-4 h-4 text-teal-600" />
        <span className="text-sm font-semibold text-teal-800">Pricing Preview</span>
        {loading && <LoadingSpinner size="sm" className="ml-auto" />}
      </div>
      {pricing && !loading && (
        <>
          <div className="space-y-1.5 text-sm mb-3">
            <div className="flex justify-between"><span className="text-teal-700">Base Daily Charge</span><span className="font-medium text-teal-900">{formatCurrency(pricing.baseDailyCharge)}/day</span></div>
            <div className="flex justify-between"><span className="text-teal-700">Duration Multiplier</span><span className="font-medium text-teal-900">×{pricing.durationMultiplier}</span></div>
            <div className="flex justify-between"><span className="text-teal-700">Total Days</span><span className="font-medium text-teal-900">{pricing.totalDays}</span></div>
            <div className="flex justify-between"><span className="text-teal-700">Gross Amount</span><span className="font-medium text-teal-900">{formatCurrency(pricing.grossAmount)}</span></div>
            {pricing.subscriptionDiscount > 0 && (
              <div className="flex justify-between text-success-600">
                <span>Subscription Discount</span>
                <span>−{formatCurrency(pricing.subscriptionDiscount)}</span>
              </div>
            )}
          </div>
          <div className="flex justify-between pt-2 border-t border-teal-200">
            <span className="font-semibold text-teal-900">Total</span>
            <span className="text-xl font-bold text-teal-900">{formatCurrency(pricing.finalAmount)}</span>
          </div>
          {pricing.pricingBreakdown && (
            <p className="text-xs text-teal-600 mt-2 bg-teal-100 rounded-lg p-2">{pricing.pricingBreakdown}</p>
          )}
        </>
      )}
    </div>
  )
}

import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getPricingPreview } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { BOOKING_DURATIONS } from '@/constants/bookingDurations'
import PricingPreviewCard from '@/components/patient/PricingPreviewCard'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { Calculator, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import * as R from '@/constants/routes'

export default function PricingPreviewPage() {
  const [searchParams] = useSearchParams()
  const [form, setForm]   = useState({
    nurseId: searchParams.get('nurseId') || '',
    bookingDuration: '',
    startDate: '',
    endDate: '',
  })
  const [pricing, setPricing] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handlePreview = async (e) => {
    e.preventDefault()
    if (!form.nurseId || !form.bookingDuration || !form.startDate || !form.endDate) {
      setError('Please fill all fields'); return
    }
    setLoading(true); setError('')
    try {
      const r = await getPricingPreview(form)
      setPricing(r.data?.data)
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  return (
    <div className="animate-fade-in-up max-w-lg space-y-5">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-teal-600 to-primary-700 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">Pricing Calculator</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Estimate your booking cost</p>
      </div>
      <div className="card">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">
            <Calculator className="w-5 h-5 text-teal-600" />
          </div>
          <div>
            <h2 className="font-bold text-neutral-900">Pricing Calculator</h2>
            <p className="text-xs text-neutral-500">Estimate your booking cost before confirming</p>
          </div>
        </div>

        <ApiErrorAlert message={error} onDismiss={() => setError('')} />

        <form onSubmit={handlePreview} className="space-y-4">
          <div>
            <label className="label">Nurse ID</label>
            <input type="number" value={form.nurseId} onChange={e => update('nurseId', e.target.value)}
              className="input" placeholder="Enter nurse ID" />
          </div>
          <div>
            <label className="label">Booking Duration</label>
            <select value={form.bookingDuration} onChange={e => update('bookingDuration', e.target.value)} className="input">
              <option value="">Select duration</option>
              {BOOKING_DURATIONS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Start Date</label>
              <input type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]} className="input" />
            </div>
            <div>
              <label className="label">End Date</label>
              <input type="date" value={form.endDate} onChange={e => update('endDate', e.target.value)}
                min={form.startDate || new Date().toISOString().split('T')[0]} className="input" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center">
            {loading ? <LoadingSpinner size="sm" /> : <><Calculator className="w-4 h-4" /> Calculate Price</>}
          </button>
        </form>
      </div>

      {pricing && (
        <div>
          <PricingPreviewCard pricing={pricing} loading={false} />
          {form.nurseId && (
            <Link to={`${R.PATIENT_CREATE_BOOKING}?nurseId=${form.nurseId}`}
              className="btn btn-primary w-full justify-center mt-3">
              Proceed to Book <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  )
}

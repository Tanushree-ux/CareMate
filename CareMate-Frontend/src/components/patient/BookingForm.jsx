import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { createBookingSchema } from '@/utils/validationSchemas'
import { SERVICE_CATEGORIES } from '@/constants/serviceCategories'
import { BOOKING_DURATIONS } from '@/constants/bookingDurations'
import PricingPreviewCard from './PricingPreviewCard'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { getPricingPreview } from '@/api/patient.api'

export default function BookingForm({ defaultNurseId, onSubmit, loading }) {
  const [pricing, setPricing] = useState(null)
  const [pricingLoading, setPricingLoading] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(createBookingSchema),
    defaultValues: { nurseId: defaultNurseId ? Number(defaultNurseId) : '' },
  })

  const nurseId = watch('nurseId')
  const duration = watch('bookingDuration')
  const startDate = watch('startDate')
  const endDate = watch('endDate')

  useEffect(() => {
    if (!nurseId || !duration || !startDate || !endDate) { setPricing(null); return }
    const t = setTimeout(async () => {
      try {
        setPricingLoading(true)
        const r = await getPricingPreview({ nurseId, bookingDuration: duration, startDate, endDate })
        setPricing(r.data?.data)
      } catch { setPricing(null) }
      finally { setPricingLoading(false) }
    }, 600)
    return () => clearTimeout(t)
  }, [nurseId, duration, startDate, endDate])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {!defaultNurseId && (
        <div>
          <label className="label">Nurse ID</label>
          <input type="number" {...register('nurseId')} className={`input ${errors.nurseId ? 'input-error' : ''}`} />
          {errors.nurseId && <p className="field-error">{errors.nurseId.message}</p>}
        </div>
      )}
      <div>
        <label className="label">Service Category</label>
        <select {...register('serviceCategory')} className={`input ${errors.serviceCategory ? 'input-error' : ''}`}>
          <option value="">Select service</option>
          {SERVICE_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        {errors.serviceCategory && <p className="field-error">{errors.serviceCategory.message}</p>}
      </div>
      <div>
        <label className="label">Booking Duration</label>
        <select {...register('bookingDuration')} className={`input ${errors.bookingDuration ? 'input-error' : ''}`}>
          <option value="">Select duration</option>
          {BOOKING_DURATIONS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
        </select>
        {errors.bookingDuration && <p className="field-error">{errors.bookingDuration.message}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Start Date</label>
          <input type="date" {...register('startDate')} min={new Date().toISOString().split('T')[0]} className={`input ${errors.startDate ? 'input-error' : ''}`} />
          {errors.startDate && <p className="field-error">{errors.startDate.message}</p>}
        </div>
        <div>
          <label className="label">End Date</label>
          <input type="date" {...register('endDate')} min={startDate} className={`input ${errors.endDate ? 'input-error' : ''}`} />
          {errors.endDate && <p className="field-error">{errors.endDate.message}</p>}
        </div>
      </div>
      <div>
        <label className="label">Service Description</label>
        <textarea {...register('serviceDescription')} rows={3} className={`input resize-none ${errors.serviceDescription ? 'input-error' : ''}`}
          placeholder="Describe the care required..." />
        {errors.serviceDescription && <p className="field-error">{errors.serviceDescription.message}</p>}
      </div>
      <div>
        <label className="label">Patient Notes <span className="text-neutral-400 font-normal">(optional)</span></label>
        <textarea {...register('patientNotes')} rows={2} className="input resize-none"
          placeholder="e.g. Patient cannot climb stairs..." />
      </div>
      {(pricing || pricingLoading) && <PricingPreviewCard pricing={pricing} loading={pricingLoading} />}
      <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center py-3">
        {loading ? <LoadingSpinner size="sm" /> : 'Confirm Booking'}
      </button>
    </form>
  )
}

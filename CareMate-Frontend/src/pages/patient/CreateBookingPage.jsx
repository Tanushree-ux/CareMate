import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { createBooking, getNurseById } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import BookingForm from '@/components/patient/BookingForm'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import * as R from '@/constants/routes'
import toast from 'react-hot-toast'

export default function CreateBookingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const nurseId = searchParams.get('nurseId')
  const [nurse, setNurse] = useState(null)
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!nurseId) return
    getNurseById(nurseId).then(r => setNurse(r.data?.data)).catch(() => {})
  }, [nurseId])

  const handleSubmit = async (data) => {
    setLoading(true)
    setApiError('')
    try {
      await createBooking(data)
      toast.success('Booking created! Waiting for nurse acceptance.')
      navigate(R.PATIENT_BOOKINGS)
    } catch (e) { setApiError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  return (
    <div className="animate-fade-in-up max-w-xl space-y-5">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">Book a Nurse</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Create a new booking</p>
      </div>
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-800">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {nurse && (
        <div className="flex items-center gap-3 bg-primary-50 border border-primary-200 rounded-2xl px-4 py-3">
          <img src={getProfileImageUrl(nurse.profileImagePath, nurse.fullName)} alt={nurse.fullName}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            onError={e => { e.target.src = getProfileImageUrl(null, nurse.fullName) }} />
          <div>
            <p className="font-semibold text-primary-900">{nurse.fullName}</p>
            <p className="text-xs text-primary-700">{nurse.nurseType?.replace(/_/g,' ')} · {nurse.experience} yrs experience</p>
          </div>
        </div>
      )}

      <div className="card">
        <h2 className="font-bold text-neutral-900 mb-5">Book a Nurse</h2>
        <ApiErrorAlert message={apiError} onDismiss={() => setApiError('')} />
        <BookingForm defaultNurseId={nurseId} onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  )
}

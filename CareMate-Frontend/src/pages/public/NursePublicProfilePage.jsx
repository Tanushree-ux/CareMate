import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Star, ShieldCheck, Clock, Award, MapPin, ArrowLeft } from 'lucide-react'
import { getNursePublicProfile } from '@/api/nurse.api'
import { useAuth } from '@/context/AuthContext'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import { NURSE_VERIFICATION_COLORS, NURSE_VERIFICATION_LABELS } from '@/constants/nurseStatus'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import RatingStars from '@/components/shared/RatingStars'
import * as R from '@/constants/routes'

export default function NursePublicProfilePage() {
  const { id } = useParams()
  const { isAuthenticated, role } = useAuth()
  const navigate = useNavigate()
  const [nurse, setNurse]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    getNursePublicProfile(id)
      .then(r => setNurse(r.data?.data))
      .catch(e => setError(extractErrorMessage(e)))
      .finally(() => setLoading(false))
  }, [id])

  const handleBookNow = () => {
    if (!isAuthenticated) return navigate(R.PATIENT_LOGIN)
    if (role === 'PATIENT') return navigate(`${R.PATIENT_CREATE_BOOKING}?nurseId=${id}`)
  }

  if (loading) return <PageLoader />
  if (error || !nurse) return <div className="max-w-2xl mx-auto px-4 py-16 text-center"><p className="text-neutral-500">{error || 'Nurse not found'}</p><Link to={R.NURSE_SEARCH_PUBLIC} className="btn btn-primary mt-4">Back to Search</Link></div>

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link to={R.NURSE_SEARCH_PUBLIC} className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Search
      </Link>

      <div className="card-md mb-6">
        <div className="flex items-start gap-5">
          <img
            src={getProfileImageUrl(nurse.profileImagePath, nurse.fullName)}
            alt={nurse.fullName}
            className="w-24 h-24 rounded-2xl object-cover flex-shrink-0"
            onError={e => { e.target.src = getProfileImageUrl(null, nurse.fullName) }}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h1 className="text-xl font-bold text-neutral-900">{nurse.fullName}</h1>
                <p className="text-neutral-500 text-sm">{nurse.nurseType?.replace(/_/g, ' ')}</p>
              </div>
              <span className={`badge ${NURSE_VERIFICATION_COLORS[nurse.verificationStatus] || ''}`}>
                <ShieldCheck className="w-3 h-3 mr-1" />
                {NURSE_VERIFICATION_LABELS[nurse.verificationStatus] || nurse.verificationStatus}
              </span>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <RatingStars rating={nurse.averageRating || 0} />
              <span className="text-sm text-neutral-600 ml-1">{nurse.averageRating?.toFixed(1) || 'No ratings yet'}</span>
              <span className="text-xs text-neutral-400">({nurse.totalReviews || 0} reviews)</span>
            </div>
            <div className="flex flex-wrap gap-3 mt-3 text-sm text-neutral-600">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{nurse.experience} yrs experience</span>
              <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" />{nurse.specialization}</span>
            </div>
          </div>
        </div>
        {nurse.bio && <p className="text-sm text-neutral-600 mt-4 pt-4 border-t border-neutral-100">{nurse.bio}</p>}
        <div className="mt-5">
          {role === 'PATIENT' ? (
            <button onClick={handleBookNow} className="btn btn-primary btn-lg">Book This Nurse</button>
          ) : !isAuthenticated ? (
            <div className="flex gap-3">
              <Link to={R.PATIENT_LOGIN} className="btn btn-primary">Sign In to Book</Link>
              <Link to={R.PATIENT_REGISTER} className="btn btn-secondary">Register</Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

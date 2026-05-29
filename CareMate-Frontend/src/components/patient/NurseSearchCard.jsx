import { Link } from 'react-router-dom'
import { Star, Clock, ShieldCheck, Heart } from 'lucide-react'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import RatingStars from '@/components/shared/RatingStars'
import * as R from '@/constants/routes'
import clsx from 'clsx'

export default function NurseSearchCard({ nurse, isFavourite, onFavourite }) {
  return (
    <div className="card hover:shadow-card-md transition-all group">
      <div className="flex items-start gap-3 mb-3">
        <img
          src={getProfileImageUrl(nurse.profileImagePath, nurse.fullName)}
          alt={nurse.fullName}
          className="w-14 h-14 rounded-2xl object-cover flex-shrink-0"
          onError={e => { e.target.src = getProfileImageUrl(null, nurse.fullName) }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-semibold text-neutral-900 truncate group-hover:text-primary-700 transition-colors">
                {nurse.fullName}
              </p>
              <p className="text-xs text-neutral-500">{nurse.nurseType?.replace(/_/g, ' ')}</p>
            </div>
            <button
              onClick={() => onFavourite?.(nurse.id)}
              className={clsx('flex-shrink-0 p-1 rounded-lg transition-colors',
                isFavourite ? 'text-danger-500 hover:text-danger-700' : 'text-neutral-300 hover:text-danger-400'
              )}>
              <Heart className={clsx('w-4 h-4', isFavourite && 'fill-current')} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-2">
        <RatingStars rating={nurse.averageRating || 0} size="sm" />
        <span className="text-xs text-neutral-600 ml-1">
          {nurse.averageRating?.toFixed(1) || 'New'} ({nurse.totalReviews || 0})
        </span>
      </div>

      <div className="flex items-center gap-3 text-xs text-neutral-500 mb-4">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{nurse.experience} yrs</span>
        {nurse.verificationStatus === 'VERIFIED' && (
          <span className="flex items-center gap-1 text-success-600"><ShieldCheck className="w-3 h-3" />Verified</span>
        )}
        <span className="truncate">{nurse.specialization}</span>
      </div>

      <div className="flex gap-2">
        <Link to={R.PATIENT_NURSE_DETAIL.replace(':nurseId', nurse.id)} className="btn btn-secondary btn-sm flex-1 justify-center">
          Profile
        </Link>
        <Link to={`${R.PATIENT_CREATE_BOOKING}?nurseId=${nurse.id}`} className="btn btn-primary btn-sm flex-1 justify-center">
          Book
        </Link>
      </div>
    </div>
  )
}

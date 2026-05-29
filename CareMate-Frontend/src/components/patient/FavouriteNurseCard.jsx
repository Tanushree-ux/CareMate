import { Link } from 'react-router-dom'
import { Trash2, Star } from 'lucide-react'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import * as R from '@/constants/routes'

export default function FavouriteNurseCard({ nurse, onRemove }) {
  const nurseId = nurse.nurseId || nurse.id
  const name = nurse.fullName || nurse.nurseName || 'Nurse'
  return (
    <div className="card hover:shadow-card-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <img
          src={getProfileImageUrl(nurse.profileImagePath, name)}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
          onError={e => { e.target.src = getProfileImageUrl(null, name) }}
        />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-neutral-900 truncate">{name}</p>
          <p className="text-xs text-neutral-500">{nurse.nurseType?.replace(/_/g, ' ')}</p>
        </div>
        <button onClick={() => onRemove?.(nurseId)} className="text-neutral-300 hover:text-danger-500 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {(nurse.averageRating > 0) && (
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-3.5 h-3.5 fill-warning-500 text-warning-500" />
          <span className="text-xs text-neutral-600">{nurse.averageRating?.toFixed(1)}</span>
        </div>
      )}
      <div className="flex gap-2">
        <Link to={R.PATIENT_NURSE_DETAIL.replace(':nurseId', nurseId)} className="btn btn-secondary btn-sm flex-1 justify-center">View</Link>
        <Link to={`${R.PATIENT_CREATE_BOOKING}?nurseId=${nurseId}`} className="btn btn-primary btn-sm flex-1 justify-center">Book</Link>
      </div>
    </div>
  )
}

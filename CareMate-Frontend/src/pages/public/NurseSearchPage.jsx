import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Star, MapPin } from 'lucide-react'
import useNurseSearch from '@/hooks/useNursePublicSearch'
import { SERVICE_CATEGORIES } from '@/constants/serviceCategories'
import { NURSE_TYPES, NURSE_GENDER_OPTIONS } from '@/constants/nurseTypes'
import { BOOKING_DURATIONS } from '@/constants/bookingDurations'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import { NURSE_VERIFICATION_COLORS } from '@/constants/nurseStatus'
import Pagination from '@/components/shared/Pagination'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import * as R from '@/constants/routes'

export default function NurseSearchPage() {
  const { data, loading, error, filters, updateFilter, clearFilters, page, setPage } = useNurseSearch()
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Find a Home Nurse</h1>
        <p className="text-neutral-500">Verified nursing professionals available in your area</p>
      </div>

      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <select value={filters.serviceCategory} onChange={e => updateFilter('serviceCategory', e.target.value)} className="input pl-9 appearance-none">
            <option value="">All Service Categories</option>
            {SERVICE_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <button onClick={() => setShowFilters(f => !f)} className="btn btn-secondary">
          <Filter className="w-4 h-4" /> Filters
        </button>
        {Object.values(filters).some(Boolean) && (
          <button onClick={clearFilters} className="btn btn-ghost text-danger-600">Clear</button>
        )}
      </div>

      {showFilters && (
        <div className="card mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="label">Nurse Type</label>
            <select value={filters.nurseType} onChange={e => updateFilter('nurseType', e.target.value)} className="input">
              <option value="">Any</option>
              {NURSE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Gender</label>
            <select value={filters.gender} onChange={e => updateFilter('gender', e.target.value)} className="input">
              <option value="">Any</option>
              {NURSE_GENDER_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Min Experience (yrs)</label>
            <input type="number" value={filters.minExperience} onChange={e => updateFilter('minExperience', e.target.value)} className="input" placeholder="0" min="0" />
          </div>
          <div>
            <label className="label">Min Rating</label>
            <select value={filters.minRating} onChange={e => updateFilter('minRating', e.target.value)} className="input">
              <option value="">Any</option>
              {[3,3.5,4,4.5].map(r => <option key={r} value={r}>{r}+ stars</option>)}
            </select>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>
      ) : data.content.length === 0 ? (
        <EmptyState icon={Search} title="No nurses found" description="Try adjusting your filters" />
      ) : (
        <>
          <p className="text-sm text-neutral-500 mb-4">{data.totalElements} nurses found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.content.map(nurse => (
              <Link key={nurse.id} to={R.NURSE_PUBLIC_PROFILE.replace(':id', nurse.id)} className="card hover:shadow-card-md transition-shadow group">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={getProfileImageUrl(nurse.profileImagePath, nurse.fullName)}
                    alt={nurse.fullName}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    onError={e => { e.target.src = getProfileImageUrl(null, nurse.fullName) }}
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-neutral-900 truncate group-hover:text-primary-700 transition-colors">{nurse.fullName}</p>
                    <p className="text-xs text-neutral-500 truncate">{nurse.nurseType?.replace(/_/g, ' ')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3.5 h-3.5 fill-warning-500 text-warning-500" />
                  <span className="text-sm font-medium text-neutral-700">{nurse.averageRating?.toFixed(1) || 'New'}</span>
                  <span className="text-xs text-neutral-400">({nurse.totalReviews || 0} reviews)</span>
                </div>
                <p className="text-xs text-neutral-500 mb-3">{nurse.experience} yrs experience · {nurse.specialization}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-lg">{nurse.serviceCategory?.replace(/_/g, ' ')}</span>
                  <span className="text-xs text-primary-600 font-medium group-hover:underline">View Profile →</span>
                </div>
              </Link>
            ))}
          </div>
          <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}

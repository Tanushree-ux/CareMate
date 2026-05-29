import { Filter, X } from 'lucide-react'
import { SERVICE_CATEGORIES } from '@/constants/serviceCategories'
import { NURSE_TYPES, NURSE_GENDER_OPTIONS } from '@/constants/nurseTypes'
import { BOOKING_DURATIONS } from '@/constants/bookingDurations'

export default function NurseSearchFilters({ filters, onUpdate, onClear }) {
  const hasActive = Object.values(filters).some(Boolean)
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-neutral-500" />
          <span className="font-semibold text-neutral-800 text-sm">Filters</span>
        </div>
        {hasActive && (
          <button onClick={onClear} className="text-xs text-danger-600 hover:underline flex items-center gap-1">
            <X className="w-3 h-3" /> Clear all
          </button>
        )}
      </div>
      <div className="space-y-3">
        <div>
          <label className="label">Service Category</label>
          <select value={filters.serviceCategory} onChange={e => onUpdate('serviceCategory', e.target.value)} className="input">
            <option value="">All categories</option>
            {SERVICE_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Nurse Type</label>
          <select value={filters.nurseType} onChange={e => onUpdate('nurseType', e.target.value)} className="input">
            <option value="">Any type</option>
            {NURSE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Gender Preference</label>
          <select value={filters.gender} onChange={e => onUpdate('gender', e.target.value)} className="input">
            {NURSE_GENDER_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Duration Needed</label>
          <select value={filters.bookingDuration} onChange={e => onUpdate('bookingDuration', e.target.value)} className="input">
            <option value="">Any duration</option>
            {BOOKING_DURATIONS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Min Experience (years)</label>
          <input type="number" min="0" max="30" value={filters.minExperience}
            onChange={e => onUpdate('minExperience', e.target.value)} className="input" placeholder="0" />
        </div>
        <div>
          <label className="label">Minimum Rating</label>
          <select value={filters.minRating} onChange={e => onUpdate('minRating', e.target.value)} className="input">
            <option value="">Any rating</option>
            {[3, 3.5, 4, 4.5].map(r => <option key={r} value={r}>{r}+ stars</option>)}
          </select>
        </div>
      </div>
    </div>
  )
}

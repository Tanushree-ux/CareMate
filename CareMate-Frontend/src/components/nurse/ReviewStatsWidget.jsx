import RatingStars from '@/components/shared/RatingStars'

export default function ReviewStatsWidget({ stats }) {
  if (!stats) return null
  return (
    <div className="card flex items-center gap-6">
      <div className="text-center flex-shrink-0">
        <p className="text-5xl font-bold text-neutral-900">{stats.averageRating?.toFixed(1) || '—'}</p>
        <RatingStars rating={stats.averageRating || 0} size="md" />
        <p className="text-xs text-neutral-500 mt-1">{stats.totalReviews} total reviews</p>
      </div>
      <div className="flex-1 space-y-1.5">
        {[5, 4, 3, 2, 1].map(star => {
          const count = stats[`star${star}Count`] || 0
          const pct = stats.totalReviews ? Math.round((count / stats.totalReviews) * 100) : 0
          return (
            <div key={star} className="flex items-center gap-2">
              <span className="text-xs text-neutral-500 w-3 text-right">{star}</span>
              <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-warning-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-xs text-neutral-400 w-8 text-right">{count}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

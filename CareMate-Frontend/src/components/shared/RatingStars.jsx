import { Star } from 'lucide-react'
import clsx from 'clsx'

export default function RatingStars({ rating = 0, max = 5, size = 'sm', interactive = false, onChange }) {
  const starSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
        <button
          key={star}
          type={interactive ? 'button' : undefined}
          onClick={interactive ? () => onChange?.(star) : undefined}
          className={clsx(!interactive && 'cursor-default', interactive && 'cursor-pointer hover:scale-110 transition-transform')}
          disabled={!interactive}
        >
          <Star
            className={clsx(starSize, star <= Math.round(rating) ? 'fill-warning-500 text-warning-500' : 'fill-neutral-200 text-neutral-200')}
          />
        </button>
      ))}
    </div>
  )
}

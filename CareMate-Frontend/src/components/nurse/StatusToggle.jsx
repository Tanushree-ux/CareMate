import { NURSE_STATUS, NURSE_STATUS_LABELS, NURSE_STATUS_COLORS } from '@/constants/nurseStatus'
import clsx from 'clsx'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function StatusToggle({ currentStatus, onChange, loading }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-sm font-medium text-neutral-700 mr-1">Status:</span>
      {Object.values(NURSE_STATUS).map(s => (
        <button
          key={s}
          onClick={() => currentStatus !== s && onChange(s)}
          disabled={loading || currentStatus === s}
          className={clsx(
            'px-4 py-1.5 rounded-full text-xs font-semibold border transition-all',
            currentStatus === s
              ? NURSE_STATUS_COLORS[s] + ' ring-2 ring-offset-1 ring-primary-300 cursor-default'
              : 'bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-neutral-300 hover:text-neutral-700'
          )}
        >
          {loading && currentStatus !== s ? <LoadingSpinner size="sm" /> : NURSE_STATUS_LABELS[s]}
        </button>
      ))}
    </div>
  )
}

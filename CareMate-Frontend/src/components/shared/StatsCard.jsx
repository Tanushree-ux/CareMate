import clsx from 'clsx'

const COLOR_MAP = {
  primary: { icon: 'bg-primary-100 text-primary-600', value: 'text-primary-700', border: 'border-l-primary-500' },
  teal:    { icon: 'bg-teal-100 text-teal-600',       value: 'text-teal-700',    border: 'border-l-teal-500' },
  success: { icon: 'bg-success-100 text-success-600', value: 'text-success-700', border: 'border-l-success-600' },
  warning: { icon: 'bg-warning-100 text-warning-600', value: 'text-warning-700', border: 'border-l-warning-600' },
  danger:  { icon: 'bg-danger-100 text-danger-600',   value: 'text-danger-700',  border: 'border-l-danger-500' },
  neutral: { icon: 'bg-neutral-100 text-neutral-600', value: 'text-neutral-700', border: 'border-l-neutral-400' },
  violet:  { icon: 'bg-violet-50 text-violet-600',    value: 'text-violet-700',  border: 'border-l-violet-500' },
  rose:    { icon: 'bg-rose-50 text-rose-600',        value: 'text-rose-700',    border: 'border-l-rose-500' },
}

export default function StatsCard({ label, value, icon: Icon, color = 'primary', subtext, trend }) {
  const c = COLOR_MAP[color] || COLOR_MAP.primary
  return (
    <div className={clsx('bg-white rounded-2xl border border-neutral-100 shadow-card p-5 border-l-4 hover:shadow-card-md transition-all duration-200 group', c.border)}>
      <div className="flex items-start justify-between mb-3">
        <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200', c.icon)}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
        {trend !== undefined && (
          <span className={clsx('text-xs font-bold px-2 py-0.5 rounded-full', trend >= 0 ? 'bg-success-50 text-success-700' : 'bg-danger-50 text-danger-600')}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1">{label}</p>
      <p className={clsx('text-2xl font-black leading-tight font-display', c.value)}>{value ?? '—'}</p>
      {subtext && <p className="text-xs text-neutral-400 mt-1 font-medium">{subtext}</p>}
    </div>
  )
}
import { Trash2, Edit2 } from 'lucide-react'

const DAYS = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY']

export default function ScheduleWeekView({ schedules, onEdit, onDelete }) {
  return (
    <div className="space-y-2">
      {DAYS.map(day => {
        const slots = schedules.filter(s => s.dayOfWeek === day)
        if (!slots.length) return null
        return (
          <div key={day} className="card">
            <p className="font-semibold text-neutral-800 text-sm mb-2">
              {day.charAt(0) + day.slice(1).toLowerCase()}
            </p>
            <div className="space-y-2">
              {slots.map(s => (
                <div key={s.id} className="flex items-center justify-between bg-primary-50 border border-primary-100 rounded-xl px-4 py-2">
                  <span className="text-sm font-medium text-primary-900">{s.startTime} – {s.endTime}</span>
                  <div className="flex gap-2">
                    <button onClick={() => onEdit(s)} className="text-neutral-400 hover:text-primary-600 transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => onDelete(s.id)} className="text-neutral-400 hover:text-danger-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

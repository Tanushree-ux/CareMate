import { useState } from 'react'
import { Save, X } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

const DAYS = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY']

export default function ScheduleSlotForm({ initial, onSave, onCancel, loading }) {
  const [form, setForm] = useState(
    initial || { dayOfWeek: 'MONDAY', startTime: '09:00', endTime: '17:00' }
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.startTime >= form.endTime) { alert('End time must be after start time'); return }
    onSave(form)
  }

  return (
    <form onSubmit={handleSubmit} className="card border-2 border-primary-200 bg-primary-50">
      <h3 className="font-semibold text-neutral-800 mb-4">
        {initial ? 'Edit Availability Slot' : 'Add New Slot'}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="label">Day of Week</label>
          <select value={form.dayOfWeek} onChange={e => setForm(f => ({...f, dayOfWeek: e.target.value}))} className="input">
            {DAYS.map(d => <option key={d} value={d}>{d.charAt(0) + d.slice(1).toLowerCase()}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Start Time</label>
          <input type="time" value={form.startTime} onChange={e => setForm(f => ({...f, startTime: e.target.value}))} className="input" required />
        </div>
        <div>
          <label className="label">End Time</label>
          <input type="time" value={form.endTime} onChange={e => setForm(f => ({...f, endTime: e.target.value}))} className="input" required />
        </div>
      </div>
      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="btn btn-primary btn-sm">
          {loading ? <LoadingSpinner size="sm" /> : <Save className="w-4 h-4" />} Save
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary btn-sm">
          <X className="w-4 h-4" /> Cancel
        </button>
      </div>
    </form>
  )
}

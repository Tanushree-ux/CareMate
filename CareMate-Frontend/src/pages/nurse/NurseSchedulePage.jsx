import { useState } from 'react'
import { Plus, CalendarDays } from 'lucide-react'
import useNurseSchedule from '@/hooks/useNurseSchedule'
import ScheduleSlotForm from '@/components/nurse/ScheduleSlotForm'
import ScheduleWeekView from '@/components/nurse/ScheduleWeekView'
import ConfirmModal from '@/components/shared/ConfirmModal'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'

export default function NurseSchedulePage() {
  const { schedules, loading, add, edit, remove } = useNurseSchedule()
  const [showForm, setShowForm] = useState(false)
  const [editSlot, setEditSlot] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [saving, setSaving]     = useState(false)
  const [deleting, setDeleting] = useState(false)

  if (loading) return <PageLoader />

  const handleSave = async (data) => {
    setSaving(true)
    try {
      if (editSlot) { await edit(editSlot.id, data); setEditSlot(null) }
      else { await add(data) }
      setShowForm(false)
    } catch {} finally { setSaving(false) }
  }

  const handleEdit   = (slot) => { setEditSlot(slot); setShowForm(true) }
  const handleCancel = () => { setShowForm(false); setEditSlot(null) }

  const handleDelete = async () => {
    setDeleting(true)
    try { await remove(deleteId) } catch {} finally { setDeleting(false); setDeleteId(null) }
  }

  return (
    <div className="max-w-2xl space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-teal-600 to-primary-700 rounded-2xl p-5 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <CalendarDays className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-black font-display">My Schedule</p>
            <p className="text-teal-200 text-xs">{schedules.length} availability slot{schedules.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
        {!showForm && (
          <button onClick={() => { setShowForm(true); setEditSlot(null) }} className="btn btn-sm bg-white/20 text-white hover:bg-white/30 border-0">
            <Plus className="w-4 h-4" /> Add Slot
          </button>
        )}
      </div>

      {showForm && (
        <ScheduleSlotForm initial={editSlot} onSave={handleSave} onCancel={handleCancel} loading={saving} />
      )}

      {schedules.length === 0 && !showForm ? (
        <EmptyState icon={CalendarDays} title="No schedule set"
          description="Add your weekly availability so patients can book you."
          action={<button onClick={() => setShowForm(true)} className="btn btn-primary">Add First Slot</button>} />
      ) : (
        <ScheduleWeekView schedules={schedules} onEdit={handleEdit} onDelete={setDeleteId} />
      )}

      <ConfirmModal open={!!deleteId} title="Remove Slot" message="Remove this availability slot?"
        confirmLabel="Remove" variant="danger" loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  )
}
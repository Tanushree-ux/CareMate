import { useState, useEffect } from 'react'
import { getSchedules, createSchedule, updateSchedule, deleteSchedule } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

export default function useNurseSchedule() {
  const [schedules, setSchedules] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState(null)

  const fetch = async () => {
    try { setLoading(true); const r = await getSchedules(); setSchedules(r.data?.data || []) }
    catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const add    = async (d) => { try { await createSchedule(d); toast.success('Schedule added'); fetch() } catch (e) { toast.error(extractErrorMessage(e)); throw e } }
  const edit   = async (id, d) => { try { await updateSchedule(id, d); toast.success('Schedule updated'); fetch() } catch (e) { toast.error(extractErrorMessage(e)); throw e } }
  const remove = async (id) => { try { await deleteSchedule(id); toast.success('Schedule deleted'); fetch() } catch (e) { toast.error(extractErrorMessage(e)); throw e } }

  return { schedules, loading, error, add, edit, remove, refetch: fetch }
}

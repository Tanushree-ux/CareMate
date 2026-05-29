import { useState, useEffect } from 'react'
import { getNurseProfile, updateNurseProfile, updateNurseStatus, uploadNurseImage } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

export default function useNurseProfile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const fetch = async () => {
    try { setLoading(true); setError(null); const r = await getNurseProfile(); setProfile(r.data?.data) }
    catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const update = async (data) => {
    try { await updateNurseProfile(data); toast.success('Profile updated'); fetch() }
    catch (e) { toast.error(extractErrorMessage(e)); throw e }
  }

  const changeStatus = async (status) => {
    try { await updateNurseStatus(status); toast.success('Status updated'); fetch() }
    catch (e) { toast.error(extractErrorMessage(e)); throw e }
  }

  const uploadImage = async (formData) => {
    try { await uploadNurseImage(formData); toast.success('Profile image updated'); fetch() }
    catch (e) { toast.error(extractErrorMessage(e)); throw e }
  }

  return { profile, loading, error, update, changeStatus, uploadImage, refetch: fetch }
}

import { useState, useEffect } from 'react'
import { getNurseLicense, resubmitLicense } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

export default function useNurseLicense() {
  const [license, setLicense] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetch = async () => {
    try {
      setLoading(true)
      const r = await getNurseLicense()
      setLicense(r.data?.data)
    } catch(e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const resubmit = async (formData) => {
    try {
      await resubmitLicense(formData)
      toast.success('License resubmitted for verification')
      fetch()
    } catch(e) { toast.error(extractErrorMessage(e)); throw e }
  }

  return { license, loading, error, resubmit, refetch: fetch }
}

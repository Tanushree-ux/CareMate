import { useState, useEffect } from 'react'
import { getPatientSubscription, getSubscriptionHistory, subscribePatient, cancelSubscription } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

export default function useSubscription() {
  const [subscription, setSubscription] = useState(null)
  const [history, setHistory]           = useState([])
  const [loading, setLoading]           = useState(true)

  const fetch = async () => {
    try {
      setLoading(true)
      const [s, h] = await Promise.all([getPatientSubscription(), getSubscriptionHistory()])
      setSubscription(s.data?.data)
      setHistory(h.data?.data || [])
    } catch { /* patient may have no subscription */ }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const subscribe = async (data) => {
    try { await subscribePatient(data); toast.success('Subscription activated!'); fetch() }
    catch (e) { toast.error(extractErrorMessage(e)); throw e }
  }

  const cancel = async () => {
    try { await cancelSubscription(); toast.success('Subscription cancelled'); fetch() }
    catch (e) { toast.error(extractErrorMessage(e)) }
  }

  return { subscription, history, loading, subscribe, cancel, refetch: fetch }
}

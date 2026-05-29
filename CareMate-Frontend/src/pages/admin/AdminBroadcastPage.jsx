import { useState } from 'react'
import { Megaphone, Send, Users, CheckCircle } from 'lucide-react'
import { broadcastNotification } from '@/api/admin.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import BroadcastForm from '@/components/admin/BroadcastForm'
import toast from 'react-hot-toast'

export default function AdminBroadcastPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [lastSent, setLastSent] = useState(null)

  const handleSubmit = async (data) => {
    setLoading(true); setError('')
    try {
      await broadcastNotification(data)
      toast.success('Broadcast sent successfully!')
      setLastSent({ ...data, sentAt: new Date() })
    } catch (e) { setError(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  return (
    <div className="max-w-xl space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-primary-600 to-violet-600 rounded-2xl p-5 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Megaphone className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-black font-display">Broadcast Notification</p>
            <p className="text-primary-200 text-xs">Send alerts to nurses, patients, or everyone</p>
          </div>
        </div>
      </div>

      <div className="card">
        <BroadcastForm onSubmit={handleSubmit} loading={loading} error={error} onDismissError={() => setError('')} />
      </div>

      {lastSent && (
        <div className="bg-success-50 border-2 border-success-200 rounded-2xl p-4 flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-success-800 text-sm">Last broadcast sent</p>
            <p className="text-success-700 text-xs mt-0.5">"{lastSent.title}" → {lastSent.targetAudience}</p>
            <p className="text-success-600 text-xs mt-0.5">{lastSent.sentAt.toLocaleTimeString()}</p>
          </div>
        </div>
      )}
    </div>
  )
}
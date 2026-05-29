import { AlertTriangle, X } from 'lucide-react'
import { useState } from 'react'

export default function ApiErrorAlert({ message, onDismiss }) {
  const [visible, setVisible] = useState(true)
  if (!message || !visible) return null
  const dismiss = () => { setVisible(false); onDismiss?.() }
  return (
    <div className="flex items-start gap-3 bg-danger-50 border border-danger-200 text-danger-700 rounded-xl px-4 py-3 mb-4">
      <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
      <p className="text-sm flex-1">{message}</p>
      <button onClick={dismiss} className="text-danger-400 hover:text-danger-600">
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

import { useState } from 'react'
import { Send, X } from 'lucide-react'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function ReviewReplyForm({ reviewId, onSubmit, onCancel, loading }) {
  const [reply, setReply] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!reply.trim()) return
    onSubmit(reviewId, { reply })
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 bg-neutral-50 rounded-xl p-3 border border-neutral-200">
      <label className="label text-xs">Write your reply</label>
      <textarea
        value={reply}
        onChange={e => setReply(e.target.value)}
        rows={3}
        className="input resize-none text-sm mb-2"
        placeholder="Thank the patient for their feedback..."
        required
      />
      <div className="flex gap-2">
        <button type="submit" disabled={loading || !reply.trim()} className="btn btn-primary btn-sm">
          {loading ? <LoadingSpinner size="sm" /> : <Send className="w-3.5 h-3.5" />} Post Reply
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary btn-sm">
          <X className="w-3.5 h-3.5" /> Cancel
        </button>
      </div>
    </form>
  )
}

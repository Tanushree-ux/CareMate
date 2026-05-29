import { useState } from 'react'
import { Send, FileText } from 'lucide-react'
import { submitCareReport } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import toast from 'react-hot-toast'

export default function CareReportForm({ bookingId, onSuccess }) {
  const [report, setReport] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!report.trim() || report.length < 20) { toast.error('Report must be at least 20 characters'); return }
    setLoading(true)
    try {
      await submitCareReport(bookingId, { careReport: report })
      toast.success('Care report submitted successfully')
      setReport('')
      onSuccess?.()
    } catch (err) { toast.error(extractErrorMessage(err)) }
    finally { setLoading(false) }
  }

  return (
    <div className="card border-2 border-teal-200 bg-teal-50">
      <div className="flex items-center gap-2 mb-3">
        <FileText className="w-4 h-4 text-teal-600" />
        <h3 className="font-semibold text-teal-900">Submit Care Report</h3>
      </div>
      <form onSubmit={handleSubmit}>
        <textarea
          value={report}
          onChange={e => setReport(e.target.value)}
          rows={5}
          className="input resize-none mb-1 text-sm"
          placeholder="Provide a detailed care report: patient vitals, observations, medications given, patient response, and any recommendations for follow-up care..."
        />
        <p className="text-xs text-neutral-400 text-right mb-3">{report.length} chars (min 20)</p>
        <button type="submit" disabled={loading || report.length < 20} className="btn btn-primary">
          {loading ? <LoadingSpinner size="sm" /> : <Send className="w-4 h-4" />}
          Submit Report
        </button>
      </form>
    </div>
  )
}

import { Clock } from 'lucide-react'
import { formatDateTime } from '@/utils/formatDate'
import EmptyState from '@/components/shared/EmptyState'

const ACTION_COLORS = {
  VERIFIED: 'text-success-700 bg-success-50',
  REJECTED: 'text-danger-700 bg-danger-50',
  ACTIVATED: 'text-primary-700 bg-primary-50',
  DEACTIVATED: 'text-warning-700 bg-warning-50',
}

export default function NurseAuditLogTable({ logs = [] }) {
  if (!logs.length) return <EmptyState icon={Clock} title="No audit logs found" description="Actions on this nurse will appear here." />
  return (
    <div className="space-y-3">
      {logs.map((log, i) => (
        <div key={i} className="flex items-start gap-3 pb-3 border-b border-neutral-100 last:border-0 last:pb-0">
          <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Clock className="w-3.5 h-3.5 text-primary-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ACTION_COLORS[log.action] || 'text-neutral-700 bg-neutral-100'}`}>
                {log.action?.replace(/_/g, ' ')}
              </span>
              <span className="text-xs text-neutral-400">{formatDateTime(log.createdAt)}</span>
            </div>
            {log.remarks && <p className="text-sm text-neutral-700">{log.remarks}</p>}
            {log.reason && <p className="text-xs text-danger-600 mt-0.5">Reason: {log.reason}</p>}
            <p className="text-xs text-neutral-400 mt-0.5">By: {log.adminEmail || 'Admin'}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

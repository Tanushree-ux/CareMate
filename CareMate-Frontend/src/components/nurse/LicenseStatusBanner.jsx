import { ShieldCheck, AlertTriangle, XCircle, Clock } from 'lucide-react'
import { NURSE_VERIFICATION_LABELS } from '@/constants/nurseStatus'
import clsx from 'clsx'

const CONFIG = {
  PENDING_VERIFICATION: { icon: Clock, bg: 'bg-warning-50 border-warning-200', text: 'text-warning-800', msg: 'Your license is pending review by our admin team.' },
  UNDER_REVIEW:         { icon: Clock, bg: 'bg-primary-50 border-primary-200', text: 'text-primary-800', msg: 'Your license is currently being reviewed.' },
  VERIFIED:             { icon: ShieldCheck, bg: 'bg-success-50 border-success-200', text: 'text-success-800', msg: 'Your license is verified. You can accept bookings.' },
  REJECTED:             { icon: XCircle, bg: 'bg-danger-50 border-danger-200', text: 'text-danger-800', msg: 'Your license was rejected. Please resubmit with correct documents.' },
}

export default function LicenseStatusBanner({ status, remarks, rejectionReason }) {
  const cfg = CONFIG[status] || CONFIG.PENDING_VERIFICATION
  const Icon = cfg.icon
  return (
    <div className={clsx('flex items-start gap-3 border rounded-2xl p-4', cfg.bg)}>
      <Icon className={clsx('w-5 h-5 flex-shrink-0 mt-0.5', cfg.text)} />
      <div>
        <p className={clsx('font-semibold text-sm', cfg.text)}>
          {NURSE_VERIFICATION_LABELS[status] || status}
        </p>
        <p className={clsx('text-sm mt-0.5', cfg.text, 'opacity-80')}>{cfg.msg}</p>
        {remarks && <p className={clsx('text-xs mt-1 italic', cfg.text)}>Remark: {remarks}</p>}
        {rejectionReason && <p className="text-xs mt-1 text-danger-700">Reason: {rejectionReason}</p>}
      </div>
    </div>
  )
}

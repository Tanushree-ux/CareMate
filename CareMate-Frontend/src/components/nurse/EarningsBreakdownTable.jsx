import { formatCurrency } from '@/utils/formatCurrency'
import { formatDate } from '@/utils/formatDate'
import BookingStatusBadge from '@/components/shared/BookingStatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import { DollarSign } from 'lucide-react'

export default function EarningsBreakdownTable({ data = [] }) {
  if (!data.length) return <EmptyState icon={DollarSign} title="No earnings breakdown available" />
  return (
    <div className="card overflow-x-auto">
      <h3 className="font-semibold text-neutral-800 mb-4">Earnings Breakdown</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-neutral-100">
            <th className="text-left text-xs font-medium text-neutral-500 pb-2">Patient</th>
            <th className="text-left text-xs font-medium text-neutral-500 pb-2">Service</th>
            <th className="text-left text-xs font-medium text-neutral-500 pb-2">Date</th>
            <th className="text-left text-xs font-medium text-neutral-500 pb-2">Status</th>
            <th className="text-right text-xs font-medium text-neutral-500 pb-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b border-neutral-50 last:border-0">
              <td className="py-2 text-neutral-900 font-medium">{row.patientName}</td>
              <td className="py-2 text-neutral-500">{row.serviceCategory?.replace(/_/g,' ')}</td>
              <td className="py-2 text-neutral-500">{formatDate(row.completedAt)}</td>
              <td className="py-2"><BookingStatusBadge status={row.status} /></td>
              <td className="py-2 text-right font-semibold text-neutral-900">{formatCurrency(row.totalAmount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

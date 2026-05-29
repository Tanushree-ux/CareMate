import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { formatCurrency } from '@/utils/formatCurrency'

export default function EarningsChart({ data = [] }) {
  if (!data.length) return (
    <div className="card flex items-center justify-center h-48">
      <p className="text-sm text-neutral-400">No earnings data yet</p>
    </div>
  )
  return (
    <div className="card">
      <h3 className="font-semibold text-neutral-800 mb-4">Monthly Earnings</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
          <Tooltip
            formatter={v => [formatCurrency(v), 'Earnings']}
            contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '13px' }}
          />
          <Bar dataKey="earnings" fill="#2477e9" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

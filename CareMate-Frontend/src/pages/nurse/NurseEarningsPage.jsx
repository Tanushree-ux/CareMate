import useNurseEarnings from '@/hooks/useNurseEarnings'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EarningsChart from '@/components/nurse/EarningsChart'
import EarningsBreakdownTable from '@/components/nurse/EarningsBreakdownTable'
import StatsCard from '@/components/shared/StatsCard'
import { formatCurrency } from '@/utils/formatCurrency'
import { DollarSign, TrendingUp, Award, CheckCircle } from 'lucide-react'

export default function NurseEarningsPage() {
  const { earnings, monthly, breakdown, loading } = useNurseEarnings()
  if (loading) return <PageLoader />
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="bg-gradient-to-r from-success-600 to-teal-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <p className="text-success-200 text-sm font-medium mb-1">Your Earnings</p>
        <p className="text-4xl font-black font-display">{formatCurrency(earnings?.totalEarnings)}</p>
        <p className="text-success-200 text-sm mt-1">Lifetime earnings from {earnings?.totalCompletedBookings ?? 0} completed bookings</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard label="Total Earnings"   value={formatCurrency(earnings?.totalEarnings)}   icon={DollarSign}  color="success" />
        <StatsCard label="This Month"       value={formatCurrency(earnings?.monthlyEarnings)}  icon={TrendingUp}  color="primary" />
        <StatsCard label="Avg Per Booking"  value={earnings?.totalCompletedBookings ? formatCurrency(earnings.totalEarnings / earnings.totalCompletedBookings) : '—'} icon={Award} color="warning" subtext={`${earnings?.totalCompletedBookings ?? 0} completed`} />
      </div>
      <EarningsChart data={monthly} />
      <EarningsBreakdownTable data={breakdown} />
    </div>
  )
}
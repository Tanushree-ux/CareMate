import { UserCheck, Clock, Users, Activity } from 'lucide-react'
import StatsCard from '@/components/shared/StatsCard'

export default function AdminNurseStatsWidget({ stats }) {
  if (!stats) return null
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      <StatsCard label="Total Nurses"    value={stats.totalNurses ?? 0}    icon={Users}     color="primary" />
      <StatsCard label="Verified"        value={stats.verifiedNurses ?? 0} icon={UserCheck} color="success" />
      <StatsCard label="Pending Review"  value={stats.pendingNurses ?? 0}  icon={Clock}     color="warning" />
      <StatsCard label="Available"       value={stats.availableNurses ?? 0} icon={Activity} color="teal" />
      <StatsCard label="On Duty"         value={stats.onDutyNurses ?? 0}   icon={Activity}  color="primary" />
      <StatsCard label="Unavailable"     value={stats.unavailableNurses ?? 0} icon={Users}  color="neutral" />
    </div>
  )
}

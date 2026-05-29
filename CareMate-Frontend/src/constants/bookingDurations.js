export const BOOKING_DURATIONS = [
  { value: 'HOURLY',       label: 'Hourly Nurse',           hours: 1,   multiplier: 0.08 },
  { value: 'EIGHT_HOURS',  label: '8-Hour Shift',           hours: 8,   multiplier: 0.33 },
  { value: 'TWELVE_HOURS', label: '12-Hour Shift',          hours: 12,  multiplier: 0.50 },
  { value: 'FULL_DAY',     label: '24-Hour Live-In Nurse',  hours: 24,  multiplier: 1.00 },
  { value: 'WEEKLY',       label: 'Weekly Care Package',    hours: 168, multiplier: 7.00 },
  { value: 'MONTHLY',      label: 'Monthly Care Package',   hours: 720, multiplier: 30.00 },
]

// ─── Public ────────────────────────────────────────────
export const LANDING              = '/'
export const NURSE_SEARCH_PUBLIC  = '/nurses'
export const NURSE_PUBLIC_PROFILE = '/nurses/:id'

// ─── Auth ──────────────────────────────────────────────
export const PATIENT_LOGIN    = '/patient/login'
export const PATIENT_REGISTER = '/patient/register'
export const NURSE_LOGIN      = '/nurse/login'
export const NURSE_REGISTER   = '/nurse/register'
export const ADMIN_LOGIN      = '/admin/login'

// ─── Nurse Portal ───────────────────────────────────────
export const NURSE_DASHBOARD         = '/nurse/dashboard'
export const NURSE_PROFILE           = '/nurse/profile'
export const NURSE_LICENSE           = '/nurse/license'
export const NURSE_SCHEDULE          = '/nurse/schedule'
export const NURSE_BOOKINGS          = '/nurse/bookings'
export const NURSE_BOOKING_DETAIL    = '/nurse/bookings/:id'
export const NURSE_REVIEWS           = '/nurse/reviews'
export const NURSE_EARNINGS          = '/nurse/earnings'
export const NURSE_NOTIFICATIONS     = '/nurse/notifications'
export const NURSE_STATS             = '/nurse/stats'

// ─── Patient Portal ─────────────────────────────────────
export const PATIENT_DASHBOARD        = '/patient/dashboard'
export const PATIENT_PROFILE          = '/patient/profile'
export const PATIENT_BROWSE_NURSES    = '/patient/nurses'
export const PATIENT_NURSE_DETAIL     = '/patient/nurses/:nurseId'
export const PATIENT_BOOKINGS         = '/patient/bookings'
export const PATIENT_BOOKING_DETAIL   = '/patient/bookings/:id'
export const PATIENT_CREATE_BOOKING   = '/patient/bookings/new'
export const PATIENT_PRICING_PREVIEW  = '/patient/pricing'
export const PATIENT_REVIEWS          = '/patient/reviews'
export const PATIENT_FAVOURITES       = '/patient/favourites'
export const PATIENT_SUBSCRIPTION     = '/patient/subscription'
export const PATIENT_NOTIFICATIONS    = '/patient/notifications'

// ─── Admin Portal ───────────────────────────────────────
export const ADMIN_DASHBOARD         = '/admin/dashboard'
export const ADMIN_NURSES            = '/admin/nurses'
export const ADMIN_NURSE_DETAIL      = '/admin/nurses/:id'
export const ADMIN_PATIENTS          = '/admin/patients'
export const ADMIN_PATIENT_DETAIL    = '/admin/patients/:id'
export const ADMIN_BOOKINGS          = '/admin/bookings'
export const ADMIN_BOOKING_DETAIL    = '/admin/bookings/:id'
export const ADMIN_REVIEWS           = '/admin/reviews'
export const ADMIN_SUBSCRIPTIONS     = '/admin/subscriptions'
export const ADMIN_REVENUE           = '/admin/revenue'
export const ADMIN_BROADCAST         = '/admin/broadcast'

// ─── Misc ───────────────────────────────────────────────
export const NOT_FOUND = '/404'

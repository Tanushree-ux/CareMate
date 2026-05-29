import axiosInstance from './axiosInstance'

// ─── Nurse Management ─────────────────────────────────
export const getAllNurses          = (params) => axiosInstance.get('/admin/nurses', { params })
export const getNurseById         = (id)     => axiosInstance.get(`/admin/nurses/${id}`)
export const getPendingNurses     = (params) => axiosInstance.get('/admin/nurses/pending-verification', { params })
export const getVerifiedNurses    = (params) => axiosInstance.get('/admin/nurses/verified', { params })
export const getRejectedNurses    = (params) => axiosInstance.get('/admin/nurses/rejected', { params })
export const verifyNurse          = (id, data)   => axiosInstance.patch(`/admin/nurses/${id}/verify`, data)
export const rejectNurse          = (id, data)   => axiosInstance.patch(`/admin/nurses/${id}/reject`, data)
export const deactivateNurse      = (id, data)   => axiosInstance.patch(`/admin/nurses/${id}/deactivate`, data)
export const activateNurse        = (id)         => axiosInstance.patch(`/admin/nurses/${id}/activate`)
export const getNurseVerificationLogs = (id)     => axiosInstance.get(`/admin/nurses/${id}/verification-logs`)

// ─── Patient Management ───────────────────────────────
export const getAllPatients        = (params) => axiosInstance.get('/admin/patients', { params })
export const getPatientById       = (id)     => axiosInstance.get(`/admin/patients/${id}`)
export const getActivePatients    = (params) => axiosInstance.get('/admin/patients/active', { params })
export const getInactivePatients  = (params) => axiosInstance.get('/admin/patients/inactive', { params })
export const deactivatePatient    = (id, data)   => axiosInstance.patch(`/admin/patients/${id}/deactivate`, data)
export const activatePatient      = (id)         => axiosInstance.patch(`/admin/patients/${id}/activate`)
export const getPatientBookings   = (id, params) => axiosInstance.get(`/admin/patients/${id}/bookings`, { params })

// ─── Booking Management ───────────────────────────────
export const getAllBookings        = (params) => axiosInstance.get('/admin/bookings', { params })
export const getBookingById       = (id)     => axiosInstance.get(`/admin/bookings/${id}`)
export const getBookingsByStatus  = (status, params) =>
  axiosInstance.get('/admin/bookings/by-status', { params: { status, ...params } })
export const getBookingsByNurse   = (nurseId, params)   => axiosInstance.get(`/admin/bookings/nurse/${nurseId}`, { params })
export const getBookingsByPatient = (patientId, params) => axiosInstance.get(`/admin/bookings/patient/${patientId}`, { params })

// ─── Review Management ────────────────────────────────
export const getAllReviews   = (params) => axiosInstance.get('/admin/reviews', { params })
export const getReviewById  = (id)     => axiosInstance.get(`/admin/reviews/${id}`)
export const deleteReview   = (id)     => axiosInstance.delete(`/admin/reviews/${id}`)

// ─── Subscription Management ──────────────────────────
export const getAllSubscriptions    = (params) => axiosInstance.get('/admin/subscriptions', { params })
export const getActiveSubscriptions= (params) => axiosInstance.get('/admin/subscriptions/active', { params })
export const getPatientSubscription= (patientId) => axiosInstance.get(`/admin/subscriptions/patient/${patientId}`)

// ─── Dashboard & Analytics ────────────────────────────
export const getAdminDashboard    = ()       => axiosInstance.get('/admin/dashboard')
export const getAdminBookingStats = ()       => axiosInstance.get('/admin/stats/bookings')
export const getAdminRevenueStats = ()       => axiosInstance.get('/admin/stats/revenue')
export const getAdminNurseStats   = ()       => axiosInstance.get('/admin/stats/nurses')

// ─── Broadcast ────────────────────────────────────────
export const broadcastNotification = (data) => axiosInstance.post('/admin/notifications/broadcast', data)

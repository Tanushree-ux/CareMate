import axiosInstance from './axiosInstance'

// ─── Profile ──────────────────────────────────────────
export const getNurseProfile    = ()       => axiosInstance.get('/nurse/profile')
export const updateNurseProfile = (data)   => axiosInstance.put('/nurse/profile', data)
export const updateNurseStatus  = (status) => axiosInstance.put('/nurse/profile/status', { status })
export const uploadNurseImage   = (formData) =>
  axiosInstance.post('/nurse/profile/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

// ─── License ──────────────────────────────────────────
export const getNurseLicense    = ()         => axiosInstance.get('/nurse/license')
export const resubmitLicense    = (formData) =>
  axiosInstance.put('/nurse/license', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

// ─── Schedule ─────────────────────────────────────────
export const createSchedule  = (data)     => axiosInstance.post('/nurse/availability/schedule', data)
export const getSchedules    = ()         => axiosInstance.get('/nurse/availability/schedule')
export const updateSchedule  = (id, data) => axiosInstance.put(`/nurse/availability/schedule/${id}`, data)
export const deleteSchedule  = (id)       => axiosInstance.delete(`/nurse/availability/schedule/${id}`)

// ─── Bookings ─────────────────────────────────────────
export const getNurseBookings       = (params) => axiosInstance.get('/nurse/bookings', { params })
export const getNurseBookingById    = (id)     => axiosInstance.get(`/nurse/bookings/${id}`)
export const getPendingBookings     = (params) => axiosInstance.get('/nurse/bookings/pending', { params })
export const getAcceptedBookings    = (params) => axiosInstance.get('/nurse/bookings/accepted', { params })
export const getActiveBookings      = (params) => axiosInstance.get('/nurse/bookings/active', { params })
export const getBookingHistory      = (params) => axiosInstance.get('/nurse/bookings/history', { params })
export const getRejectedBookings    = (params) => axiosInstance.get('/nurse/bookings/rejected', { params })
export const acceptBooking          = (id)     => axiosInstance.patch(`/nurse/bookings/${id}/accept`)
export const rejectBooking          = (id, data) => axiosInstance.patch(`/nurse/bookings/${id}/reject`, data)
export const startBooking           = (id)     => axiosInstance.patch(`/nurse/bookings/${id}/start`)
export const completeBooking        = (id)     => axiosInstance.patch(`/nurse/bookings/${id}/complete`)
export const submitCareReport       = (id, data) => axiosInstance.post(`/nurse/bookings/${id}/report`, data)

// ─── Reviews ──────────────────────────────────────────
export const getNurseReviews     = (params) => axiosInstance.get('/nurse/reviews', { params })
export const getNurseReviewStats = ()       => axiosInstance.get('/nurse/reviews/stats')
export const replyToReview       = (id, data) => axiosInstance.post(`/nurse/reviews/${id}/reply`, data)

// ─── Dashboard / Stats ────────────────────────────────
export const getNurseDashboard    = ()       => axiosInstance.get('/nurse/dashboard')
export const getNurseBookingStats = ()       => axiosInstance.get('/nurse/stats/bookings')

// ─── Earnings ─────────────────────────────────────────
export const getNurseEarnings         = ()       => axiosInstance.get('/nurse/earnings')
export const getNurseMonthlyEarnings  = ()       => axiosInstance.get('/nurse/earnings/monthly')
export const getNurseEarningsBreakdown= ()       => axiosInstance.get('/nurse/earnings/breakdown')

// ─── Notifications ────────────────────────────────────
export const getNurseNotifications      = (params) => axiosInstance.get('/nurse/notifications', { params })
export const markNurseNotificationRead  = (id)     => axiosInstance.patch(`/nurse/notifications/${id}/read`)
export const markAllNurseNotificationsRead = ()    => axiosInstance.patch('/nurse/notifications/read-all')

// ─── Public Search ────────────────────────────────────
export const searchNursesPublic   = (params) => axiosInstance.get('/nurse/search', { params })
export const getNursePublicProfile= (id)     => axiosInstance.get(`/nurse/${id}/profile`)

import axiosInstance from './axiosInstance'

// ─── Profile ──────────────────────────────────────────
export const getPatientProfile    = ()         => axiosInstance.get('/patient/profile')
export const updatePatientProfile = (data)     => axiosInstance.put('/patient/profile', data)
export const uploadPatientDocument= (formData) =>
  axiosInstance.post('/patient/profile/document', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
export const changePatientPassword= (data)     => axiosInstance.put('/patient/profile/password', data)

// ─── Nurse Browse ─────────────────────────────────────
export const searchNurses        = (params)   => axiosInstance.get('/patient/nurses/search', { params })
export const getNurseById        = (nurseId)  => axiosInstance.get(`/patient/nurses/${nurseId}`)
export const getNurseReviews     = (nurseId, params) => axiosInstance.get(`/patient/nurses/${nurseId}/reviews`, { params })

// ─── Bookings ─────────────────────────────────────────
export const createBooking          = (data)   => axiosInstance.post('/patient/bookings', data)
export const getPatientBookings     = (params) => axiosInstance.get('/patient/bookings', { params })
export const getPatientBookingById  = (id)     => axiosInstance.get(`/patient/bookings/${id}`)
export const getPatientPendingBookings = (params) => axiosInstance.get('/patient/bookings/pending', { params })
export const getPatientActiveBookings  = (params) => axiosInstance.get('/patient/bookings/active', { params })
export const getPatientBookingHistory  = (params) => axiosInstance.get('/patient/bookings/history', { params })
export const cancelBooking          = (id)     => axiosInstance.delete(`/patient/bookings/${id}/cancel`)

// ─── Pricing ──────────────────────────────────────────
export const getPricingPreview = (params) =>
  axiosInstance.post('/patient/bookings/pricing-preview', null, { params })

// ─── Reviews ──────────────────────────────────────────
export const submitReview    = (bookingId, data) => axiosInstance.post(`/patient/bookings/${bookingId}/review`, data)
export const getPatientReviews = (params)        => axiosInstance.get('/patient/reviews', { params })

// ─── Favourites ───────────────────────────────────────
export const getFavourites      = ()         => axiosInstance.get('/patient/favourites')
export const addFavourite       = (nurseId)  => axiosInstance.post(`/patient/favourites/${nurseId}`)
export const removeFavourite    = (nurseId)  => axiosInstance.delete(`/patient/favourites/${nurseId}`)
export const checkFavourite     = (nurseId)  => axiosInstance.get(`/patient/favourites/${nurseId}/check`)

// ─── Subscriptions ────────────────────────────────────
export const subscribePatient       = (data)   => axiosInstance.post('/patient/subscription', data)
export const getPatientSubscription = ()       => axiosInstance.get('/patient/subscription')
export const getSubscriptionHistory = ()       => axiosInstance.get('/patient/subscription/history')
export const cancelSubscription     = ()       => axiosInstance.delete('/patient/subscription/cancel')

// ─── Dashboard / Stats ────────────────────────────────
export const getPatientDashboard    = ()       => axiosInstance.get('/patient/dashboard')
export const getPatientBookingStats = ()       => axiosInstance.get('/patient/stats/bookings')

// ─── Notifications ────────────────────────────────────
export const getPatientNotifications         = (params) => axiosInstance.get('/patient/notifications', { params })
export const markPatientNotificationRead     = (id)     => axiosInstance.patch(`/patient/notifications/${id}/read`)
export const markAllPatientNotificationsRead = ()       => axiosInstance.patch('/patient/notifications/read-all')

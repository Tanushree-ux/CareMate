import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import * as R from '@/constants/routes'

// Layouts
import PublicLayout    from '@/components/layout/PublicLayout'
import NurseLayout     from '@/components/layout/NurseLayout'
import PatientLayout   from '@/components/layout/PatientLayout'
import AdminLayout     from '@/components/layout/AdminLayout'

// Public pages
import LandingPage           from '@/pages/public/LandingPage'
import NurseSearchPage       from '@/pages/public/NurseSearchPage'
import NursePublicProfilePage from '@/pages/public/NursePublicProfilePage'
import PricingPage from '@/pages/public/PricingPage'
import AboutPage from '@/pages/public/AboutPage'
import NotFoundPage          from '@/pages/public/NotFoundPage'

// Auth pages
import PatientLoginPage    from '@/pages/auth/PatientLoginPage'
import PatientRegisterPage from '@/pages/auth/PatientRegisterPage'
import NurseLoginPage      from '@/pages/auth/NurseLoginPage'
import NurseRegisterPage   from '@/pages/auth/NurseRegisterPage'
import AdminLoginPage      from '@/pages/auth/AdminLoginPage'

// Nurse pages
import NurseDashboardPage     from '@/pages/nurse/NurseDashboardPage'
import NurseProfilePage       from '@/pages/nurse/NurseProfilePage'
import NurseLicensePage       from '@/pages/nurse/NurseLicensePage'
import NurseSchedulePage      from '@/pages/nurse/NurseSchedulePage'
import NurseBookingsPage      from '@/pages/nurse/NurseBookingsPage'
import NurseBookingDetailPage from '@/pages/nurse/NurseBookingDetailPage'
import NurseReviewsPage       from '@/pages/nurse/NurseReviewsPage'
import NurseEarningsPage      from '@/pages/nurse/NurseEarningsPage'
import NurseNotificationsPage from '@/pages/nurse/NurseNotificationsPage'
import NurseStatsPage         from '@/pages/nurse/NurseStatsPage'

// Patient pages
import PatientDashboardPage      from '@/pages/patient/PatientDashboardPage'
import PatientProfilePage        from '@/pages/patient/PatientProfilePage'
import BrowseNursesPage          from '@/pages/patient/BrowseNursesPage'
import NurseDetailPage           from '@/pages/patient/NurseDetailPage'
import PatientBookingsPage       from '@/pages/patient/PatientBookingsPage'
import PatientBookingDetailPage  from '@/pages/patient/PatientBookingDetailPage'
import CreateBookingPage         from '@/pages/patient/CreateBookingPage'
import PricingPreviewPage        from '@/pages/patient/PricingPreviewPage'
import PatientReviewsPage        from '@/pages/patient/PatientReviewsPage'
import FavouritesPage            from '@/pages/patient/FavouritesPage'
import SubscriptionPage          from '@/pages/patient/SubscriptionPage'
import PatientNotificationsPage  from '@/pages/patient/PatientNotificationsPage'

// Admin pages
import AdminDashboardPage     from '@/pages/admin/AdminDashboardPage'
import AdminNursesPage        from '@/pages/admin/AdminNursesPage'
import AdminNurseDetailPage   from '@/pages/admin/AdminNurseDetailPage'
import AdminPatientsPage      from '@/pages/admin/AdminPatientsPage'
import AdminPatientDetailPage from '@/pages/admin/AdminPatientDetailPage'
import AdminBookingsPage      from '@/pages/admin/AdminBookingsPage'
import AdminBookingDetailPage from '@/pages/admin/AdminBookingDetailPage'
import AdminReviewsPage       from '@/pages/admin/AdminReviewsPage'
import AdminSubscriptionsPage from '@/pages/admin/AdminSubscriptionsPage'
import AdminRevenueStatsPage  from '@/pages/admin/AdminRevenueStatsPage'
import AdminBroadcastPage     from '@/pages/admin/AdminBroadcastPage'

export default function AppRouter() {
  return (
    <Routes>
      {/* ─── Public ──────────────────────────────────── */}
      <Route element={<PublicLayout />}>
        <Route path={R.LANDING}              element={<LandingPage />} />
        <Route path={R.NURSE_SEARCH_PUBLIC}  element={<NurseSearchPage />} />
        <Route path='/pricing' element={<PricingPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path={R.NURSE_PUBLIC_PROFILE} element={<NursePublicProfilePage />} />
      </Route>

      {/* ─── Auth ────────────────────────────────────── */}
      <Route path={R.PATIENT_LOGIN}    element={<PatientLoginPage />} />
      <Route path={R.PATIENT_REGISTER} element={<PatientRegisterPage />} />
      <Route path={R.NURSE_LOGIN}      element={<NurseLoginPage />} />
      <Route path={R.NURSE_REGISTER}   element={<NurseRegisterPage />} />
      <Route path={R.ADMIN_LOGIN}      element={<AdminLoginPage />} />

      {/* ─── Nurse Portal ────────────────────────────── */}
      <Route element={<ProtectedRoute allowedRoles={['NURSE']}><NurseLayout /></ProtectedRoute>}>
        <Route path={R.NURSE_DASHBOARD}      element={<NurseDashboardPage />} />
        <Route path={R.NURSE_PROFILE}        element={<NurseProfilePage />} />
        <Route path={R.NURSE_LICENSE}        element={<NurseLicensePage />} />
        <Route path={R.NURSE_SCHEDULE}       element={<NurseSchedulePage />} />
        <Route path={R.NURSE_BOOKINGS}       element={<NurseBookingsPage />} />
        <Route path={R.NURSE_BOOKING_DETAIL} element={<NurseBookingDetailPage />} />
        <Route path={R.NURSE_REVIEWS}        element={<NurseReviewsPage />} />
        <Route path={R.NURSE_EARNINGS}       element={<NurseEarningsPage />} />
        <Route path={R.NURSE_NOTIFICATIONS}  element={<NurseNotificationsPage />} />
        <Route path={R.NURSE_STATS}          element={<NurseStatsPage />} />
      </Route>

      {/* ─── Patient Portal ──────────────────────────── */}
      <Route element={<ProtectedRoute allowedRoles={['PATIENT']}><PatientLayout /></ProtectedRoute>}>
        <Route path={R.PATIENT_DASHBOARD}       element={<PatientDashboardPage />} />
        <Route path={R.PATIENT_PROFILE}         element={<PatientProfilePage />} />
        <Route path={R.PATIENT_BROWSE_NURSES}   element={<BrowseNursesPage />} />
        <Route path={R.PATIENT_NURSE_DETAIL}    element={<NurseDetailPage />} />
        <Route path={R.PATIENT_BOOKINGS}        element={<PatientBookingsPage />} />
        <Route path={R.PATIENT_BOOKING_DETAIL}  element={<PatientBookingDetailPage />} />
        <Route path={R.PATIENT_CREATE_BOOKING}  element={<CreateBookingPage />} />
        <Route path={R.PATIENT_PRICING_PREVIEW} element={<PricingPreviewPage />} />
        <Route path={R.PATIENT_REVIEWS}         element={<PatientReviewsPage />} />
        <Route path={R.PATIENT_FAVOURITES}      element={<FavouritesPage />} />
        <Route path={R.PATIENT_SUBSCRIPTION}    element={<SubscriptionPage />} />
        <Route path={R.PATIENT_NOTIFICATIONS}   element={<PatientNotificationsPage />} />
      </Route>

      {/* ─── Admin Portal ────────────────────────────── */}
      <Route element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminLayout /></ProtectedRoute>}>
        <Route path={R.ADMIN_DASHBOARD}       element={<AdminDashboardPage />} />
        <Route path={R.ADMIN_NURSES}          element={<AdminNursesPage />} />
        <Route path={R.ADMIN_NURSE_DETAIL}    element={<AdminNurseDetailPage />} />
        <Route path={R.ADMIN_PATIENTS}        element={<AdminPatientsPage />} />
        <Route path={R.ADMIN_PATIENT_DETAIL}  element={<AdminPatientDetailPage />} />
        <Route path={R.ADMIN_BOOKINGS}        element={<AdminBookingsPage />} />
        <Route path={R.ADMIN_BOOKING_DETAIL}  element={<AdminBookingDetailPage />} />
        <Route path={R.ADMIN_REVIEWS}         element={<AdminReviewsPage />} />
        <Route path={R.ADMIN_SUBSCRIPTIONS}   element={<AdminSubscriptionsPage />} />
        <Route path={R.ADMIN_REVENUE}         element={<AdminRevenueStatsPage />} />
        <Route path={R.ADMIN_BROADCAST}       element={<AdminBroadcastPage />} />
      </Route>

      {/* ─── Fallback ────────────────────────────────── */}
      <Route path={R.NOT_FOUND} element={<NotFoundPage />} />
      <Route path="*"           element={<Navigate to={R.NOT_FOUND} replace />} />
    </Routes>
  )
}

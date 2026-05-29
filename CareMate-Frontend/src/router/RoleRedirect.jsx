import { Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

/**
 * After login, redirect user to their role-specific dashboard.
 * Used on routes like /nurse/login, /patient/login after success.
 */
export default function RoleRedirect() {
  const { isAuthenticated, dashboardRoute } = useAuth()
  if (isAuthenticated) return <Navigate to={dashboardRoute} replace />
  return null
}

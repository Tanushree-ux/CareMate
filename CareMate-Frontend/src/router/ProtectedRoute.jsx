import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

/**
 * Wraps a route and allows only authenticated users with the correct role.
 * @param {string|string[]} allowedRoles
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, role } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />
  }

  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]
  if (!roles.includes(role)) {
    // Authenticated but wrong role — send to their own dashboard
    return <Navigate to="/" replace />
  }

  return children
}

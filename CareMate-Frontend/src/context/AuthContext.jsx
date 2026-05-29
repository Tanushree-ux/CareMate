import { createContext, useContext, useState, useCallback } from 'react'
import { getDashboardRoute } from '@/utils/roleHelpers'

const AuthContext = createContext(null)

const TOKEN_KEY = 'cm_token'
const ROLE_KEY  = 'cm_role'
const EMAIL_KEY = 'cm_email'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [role,  setRole]  = useState(() => localStorage.getItem(ROLE_KEY))
  const [email, setEmail] = useState(() => localStorage.getItem(EMAIL_KEY))

  /**
   * Called after successful login with the AuthResponse data object
   * data = { token, role, email, message }
   */
  const login = useCallback((data) => {
    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(ROLE_KEY,  data.role)
    localStorage.setItem(EMAIL_KEY, data.email)
    setToken(data.token)
    setRole(data.role)
    setEmail(data.email)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(ROLE_KEY)
    localStorage.removeItem(EMAIL_KEY)
    setToken(null)
    setRole(null)
    setEmail(null)
  }, [])

  const isAuthenticated = Boolean(token)

  const dashboardRoute = role ? getDashboardRoute(role) : '/'

  return (
    <AuthContext.Provider value={{ token, role, email, isAuthenticated, login, logout, dashboardRoute }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

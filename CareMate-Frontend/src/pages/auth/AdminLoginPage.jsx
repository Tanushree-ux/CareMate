import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { adminLoginSchema } from '@/utils/validationSchemas'
import { adminLogin } from '@/api/auth.api'
import { useAuth } from '@/context/AuthContext'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield, Lock as LockIcon } from 'lucide-react'
import * as R from '@/constants/routes'
import toast from 'react-hot-toast'

export default function AdminLoginPage() {
  const { login, isAuthenticated, dashboardRoute } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(adminLoginSchema) })

  if (isAuthenticated) { navigate(dashboardRoute, { replace: true }); return null }

  const onSubmit = async (data) => {
    try {
      setApiError('')
      const res = await adminLogin(data)
      login(res.data.data)
      toast.success('Admin access granted')
      navigate(R.ADMIN_DASHBOARD, { replace: true })
    } catch (e) { setApiError(extractErrorMessage(e)) }
  }

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500 rounded-full blur-3xl" />
      </div>
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-900/50">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-black text-white font-display">Admin Portal</h1>
          <p className="text-neutral-400 mt-1 text-sm">Restricted access — CareMate administration</p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-7 shadow-2xl">
          <div className="flex items-center gap-2 bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 mb-5">
            <LockIcon className="w-4 h-4 text-warning-500" />
            <p className="text-xs text-neutral-400 font-medium">Authorized personnel only. All access is logged.</p>
          </div>

          <ApiErrorAlert message={apiError} onDismiss={() => setApiError('')} />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-neutral-300 mb-1.5">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input type="email" {...register('email')}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-neutral-700 bg-neutral-800 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-primary-500 transition-all duration-200"
                  placeholder="admin@caremate.in" />
              </div>
              {errors.email && <p className="text-xs text-danger-400 mt-1.5">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-neutral-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input type={showPwd ? 'text' : 'password'} {...register('password')}
                  className="w-full pl-10 pr-10 py-3 rounded-xl border-2 border-neutral-700 bg-neutral-800 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-primary-500 transition-all duration-200"
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowPwd(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-danger-400 mt-1.5">{errors.password.message}</p>}
            </div>
            <button type="submit" disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-500 hover:to-primary-600 shadow-lg shadow-primary-900/50 transition-all duration-200 mt-2 group">
              {isSubmitting ? <LoadingSpinner size="sm" /> : <>Access Admin Panel <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
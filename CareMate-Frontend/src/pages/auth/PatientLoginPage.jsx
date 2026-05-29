import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { patientLoginSchema } from '@/utils/validationSchemas'
import { patientLogin } from '@/api/auth.api'
import { useAuth } from '@/context/AuthContext'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield, Star, Users } from 'lucide-react'
import * as R from '@/constants/routes'
import toast from 'react-hot-toast'

export default function PatientLoginPage() {
  const { login, isAuthenticated, dashboardRoute } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(patientLoginSchema) })

  if (isAuthenticated) { navigate(dashboardRoute, { replace: true }); return null }

  const onSubmit = async (data) => {
    try {
      setApiError('')
      const res = await patientLogin(data)
      login(res.data.data)
      toast.success('Welcome back!')
      navigate(R.PATIENT_DASHBOARD, { replace: true })
    } catch (e) { setApiError(extractErrorMessage(e)) }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-teal-700 relative overflow-hidden flex-col items-center justify-center p-12 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-300 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 text-center max-w-sm">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
            <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8"><rect x="17" y="6" width="6" height="28" rx="2" fill="white"/><rect x="6" y="17" width="28" height="6" rx="2" fill="white"/></svg>
          </div>
          <h2 className="text-3xl font-black mb-4 font-display">Your Care,<br />On Demand</h2>
          <p className="text-primary-100 mb-10 leading-relaxed">Access 500+ verified nurses, manage bookings, and track your care — all in one place.</p>
          <div className="space-y-4">
            {[
              { icon: Shield, text: 'All nurses license-verified' },
              { icon: Star,   text: '4.8 average patient rating' },
              { icon: Users,  text: '2,000+ families served' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                <item.icon className="w-4 h-4 text-teal-300 flex-shrink-0" />
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 bg-gradient-to-br from-teal-50 to-primary-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md shadow-primary-200">
              <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7"><rect x="17" y="6" width="6" height="28" rx="2" fill="white"/><rect x="6" y="17" width="28" height="6" rx="2" fill="white"/></svg>
            </div>
            <h1 className="text-2xl font-black text-neutral-900 font-display">Welcome Back</h1>
            <p className="text-neutral-500 mt-1 text-sm">Sign in to your CareMate patient account</p>
          </div>

          <div className="bg-white rounded-3xl shadow-card-lg border border-neutral-100 p-7">
            <ApiErrorAlert message={apiError} onDismiss={() => setApiError('')} />
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input type="email" {...register('email')} className={`input pl-10 ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" />
                </div>
                {errors.email && <p className="field-error">{errors.email.message}</p>}
              </div>
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input type={showPwd ? 'text' : 'password'} {...register('password')} className={`input pl-10 pr-10 ${errors.password ? 'input-error' : ''}`} placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPwd(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="field-error">{errors.password.message}</p>}
              </div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center py-3.5 text-base rounded-2xl mt-2 group">
                {isSubmitting ? <LoadingSpinner size="sm" /> : <>Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
              </button>
            </form>
            <p className="text-center text-sm text-neutral-500 mt-5">
              Don't have an account?{' '}
              <Link to={R.PATIENT_REGISTER} className="text-primary-600 font-bold hover:underline">Create Account</Link>
            </p>
          </div>

          <p className="text-center text-xs text-neutral-400 mt-5">
            Are you a nurse?{' '}
            <Link to={R.NURSE_LOGIN} className="text-teal-600 font-semibold hover:underline">Nurse Sign In</Link>
            {' · '}
            <Link to={R.ADMIN_LOGIN} className="text-neutral-500 hover:underline">Admin</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { nurseLoginSchema } from '@/utils/validationSchemas'
import { nurseLogin } from '@/api/auth.api'
import { useAuth } from '@/context/AuthContext'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { Eye, EyeOff, Mail, Lock, ArrowRight, DollarSign, Star, CalendarCheck } from 'lucide-react'
import * as R from '@/constants/routes'
import toast from 'react-hot-toast'

export default function NurseLoginPage() {
  const { login, isAuthenticated, dashboardRoute } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(nurseLoginSchema) })

  if (isAuthenticated) { navigate(dashboardRoute, { replace: true }); return null }

  const onSubmit = async (data) => {
    try {
      setApiError('')
      const res = await nurseLogin(data)
      login(res.data.data)
      toast.success('Welcome back!')
      navigate(R.NURSE_DASHBOARD, { replace: true })
    } catch (e) { setApiError(extractErrorMessage(e)) }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-600 via-teal-700 to-primary-800 relative overflow-hidden flex-col items-center justify-center p-12 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 text-center max-w-sm">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8"><rect x="17" y="6" width="6" height="28" rx="2" fill="white"/><rect x="6" y="17" width="28" height="6" rx="2" fill="white"/></svg>
          </div>
          <h2 className="text-3xl font-black mb-4 font-display">Grow Your<br />Nursing Career</h2>
          <p className="text-teal-100 mb-10 leading-relaxed">Manage your schedule, track earnings, and connect with patients who need your expertise.</p>
          <div className="space-y-4">
            {[
              { icon: DollarSign,    text: 'Transparent, competitive earnings' },
              { icon: CalendarCheck, text: 'Flexible scheduling — your terms' },
              { icon: Star,          text: 'Build your professional reputation' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <item.icon className="w-4 h-4 text-teal-200 flex-shrink-0" />
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary-50 to-teal-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md shadow-teal-200">
              <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7"><rect x="17" y="6" width="6" height="28" rx="2" fill="white"/><rect x="6" y="17" width="28" height="6" rx="2" fill="white"/></svg>
            </div>
            <h1 className="text-2xl font-black text-neutral-900 font-display">Nurse Sign In</h1>
            <p className="text-neutral-500 mt-1 text-sm">Access your nurse portal</p>
          </div>
          <div className="bg-white rounded-3xl shadow-card-lg border border-neutral-100 p-7">
            <ApiErrorAlert message={apiError} onDismiss={() => setApiError('')} />
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input type="email" {...register('email')} className={`input pl-10 ${errors.email ? 'input-error' : ''}`} placeholder="nurse@example.com" />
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
              <button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold bg-gradient-to-r from-teal-500 to-teal-700 text-white hover:from-teal-600 hover:to-teal-800 shadow-md hover:shadow-teal-200 hover:shadow-lg transition-all duration-200 mt-2 group">
                {isSubmitting ? <LoadingSpinner size="sm" /> : <>Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
              </button>
            </form>
            <p className="text-center text-sm text-neutral-500 mt-5">
              New to CareMate?{' '}
              <Link to={R.NURSE_REGISTER} className="text-teal-600 font-bold hover:underline">Register as Nurse</Link>
            </p>
          </div>
          <p className="text-center text-xs text-neutral-400 mt-5">
            Are you a patient?{' '}
            <Link to={R.PATIENT_LOGIN} className="text-primary-600 font-semibold hover:underline">Patient Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
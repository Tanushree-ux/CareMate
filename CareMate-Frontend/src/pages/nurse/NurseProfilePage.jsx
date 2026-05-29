import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Camera, Save, User, Phone, MapPin, Award, FileText } from 'lucide-react'
import useNurseProfile from '@/hooks/useNurseProfile'
import StatusToggle from '@/components/nurse/StatusToggle'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import { getProfileImageUrl } from '@/utils/imageHelpers'
import { NURSE_TYPES } from '@/constants/nurseTypes'

export default function NurseProfilePage() {
  const { profile, loading, error, update, changeStatus, uploadImage } = useNurseProfile()
  const [imgLoading, setImgLoading] = useState(false)
  const [statusLoading, setStatusLoading] = useState(false)
  const { register, handleSubmit, formState: { isSubmitting, isDirty } } = useForm({ values: profile || {} })

  if (loading) return <PageLoader />

  const onSubmit = async (data) => { try { await update(data) } catch {} }

  const handleImageChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImgLoading(true)
    const fd = new FormData()
    fd.append('image', file)
    try { await uploadImage(fd) } catch {} finally { setImgLoading(false) }
  }

  const handleStatusChange = async (status) => {
    setStatusLoading(true)
    try { await changeStatus(status) } catch {} finally { setStatusLoading(false) }
  }

  return (
    <div className="max-w-2xl space-y-5 animate-fade-in-up">
      <ApiErrorAlert message={error} />

      {/* Profile hero card */}
      <div className="bg-gradient-to-r from-teal-600 to-primary-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="relative z-10 flex items-start gap-5 flex-wrap">
          <div className="relative flex-shrink-0">
            <img src={getProfileImageUrl(profile?.profileImagePath, profile?.fullName)} alt={profile?.fullName}
              className="w-20 h-20 rounded-2xl object-cover bg-white/20 border-2 border-white/30"
              onError={e => { e.target.src = getProfileImageUrl(null, profile?.fullName) }} />
            <label className={`absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-primary-50 transition-colors ${imgLoading ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <Camera className="w-3.5 h-3.5 text-primary-700" />
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" disabled={imgLoading} />
            </label>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-black text-xl font-display mb-0.5">{profile?.fullName}</p>
            <p className="text-teal-200 text-sm mb-3">{profile?.email}</p>
            <StatusToggle currentStatus={profile?.status} onChange={handleStatusChange} loading={statusLoading} />
          </div>
        </div>
      </div>

      {/* Edit form */}
      <div className="card">
        <h3 className="font-bold text-neutral-800 mb-5 font-display flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-teal-100 flex items-center justify-center"><User className="w-3.5 h-3.5 text-teal-600" /></div>
          Personal Information
        </h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="label">Full Name</label>
              <div className="relative"><User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input {...register('fullName')} className="input pl-10" />
              </div>
            </div>
            <div>
              <label className="label">Mobile Number</label>
              <div className="relative"><Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input {...register('mobileNumber')} className="input pl-10" />
              </div>
            </div>
            <div>
              <label className="label">Age</label>
              <input type="number" {...register('age')} className="input" />
            </div>
            <div>
              <label className="label">Years of Experience</label>
              <div className="relative"><Award className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input type="number" {...register('experience')} className="input pl-10" />
              </div>
            </div>
            <div>
              <label className="label">Nurse Type</label>
              <select {...register('nurseType')} className="input">
                {NURSE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Specialization</label>
              <input {...register('specialization')} className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Address</label>
              <div className="relative"><MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input {...register('address')} className="input pl-10" />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="label">Bio <span className="text-neutral-400 font-normal">(optional)</span></label>
              <div className="relative"><FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                <textarea {...register('bio')} rows={3} className="input pl-10 resize-none" placeholder="Tell patients about your experience and care approach..." />
              </div>
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button type="submit" disabled={isSubmitting || !isDirty} className="btn btn-primary px-6">
              <Save className="w-4 h-4" /> {isSubmitting ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
import { useEffect, useState } from 'react'
import { getNurseLicense } from '@/api/nurse.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import ApiErrorAlert from '@/components/shared/ApiErrorAlert'
import LicenseStatusBanner from '@/components/nurse/LicenseStatusBanner'
import LicenseResubmitForm from '@/components/nurse/LicenseResubmitForm'
import { resubmitLicense } from '@/api/nurse.api'
import toast from 'react-hot-toast'

export default function NurseLicensePage() {
  const [license, setLicense] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const fetchLicense = () => {
    setLoading(true)
    getNurseLicense()
      .then(r => setLicense(r.data?.data))
      .catch(e => setError(extractErrorMessage(e)))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchLicense() }, [])

  const handleResubmit = async (formData) => {
    setSubmitting(true)
    try {
      await resubmitLicense(formData)
      toast.success('License resubmitted for verification')
      fetchLicense()
    } catch (e) { toast.error(extractErrorMessage(e)) }
    finally { setSubmitting(false) }
  }

  if (loading) return <PageLoader />

  const canResubmit = license?.verificationStatus === 'REJECTED' ||
                      license?.verificationStatus === 'PENDING_VERIFICATION'

  return (
    <div className="animate-fade-in-up max-w-2xl space-y-5">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">License & Verification</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Your nursing license status</p>
      </div>
      <ApiErrorAlert message={error} />
      <LicenseStatusBanner
        status={license?.verificationStatus}
        remarks={license?.remarks}
        rejectionReason={license?.rejectionReason}
      />
      {canResubmit && (
        <LicenseResubmitForm
          currentLicenseNumber={license?.licenseNumber}
          currentCouncil={license?.stateNursingCouncil}
          onSubmit={handleResubmit}
          loading={submitting}
        />
      )}
    </div>
  )
}

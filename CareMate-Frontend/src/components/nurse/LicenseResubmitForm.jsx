import { useState } from 'react'
import { Upload } from 'lucide-react'
import { STATE_NURSING_COUNCILS } from '@/constants/stateCouncils'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function LicenseResubmitForm({ currentLicenseNumber, currentCouncil, onSubmit, loading }) {
  const [licenseNumber, setLicenseNumber] = useState(currentLicenseNumber || '')
  const [council, setCouncil] = useState(currentCouncil || '')
  const [file, setFile] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!file) { alert('Please upload a license document'); return }
    const fd = new FormData()
    fd.append('licenseDocument', file)
    fd.append('licenseNumber', licenseNumber)
    fd.append('stateNursingCouncil', council)
    onSubmit(fd)
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h3 className="font-semibold text-neutral-800">Resubmit License</h3>
      <div>
        <label className="label">License Number</label>
        <input value={licenseNumber} onChange={e => setLicenseNumber(e.target.value)} className="input" placeholder="INC/2020/12345" required />
      </div>
      <div>
        <label className="label">State Nursing Council</label>
        <select value={council} onChange={e => setCouncil(e.target.value)} className="input" required>
          <option value="">Select council</option>
          {STATE_NURSING_COUNCILS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      <div>
        <label className="label">License Document <span className="text-danger-500">*</span></label>
        <input type="file" accept="image/*,.pdf" onChange={e => setFile(e.target.files[0])} className="input py-2 text-sm" required />
        <p className="text-xs text-neutral-400 mt-1">Upload a clear photo or PDF of your nursing license certificate.</p>
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary">
        {loading ? <LoadingSpinner size="sm" /> : <Upload className="w-4 h-4" />} Resubmit for Verification
      </button>
    </form>
  )
}

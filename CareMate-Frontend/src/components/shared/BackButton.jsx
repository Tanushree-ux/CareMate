import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function BackButton({ to, label = 'Back' }) {
  const navigate = useNavigate()
  const handleBack = () => { if (to) navigate(to); else navigate(-1); }
  return (
    <button onClick={handleBack} className="back-btn group">
      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
      {label}
    </button>
  )
}
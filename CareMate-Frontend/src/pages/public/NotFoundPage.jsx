import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-8xl font-bold text-primary-100 leading-none">404</p>
        <h1 className="text-2xl font-bold text-neutral-900 mt-2">Page not found</h1>
        <p className="text-neutral-500 mt-2 mb-6">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary"><Home className="w-4 h-4" /> Back to Home</Link>
      </div>
    </div>
  )
}

import { X } from 'lucide-react'
import Sidebar from './Sidebar'

export default function MobileSidebar({ open, onClose, navItems }) {
  if (!open) return null
  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 z-50 lg:hidden">
        <div className="relative h-full">
          <button onClick={onClose} className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-600">
            <X className="w-4 h-4" />
          </button>
          <Sidebar navItems={navItems} onClose={onClose} />
        </div>
      </div>
    </>
  )
}

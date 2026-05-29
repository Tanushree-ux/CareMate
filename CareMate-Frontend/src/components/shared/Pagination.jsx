import { ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

export default function Pagination({ pageNumber, totalPages, onPageChange, className = '' }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i)
  return (
    <div className={clsx('flex items-center justify-center gap-1 mt-6', className)}>
      <button
        onClick={() => onPageChange(pageNumber - 1)}
        disabled={pageNumber === 0}
        className="btn btn-secondary btn-sm disabled:opacity-40"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={clsx(
            'w-8 h-8 rounded-lg text-sm font-medium transition-colors',
            p === pageNumber
              ? 'bg-primary-600 text-white'
              : 'text-neutral-600 hover:bg-neutral-100'
          )}
        >
          {p + 1}
        </button>
      ))}
      <button
        onClick={() => onPageChange(pageNumber + 1)}
        disabled={pageNumber === totalPages - 1}
        className="btn btn-secondary btn-sm disabled:opacity-40"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}

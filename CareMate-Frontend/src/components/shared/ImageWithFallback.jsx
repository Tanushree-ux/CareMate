import { useState } from 'react'
import { User } from 'lucide-react'
import clsx from 'clsx'

export default function ImageWithFallback({ src, alt = '', className = '', fallbackIcon: Icon = User }) {
  const [errored, setErrored] = useState(false)
  if (!src || errored) {
    return (
      <div className={clsx('flex items-center justify-center bg-neutral-100 text-neutral-400', className)}>
        <Icon className="w-1/2 h-1/2" />
      </div>
    )
  }
  return <img src={src} alt={alt} onError={() => setErrored(true)} className={clsx('object-cover', className)} />
}

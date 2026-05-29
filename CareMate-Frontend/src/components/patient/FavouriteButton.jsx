import { Heart } from 'lucide-react'
import { addFavourite, removeFavourite } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import { useState } from 'react'
import clsx from 'clsx'
import toast from 'react-hot-toast'

export default function FavouriteButton({ nurseId, isFavourite: initialFav, onToggle }) {
  const [fav, setFav] = useState(initialFav)
  const [loading, setLoading] = useState(false)

  const toggle = async () => {
    setLoading(true)
    try {
      if (fav) { await removeFavourite(nurseId); setFav(false); toast.success('Removed from favourites') }
      else { await addFavourite(nurseId); setFav(true); toast.success('Added to favourites') }
      onToggle?.(nurseId, !fav)
    } catch (e) { toast.error(extractErrorMessage(e)) }
    finally { setLoading(false) }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={clsx(
        'btn btn-sm transition-all',
        fav ? 'bg-danger-50 text-danger-600 border border-danger-200 hover:bg-danger-100' : 'btn-secondary'
      )}
    >
      <Heart className={clsx('w-4 h-4', fav && 'fill-current')} />
      {fav ? 'Unfavourite' : 'Save'}
    </button>
  )
}

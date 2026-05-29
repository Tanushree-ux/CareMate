import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import useFavourites from '@/hooks/useFavourites'
import FavouriteNurseCard from '@/components/patient/FavouriteNurseCard'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import EmptyState from '@/components/shared/EmptyState'
import * as R from '@/constants/routes'

export default function FavouritesPage() {
  const { favourites, loading, remove } = useFavourites()
  if (loading) return <PageLoader />
  return (
    <div className="animate-fade-in-up">
      {/* Enhanced page header */}
      <div className="bg-gradient-to-r from-rose-500 to-primary-600 rounded-2xl p-5 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <p className="font-black text-lg font-display relative z-10">Favourite Nurses</p>
        <p className="text-white/70 text-xs mt-0.5 relative z-10">Your saved nurses</p>
      </div>
      <p className="text-sm text-neutral-500 mb-4">{favourites.length} saved nurse{favourites.length !== 1 ? 's' : ''}</p>
      {favourites.length === 0 ? (
        <EmptyState icon={Heart} title="No favourites yet"
          description="Save nurses you like while browsing to find them quickly later."
          action={<Link to={R.PATIENT_BROWSE_NURSES} className="btn btn-primary">Browse Nurses</Link>} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favourites.map(fav => (
            <FavouriteNurseCard
              key={fav.id}
              nurse={fav.nurse || fav}
              onRemove={remove}
            />
          ))}
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import { Search } from 'lucide-react'
import useNurseSearch from '@/hooks/useNurseSearch'
import useFavourites from '@/hooks/useFavourites'
import NurseSearchFilters from '@/components/patient/NurseSearchFilters'
import NurseSearchResults from '@/components/patient/NurseSearchResults'
import { PageLoader } from '@/components/shared/LoadingSpinner'

export default function BrowseNursesPage() {
  const { data, loading, filters, updateFilter, clearFilters, page, setPage } = useNurseSearch()
  const { favourites, add, remove, isFavourite } = useFavourites()
  const [showFilters, setShowFilters] = useState(false)
  const favouriteIds = favourites.map(f => f.nurseId || f.id)

  const handleFavourite = (nurseId) => {
    if (isFavourite(nurseId)) remove(nurseId)
    else add(nurseId)
  }

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-2xl p-5 text-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Search className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-black font-display">Find a Nurse</p>
            <p className="text-primary-200 text-xs">{data.totalElements} verified nurses available</p>
          </div>
        </div>
        <button onClick={() => setShowFilters(f => !f)} className="btn btn-sm bg-white/20 text-white hover:bg-white/30 border-0 lg:hidden">
          Filters
        </button>
      </div>

      <div className="flex gap-6">
        <div className="hidden lg:block w-64 flex-shrink-0">
          <NurseSearchFilters filters={filters} onUpdate={updateFilter} onClear={clearFilters} />
        </div>
        <div className="flex-1 min-w-0">
          {showFilters && (
            <div className="mb-4 lg:hidden"><NurseSearchFilters filters={filters} onUpdate={updateFilter} onClear={clearFilters} /></div>
          )}
          {loading ? (
            <div className="flex justify-center py-20"><PageLoader /></div>
          ) : (
            <NurseSearchResults data={data} loading={loading} page={page} onPageChange={setPage}
              favourites={favouriteIds} onFavourite={handleFavourite} />
          )}
        </div>
      </div>
    </div>
  )
}
import NurseSearchCard from './NurseSearchCard'
import Pagination from '@/components/shared/Pagination'
import EmptyState from '@/components/shared/EmptyState'
import { Search } from 'lucide-react'

export default function NurseSearchResults({ data, loading, page, onPageChange, favourites, onFavourite }) {
  if (!data.content.length && !loading) {
    return <EmptyState icon={Search} title="No nurses found" description="Try adjusting your search filters to see more results." />
  }
  return (
    <div>
      {data.totalElements > 0 && (
        <p className="text-sm text-neutral-500 mb-4">{data.totalElements} nurses found</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {data.content.map(nurse => (
          <NurseSearchCard
            key={nurse.id}
            nurse={nurse}
            isFavourite={favourites?.includes(nurse.id)}
            onFavourite={onFavourite}
          />
        ))}
      </div>
      <Pagination pageNumber={page} totalPages={data.totalPages} onPageChange={onPageChange} />
    </div>
  )
}

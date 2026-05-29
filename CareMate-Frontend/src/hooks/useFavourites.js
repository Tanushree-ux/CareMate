import { useState, useEffect } from 'react'
import { getFavourites, addFavourite, removeFavourite, checkFavourite } from '@/api/patient.api'
import { extractErrorMessage } from '@/utils/apiResponseParser'
import toast from 'react-hot-toast'

export default function useFavourites() {
  const [favourites, setFavourites] = useState([])
  const [loading, setLoading]       = useState(true)

  const fetch = async () => {
    try { setLoading(true); const r = await getFavourites(); setFavourites(r.data?.data || []) }
    catch { /* silent */ }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const add    = async (id) => { try { await addFavourite(id); toast.success('Added to favourites'); fetch() } catch (e) { toast.error(extractErrorMessage(e)) } }
  const remove = async (id) => { try { await removeFavourite(id); toast.success('Removed from favourites'); fetch() } catch (e) { toast.error(extractErrorMessage(e)) } }

  const isFavourite = (nurseId) => favourites.some((f) => f.nurseId === nurseId || f.id === nurseId)

  return { favourites, loading, add, remove, isFavourite, refetch: fetch }
}

import { useState } from 'react'
export default function usePagination(initialPage = 0, initialSize = 10) {
  const [page, setPage] = useState(initialPage)
  const [size] = useState(initialSize)
  const reset = () => setPage(0)
  return { page, size, setPage, reset }
}

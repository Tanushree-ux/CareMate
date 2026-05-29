/**
 * Unwrap ApiResponse<T> from backend
 * Backend format: { success: boolean, message: string, data: T }
 */
export function parseApiResponse(response) {
  const { data } = response
  if (data && typeof data === 'object' && 'data' in data) {
    return data.data
  }
  return data
}

/**
 * Unwrap PageResponse<T>
 * Backend format: { content, pageNumber, pageSize, totalElements, totalPages, last }
 */
export function parsePageResponse(response) {
  const raw = parseApiResponse(response)
  return {
    content:       raw?.content       ?? [],
    pageNumber:    raw?.pageNumber    ?? 0,
    pageSize:      raw?.pageSize      ?? 10,
    totalElements: raw?.totalElements ?? 0,
    totalPages:    raw?.totalPages    ?? 0,
    last:          raw?.last          ?? true,
  }
}

/**
 * Extract error message from axios error
 */
export function extractErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error  ||
    error?.message                 ||
    'Something went wrong. Please try again.'
  )
}

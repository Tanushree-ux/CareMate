import { UPLOADS_BASE_URL } from '@/config/env'

/**
 * Build full URL for a file stored in backend /uploads/
 * @param {string} relativePath  e.g. "profiles/uuid.jpg"
 * @returns {string} full URL
 */
export function getUploadUrl(relativePath) {
  if (!relativePath) return null
  if (relativePath.startsWith('http')) return relativePath
  return `${UPLOADS_BASE_URL}/${relativePath}`
}

/**
 * Return profile image URL or a generated avatar placeholder
 */
export function getProfileImageUrl(relativePath, name = '') {
  if (relativePath) return getUploadUrl(relativePath)
  // ui-avatars.com fallback
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials || 'CM')}&background=2477e9&color=fff&size=128`
}

/**
 * Return license/document URL
 */
export function getDocumentUrl(relativePath) {
  if (!relativePath) return null
  return getUploadUrl(relativePath)
}

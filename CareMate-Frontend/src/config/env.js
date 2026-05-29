export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'
export const UPLOADS_BASE_URL = import.meta.env.VITE_UPLOADS_BASE_URL || 'http://localhost:8080/uploads'
export const NOTIFICATION_POLL_INTERVAL = Number(import.meta.env.VITE_NOTIFICATION_POLL_INTERVAL) || 30000
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'CareMate'

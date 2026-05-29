import {
  API_BASE_URL,
} from './env'

/**
 * Service registry for future microservices migration.
 * Currently all services point to the same monolith backend.
 * When splitting, update each entry independently.
 */
export const SERVICE_MAP = {
  auth:         API_BASE_URL,
  nurse:        API_BASE_URL,
  patient:      API_BASE_URL,
  admin:        API_BASE_URL,
  booking:      API_BASE_URL,
  notification: API_BASE_URL,
}

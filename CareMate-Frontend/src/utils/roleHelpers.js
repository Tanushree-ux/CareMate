import {
  NURSE_DASHBOARD,
  PATIENT_DASHBOARD,
  ADMIN_DASHBOARD,
  NURSE_LOGIN,
  PATIENT_LOGIN,
  ADMIN_LOGIN,
} from '@/constants/routes'

export const ROLES = {
  ADMIN:   'ADMIN',
  NURSE:   'NURSE',
  PATIENT: 'PATIENT',
}

export function isNurse(role)   { return role === ROLES.NURSE   }
export function isPatient(role) { return role === ROLES.PATIENT }
export function isAdmin(role)   { return role === ROLES.ADMIN   }

export function getDashboardRoute(role) {
  switch (role) {
    case ROLES.NURSE:   return NURSE_DASHBOARD
    case ROLES.PATIENT: return PATIENT_DASHBOARD
    case ROLES.ADMIN:   return ADMIN_DASHBOARD
    default:            return '/'
  }
}

export function getLoginRoute(role) {
  switch (role) {
    case ROLES.NURSE:   return NURSE_LOGIN
    case ROLES.PATIENT: return PATIENT_LOGIN
    case ROLES.ADMIN:   return ADMIN_LOGIN
    default:            return PATIENT_LOGIN
  }
}

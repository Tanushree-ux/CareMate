import axiosInstance from './axiosInstance'

// ─── Nurse Auth ────────────────────────────────────────
export const nurseLogin = (data) =>
  axiosInstance.post('/nurse/login', data)

export const nurseRegister = (formData) =>
  axiosInstance.post('/nurse/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

// ─── Patient Auth ─────────────────────────────────────
export const patientLogin = (data) =>
  axiosInstance.post('/patient/login', data)

export const patientRegister = (formData) =>
  axiosInstance.post('/patient/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

// ─── Admin Auth ───────────────────────────────────────
export const adminLogin = (data) =>
  axiosInstance.post('/admin/login', data)

export const adminHealth = () =>
  axiosInstance.get('/admin/health')

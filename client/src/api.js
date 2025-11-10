import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
})

// 🛡️ Request interceptor — attach token for secure routes
api.interceptors.request.use((config) => {
  // Skip auth for login/register routes
  if (config.url.includes('/auth/login') || config.url.includes('/auth/register')) {
    return config
  }

  const token = localStorage.getItem('token')
  if (token) {
    try {
      const { exp } = jwtDecode(token)
      if (Date.now() >= exp * 1000) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        alert('Session expired. Please log in again.')
        window.location.href = '/login'
        throw new axios.Cancel('Token expired')
      }
      config.headers.Authorization = `Bearer ${token}`
    } catch (err) {
      console.error('Invalid token detected:', err)
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }

  return config
})

// 🚨 Response interceptor — handle unauthorized only for protected routes
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check route before showing alert
    const originalRequest = error.config?.url || ''

    // 🧠 Only handle session expiration for protected APIs
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest.includes('/auth/login') &&
      !originalRequest.includes('/auth/register')
    ) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      alert('Session expired or unauthorized. Please log in again.')
      window.location.href = '/login'
    }

    return Promise.reject(error)
  }
)

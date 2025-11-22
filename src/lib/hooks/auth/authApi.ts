import axios from 'axios'
import { API_BASE_URL, DEBUG_LOGS } from '@/lib/config/appConfig'
import { STORAGE_KEYS } from './authConstants'

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Add request interceptor to inject auth token
api.interceptors.request.use(
  (config) => {
    // Get auth token from localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    
    if (DEBUG_LOGS) {
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        headers: config.headers,
        data: config.data,
      })
    }
    return config
  },
  (error) => {
    if (DEBUG_LOGS) console.error('❌ API Request Error:', error)
    return Promise.reject(error)
  }
)

// Add response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => {
    if (DEBUG_LOGS) {
      console.log('✅ API Response:', {
        status: response.status,
        statusText: response.statusText,
        url: response.config.url,
        data: response.data,
      })
    }
    return response
  },
  (error) => {
    if (DEBUG_LOGS) {
      console.error('❌ API Response Error:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        url: error.config?.url,
        data: error.response?.data,
        message: error.message,
      })
    }
    
    // Handle 401 Unauthorized - clear auth and redirect to login
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        // Clear all auth data
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
        localStorage.removeItem(STORAGE_KEYS.USER_DATA)
        localStorage.removeItem(STORAGE_KEYS.SESSION_ID)
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER_ID)
        localStorage.removeItem(STORAGE_KEYS.USER_ID)
        
        // Only redirect if we're not already on the signin page
        if (window.location.pathname !== '/signin') {
          window.location.href = '/signin'
        }
      }
    }
    
    return Promise.reject(error)
  }
)

export default api

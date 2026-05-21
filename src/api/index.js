import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ใส่ token อัตโนมัติทุก request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth
export const login = (data) => api.post('/api/auth/login', data)
export const googleLogin = (data) => api.post('/api/auth/google', data)
export const register = (data) => api.post('/api/auth/register', data)
export const getMe = () => api.get('/api/auth/me')

// Contact
export const sendContact = (data) => api.post('/api/contact', data)
export const getContacts = () => api.get('/api/contact')

// Portfolio
export const getPortfolio = () => api.get('/api/portfolio')
export const createPortfolio = (data) => api.post('/api/portfolio', data)
export const updatePortfolio = (id, data) => api.put(`/api/portfolio/${id}`, data)
export const deletePortfolio = (id) => api.delete(`/api/portfolio/${id}`)

// Services
export const getServices = () => api.get('/api/services')
export const createService = (data) => api.post('/api/services', data)
export const updateService = (id, data) => api.put(`/api/services/${id}`, data)
export const deleteService = (id) => api.delete(`/api/services/${id}`)

// News
export const getNews = (config = {}) => api.get('/api/news', config)

export default api

import axios from 'axios'

const API_BASE = 'http://localhost:8080'

const client = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

// Додаємо токен до кожного запиту
client.interceptors.request.use(config => {
  const token = localStorage.getItem('jwt_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Обробка помилок
client.interceptors.response.use(
  response => response,
  error => {
    const message = error.response?.data?.message || 'Помилка запиту'
    return Promise.reject(new Error(message))
  }
)

export default client
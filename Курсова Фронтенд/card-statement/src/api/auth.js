import client from './client'

export const login = async (username, password) => {
  const { data } = await client.post('/api/auth/login', { username, password })
  return data
}

export const register = async (username, email, password) => {
  const { data } = await client.post('/api/auth/register', { username, email, password })
  return data
}
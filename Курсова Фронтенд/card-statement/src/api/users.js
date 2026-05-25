import client from './client'

export const getProfile = async () => {
  const { data } = await client.get('/api/users/profile')
  return data
}

export const updateProfile = async (profileData) => {
  const { data } = await client.put('/api/users/profile', profileData)
  return data
}

export const changePassword = async (oldPassword, newPassword) => {
  const { data } = await client.patch('/api/users/password', { oldPassword, newPassword })
  return data
}
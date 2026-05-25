import client from './client'

export const generateStatement = async (cardId, formData) => {
  const response = await client.post(
    `/api/cards/${cardId}/statements/generate`,
    formData,
    { responseType: 'blob' }
  )
  return response
}

export const getStatementHistory = async (cardId) => {
  const { data } = await client.get(`/api/cards/${cardId}/statements/history`)
  return data
}
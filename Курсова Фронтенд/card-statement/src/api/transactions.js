import client from './client'

export const getTransactions = async (cardId, params = {}) => {
  const { data } = await client.get(`/api/cards/${cardId}/transactions`, { params })
  return data
}

export const getTransaction = async (cardId, transactionId) => {
  const { data } = await client.get(`/api/cards/${cardId}/transactions/${transactionId}`)
  return data
}

export const createTransaction = async (cardId, transactionData) => {
  const { data } = await client.post(`/api/cards/${cardId}/transactions`, transactionData)
  return data
}
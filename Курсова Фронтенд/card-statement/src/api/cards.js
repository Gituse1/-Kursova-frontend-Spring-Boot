import client from './client'

export const getCards = async () => {
  const { data } = await client.get('/api/cards')
  return data
}

export const getCard = async (id) => {
  const { data } = await client.get(`/api/cards/${id}`)
  return data
}

export const createCard = async (cardData) => {
  const { data } = await client.post('/api/cards', cardData)
  return data
}

export const updateCardStatus = async (id, status) => {
  const { data } = await client.patch(`/api/cards/${id}/status`, { status })
  return data
}

export const deleteCard = async (id) => {
  await client.delete(`/api/cards/${id}`)
}
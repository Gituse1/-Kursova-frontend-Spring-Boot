import client from './client'

export const getMonthlyStats = async (cardId, dateFrom, dateTo) => {
  const { data } = await client.get(`/api/cards/${cardId}/stats/monthly`, {
    params: { dateFrom, dateTo }
  })
  return data
}
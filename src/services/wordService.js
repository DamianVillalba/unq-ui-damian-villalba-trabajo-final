import api from './api.js'

export async function validateWord(word) {
  const { data } = await api.get('/validate', { params: { word } })
  return data.exists
}

import axios from 'axios'

const itemsApi = axios.create({
  baseURL: 'http://localhost:5000/api/items',
})

export async function fetchItems(filters = {}, signal) {
  const response = await itemsApi.get('/', {
    params: filters,
    signal,
  })

  return response.data.data
}
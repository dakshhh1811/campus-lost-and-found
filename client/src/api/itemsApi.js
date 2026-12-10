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

export async function createItem(item) {
  const response = await itemsApi.post('/', item)
  return response.data.data
}

export async function updateItem(id, updates) {
  const response = await itemsApi.put(`/${encodeURIComponent(id)}`, updates)
  return response.data.data
}

export async function deleteItem(id) {
  const response = await itemsApi.delete(`/${encodeURIComponent(id)}`)
  return response.data.data
}
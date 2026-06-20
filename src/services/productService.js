import http from './http'

function unwrap(payload) {
  return payload?.data ?? payload
}

export const productService = {
  async getAll(params) {
    const { data } = await http.get('/products', { params })
    return unwrap(data)
  },

  async getById(id) {
    const { data } = await http.get(`/products/${id}`)
    return unwrap(data)
  },

  async create(payload) {
    const { data } = await http.post('/products', payload)
    return unwrap(data)
  },

  async update(id, payload) {
    const { data } = await http.put(`/products/${id}`, payload)
    return unwrap(data)
  },

  async remove(id) {
    const { data } = await http.delete(`/products/${id}`)
    return unwrap(data)
  },
}

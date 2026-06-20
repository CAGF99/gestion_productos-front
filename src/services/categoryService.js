import http from './http'

function unwrap(payload) {
  return payload?.data ?? payload
}

export const categoryService = {
  async getAll(params) {
    const { data } = await http.get('/categories', { params })
    return unwrap(data)
  },

  async getById(id) {
    const { data } = await http.get(`/categories/${id}`)
    return unwrap(data)
  },
}

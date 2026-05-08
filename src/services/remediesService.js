import API from '../api/axios'

export const remediesService = {
  // Get all remedies with optional category filter
  async getRemedies({ category } = {}) {
    const params = new URLSearchParams()
    if (category) params.append('category', category)
    
    const response = await API.get(`/remedies?${params.toString()}`)
    return response.data
  },

  // Get single remedy by ID
  async getRemedyById(id) {
    const response = await API.get(`/remedies/${id}`)
    return response.data
  },

  // Create a new remedy (admin only)
  async createRemedy(remedyData) {
    const response = await API.post('/remedies', remedyData)
    return response.data
  },

  // Update a remedy (admin only)
  async updateRemedy(id, remedyData) {
    const response = await API.put(`/remedies/${id}`, remedyData)
    return response.data
  },

  // Delete a remedy (admin only)
  async deleteRemedy(id) {
    const response = await API.delete(`/remedies/${id}`)
    return response.data
  }
}

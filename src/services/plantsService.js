import API from '../api/axios'

export const plantsService = {
  // Get all plants with optional filtering
  async getPlants({ category, search } = {}) {
    const params = new URLSearchParams()
    if (category && category !== 'All') params.append('category', category)
    if (search) params.append('search', search)
    
    const response = await API.get(`/plants?${params.toString()}`)
    return response.data
  },

  // Get single plant by ID
  async getPlantById(id) {
    const response = await API.get(`/plants/${id}`)
    return response.data
  },

  // Create a new plant (admin only)
  async createPlant(plantData) {
    const response = await API.post('/plants', plantData)
    return response.data
  },

  // Update a plant (admin only)
  async updatePlant(id, plantData) {
    const response = await API.put(`/plants/${id}`, plantData)
    return response.data
  },

  // Delete a plant (admin only)
  async deletePlant(id) {
    const response = await API.delete(`/plants/${id}`)
    return response.data
  }
}

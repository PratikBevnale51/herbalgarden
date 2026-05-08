import API from '../api/axios'

export const doctorsService = {
  // Get all doctors
  async getDoctors() {
    const response = await API.get('/doctors')
    return response.data
  },

  // Get single doctor by ID
  async getDoctorById(id) {
    const response = await API.get(`/doctors/${id}`)
    return response.data
  },

  // Create a new doctor (admin only)
  async createDoctor(doctorData) {
    const response = await API.post('/doctors', doctorData)
    return response.data
  },

  // Update a doctor (admin only)
  async updateDoctor(id, doctorData) {
    const response = await API.put(`/doctors/${id}`, doctorData)
    return response.data
  },

  // Delete a doctor (admin only)
  async deleteDoctor(id) {
    const response = await API.delete(`/doctors/${id}`)
    return response.data
  }
}

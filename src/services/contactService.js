import API from '../api/axios'

export const contactService = {
  // Send a contact message
  async sendMessage({ name, email, message }) {
    const response = await API.post('/contact', { name, email, message })
    return response.data
  },

  // Get all contact messages (admin only)
  async getMessages() {
    const response = await API.get('/contact')
    return response.data
  },

  // Delete a contact message (admin only)
  async deleteMessage(id) {
    const response = await API.delete(`/contact/${id}`)
    return response.data
  }
}

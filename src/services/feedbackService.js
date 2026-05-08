import API from '../api/axios'

export const feedbackService = {
  // Get all feedback
  async getFeedback() {
    const response = await API.get('/feedback')
    return response.data
  },

  // Submit feedback (authenticated users only)
  async submitFeedback({ rating, message }) {
    const response = await API.post('/feedback', { rating, message })
    return response.data
  },

  // Delete feedback (admin only)
  async deleteFeedback(id) {
    const response = await API.delete(`/feedback/${id}`)
    return response.data
  }
}

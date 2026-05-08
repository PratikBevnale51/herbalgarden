import API from '../api/axios'

export const authService = {
  // Register a new user
  async register({ name, email, mobile, password }) {
    const response = await API.post('/auth/register', { name, email, mobile, password })
    return response.data
  },

  // Login user
  async login({ email, password }) {
    const response = await API.post('/auth/login', { email, password })
    
    // Store tokens in localStorage
    if (response.data.session) {
      localStorage.setItem('access_token', response.data.session.access_token)
      localStorage.setItem('refresh_token', response.data.session.refresh_token)
    }
    
    // Store user info
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    
    return response.data
  },

  // Logout user
  async logout() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
  },

  // Get current session
  getSession() {
    const token = localStorage.getItem('access_token')
    return token ? { access_token: token } : null
  },

  // Get current user with profile
  async getCurrentUser() {
    const token = localStorage.getItem('access_token')
    if (!token) return null
    
    try {
      const response = await API.get('/auth/me')
      return response.data
    } catch (error) {
      // If token is invalid, clear storage
      if (error.response?.status === 401) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('user')
      }
      return null
    }
  },

  // Get stored user (without API call)
  getStoredUser() {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  }
}

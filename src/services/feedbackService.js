import { supabase } from '../lib/supabase'

export const feedbackService = {
  // Get all feedback (with user info)
  async getFeedback() {
    const { data, error } = await supabase
      .from('feedback')
      .select(`
        *,
        profiles:user_id (
          name,
          email
        )
      `)
      .order('created_at', { ascending: false })

    if (error) throw error
    
    // Transform to include user_name for backward compatibility
    return data.map(item => ({
      ...item,
      user_name: item.profiles?.name || 'Anonymous'
    }))
  },

  // Submit feedback (authenticated users only)
  async submitFeedback({ rating, message }) {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      throw new Error('You must be logged in to submit feedback')
    }

    const { data, error } = await supabase
      .from('feedback')
      .insert([{
        user_id: user.id,
        rating,
        message
      }])
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Delete feedback (admin only)
  async deleteFeedback(id) {
    const { error } = await supabase
      .from('feedback')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  }
}

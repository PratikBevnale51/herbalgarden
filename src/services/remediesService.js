import { supabase } from '../lib/supabase'

export const remediesService = {
  // Get all remedies with optional category filter
  async getRemedies({ category } = {}) {
    let query = supabase
      .from('remedies')
      .select('*')
      .order('title', { ascending: true })

    if (category) {
      query = query.eq('category', category)
    }

    const { data, error } = await query
    if (error) throw error
    return data
  },

  // Get single remedy by ID
  async getRemedyById(id) {
    const { data, error } = await supabase
      .from('remedies')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  // Create a new remedy (admin only)
  async createRemedy(remedyData) {
    const { data, error } = await supabase
      .from('remedies')
      .insert([remedyData])
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Update a remedy (admin only)
  async updateRemedy(id, remedyData) {
    const { data, error } = await supabase
      .from('remedies')
      .update({ ...remedyData, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Delete a remedy (admin only)
  async deleteRemedy(id) {
    const { error } = await supabase
      .from('remedies')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  }
}

import { supabase } from '../lib/supabase'

export const contactService = {
  // Send a contact message
  async sendMessage({ name, email, message }) {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([{ name, email, message }])
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Get all contact messages (admin only)
  async getMessages() {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  // Delete a contact message (admin only)
  async deleteMessage(id) {
    const { error } = await supabase
      .from('contact_messages')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  }
}

import { supabase } from '../lib/supabase'

export const doctorsService = {
  // Get all doctors
  async getDoctors() {
    const { data, error } = await supabase
      .from('doctors')
      .select('*')
      .order('name', { ascending: true })

    if (error) throw error
    return data
  },

  // Get single doctor by ID
  async getDoctorById(id) {
    const { data, error } = await supabase
      .from('doctors')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  // Create a new doctor (admin only)
  async createDoctor(doctorData) {
    const { data, error } = await supabase
      .from('doctors')
      .insert([doctorData])
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Update a doctor (admin only)
  async updateDoctor(id, doctorData) {
    const { data, error } = await supabase
      .from('doctors')
      .update({ ...doctorData, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Delete a doctor (admin only)
  async deleteDoctor(id) {
    const { error } = await supabase
      .from('doctors')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  }
}

import { supabase } from '../lib/supabase'

export const plantsService = {
  // Get all plants with optional filtering
  async getPlants({ category, search } = {}) {
    let query = supabase
      .from('plants')
      .select('*')
      .order('name', { ascending: true })

    if (category && category !== 'All') {
      query = query.eq('category', category)
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,scientific_name.ilike.%${search}%,description.ilike.%${search}%`)
    }

    const { data, error } = await query
    if (error) throw error
    return data
  },

  // Get single plant by ID
  async getPlantById(id) {
    const { data, error } = await supabase
      .from('plants')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  // Create a new plant (admin only)
  async createPlant(plantData) {
    const { data, error } = await supabase
      .from('plants')
      .insert([plantData])
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Update a plant (admin only)
  async updatePlant(id, plantData) {
    const { data, error } = await supabase
      .from('plants')
      .update({ ...plantData, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Delete a plant (admin only)
  async deletePlant(id) {
    const { error } = await supabase
      .from('plants')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  },

  // Upload plant image to Supabase Storage
  async uploadImage(file) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
    const filePath = `plants/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('images')
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data: { publicUrl } } = supabase.storage
      .from('images')
      .getPublicUrl(filePath)

    return publicUrl
  }
}

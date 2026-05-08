import { supabaseAdmin, createSupabaseClient } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  const supabase = createSupabaseClient(req.headers.authorization)

  try {
    switch (req.method) {
      case 'GET': {
        const { category, search } = req.query
        
        let query = supabaseAdmin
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
        
        return successResponse(res, data)
      }

      case 'POST': {
        // Verify user is admin
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user) {
          return errorResponse(res, 401, 'Unauthorized')
        }

        const { data: profile } = await supabaseAdmin
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single()

        if (profile?.role !== 'admin') {
          return errorResponse(res, 403, 'Admin access required')
        }

        const plantData = req.body
        const { data, error } = await supabaseAdmin
          .from('plants')
          .insert([plantData])
          .select()
          .single()

        if (error) throw error
        return successResponse(res, data, 201)
      }

      default:
        return errorResponse(res, 405, 'Method not allowed')
    }
  } catch (error) {
    console.error('Plants API error:', error)
    return errorResponse(res, 500, error.message)
  }
}

import { supabaseAdmin, createSupabaseClient } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  const supabase = createSupabaseClient(req.headers.authorization)

  try {
    switch (req.method) {
      case 'GET': {
        const { data, error } = await supabaseAdmin
          .from('doctors')
          .select('*')
          .order('name', { ascending: true })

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

        const doctorData = req.body
        const { data, error } = await supabaseAdmin
          .from('doctors')
          .insert([doctorData])
          .select()
          .single()

        if (error) throw error
        return successResponse(res, data, 201)
      }

      default:
        return errorResponse(res, 405, 'Method not allowed')
    }
  } catch (error) {
    console.error('Doctors API error:', error)
    return errorResponse(res, 500, error.message)
  }
}

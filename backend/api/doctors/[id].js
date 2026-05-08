import { supabaseAdmin, createSupabaseClient } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  const { id } = req.query
  const supabase = createSupabaseClient(req.headers.authorization)

  try {
    switch (req.method) {
      case 'GET': {
        const { data, error } = await supabaseAdmin
          .from('doctors')
          .select('*')
          .eq('id', id)
          .single()

        if (error) {
          if (error.code === 'PGRST116') {
            return errorResponse(res, 404, 'Doctor not found')
          }
          throw error
        }
        
        return successResponse(res, data)
      }

      case 'PUT': {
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
          .update({ ...doctorData, updated_at: new Date().toISOString() })
          .eq('id', id)
          .select()
          .single()

        if (error) throw error
        return successResponse(res, data)
      }

      case 'DELETE': {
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

        const { error } = await supabaseAdmin
          .from('doctors')
          .delete()
          .eq('id', id)

        if (error) throw error
        return successResponse(res, { message: 'Doctor deleted successfully' })
      }

      default:
        return errorResponse(res, 405, 'Method not allowed')
    }
  } catch (error) {
    console.error('Doctor API error:', error)
    return errorResponse(res, 500, error.message)
  }
}

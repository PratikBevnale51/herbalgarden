import { supabaseAdmin, createSupabaseClient } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  const supabase = createSupabaseClient(req.headers.authorization)

  try {
    switch (req.method) {
      case 'GET': {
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

        const { data, error } = await supabaseAdmin
          .from('contact_messages')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) throw error
        return successResponse(res, data)
      }

      case 'POST': {
        const { name, email, message } = req.body

        if (!name || !email || !message) {
          return errorResponse(res, 400, 'Name, email, and message are required')
        }

        const { data, error } = await supabaseAdmin
          .from('contact_messages')
          .insert([{ name, email, message }])
          .select()
          .single()

        if (error) throw error
        return successResponse(res, data, 201)
      }

      default:
        return errorResponse(res, 405, 'Method not allowed')
    }
  } catch (error) {
    console.error('Contact API error:', error)
    return errorResponse(res, 500, error.message)
  }
}

import { supabaseAdmin, createSupabaseClient } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  const supabase = createSupabaseClient(req.headers.authorization)

  try {
    switch (req.method) {
      case 'GET': {
        const { data, error } = await supabaseAdmin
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
        const transformed = data.map(item => ({
          ...item,
          user_name: item.profiles?.name || 'Anonymous'
        }))
        
        return successResponse(res, transformed)
      }

      case 'POST': {
        // Verify user is authenticated
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user) {
          return errorResponse(res, 401, 'You must be logged in to submit feedback')
        }

        const { rating, message } = req.body

        if (!rating || !message) {
          return errorResponse(res, 400, 'Rating and message are required')
        }

        const { data, error } = await supabaseAdmin
          .from('feedback')
          .insert([{
            user_id: user.id,
            rating: parseInt(rating),
            message
          }])
          .select()
          .single()

        if (error) throw error
        return successResponse(res, data, 201)
      }

      default:
        return errorResponse(res, 405, 'Method not allowed')
    }
  } catch (error) {
    console.error('Feedback API error:', error)
    return errorResponse(res, 500, error.message)
  }
}

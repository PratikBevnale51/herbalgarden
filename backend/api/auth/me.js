import { supabaseAdmin, createSupabaseClient } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  if (req.method !== 'GET') {
    return errorResponse(res, 405, 'Method not allowed')
  }

  try {
    const supabase = createSupabaseClient(req.headers.authorization)
    
    // Get current user from token
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
      return errorResponse(res, 401, 'Not authenticated')
    }

    // Get user profile with role
    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    return successResponse(res, {
      id: user.id,
      email: user.email,
      name: profile?.name || user.user_metadata?.name,
      mobile: profile?.mobile,
      role: profile?.role || 'user'
    })
  } catch (error) {
    console.error('Auth me API error:', error)
    return errorResponse(res, 500, error.message)
  }
}

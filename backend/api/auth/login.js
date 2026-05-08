import { supabaseAdmin } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  if (req.method !== 'POST') {
    return errorResponse(res, 405, 'Method not allowed')
  }

  try {
    const { email, password } = req.body

    if (!email || !password) {
      return errorResponse(res, 400, 'Email and password are required')
    }

    // Sign in with Supabase Auth
    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password
    })

    if (error) throw error

    // Get user profile with role
    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single()

    return successResponse(res, {
      user: {
        id: data.user.id,
        email: data.user.email,
        name: profile?.name || data.user.user_metadata?.name,
        mobile: profile?.mobile,
        role: profile?.role || 'user'
      },
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at
      }
    })
  } catch (error) {
    console.error('Login API error:', error)
    
    if (error.message?.includes('Invalid login credentials')) {
      return errorResponse(res, 401, 'Invalid email or password')
    }
    
    return errorResponse(res, 500, error.message)
  }
}

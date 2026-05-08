import { supabaseAdmin } from '../../lib/supabase.js'
import { handleCors, errorResponse, successResponse } from '../../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  if (req.method !== 'POST') {
    return errorResponse(res, 405, 'Method not allowed')
  }

  try {
    const { name, email, mobile, password } = req.body

    if (!name || !email || !password) {
      return errorResponse(res, 400, 'Name, email, and password are required')
    }

    // Create user with Supabase Auth
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        name,
        mobile,
        role: 'user'
      }
    })

    if (error) throw error

    // Create profile in profiles table
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .insert([{
        id: data.user.id,
        name,
        email,
        mobile,
        role: 'user'
      }])

    if (profileError) {
      console.error('Profile creation error:', profileError)
      // User was created but profile failed - this shouldn't happen due to trigger
    }

    return successResponse(res, {
      message: 'User registered successfully',
      user: {
        id: data.user.id,
        email: data.user.email,
        name
      }
    }, 201)
  } catch (error) {
    console.error('Register API error:', error)
    
    if (error.message?.includes('already registered')) {
      return errorResponse(res, 409, 'User with this email already exists')
    }
    
    return errorResponse(res, 500, error.message)
  }
}

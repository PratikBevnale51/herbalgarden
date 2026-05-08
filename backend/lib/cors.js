// CORS headers for API responses
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

// Handle CORS preflight
export function handleCors(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(200).json({ message: 'OK' })
    return true
  }
  
  // Set CORS headers
  Object.entries(corsHeaders).forEach(([key, value]) => {
    res.setHeader(key, value)
  })
  
  return false
}

// Error response helper
export function errorResponse(res, status, message) {
  return res.status(status).json({ error: message })
}

// Success response helper
export function successResponse(res, data, status = 200) {
  return res.status(status).json(data)
}

import { handleCors, successResponse } from '../lib/cors.js'

export default async function handler(req, res) {
  if (handleCors(req, res)) return

  return successResponse(res, {
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'herbalgarden-backend'
  })
}

import crypto from 'crypto'
import jwt from 'jsonwebtoken'

/**
 * In-Memory Rate Limiter
 * -----------------------
 * Architecture Tradeoff Note:
 * This rate limiter isolates abuse per Vercel serverless lambda instance (5 attempts / 60s per IP).
 * In distributed enterprise workloads with multi-region instances, this pattern is swapped
 * for a shared low-latency Redis store (e.g. Upstash Redis) using atomic INCR + EXPIRE tokens.
 * For this personal analytics gate, in-memory isolation avoids external network hops and costs.
 */
const attempts = new Map()

function checkRateLimit(ip) {
  const now = Date.now()

  // Periodic pruning of stale entries to prevent memory buildup on long-lived warm instances
  if (attempts.size > 200) {
    for (const [key, val] of attempts.entries()) {
      if (now > val.resetAt) attempts.delete(key)
    }
  }

  const entry = attempts.get(ip) || { count: 0, resetAt: now + 60_000 }
  if (now > entry.resetAt) {
    entry.count = 0
    entry.resetAt = now + 60_000
  }
  entry.count++
  attempts.set(ip, entry)
  return entry
}

function securityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('X-XSS-Protection', '1; mode=block')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Cache-Control', 'no-store')
}

export default function handler(req, res) {
  securityHeaders(res)

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Extract real IP (Vercel sets x-forwarded-for)
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown'
  const entry = checkRateLimit(ip)

  if (entry.count > 5) {
    const retryAfter = Math.ceil((entry.resetAt - Date.now()) / 1000)
    res.setHeader('Retry-After', retryAfter)
    return res.status(429).json({
      error: 'Too many attempts. Try again later.',
      retryAfter,
    })
  }

  const { password } = req.body || {}
  if (!password || typeof password !== 'string') {
    return res.status(400).json({ error: 'Password is required.' })
  }

  const { ANALYTICS_PASSWORD_HASH, JWT_SECRET } = process.env
  if (!ANALYTICS_PASSWORD_HASH || !JWT_SECRET) {
    console.error('[auth] Missing ANALYTICS_PASSWORD_HASH or JWT_SECRET env vars')
    return res.status(500).json({ error: 'Server configuration error.' })
  }

  // SHA-256 hash of the provided password
  const inputHash = crypto.createHash('sha256').update(password).digest('hex')

  // Timing-safe comparison to prevent timing attacks
  let match = false
  try {
    const correctBuf = Buffer.from(ANALYTICS_PASSWORD_HASH.toLowerCase(), 'hex')
    const inputBuf = Buffer.from(inputHash.toLowerCase(), 'hex')
    if (correctBuf.length === inputBuf.length) {
      match = crypto.timingSafeEqual(correctBuf, inputBuf)
    }
  } catch {
    match = false
  }

  if (!match) {
    return res.status(401).json({ error: 'Incorrect password.' })
  }

  // Success — reset rate limit and issue JWT
  attempts.delete(ip)

  const token = jwt.sign(
    { authorized: true },
    JWT_SECRET,
    { expiresIn: '24h', issuer: 'portfolio-analytics' }
  )

  return res.status(200).json({ token })
}

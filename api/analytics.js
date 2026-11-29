import jwt from 'jsonwebtoken'
import { JWT } from 'google-auth-library'

function securityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Cache-Control', 'no-store, private')
}

// Verify the JWT from the Authorization header
function verifyToken(req) {
  const authHeader = req.headers['authorization'] || ''
  if (!authHeader.startsWith('Bearer ')) return null
  const token = authHeader.slice(7)
  try {
    return jwt.verify(token, process.env.JWT_SECRET, { issuer: 'portfolio-analytics' })
  } catch {
    return null
  }
}

// Build a Google auth client from env vars and return a fresh access token
async function getGoogleAccessToken() {
  const email = process.env.GA_SERVICE_ACCOUNT_EMAIL
  const rawKey = process.env.GA_SERVICE_ACCOUNT_PRIVATE_KEY

  if (!email || !rawKey) {
    throw new Error('Missing GA_SERVICE_ACCOUNT_EMAIL or GA_SERVICE_ACCOUNT_PRIVATE_KEY')
  }

  // Vercel stores \n as literal \\n in env vars — restore real newlines
  const key = rawKey.replace(/\\n/g, '\n')

  const client = new JWT({
    email,
    key,
    scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
  })

  const tokenInfo = await client.getAccessToken()
  return tokenInfo.token
}

// Run a GA4 report via the Data API REST endpoint
async function runReport(accessToken, propertyId, body) {
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`GA4 API error ${res.status}: ${err}`)
  }
  return res.json()
}

// Parse raw GA4 report rows into { dimension, metric1, metric2, ... }
function parseRows(report, dimKeys, metricKeys) {
  const rows = report.rows || []
  return rows.map((row) => {
    const obj = {}
    dimKeys.forEach((k, i) => { obj[k] = row.dimensionValues?.[i]?.value ?? '' })
    metricKeys.forEach((k, i) => { obj[k] = Number(row.metricValues?.[i]?.value ?? 0) })
    return obj
  })
}

export default async function handler(req, res) {
  securityHeaders(res)

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })

  // Auth guard
  const payload = verifyToken(req)
  if (!payload) return res.status(401).json({ error: 'Unauthorized' })

  const propertyId = process.env.GA_PROPERTY_ID
  if (!propertyId) return res.status(500).json({ error: 'GA_PROPERTY_ID not configured' })

  const range = req.query.range || '7daysAgo'
  const validRanges = ['today', '7daysAgo', '30daysAgo', '90daysAgo']
  const startDate = validRanges.includes(range) ? range : '7daysAgo'

  try {
    const accessToken = await getGoogleAccessToken()

    // Run all 5 reports in parallel
    const [overviewRaw, timeseriesRaw, sourcesRaw, devicesRaw, countriesRaw, eventsRaw] =
      await Promise.all([
        // 1. KPI Totals
        runReport(accessToken, propertyId, {
          dateRanges: [{ startDate, endDate: 'today' }],
          metrics: [
            { name: 'activeUsers' },
            { name: 'sessions' },
            { name: 'screenPageViews' },
            { name: 'averageSessionDuration' },
            { name: 'bounceRate' },
            { name: 'newUsers' },
          ],
        }),
        // 2. Time series (users per day)
        runReport(accessToken, propertyId, {
          dateRanges: [{ startDate, endDate: 'today' }],
          dimensions: [{ name: 'date' }],
          metrics: [{ name: 'activeUsers' }, { name: 'newUsers' }, { name: 'sessions' }],
          orderBys: [{ dimension: { dimensionName: 'date' } }],
        }),
        // 3. Traffic sources
        runReport(accessToken, propertyId, {
          dateRanges: [{ startDate, endDate: 'today' }],
          dimensions: [{ name: 'sessionDefaultChannelGroup' }],
          metrics: [{ name: 'sessions' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        }),
        // 4. Device breakdown
        runReport(accessToken, propertyId, {
          dateRanges: [{ startDate, endDate: 'today' }],
          dimensions: [{ name: 'deviceCategory' }],
          metrics: [{ name: 'sessions' }],
        }),
        // 5. Top countries
        runReport(accessToken, propertyId, {
          dateRanges: [{ startDate, endDate: 'today' }],
          dimensions: [{ name: 'country' }],
          metrics: [{ name: 'activeUsers' }, { name: 'sessions' }],
          orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
          limit: 10,
        }),
        // 6. Custom events
        runReport(accessToken, propertyId, {
          dateRanges: [{ startDate, endDate: 'today' }],
          dimensions: [{ name: 'eventName' }],
          metrics: [{ name: 'eventCount' }],
          orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
        }),
      ])

    // Parse KPIs from the first (totals) report
    const kpiRow = overviewRaw.rows?.[0]
    const metricVals = (kpiRow?.metricValues || []).map((m) => Number(m.value || 0))
    const overview = {
      activeUsers: metricVals[0] || 0,
      sessions: metricVals[1] || 0,
      pageViews: metricVals[2] || 0,
      avgSessionDuration: metricVals[3] || 0,
      bounceRate: metricVals[4] || 0,
      newUsers: metricVals[5] || 0,
    }

    const timeseries = parseRows(timeseriesRaw, ['date'], ['activeUsers', 'newUsers', 'sessions'])
    const sources = parseRows(sourcesRaw, ['channel'], ['sessions'])
    const devices = parseRows(devicesRaw, ['device'], ['sessions'])
    const countries = parseRows(countriesRaw, ['country'], ['activeUsers', 'sessions'])
    const events = parseRows(eventsRaw, ['eventName'], ['eventCount'])

    return res.status(200).json({
      overview,
      timeseries,
      sources,
      devices,
      countries,
      events,
      range: startDate,
    })
  } catch (err) {
    // Log complete diagnostic details server-side only
    console.error('[analytics] API error:', err)
    // Never leak upstream Google Cloud errors or stack traces to client
    return res.status(500).json({ error: 'Analytics service temporarily unavailable.' })
  }
}

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import {
  FiUsers, FiActivity, FiEye, FiClock, FiRefreshCw, FiLogOut, FiGlobe, FiSmartphone,
  FiMonitor, FiTablet, FiTrendingUp, FiDownload, FiMail, FiLink, FiSun, FiMoon,
  FiArrowLeft, FiZap, FiAlertTriangle, FiUserPlus, FiMousePointer, FiCompass, FiLayers, FiBarChart2,
} from 'react-icons/fi'
import PasswordGate from '../../components/PasswordGate'
import { useTheme } from '../../hooks/useTheme'
import { TiltCard, CountUp, CardHeader, Skel } from './primitives'
import { AreaChart, Donut3D, IsoBars, Sparkline, Ring, colorAt } from './charts'
import './analytics.css'

/* ───────────────────────── helpers ───────────────────────── */
const RANGES = [
  { label: 'Today', value: 'today', days: 1, key: '1' },
  { label: '7 days', value: '7daysAgo', days: 7, key: '2' },
  { label: '30 days', value: '30daysAgo', days: 30, key: '3' },
  { label: '90 days', value: '90daysAgo', days: 90, key: '4' },
]
const fmtNum = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(Math.round(n)))
const fmtSecs = (s) => {
  const m = Math.floor(s / 60)
  const sec = Math.round(s % 60)
  return m > 0 ? `${m}m ${String(sec).padStart(2, '0')}s` : `${sec}s`
}
const ago = (d) => {
  if (!d) return ''
  const s = Math.max(0, Math.round((Date.now() - d.getTime()) / 1000))
  return s < 5 ? 'just now' : s < 60 ? `${s}s ago` : `${Math.floor(s / 60)}m ago`
}

/** GA only returns days with data — pad to a continuous series ending today. */
function buildSeries(rows, days) {
  const byDate = Object.fromEntries((rows || []).map((r) => [r.date, r]))
  const out = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
    const r = byDate[key] || {}
    out.push({
      date: key,
      label: d.toLocaleDateString('en', { month: 'short', day: 'numeric' }),
      full: d.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' }),
      activeUsers: r.activeUsers || 0,
      newUsers: r.newUsers || 0,
      sessions: r.sessions || 0,
    })
  }
  return out
}

const EVENT_META = {
  time_spent: ['Section time spent', FiClock, 'Engagement'],
  page_view: ['Page views', FiEye, 'Engagement'],
  session_start: ['Sessions started', FiZap, 'Engagement'],
  first_visit: ['First visits', FiUserPlus, 'Engagement'],
  user_engagement: ['User engagement', FiActivity, 'Engagement'],
  scroll: ['Deep scrolls', FiMousePointer, 'Engagement'],
  navigation_click: ['Navigation clicks', FiCompass, 'Navigation'],
  click: ['Outbound clicks', FiLink, 'Outbound'],
  client_site_click: ['Client site clicks', FiLink, 'Outbound'],
  live_site_click: ['Live site clicks', FiLink, 'Outbound'],
  admin_portal_click: ['Admin portal clicks', FiLink, 'Outbound'],
  view_case_study: ['Case studies viewed', FiLayers, 'Projects'],
  select_content: ['Projects selected', FiLayers, 'Projects'],
  file_download: ['Resume downloads', FiDownload, 'Conversion'],
  form_start: ['Contact form started', FiMail, 'Conversion'],
  generate_lead: ['Leads generated', FiMail, 'Conversion'],
  theme_toggle: ['Theme toggled', FiMonitor, 'Preferences'],
}
const ALIAS = { nav_click: 'navigation_click', resume_download: 'file_download', form_started: 'form_start', contact_form_submitted: 'generate_lead' }
const CAT_COLOR = { Engagement: 'var(--a1)', Navigation: 'var(--a2)', Outbound: 'var(--a5)', Projects: 'var(--a3)', Conversion: 'var(--a4)', Preferences: 'var(--a6)', Other: 'var(--mut)' }

/** Normalise GA event names (case/legacy aliases) and merge duplicates. */
function mergeEvents(events) {
  const map = {}
  events.forEach((e) => {
    let k = String(e.eventName).trim().toLowerCase().replace(/[\s-]+/g, '_')
    k = ALIAS[k] || k
    map[k] = (map[k] || 0) + Number(e.eventCount)
  })
  return Object.entries(map)
    .map(([k, count]) => {
      const m = EVENT_META[k]
      return { key: k, count, label: m?.[0] || k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()), icon: m?.[1] || FiActivity, cat: m?.[2] || 'Other' }
    })
    .sort((a, b) => b.count - a.count)
}

/* ───────────────────────── page ───────────────────────── */
export default function Dashboard() {
  const [token, setToken] = useState(() => sessionStorage.getItem('analytics_token'))
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [range, setRange] = useState('7daysAgo')
  const [updated, setUpdated] = useState(null)
  const [, tick] = useState(0)
  const { dark, toggle } = useTheme()
  const rootRef = useRef(null)

  const logout = useCallback(() => {
    sessionStorage.removeItem('analytics_token')
    setToken(null)
    setData(null)
  }, [])

  const fetchData = useCallback(
    async (t = token, r = range) => {
      if (!t) return
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`/api/analytics?range=${r}`, { headers: { Authorization: `Bearer ${t}` } })
        if (res.status === 401) return logout()
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Failed to fetch analytics')
        setData(await res.json())
        setUpdated(new Date())
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    },
    [token, range, logout]
  )

  useEffect(() => { if (token) fetchData() }, [token, range]) // eslint-disable-line
  // auto-refresh every 60s + keep "updated x ago" fresh
  useEffect(() => {
    if (!token) return
    const a = setInterval(() => document.visibilityState === 'visible' && fetchData(), 60000)
    const b = setInterval(() => tick((n) => n + 1), 15000)
    return () => { clearInterval(a); clearInterval(b) }
  }, [token, fetchData])

  // keyboard: 1-4 range, R refresh
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return
      const r = RANGES.find((x) => x.key === e.key)
      if (r) setRange(r.value)
      if (e.key.toLowerCase() === 'r') fetchData()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fetchData])

  // pointer parallax for ambient orbs
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const onMove = (e) => {
      el.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3))
      el.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [token])

  const days = RANGES.find((r) => r.value === range)?.days || 7
  const ov = data?.overview || {}
  const series = useMemo(() => buildSeries(data?.timeseries, days), [data, days])
  const events = useMemo(() => mergeEvents(data?.events || []), [data])
  const countries = (data?.countries || []).slice(0, 6).map((c) => ({ label: c.country, short: c.country.length > 7 ? c.country.slice(0, 6) + '…' : c.country, value: c.activeUsers, sessions: c.sessions }))
  const sources = (data?.sources || []).map((s) => ({ label: s.channel, value: s.sessions }))
  const devices = (data?.devices || []).map((d) => ({ label: d.device, value: d.sessions }))
  const first = !data

  const insights = useMemo(() => {
    if (!data) return []
    const out = []
    const peak = [...series].sort((a, b) => b.activeUsers - a.activeUsers)[0]
    if (peak?.activeUsers) out.push({ icon: FiTrendingUp, tone: 'var(--a1)', title: 'Peak day', text: `${peak.full} drew ${peak.activeUsers} visitor${peak.activeUsers > 1 ? 's' : ''}.` })
    const topSrc = [...sources].sort((a, b) => b.value - a.value)[0]
    const totalSrc = sources.reduce((a, b) => a + b.value, 0)
    if (topSrc) out.push({ icon: FiCompass, tone: 'var(--a2)', title: 'Top channel', text: `${topSrc.label} brings ${Math.round((topSrc.value / totalSrc) * 100)}% of sessions.` })
    const mob = devices.find((d) => d.label === 'mobile')
    const totalDev = devices.reduce((a, b) => a + b.value, 0)
    if (totalDev) out.push({ icon: FiSmartphone, tone: 'var(--a3)', title: 'Mobile share', text: `${Math.round(((mob?.value || 0) / totalDev) * 100)}% of sessions are on mobile.` })
    const conv = events.filter((e) => e.cat === 'Conversion').reduce((a, b) => a + b.count, 0)
    out.push({ icon: FiDownload, tone: 'var(--a4)', title: 'Conversions', text: conv ? `${conv} resume / contact actions recorded.` : 'No resume or contact actions yet in this period.' })
    return out
  }, [data, series, sources, devices, events])

  if (!token) return <PasswordGate onSuccess={(t) => { setToken(t); fetchData(t, range) }} />

  const returning = Math.max(0, (ov.activeUsers || 0) - (ov.newUsers || 0))
  const pagesPerSession = ov.sessions ? (ov.pageViews / ov.sessions).toFixed(1) : '0'
  const maxEvent = events[0]?.count || 1

  const kpis = [
    { label: 'Visitors', icon: FiUsers, value: ov.activeUsers || 0, fmt: (n) => fmtNum(n), sub: `${ov.newUsers || 0} new · ${returning} returning`, spark: series.map((d) => d.activeUsers), color: 'var(--a1)' },
    { label: 'Sessions', icon: FiActivity, value: ov.sessions || 0, fmt: (n) => fmtNum(n), sub: `${pagesPerSession} pages / session`, spark: series.map((d) => d.sessions), color: 'var(--a2)' },
    { label: 'Page views', icon: FiEye, value: ov.pageViews || 0, fmt: (n) => fmtNum(n), sub: 'Across all pages', color: 'var(--a3)', ring: Math.min(1, (ov.pageViews || 0) / Math.max(1, (ov.sessions || 1) * 4)) },
    { label: 'Avg. engagement', icon: FiClock, value: ov.avgSessionDuration || 0, fmt: (n) => fmtSecs(n), sub: 'Time per session', color: 'var(--a4)', ring: Math.min(1, (ov.avgSessionDuration || 0) / 300) },
    { label: 'Bounce rate', icon: FiTrendingUp, value: (ov.bounceRate || 0) * 100, fmt: (n) => `${n.toFixed(1)}%`, sub: 'Single-page sessions', color: 'var(--a5)', ring: ov.bounceRate || 0 },
    { label: 'New visitors', icon: FiUserPlus, value: ov.newUsers || 0, fmt: (n) => fmtNum(n), sub: `${ov.activeUsers ? Math.round((ov.newUsers / ov.activeUsers) * 100) : 0}% of total`, spark: series.map((d) => d.newUsers), color: 'var(--a6)' },
  ]

  return (
    <div ref={rootRef} className="an">
      {/* ambient */}
      <div className="an-bg" aria-hidden="true">
        <div className="an-orb" style={{ '--k': '60px', width: 520, height: 520, top: -140, left: '8%', background: 'var(--orb1)' }} />
        <div className="an-orb" style={{ '--k': '-40px', width: 420, height: 420, top: '30%', right: '-60px', background: 'var(--orb2)', animationDelay: '-6s' }} />
        <div className="an-orb" style={{ '--k': '30px', width: 460, height: 460, bottom: '-120px', left: '30%', background: 'var(--orb3)', animationDelay: '-11s' }} />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* ── Header ── */}
        <motion.header initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <a href="/" className="an-btn !px-0 w-10 justify-center" aria-label="Back to portfolio" title="Back to portfolio"><FiArrowLeft size={16} /></a>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>Analytics</h1>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold px-2.5 py-1 rounded-full"
                  style={{ color: 'var(--a4)', background: 'color-mix(in srgb, var(--a4) 12%, transparent)' }}>
                  <span className="an-live w-1.5 h-1.5 rounded-full" style={{ background: 'currentColor' }} /> GA4 LIVE
                </span>
              </div>
              <p className="text-xs mt-1" style={{ color: 'var(--mut)' }} aria-live="polite">
                {loading ? 'Syncing…' : updated ? `Updated ${ago(updated)}` : 'Connecting…'} · auto-refresh 60s
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <LayoutGroup>
              <div role="radiogroup" aria-label="Date range" className="relative flex p-1 rounded-[14px]"
                style={{ background: 'var(--card)', border: '1px solid var(--card-b)', backdropFilter: 'blur(12px)' }}>
                {RANGES.map((r) => (
                  <button key={r.value} role="radio" aria-checked={range === r.value} onClick={() => setRange(r.value)}
                    className="relative h-8 px-3.5 text-[13px] font-medium rounded-[10px] transition-colors"
                    style={{ color: range === r.value ? '#fff' : 'var(--txt-2)' }}>
                    {range === r.value && (
                      <motion.span layoutId="range-pill" className="absolute inset-0 rounded-[10px]"
                        style={{ background: 'linear-gradient(135deg, var(--a1), var(--a3))', boxShadow: '0 6px 16px -4px color-mix(in srgb, var(--a1) 60%, transparent)' }}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
                    )}
                    <span className="relative">{r.label}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>

            <button className="an-btn !px-0 w-10 justify-center" onClick={() => fetchData()} disabled={loading} aria-label="Refresh data (R)" title="Refresh (R)">
              <FiRefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>
            <button className="an-btn !px-0 w-10 justify-center" onClick={toggle} aria-label="Toggle theme" title="Toggle theme">
              {dark ? <FiSun size={15} /> : <FiMoon size={15} />}
            </button>
            <button className="an-btn" onClick={logout}><FiLogOut size={14} /> Sign out</button>
          </div>
        </motion.header>

        {/* ── Error ── */}
        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert"
              className="mb-6 flex items-center justify-between gap-4 p-4 rounded-2xl text-sm"
              style={{ background: 'color-mix(in srgb, var(--a6) 10%, transparent)', border: '1px solid color-mix(in srgb, var(--a6) 35%, transparent)', color: 'var(--txt)' }}>
              <span className="flex items-center gap-3"><FiAlertTriangle style={{ color: 'var(--a6)' }} /> {error}</span>
              <button className="an-btn !h-8" onClick={() => fetchData()}>Retry</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── KPI strip ── */}
        <section aria-label="Key metrics" className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-4" style={{ perspective: 1400 }}>
          {kpis.map((k, i) => (
            <motion.div key={k.label} initial={{ opacity: 0, y: 24, rotateX: -12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.05 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
              <TiltCard className="p-4 sm:p-5 h-full" max={7}>
                {first ? (
                  <div className="space-y-3"><Skel className="h-4 w-20" /><Skel className="h-9 w-24" /><Skel className="h-8 w-full" /></div>
                ) : (
                  <>
                    <div className="flex items-center justify-between an-pop">
                      <span className="an-eyebrow">{k.label}</span>
                      <span className="grid place-items-center w-8 h-8 rounded-[10px]" style={{ color: k.color, background: `color-mix(in srgb, ${k.color} 14%, transparent)` }}>
                        <k.icon size={15} />
                      </span>
                    </div>
                    <p className="an-num text-[32px] font-bold mt-2 leading-none an-pop" style={{ color: 'var(--txt)' }}>
                      <CountUp value={k.value} format={k.fmt} />
                    </p>
                    <p className="text-xs mt-2 mb-3 truncate" style={{ color: 'var(--mut)' }}>{k.sub}</p>
                    {k.spark ? (
                      <Sparkline values={k.spark} color={k.color} />
                    ) : (
                      <div className="flex items-center justify-between h-9">
                        <div className="h-1.5 flex-1 rounded-full overflow-hidden mr-3" style={{ background: 'var(--grid)' }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${(k.ring || 0) * 100}%` }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full rounded-full" style={{ background: k.color }} />
                        </div>
                        <Ring value={k.ring || 0} color={k.color} size={32} stroke={4} />
                      </div>
                    )}
                  </>
                )}
              </TiltCard>
            </motion.div>
          ))}
        </section>

        {/* ── Bento grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Trend */}
          <Reveal className="lg:col-span-8" delay={0.1}>
            <TiltCard className="p-5 sm:p-6 h-full" max={2.5}>
              <CardHeader icon={FiTrendingUp} title="Audience over time" hint={`Daily visitors, new users and sessions · last ${days === 1 ? '24h' : days + ' days'}`} />
              {first ? <Skel style={{ height: 300 }} /> : (
                <AreaChart data={series} height={300} series={[
                  { key: 'activeUsers', label: 'Visitors', color: 'var(--a1)' },
                  { key: 'newUsers', label: 'New users', color: 'var(--a3)' },
                  { key: 'sessions', label: 'Sessions', color: 'var(--a2)' },
                ]} />
              )}
            </TiltCard>
          </Reveal>

          {/* Sources 3D donut */}
          <Reveal className="lg:col-span-4" delay={0.18}>
            <TiltCard className="p-5 sm:p-6 h-full" max={3}>
              <CardHeader icon={FiCompass} title="Traffic sources" hint="Where sessions come from" />
              {first ? <Skel style={{ height: 340 }} /> : sources.length ? <Donut3D items={sources} /> : <Empty text="No traffic recorded in this period." />}
            </TiltCard>
          </Reveal>

          {/* Countries iso bars */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <TiltCard className="p-5 sm:p-6 h-full" max={2.5}>
              <CardHeader icon={FiGlobe} title="Visitors by country" hint="Active users · hover a column" />
              {first ? <Skel style={{ height: 260 }} /> : countries.length ? (
                <>
                  <IsoBars items={countries} height={270} />
                  <div className="mt-4 overflow-x-auto an-scroll">
                    <table className="w-full text-[13px]">
                      <caption className="sr-only">Visitors by country</caption>
                      <thead><tr className="an-eyebrow text-left"><th className="pb-2 font-semibold">Country</th><th className="pb-2 font-semibold text-right">Users</th><th className="pb-2 font-semibold text-right">Sessions</th></tr></thead>
                      <tbody>
                        {countries.map((c, i) => (
                          <tr key={c.label} style={{ borderTop: '1px solid var(--card-b)' }}>
                            <td className="py-2"><span className="inline-block w-2.5 h-2.5 rounded-[4px] mr-2.5 align-middle" style={{ background: colorAt(i) }} /><span style={{ color: 'var(--txt-2)' }}>{c.label}</span></td>
                            <td className="py-2 text-right an-num font-semibold">{c.value}</td>
                            <td className="py-2 text-right an-num" style={{ color: 'var(--mut)' }}>{c.sessions}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : <Empty text="No location data yet." />}
            </TiltCard>
          </Reveal>

          {/* Devices */}
          <Reveal className="lg:col-span-5" delay={0.18}>
            <TiltCard className="p-5 sm:p-6 h-full" max={3}>
              <CardHeader icon={FiSmartphone} title="Devices" hint="Session share by device class" />
              {first ? <Skel style={{ height: 220 }} /> : devices.length ? <Devices items={devices} /> : <Empty text="No device data yet." />}
              <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--card-b)' }}>
                <p className="an-eyebrow mb-3">New vs returning</p>
                <div className="flex h-3 rounded-full overflow-hidden" style={{ background: 'var(--grid)' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${ov.activeUsers ? (ov.newUsers / ov.activeUsers) * 100 : 0}%` }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} style={{ background: 'var(--a1)' }} />
                  <motion.div initial={{ width: 0 }} animate={{ width: `${ov.activeUsers ? (returning / ov.activeUsers) * 100 : 0}%` }} transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} style={{ background: 'var(--a4)' }} />
                </div>
                <div className="flex justify-between text-xs mt-2" style={{ color: 'var(--mut)' }}>
                  <span><b style={{ color: 'var(--a1)' }}>●</b> New {ov.newUsers || 0}</span>
                  <span><b style={{ color: 'var(--a4)' }}>●</b> Returning {returning}</span>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Events */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <TiltCard className="p-5 sm:p-6 h-full" max={2}>
              <CardHeader icon={FiBarChart2} title="Behaviour & conversions" hint="Custom events, duplicates merged"
                right={<span className="an-eyebrow hidden sm:block">{events.length} event types</span>} />
              {first ? <Skel style={{ height: 300 }} /> : events.length ? (
                <ul className="grid gap-1">
                  {events.slice(0, 9).map((e, i) => (
                    <motion.li key={e.key} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-[color-mix(in_srgb,var(--a1)_6%,transparent)] transition-colors">
                      <span className="grid place-items-center w-8 h-8 rounded-[10px] shrink-0" style={{ color: CAT_COLOR[e.cat], background: `color-mix(in srgb, ${CAT_COLOR[e.cat]} 14%, transparent)` }}>
                        <e.icon size={14} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-[13px] font-medium truncate" style={{ color: 'var(--txt)' }}>{e.label}</span>
                          <span className="an-num text-sm font-bold">{fmtNum(e.count)}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <div className="h-1.5 flex-1 rounded-full overflow-hidden" style={{ background: 'var(--grid)' }}>
                            <motion.div initial={{ width: 0 }} animate={{ width: `${(e.count / maxEvent) * 100}%` }} transition={{ duration: 1, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${CAT_COLOR[e.cat]}, color-mix(in srgb, ${CAT_COLOR[e.cat]} 55%, transparent))` }} />
                          </div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider w-20 text-right" style={{ color: CAT_COLOR[e.cat] }}>{e.cat}</span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              ) : <Empty text="No events recorded in this period." />}
            </TiltCard>
          </Reveal>

          {/* Insights */}
          <Reveal className="lg:col-span-5" delay={0.18}>
            <TiltCard className="p-5 sm:p-6 h-full" max={3}>
              <CardHeader icon={FiZap} title="Insights" hint="Auto-generated from this period" />
              {first ? <Skel style={{ height: 260 }} /> : (
                <ul className="grid gap-3">
                  {insights.map((s, i) => (
                    <motion.li key={s.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i + 0.2 }}
                      className="flex gap-3.5 p-3.5 rounded-2xl" style={{ background: `color-mix(in srgb, ${s.tone} 7%, transparent)`, border: `1px solid color-mix(in srgb, ${s.tone} 18%, transparent)` }}>
                      <span className="grid place-items-center w-9 h-9 rounded-xl shrink-0" style={{ color: s.tone, background: `color-mix(in srgb, ${s.tone} 16%, transparent)` }}><s.icon size={16} /></span>
                      <div>
                        <p className="text-[13px] font-semibold" style={{ color: 'var(--txt)' }}>{s.title}</p>
                        <p className="text-[13px] leading-snug mt-0.5" style={{ color: 'var(--txt-2)' }}>{s.text}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </TiltCard>
          </Reveal>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-xs" style={{ color: 'var(--mut)' }}>
          <span>Data from Google Analytics 4 ·{' '}
            <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--a1)]">Open full GA4 ↗</a>
          </span>
          <span className="flex items-center gap-2"><kbd className="an-kbd">1–4</kbd> range <kbd className="an-kbd">R</kbd> refresh <kbd className="an-kbd">←→</kbd> inspect chart</span>
        </footer>
      </div>
    </div>
  )
}

/* ───────────────────────── small pieces ───────────────────────── */
function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  )
}

function Empty({ text }) {
  return <p className="text-sm text-center py-16" style={{ color: 'var(--mut)' }}>{text}</p>
}

function Devices({ items }) {
  const total = items.reduce((a, b) => a + b.value, 0) || 1
  const icons = { desktop: FiMonitor, mobile: FiSmartphone, tablet: FiTablet }
  return (
    <ul className="grid gap-4">
      {[...items].sort((a, b) => b.value - a.value).map((d, i) => {
        const Icon = icons[d.label] || FiMonitor
        const pct = (d.value / total) * 100
        return (
          <li key={d.label}>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-2.5 text-[13px] font-medium capitalize" style={{ color: 'var(--txt-2)' }}>
                <span className="grid place-items-center w-8 h-8 rounded-[10px]" style={{ color: colorAt(i), background: `color-mix(in srgb, ${colorAt(i)} 14%, transparent)` }}><Icon size={15} /></span>
                {d.label}
              </span>
              <span className="an-num text-sm font-bold">{Math.round(pct)}% <span className="text-xs font-normal" style={{ color: 'var(--mut)' }}>· {d.value}</span></span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--grid)' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${colorAt(i)}, color-mix(in srgb, ${colorAt(i)} 60%, #fff))`, boxShadow: `0 0 18px -2px ${colorAt(i)}` }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

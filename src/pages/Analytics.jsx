import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, ArcElement, Tooltip, Legend, Filler,
} from 'chart.js'
import { Line, Doughnut } from 'react-chartjs-2'
import PasswordGate from '../components/PasswordGate'
import {
  FiUsers, FiActivity, FiEye, FiClock, FiRefreshCw,
  FiLogOut, FiGlobe, FiSmartphone, FiMonitor, FiBarChart2,
  FiDownload, FiMail, FiLink, FiTrendingUp, FiCalendar,
} from 'react-icons/fi'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend, Filler)

// ─── helpers ────────────────────────────────────────────────────────────────
const fmtNum  = (n) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
const fmtSecs = (s) => {
  const m = Math.floor(s / 60), sec = Math.round(s % 60)
  return m > 0 ? `${m}m ${sec}s` : `${sec}s`
}
const fmtPct  = (n) => `${(n * 100).toFixed(1)}%`

const RANGES = [
  { label: 'Today',  value: 'today' },
  { label: '7 Days', value: '7daysAgo' },
  { label: '30 Days',value: '30daysAgo' },
  { label: '90 Days',value: '90daysAgo' },
]

const PALETTE = ['#6366f1','#8b5cf6','#06b6d4','#10b981','#f59e0b','#ef4444','#ec4899','#84cc16']

const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { bodyColor: '#e2e8f0', titleColor: '#94a3b8', backgroundColor: '#1e293b', borderColor: '#334155', borderWidth: 1, padding: 12, cornerRadius: 8 } },
}

// ─── sub-components ──────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: 'easeOut' }}
      className="relative rounded-2xl bg-gray-900/60 border border-gray-700/40 p-5 overflow-hidden hover:border-indigo-500/40 transition-all duration-300 group"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-xl bg-gray-800/80 flex items-center justify-center border border-gray-700/50">
            <Icon size={18} className="text-indigo-400" />
          </div>
          <span className="text-xs text-gray-500 font-medium">{label}</span>
        </div>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
      </div>
    </motion.div>
  )
}

function SectionHeader({ title, icon: Icon }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="w-7 h-7 rounded-lg bg-indigo-600/20 flex items-center justify-center">
        <Icon size={14} className="text-indigo-400" />
      </div>
      <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">{title}</h2>
    </div>
  )
}

function Skeleton({ h = 'h-64' }) {
  return <div className={`${h} rounded-2xl bg-gray-800/60 animate-pulse`} />
}

function EventRow({ name, count }) {
  const labels = {
    time_spent: { label: 'Section Time Spent', icon: FiClock, color: 'text-purple-400' },
    resume_download: { label: 'Resume Downloaded', icon: FiDownload, color: 'text-emerald-400' },
    file_download: { label: 'Resume Downloaded (file_download)', icon: FiDownload, color: 'text-emerald-400' },
    contact_form_submitted: { label: 'Contact Form Sent', icon: FiMail, color: 'text-blue-400' },
    generate_lead: { label: 'Lead Generated (generate_lead)', icon: FiMail, color: 'text-blue-400' },
    form_started: { label: 'Contact Form Initiated', icon: FiActivity, color: 'text-rose-400' },
    form_start: { label: 'Contact Form Initiated (form_start)', icon: FiActivity, color: 'text-rose-400' },
    click: { label: 'Outbound / External Click', icon: FiLink, color: 'text-amber-400' },
    view_case_study: { label: 'Project Case Study Viewed', icon: FiEye, color: 'text-indigo-400' },
    select_content: { label: 'Project Selected (select_content)', icon: FiEye, color: 'text-indigo-400' },
    live_site_click: { label: 'Project Live Site Click', icon: FiLink, color: 'text-cyan-400' },
    admin_portal_click: { label: 'Project Admin Portal Click', icon: FiLink, color: 'text-sky-400' },
    theme_toggle: { label: 'Theme Toggled', icon: FiMonitor, color: 'text-yellow-400' },
    nav_click: { label: 'Navigation Jump', icon: FiActivity, color: 'text-teal-400' },
  }
  const meta = labels[name] || { label: name.replace(/_/g, ' '), icon: FiActivity, color: 'text-gray-400' }
  const Icon = meta.icon
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-800/60 last:border-0">
      <div className="flex items-center gap-3">
        <Icon size={15} className={meta.color} />
        <span className="text-sm text-gray-300">{meta.label}</span>
      </div>
      <span className="text-sm font-semibold text-white bg-gray-800 px-3 py-1 rounded-full">{count}</span>
    </div>
  )
}

// ─── main page ───────────────────────────────────────────────────────────────
export default function Analytics() {
  const [token, setToken]       = useState(() => sessionStorage.getItem('analytics_token'))
  const [data, setData]         = useState(null)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [range, setRange]       = useState('7daysAgo')
  const [lastRefresh, setLastRefresh] = useState(null)

  const fetchData = useCallback(async (t = token, r = range) => {
    if (!t) return
    setLoading(true); setError('')
    try {
      const res = await fetch(`/api/analytics?range=${r}`, {
        headers: { Authorization: `Bearer ${t}` },
      })
      if (res.status === 401) { logout(); return }
      if (!res.ok) {
        const e = await res.json()
        throw new Error(e.error || 'Failed to fetch')
      }
      setData(await res.json())
      setLastRefresh(new Date())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [token, range])

  useEffect(() => { if (token) fetchData() }, [token, range])

  const logout = () => {
    sessionStorage.removeItem('analytics_token')
    setToken(null); setData(null)
  }

  const handleAuth = (t) => { setToken(t); fetchData(t, range) }

  if (!token) return <PasswordGate onSuccess={handleAuth} />

  const ov = data?.overview || {}

  // Line chart
  const lineData = {
    labels: (data?.timeseries || []).map((r) => {
      const d = r.date
      return `${d.slice(4, 6)}/${d.slice(6, 8)}`
    }),
    datasets: [
      {
        label: 'Visitors',
        data: (data?.timeseries || []).map((r) => r.activeUsers),
        borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.12)',
        tension: 0.4, fill: true, pointRadius: 3, pointHoverRadius: 6,
        pointBackgroundColor: '#6366f1', borderWidth: 2,
      },
      {
        label: 'New Users',
        data: (data?.timeseries || []).map((r) => r.newUsers),
        borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.06)',
        tension: 0.4, fill: true, pointRadius: 3, pointHoverRadius: 6,
        pointBackgroundColor: '#8b5cf6', borderWidth: 2,
      },
    ],
  }

  const lineOpts = {
    ...CHART_DEFAULTS,
    plugins: {
      ...CHART_DEFAULTS.plugins,
      legend: { display: true, labels: { color: '#94a3b8', usePointStyle: true, pointStyleWidth: 8, font: { size: 11 } } },
      tooltip: { ...CHART_DEFAULTS.plugins.tooltip, mode: 'index', intersect: false },
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } }, beginAtZero: true },
    },
  }

  // Doughnut charts
  const sourcesData = {
    labels: (data?.sources || []).map((r) => r.channel),
    datasets: [{ data: (data?.sources || []).map((r) => r.sessions), backgroundColor: PALETTE, borderWidth: 0, hoverOffset: 6 }],
  }
  const devicesData = {
    labels: (data?.devices || []).map((r) => r.device),
    datasets: [{ data: (data?.devices || []).map((r) => r.sessions), backgroundColor: ['#6366f1','#8b5cf6','#06b6d4'], borderWidth: 0, hoverOffset: 6 }],
  }
  const donutOpts = {
    ...CHART_DEFAULTS,
    cutout: '68%',
    plugins: {
      ...CHART_DEFAULTS.plugins,
      legend: { display: true, position: 'bottom', labels: { color: '#94a3b8', usePointStyle: true, pointStyleWidth: 8, font: { size: 11 }, padding: 16 } },
    },
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-900/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* ── Header ── */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-800/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <FiBarChart2 size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Analytics Dashboard</h1>
              <p className="text-xs text-gray-500">
                {lastRefresh ? `Last updated ${lastRefresh.toLocaleTimeString()}` : 'Loading…'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Range selector */}
            <div className="flex items-center gap-1 bg-gray-900/70 border border-gray-700/50 rounded-xl p-1">
              {RANGES.map((r) => (
                <button key={r.value} onClick={() => setRange(r.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    range === r.value
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}>
                  {r.label}
                </button>
              ))}
            </div>

            <button onClick={() => fetchData()} disabled={loading}
              className="p-2.5 rounded-xl bg-gray-800 border border-gray-700/50 text-gray-400 hover:text-white hover:border-indigo-500/50 transition-all disabled:opacity-40">
              <FiRefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>

            <button onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-800 border border-gray-700/50 text-gray-400 hover:text-red-400 hover:border-red-500/40 text-xs font-medium transition-all">
              <FiLogOut size={14} /> Logout
            </button>
          </div>
        </motion.div>

        {/* ── Error Banner ── */}
        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="p-4 rounded-xl bg-red-900/20 border border-red-700/40 text-red-400 text-sm">
              ⚠️ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── KPI Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {loading && !data
            ? Array(6).fill(0).map((_, i) => <Skeleton key={i} h="h-28" />)
            : <>
              <StatCard icon={FiUsers}    label="Visitors"       value={fmtNum(ov.activeUsers || 0)}             sub={`${fmtNum(ov.newUsers || 0)} new`}           color="from-indigo-600/5 to-transparent" delay={0.05} />
              <StatCard icon={FiActivity} label="Sessions"       value={fmtNum(ov.sessions || 0)}               sub="Total sessions"                                color="from-purple-600/5 to-transparent"  delay={0.1}  />
              <StatCard icon={FiEye}      label="Page Views"     value={fmtNum(ov.pageViews || 0)}              sub="All pages"                                     color="from-cyan-600/5 to-transparent"    delay={0.15} />
              <StatCard icon={FiClock}    label="Avg Duration"   value={fmtSecs(ov.avgSessionDuration || 0)}    sub="Per session"                                   color="from-emerald-600/5 to-transparent" delay={0.2}  />
              <StatCard icon={FiTrendingUp} label="Bounce Rate"  value={fmtPct(ov.bounceRate || 0)}            sub="Single-page sessions"                          color="from-amber-600/5 to-transparent"   delay={0.25} />
              <StatCard icon={FiCalendar} label="New Users"      value={fmtNum(ov.newUsers || 0)}               sub={`of ${fmtNum(ov.activeUsers || 0)} total`}    color="from-pink-600/5 to-transparent"    delay={0.3}  />
            </>
          }
        </div>

        {/* ── Line Chart ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gray-900/60 border border-gray-700/40 p-6">
          <SectionHeader title="Visitors Over Time" icon={FiTrendingUp} />
          {loading && !data ? <Skeleton h="h-64" /> : (
            <div className="h-64">
              <Line data={lineData} options={lineOpts} />
            </div>
          )}
        </motion.div>

        {/* ── Sources + Devices Row ── */}
        <div className="grid lg:grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="rounded-2xl bg-gray-900/60 border border-gray-700/40 p-6">
            <SectionHeader title="Traffic Sources" icon={FiGlobe} />
            {loading && !data ? <Skeleton h="h-56" /> : (
              <div className="h-56">
                <Doughnut data={sourcesData} options={donutOpts} />
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="rounded-2xl bg-gray-900/60 border border-gray-700/40 p-6">
            <SectionHeader title="Device Breakdown" icon={FiSmartphone} />
            {loading && !data ? <Skeleton h="h-56" /> : (
              <div className="h-56">
                <Doughnut data={devicesData} options={donutOpts} />
              </div>
            )}
          </motion.div>
        </div>

        {/* ── Countries + Events Row ── */}
        <div className="grid lg:grid-cols-2 gap-4">
          {/* Countries table */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="rounded-2xl bg-gray-900/60 border border-gray-700/40 p-6">
            <SectionHeader title="Top Countries" icon={FiGlobe} />
            {loading && !data ? <Skeleton h="h-64" /> : (
              <div className="space-y-1">
                <div className="grid grid-cols-3 gap-2 pb-2 border-b border-gray-800/60 mb-1">
                  <span className="text-xs font-semibold text-gray-500 uppercase">Country</span>
                  <span className="text-xs font-semibold text-gray-500 uppercase text-right">Users</span>
                  <span className="text-xs font-semibold text-gray-500 uppercase text-right">Sessions</span>
                </div>
                {(data?.countries || []).slice(0, 8).map((c, i) => {
                  const maxUsers = data.countries[0]?.activeUsers || 1
                  const pct = Math.round((c.activeUsers / maxUsers) * 100)
                  return (
                    <div key={i} className="grid grid-cols-3 gap-2 py-2 border-b border-gray-800/40 last:border-0 group">
                      <div className="flex items-center gap-2">
                        <div className="relative w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-indigo-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-sm text-gray-300 truncate">{c.country}</span>
                      </div>
                      <span className="text-sm text-white font-medium text-right">{fmtNum(c.activeUsers)}</span>
                      <span className="text-sm text-gray-400 text-right">{fmtNum(c.sessions)}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </motion.div>

          {/* Events table */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="rounded-2xl bg-gray-900/60 border border-gray-700/40 p-6">
            <SectionHeader title="CTA & Events" icon={FiActivity} />
            {loading && !data ? <Skeleton h="h-64" /> : (
              <div>
                {(data?.events || []).length === 0
                  ? <p className="text-sm text-gray-500 text-center mt-8">No events recorded yet in this period.</p>
                  : (data?.events || []).slice(0, 8).map((e, i) => (
                    <EventRow key={i} name={e.eventName} count={fmtNum(e.eventCount)} />
                  ))
                }
              </div>
            )}
          </motion.div>
        </div>

        {/* ── Footer ── */}
        <div className="text-center py-4">
          <p className="text-xs text-gray-600">
            Data from Google Analytics 4 ·{' '}
            <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer"
              className="text-indigo-500 hover:text-indigo-400 transition-colors">
              Open full GA4 →
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

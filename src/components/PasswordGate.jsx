import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiLock, FiEye, FiEyeOff, FiAlertCircle, FiShield } from 'react-icons/fi'

export default function PasswordGate({ onSuccess }) {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)
  const [locked, setLocked] = useState(false)
  const [retryIn, setRetryIn] = useState(0)

  // Countdown timer when rate-limited
  useEffect(() => {
    if (retryIn <= 0) return
    const t = setInterval(() => {
      setRetryIn((s) => {
        if (s <= 1) { clearInterval(t); setLocked(false); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [retryIn])

  const triggerShake = () => {
    setShake(true)
    setTimeout(() => setShake(false), 600)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!password.trim() || loading || locked) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      const data = await res.json()

      if (res.ok && data.token) {
        sessionStorage.setItem('analytics_token', data.token)
        onSuccess(data.token)
      } else if (res.status === 429) {
        setLocked(true)
        setRetryIn(data.retryAfter || 60)
        setError(`Too many attempts. Try again in ${data.retryAfter || 60}s.`)
        triggerShake()
      } else {
        setError(data.error || 'Incorrect password.')
        triggerShake()
      }
    } catch {
      setError('Network error. Please check your connection.')
      triggerShake()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle top spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-texture opacity-30 dark:opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.10),transparent_70%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative w-full max-w-md"
      >
        {/* Glass card */}
        <motion.div
          animate={shake ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-surface-900/90 backdrop-blur-xl border border-surface-200 dark:border-white/10 rounded-3xl p-8 shadow-xl shadow-slate-300/50 dark:shadow-2xl dark:shadow-black/80"
        >
          {/* Lock icon */}
          <div className="flex justify-center mb-6">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 dark:bg-white/5 border border-primary/20 dark:border-white/10 flex items-center justify-center shadow-sm text-primary dark:text-white">
                <FiLock size={26} />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center ring-2 ring-white dark:ring-surface-900">
                <FiShield size={11} className="text-white" />
              </div>
            </motion.div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-white mb-1 tracking-tight">Analytics Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-zinc-400">Private area — authentication required</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-2 uppercase tracking-wider">
                Access Password
              </label>
              <div className="relative">
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError('') }}
                  placeholder="Enter your password"
                  disabled={locked || loading}
                  autoFocus
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-surface-100 dark:bg-white/5 border border-surface-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-200 disabled:opacity-50 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-white transition-colors p-1"
                >
                  {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 font-medium"
                >
                  <FiAlertCircle size={14} />
                  {locked && retryIn > 0
                    ? `Too many attempts. Retry in ${retryIn}s`
                    : error}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={!password.trim() || loading || locked}
              className="w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </>
              ) : locked ? (
                `Locked — ${retryIn}s`
              ) : (
                <>
                  <FiLock size={14} />
                  Access Dashboard
                </>
              )}
            </button>
          </form>

          {/* Footer note */}
          <p className="text-center text-xs text-slate-400 dark:text-zinc-500 mt-6">
            Session expires in 24 hours · Secured with JWT
          </p>
        </motion.div>

        {/* Back link */}
        <div className="text-center mt-6">
          <a href="/" className="text-sm text-slate-500 hover:text-slate-800 dark:text-gray-500 dark:hover:text-gray-300 transition-colors">
            ← Back to Portfolio
          </a>
        </div>
      </motion.div>
    </div>
  )
}

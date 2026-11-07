import { useState, lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { useTheme } from './hooks/useTheme'
import useAnalytics from './hooks/useAnalytics'
import PageHead from './components/seo/PageHead'
import DevBootLoader from './components/DevBootLoader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import MetricsBar from './sections/MetricsBar'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Credentials from './sections/Credentials'
import Contact from './sections/Contact'

// The analytics dashboard pulls in chart.js — keep it out of the main bundle
const Analytics = lazy(() => import('./pages/Analytics'))

function Portfolio() {
  const { dark, toggle } = useTheme()
  useAnalytics()

  // Terminal bootloader: shows on initial load, skipped if already booted in session
  const [booted, setBooted] = useState(() => {
    return Boolean(sessionStorage.getItem('sharik_kernel_booted'))
  })

  const handleBootComplete = () => {
    sessionStorage.setItem('sharik_kernel_booted', 'true')
    setBooted(true)
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-primary/20 selection:text-primary-dark">
      {/* Dev Architecture Bootloader */}
      {!booted && <DevBootLoader onComplete={handleBootComplete} />}

      {/* SEO: injects all <head> meta, OG, JSON-LD via react-helmet-async */}
      <PageHead />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>

      <Navbar dark={dark} toggleTheme={toggle} />

      <main id="main" className="flex-1">
        <Hero />
        <MetricsBar />
        <Projects />
        <Experience />
        <Skills />
        <Credentials />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}

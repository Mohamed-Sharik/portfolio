import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { useTheme } from './hooks/useTheme'
import useAnalytics from './hooks/useAnalytics'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import About from './sections/About'
import Education from './sections/Education'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'

// The analytics dashboard pulls in chart.js — keep it out of the main bundle
// so portfolio visitors never download it.
const Analytics = lazy(() => import('./pages/Analytics'))

function Portfolio() {
  const { dark, toggle } = useTheme()
  useAnalytics()

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>
      <Navbar dark={dark} toggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Testimonials />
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

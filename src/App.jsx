import { Routes, Route } from 'react-router-dom'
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
import Analytics from './pages/Analytics'

function Portfolio() {
  const { dark, toggle } = useTheme()
  useAnalytics()

  return (
    <div className="min-h-screen">
      <Navbar dark={dark} toggleTheme={toggle} />
      <main>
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
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/analytics" element={<Analytics />} />
    </Routes>
  )
}

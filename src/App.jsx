import { useTheme } from './hooks/useTheme'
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

export default function App() {
  const { dark, toggle } = useTheme()

  return (
    <div className="min-h-screen">
      <Navbar dark={dark} toggleTheme={toggle} />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

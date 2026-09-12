import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSun, HiMoon, HiMenu, HiX } from 'react-icons/hi'
import { FiDownload } from 'react-icons/fi'
import { useActiveSection } from '../hooks/useActiveSection'
import { trackResumeDownload, trackThemeChange, trackNavClick } from '../hooks/useAnalytics'

const NAV_LINKS = [
  { id: 'projects', label: 'projects' },
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'skills', label: 'skills' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
]

export default function Navbar({ dark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(['hero', ...NAV_LINKS.map(n => n.id)])


  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#09090b]/80 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-max flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <Link
          to="hero"
          smooth
          duration={500}
          className="text-lg font-bold cursor-pointer select-none flex items-center"
        >
          <span className="font-mono text-base font-bold tracking-tight text-zinc-900 dark:text-white">&lt;MS</span>
          <span className="font-mono text-base font-bold text-zinc-400 dark:text-zinc-500">/&gt;</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <Link
                to={id}
                smooth
                duration={500}
                offset={-64}
                onClick={() => trackNavClick(id)}
                className={`text-sm font-medium capitalize cursor-pointer transition-colors duration-200 ${
                  active === id
                    ? 'text-zinc-900 dark:text-white font-semibold'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Mohamed_Sharik_Resume.pdf"
            onClick={() => trackResumeDownload('Navbar')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-semibold transition-all duration-200 shadow-sm hover:-translate-y-0.5"
          >
            <FiDownload size={14} /> Resume
          </a>
          <motion.button
            onClick={() => {
              trackThemeChange(dark ? 'light' : 'dark')
              toggleTheme()
            }}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            whileTap={{ scale: 0.85 }}
            className="relative p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'sun' : 'moon'}
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="block"
              >
                {dark ? <HiSun size={20} className="text-amber-400" /> : <HiMoon size={20} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <button
            className="md:hidden p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-[#09090b] border-t border-zinc-200 dark:border-zinc-800"
          >
            <ul className="flex flex-col py-3">
              {NAV_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    to={id}
                    smooth
                    duration={500}
                    offset={-64}
                    onClick={() => {
                      trackNavClick(id)
                      setMenuOpen(false)
                    }}
                    className={`block px-6 py-3 text-sm font-medium capitalize cursor-pointer transition-colors ${
                      active === id
                        ? 'text-zinc-900 dark:text-white font-semibold'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="px-6 py-2">
                <a
                  href="/resume.pdf"
                  download="Mohamed_Sharik_Resume.pdf"
                  onClick={() => {
                    trackResumeDownload('Navbar Mobile')
                    setMenuOpen(false)
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-sm font-semibold justify-center shadow-sm"
                >
                  <FiDownload size={14} /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

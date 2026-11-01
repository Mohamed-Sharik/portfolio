import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSun, HiMoon, HiMenu, HiX } from 'react-icons/hi'
import { FiDownload } from 'react-icons/fi'
import { useActiveSection } from '../hooks/useActiveSection'
import { trackResumeDownload, trackThemeChange, trackNavClick } from '../hooks/useAnalytics'

const NAV_LINKS = [
  { id: 'projects', label: 'Work', n: '01' },
  { id: 'about', label: 'About', n: '02' },
  { id: 'experience', label: 'Experience', n: '03' },
  { id: 'skills', label: 'Stack', n: '04' },
  { id: 'education', label: 'Education', n: '05' },
  { id: 'contact', label: 'Contact', n: '06' },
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
          ? 'bg-paper-100/85 dark:bg-ink-900/85 backdrop-blur-xl border-b border-ink-900/[0.07] dark:border-paper-100/[0.08]'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-max flex items-center justify-between h-[72px] px-4 sm:px-6 lg:px-8">
        <Link
          to="hero"
          smooth
          duration={500}
          className="group text-lg cursor-pointer select-none flex items-center gap-2"
        >
          <span className="w-6 h-6 rounded-sm border border-primary/50 flex items-center justify-center font-mono text-[10px] text-primary-dark dark:text-primary-light">
            MS
          </span>
          <span className="font-display text-lg text-ink-900 dark:text-paper-100 tracking-tight hidden sm:inline">
            Mohamed Sharik
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ id, label, n }) => (
            <li key={id}>
              <Link
                to={id}
                smooth
                duration={500}
                offset={-72}
                onClick={() => trackNavClick(id)}
                className={`relative px-3 py-2 text-sm cursor-pointer transition-colors duration-200 flex items-center gap-1.5 ${
                  active === id
                    ? 'text-ink-900 dark:text-paper-100'
                    : 'text-ink-500 dark:text-paper-300/60 hover:text-ink-900 dark:hover:text-paper-100'
                }`}
              >
                <span className="font-mono text-[10px] text-primary-dark dark:text-primary-light tabular">{n}</span>
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-3 right-3 -bottom-1 h-px bg-primary"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Mohamed_Sharik_Resume.pdf"
            onClick={() => trackResumeDownload('Navbar')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-sm border border-primary text-primary-dark dark:text-primary-light hover:bg-primary hover:text-paper-50 dark:hover:text-ink-950 text-xs font-medium tracking-wide transition-all duration-200"
          >
            <FiDownload size={13} /> Resume
          </a>
          <motion.button
            onClick={() => {
              trackThemeChange(dark ? 'light' : 'dark')
              toggleTheme()
            }}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            whileTap={{ scale: 0.85 }}
            className="relative p-2 text-ink-500 dark:text-paper-300/60 hover:text-ink-900 dark:hover:text-paper-100 transition-colors overflow-hidden"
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
                {dark ? <HiSun size={19} className="text-primary-light" /> : <HiMoon size={19} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <button
            className="md:hidden p-2 text-ink-600 dark:text-paper-300/70 hover:text-ink-900 dark:hover:text-paper-100 transition-colors"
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
            className="md:hidden bg-paper-100 dark:bg-ink-900 border-t border-ink-900/[0.07] dark:border-paper-100/[0.08]"
          >
            <ul className="flex flex-col py-3">
              {NAV_LINKS.map(({ id, label, n }) => (
                <li key={id}>
                  <Link
                    to={id}
                    smooth
                    duration={500}
                    offset={-72}
                    onClick={() => {
                      trackNavClick(id)
                      setMenuOpen(false)
                    }}
                    className={`flex items-center gap-2 px-6 py-3 text-sm cursor-pointer transition-colors ${
                      active === id
                        ? 'text-primary-dark dark:text-primary-light font-medium'
                        : 'text-ink-500 dark:text-paper-300/60 hover:text-ink-900 dark:hover:text-paper-100'
                    }`}
                  >
                    <span className="font-mono text-[10px] tabular">{n}</span>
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
                  className="flex items-center gap-2 px-4 py-2.5 rounded-sm border border-primary text-primary-dark dark:text-primary-light text-sm font-medium justify-center"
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

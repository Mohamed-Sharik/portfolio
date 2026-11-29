import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSun, HiMoon, HiMenu, HiX } from 'react-icons/hi'
import { FiDownload, FiGithub } from 'react-icons/fi'
import { useActiveSection } from '../hooks/useActiveSection'
import { trackResumeDownload, trackThemeChange, trackNavClick, trackOutboundLink } from '../hooks/useAnalytics'
import { siteConfig } from '../data/config'

const NAV_LINKS = [
  { id: 'projects', label: 'Systems & Work', n: '01' },
  { id: 'experience', label: 'Experience', n: '02' },
  { id: 'skills', label: 'Tech Stack', n: '03' },
  { id: 'credentials', label: 'Credentials', n: '04' },
  { id: 'contact', label: 'Contact', n: '05' },
]

export default function Navbar({ dark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(['hero', ...NAV_LINKS.map(n => n.id)])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/85 dark:bg-surface-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-max flex items-center justify-between h-[72px] px-4 sm:px-6 lg:px-8">
        <Link
          to="hero"
          smooth
          duration={500}
          className="group cursor-pointer select-none flex items-center gap-2.5"
        >
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-mono text-xs font-bold shadow-xs">
              MS
            </div>
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5" title="Available for hire">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-white dark:ring-surface-950" />
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Mohamed Sharik A
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 leading-tight">
              Full Stack Engineer
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 bg-slate-100/70 dark:bg-surface-900/70 border border-slate-200/70 dark:border-slate-800/70 rounded-full px-3 py-1">
          {NAV_LINKS.map(({ id, label, n }) => (
            <li key={id}>
              <Link
                to={id}
                smooth
                duration={500}
                offset={-72}
                onClick={() => trackNavClick(id)}
                className={`relative px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors duration-150 rounded-full flex items-center gap-1.5 ${
                  active === id
                    ? 'text-slate-950 dark:text-white bg-white dark:bg-surface-800 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <span className="font-mono text-[10px] text-primary dark:text-primary-light tabular">{n}</span>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/resume.pdf"
            download="Mohamed_Sharik_Resume.pdf"
            onClick={() => trackResumeDownload('Navbar')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-slate-200 text-xs font-medium tracking-wide transition-colors duration-150 shadow-xs"
          >
            <FiDownload size={13} /> Resume
          </a>
          {/* Portfolio source code — visible proof this site is real, inspectable code */}
          <a
            href={siteConfig.socials.github.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutboundLink('Portfolio Source', siteConfig.socials.github.portfolioRepo)}
            aria-label="View portfolio source code on GitHub"
            title="View this portfolio's source code on GitHub"
            className="hidden sm:inline-flex items-center gap-1.5 p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-900 dark:hover:border-white hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-900 transition-all duration-150 shadow-xs"
          >
            <FiGithub size={15} />
          </a>
          <motion.button
            onClick={e => {
              trackThemeChange(dark ? 'light' : 'dark')
              toggleTheme(e)
            }}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-surface-850 transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'sun' : 'moon'}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="block"
              >
                {dark ? <HiSun size={18} className="text-amber-400" /> : <HiMoon size={18} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-surface-850 transition-colors"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX size={20} /> : <HiMenu size={20} />}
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
            className="md:hidden bg-white dark:bg-surface-950 border-t border-slate-200 dark:border-slate-800 shadow-lg"
          >
            <ul className="flex flex-col py-3 px-4 space-y-1">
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
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm cursor-pointer transition-colors ${
                      active === id
                        ? 'bg-slate-100 dark:bg-surface-850 text-primary dark:text-primary-light font-medium'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-surface-900 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    <span className="font-mono text-xs text-primary dark:text-primary-light tabular">{n}</span>
                    {label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="/resume.pdf"
                  download="Mohamed_Sharik_Resume.pdf"
                  onClick={() => {
                    trackResumeDownload('Navbar Mobile')
                    setMenuOpen(false)
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium"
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

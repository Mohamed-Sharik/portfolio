import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiDownload, FiArrowDown, FiCheck } from 'react-icons/fi'
import { siteConfig } from '../data/config'
import { ARCHITECTURES } from '../data/architectures'
import { useArchCycle } from '../hooks/useArchCycle'
import { trackResumeDownload } from '../hooks/useAnalytics'
import SystemInspector from '../components/hero/SystemInspector'
import HeroSocials from '../components/hero/HeroSocials'
import HeroQuote from '../components/hero/HeroQuote'

export default function Hero() {
  const cycle = useArchCycle(ARCHITECTURES)
  const [downloading, setDownloading] = useState(false)

  const handleResumeClick = () => {
    trackResumeDownload('Hero CTA')
    setDownloading(true)
    setTimeout(() => setDownloading(false), 2400)
  }

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background — subtle engineering grid + ambient glow */}
      <div className="absolute inset-0 -z-10 tech-grid opacity-70 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 w-[600px] h-[350px] bg-primary/[0.04] dark:bg-primary/[0.07] blur-[120px] rounded-full pointer-events-none" />

      <div className="container-max px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ── LEFT COLUMN — Identity + Value + CTAs ── */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5">

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono
                         bg-emerald-50/80 dark:bg-emerald-950/40
                         border border-emerald-300 dark:border-emerald-800/80
                         text-emerald-800 dark:text-emerald-300 shadow-xs"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-medium tracking-tight">Active Production Developer · Open to Opportunities</span>
            </motion.div>

            {/* Name + Role tagline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h1
                id="hero-heading"
                className="text-[clamp(1.85rem,7.5vw,3.75rem)] font-display font-extrabold
                           tracking-tight text-slate-900 dark:text-white leading-[1.05]"
              >
                Mohamed Sharik A
              </h1>

              <div className="text-base sm:text-lg md:text-xl font-semibold text-primary dark:text-primary-light flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span>Full-Stack Engineer</span>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>
                <span className="text-slate-700 dark:text-slate-300 text-sm sm:text-base md:text-lg font-mono">
                  React · .NET · Node · Azure
                </span>
              </div>
            </motion.div>

            {/* Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl"
            >
              I build production systems that hold up under real-world load — currently
              shipping features at{' '}
              <span className="font-semibold text-slate-900 dark:text-white underline decoration-primary/40 underline-offset-4">
                Makinus
              </span>
              , powering a{' '}
              <span className="font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-surface-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                70+ outlet retail chain
              </span>{' '}
              across South India.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto"
            >
              {/* Primary — scroll to proof */}
              <Link
                to="projects"
                smooth
                duration={500}
                offset={-72}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl
                           bg-slate-900 hover:bg-primary dark:bg-white dark:text-slate-950
                           text-white dark:hover:bg-slate-200
                           font-semibold text-sm transition-all duration-200
                           text-center shadow-sm hover:shadow-accent-glow
                           cursor-pointer flex items-center justify-center gap-2 group
                           active:scale-[0.98]"
              >
                <span>View Production Work</span>
                <FiArrowDown size={15} className="group-hover:translate-y-0.5 transition-transform duration-200" />
              </Link>

              {/* Secondary — resume download */}
              <a
                href={siteConfig.contact.resumeUrl}
                download="Mohamed_Sharik_Resume.pdf"
                onClick={handleResumeClick}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl
                           border border-slate-300 dark:border-slate-700
                           bg-white dark:bg-surface-900
                           text-slate-800 dark:text-slate-200
                           hover:border-primary dark:hover:border-primary-light
                           hover:text-primary dark:hover:text-primary-light
                           font-medium text-sm transition-all duration-200
                           flex items-center justify-center gap-2 shadow-xs
                           active:scale-[0.98]"
              >
                {downloading ? (
                  <>
                    <FiCheck size={15} className="text-emerald-500 animate-pulse" />
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Downloading...</span>
                  </>
                ) : (
                  <>
                    <FiDownload size={15} />
                    <span>Download Resume</span>
                  </>
                )}
              </a>
            </motion.div>

            {/* Social channels */}
            <HeroSocials />

            {/* Hero testimonial snippet */}
            <HeroQuote />
          </div>

          {/* ── RIGHT COLUMN — Live System Inspector ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SystemInspector architectures={ARCHITECTURES} cycle={cycle} />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

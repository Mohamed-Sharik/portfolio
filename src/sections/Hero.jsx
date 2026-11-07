import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiDownload, FiExternalLink, FiGithub, FiLinkedin, FiMail, FiArrowDown, FiCheck, FiCpu, FiServer, FiDatabase, FiCloud, FiPlay, FiPause } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../data/config'
import { trackResumeDownload, trackOutboundLink } from '../hooks/useAnalytics'

const ARCHITECTURES = [
  {
    id: 'pos',
    tab: 'Retail POS Architecture',
    badge: '70+ Outlets in Prod',
    nodes: [
      { name: 'Cashier POS UI', tech: 'React.js · Keystroke Optimized', icon: FiCpu, latency: '< 50ms' },
      { name: 'Core Billing API', tech: '.NET Core 8 Web API', icon: FiServer, latency: '35ms' },
      { name: 'Hot-Path Data Engine', tech: 'ADO.NET & Stored Procs', icon: FiDatabase, latency: '-30% Latency' },
      { name: 'Primary Store', tech: 'MSSQL Server Cluster', icon: FiDatabase, latency: 'High Concurrency' },
    ],
    note: 'Powers daily transactions across a national South Indian café chain with 70+ outlets and jewellery retail.',
  },
  {
    id: 'whatsapp',
    tab: 'Async HRMS Middleware',
    badge: 'Event-Driven',
    nodes: [
      { name: 'WhatsApp Webhook', tech: 'Meta Cloud API Listener', icon: FiCloud, latency: 'Instant' },
      { name: 'Message Buffer', tech: 'Azure Service Bus Queue', icon: FiServer, latency: '0 Drops' },
      { name: 'State Flow Engine', tech: 'Node.js & Express Worker', icon: FiCpu, latency: 'Auto State' },
      { name: 'HRMS Database', tech: 'MySQL Relational Schema', icon: FiDatabase, latency: 'Verified' },
    ],
    note: 'Automated candidate document collection and identity ingestion, cutting onboarding from days to minutes.',
  },
  {
    id: 'freelance',
    tab: 'Darul Quran Platform',
    badge: 'Live Freelance System',
    nodes: [
      { name: 'Public Web Portal', tech: 'React & Tailwind CSS', icon: FiCpu, latency: '100% Responsive' },
      { name: 'Secured Admin CMS', tech: 'Role-Based Access Control', icon: FiServer, latency: 'JWT Protected' },
      { name: 'Prisma ORM Layer', tech: 'Node.js & Express API', icon: FiServer, latency: 'Type-Safe' },
      { name: 'Cloud Storage & DB', tech: 'AWS S3 + MySQL Database', icon: FiCloud, latency: 'Automated Backups' },
    ],
    note: 'Shipped solo end-to-end: domain mapping, media pipelines on AWS S3, and institutional database.',
  },
]

export default function Hero() {
  const [archIndex, setArchIndex] = useState(0)
  const [activeNodeIndex, setActiveNodeIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const activeArch = ARCHITECTURES[archIndex]

  // Automated step loop: advances through rows, then to next architecture tab, and loops indefinitely
  useEffect(() => {
    if (isPaused) return

    const timer = setInterval(() => {
      setActiveNodeIndex(prevNode => {
        if (prevNode < activeArch.nodes.length - 1) {
          return prevNode + 1
        } else {
          // Finished all rows in the current system! Advance to next architecture tab and start at row 0
          setArchIndex(prevArch => (prevArch + 1) % ARCHITECTURES.length)
          return 0
        }
      })
    }, 2200)

    return () => clearInterval(timer)
  }, [isPaused, activeArch.nodes.length])

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background with technical grid and soft ambient light */}
      <div className="absolute inset-0 -z-10 tech-grid opacity-70 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 w-[600px] h-[350px] bg-indigo-500/[0.05] dark:bg-indigo-500/[0.08] blur-[120px] rounded-full pointer-events-none" />

      <div className="container-max px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Hero Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            {/* Pulsing Live Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 shadow-xs"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-medium tracking-tight">Active Production Developer · Open to Opportunities</span>
            </motion.div>

            {/* Headline with visual punch */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Mohamed Sharik A
              </h1>
              <div className="text-lg sm:text-xl font-semibold text-primary dark:text-primary-light flex items-center gap-2">
                <span>Full Stack Software Developer</span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-mono">React · .NET · Node · SQL</span>
              </div>
            </motion.div>

            {/* Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl"
            >
              I engineer systems that hold up under heavy real-world usage. Currently shipping production software at{' '}
              <span className="font-semibold text-slate-900 dark:text-white underline decoration-primary/40 underline-offset-4">
                Makinus
              </span>
              , including high-throughput retail POS infrastructure deployed across a{' '}
              <span className="font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-surface-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-750">
                70+ outlet retail chain
              </span>
              , event-driven cloud integrations, and live client platforms.
            </motion.p>

            {/* CTAs with bouncy feedback */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto"
            >
              <Link
                to="projects"
                smooth
                duration={500}
                offset={-72}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-primary dark:bg-white dark:text-slate-950 text-white dark:hover:bg-slate-200 font-semibold text-sm transition-all duration-200 text-center shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2 group active:scale-[0.98]"
              >
                <span>Explore Production Work</span>
                <FiArrowDown size={15} className="group-hover:translate-y-0.5 transition-transform duration-200" />
              </Link>

              <a
                href={siteConfig.contact.resumeUrl}
                download="Mohamed_Sharik_Resume.pdf"
                onClick={() => trackResumeDownload('Hero CTA')}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-900 text-slate-800 dark:text-slate-200 hover:border-primary dark:hover:border-primary-light hover:text-primary dark:hover:text-primary-light font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-xs active:scale-[0.98]"
              >
                <FiDownload size={15} /> Download Resume
              </a>
            </motion.div>

            {/* Social Channels with Authentic Brand Hovers */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-2.5 pt-2"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
                Direct Channels:
              </span>

              {/* LinkedIn */}
              <a
                href={siteConfig.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                onClick={() => trackOutboundLink('LinkedIn', siteConfig.socials.linkedin.url)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-slate-700 dark:text-slate-300 transition-all duration-200 ${siteConfig.socials.linkedin.hoverClass}`}
              >
                <FiLinkedin size={15} />
                <span>LinkedIn</span>
              </a>

              {/* WhatsApp */}
              <a
                href={siteConfig.socials.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                onClick={() => trackOutboundLink('WhatsApp', siteConfig.socials.whatsapp.url)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-slate-700 dark:text-slate-300 transition-all duration-200 ${siteConfig.socials.whatsapp.hoverClass}`}
              >
                <FaWhatsapp size={15} />
                <span>WhatsApp</span>
              </a>

              {/* GitHub */}
              <a
                href={siteConfig.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                onClick={() => trackOutboundLink('GitHub', siteConfig.socials.github.url)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-slate-700 dark:text-slate-300 transition-all duration-200 ${siteConfig.socials.github.hoverClass}`}
              >
                <FiGithub size={15} />
                <span>GitHub</span>
              </a>

              {/* Gmail / Email */}
              <a
                href={siteConfig.socials.email.url}
                aria-label="Email"
                onClick={() => trackOutboundLink('Email', siteConfig.socials.email.url)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-slate-700 dark:text-slate-300 transition-all duration-200 ${siteConfig.socials.email.hoverClass}`}
              >
                <FiMail size={15} />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Dynamic Live System Architecture & Telemetry Inspector */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="card-surface p-5 sm:p-6 shadow-md hover:shadow-lg transition-shadow duration-300 relative group"
            >
              {/* Card Header & Dynamic Cycling Indicator */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100">
                    Live System Inspector
                  </span>
                  <button
                    onClick={() => setIsPaused(p => !p)}
                    title={isPaused ? 'Resume auto-cycle' : 'Pause auto-cycle'}
                    className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    {isPaused ? <FiPlay size={11} className="text-amber-500" /> : <FiPause size={11} />}
                  </button>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 font-semibold shadow-2xs">
                  {activeArch.badge}
                </span>
              </div>

              {/* Architecture Selector Tabs */}
              <div className="flex gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-surface-850 mb-4 border border-slate-200/80 dark:border-slate-800">
                {ARCHITECTURES.map((arch, idx) => (
                  <button
                    key={arch.id}
                    onClick={() => {
                      setArchIndex(idx)
                      setActiveNodeIndex(0)
                    }}
                    className={`flex-1 py-1.5 px-2 rounded-md text-[11px] font-medium font-mono transition-all duration-200 relative ${
                      activeArch.id === arch.id
                        ? 'bg-white dark:bg-surface-900 text-slate-900 dark:text-white shadow-xs font-bold'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <span>{arch.tab.split(' ')[0]}</span>
                    {activeArch.id === arch.id && (
                      <motion.span
                        layoutId="activeTabIndicator"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Active System Flow Diagram with Automated Node Advancement */}
              <div className="space-y-2 mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArch.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2"
                  >
                    {activeArch.nodes.map((node, i) => {
                      const Icon = node.icon
                      const isActive = activeNodeIndex === i

                      return (
                        <div
                          key={node.name}
                          onClick={() => setActiveNodeIndex(i)}
                          className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                            isActive
                              ? 'bg-primary/10 dark:bg-primary/15 border-primary/50 dark:border-primary/60 shadow-sm scale-[1.01]'
                              : 'bg-slate-50 dark:bg-surface-850/80 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                                isActive
                                  ? 'bg-primary text-white shadow-xs scale-105'
                                  : 'bg-white dark:bg-surface-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-750'
                              }`}
                            >
                              <Icon size={14} />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                                <span>{node.name}</span>
                                {isActive && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                                )}
                              </div>
                              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                {node.tech}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border transition-colors ${
                              isActive
                                ? 'bg-primary/20 border-primary/40 text-primary dark:text-primary-light'
                                : 'bg-white dark:bg-surface-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {node.latency}
                          </span>
                        </div>
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Note / Telemetry Footer */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-start gap-2">
                  <FiCheck className="text-emerald-500 mt-0.5 flex-shrink-0" size={14} />
                  <p className="leading-relaxed">{activeArch.note}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

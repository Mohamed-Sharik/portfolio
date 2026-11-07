import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import {
  FiDownload, FiGithub, FiLinkedin, FiMail,
  FiArrowDown, FiCheck, FiCpu, FiServer, FiDatabase,
  FiCloud, FiPlay, FiPause,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../data/config'
import { trackResumeDownload, trackOutboundLink } from '../hooks/useAnalytics'

// ─── Architecture data ───────────────────────────────────────────────────────
const ARCHITECTURES = [
  {
    id: 'pos',
    tab: 'Retail POS',
    badge: '70+ Outlets in Prod',
    nodes: [
      { name: 'Cashier POS UI',       tech: 'React.js · Keystroke Optimized',    icon: FiCpu,      metric: '< 50ms render'   },
      { name: 'Core Billing API',      tech: '.NET Core 8 Web API',               icon: FiServer,   metric: '35ms avg'        },
      { name: 'Hot-Path Data Engine',  tech: 'ADO.NET & Stored Procs',            icon: FiDatabase, metric: '−30% latency'    },
      { name: 'Primary Store',         tech: 'MSSQL Server Cluster',              icon: FiDatabase, metric: 'High concurrency' },
    ],
    note: 'Powers daily transactions across a national South Indian café chain with 70+ outlets and jewellery retail.',
  },
  {
    id: 'whatsapp',
    tab: 'HRMS Bot',
    badge: 'Event-Driven',
    nodes: [
      { name: 'WhatsApp Webhook',   tech: 'Meta Cloud API Listener',          icon: FiCloud,    metric: 'Instant receipt' },
      { name: 'Message Buffer',     tech: 'Azure Service Bus Queue',          icon: FiServer,   metric: '0 drops'         },
      { name: 'State Flow Engine',  tech: 'Node.js & Express Worker',         icon: FiCpu,      metric: 'Auto state'      },
      { name: 'HRMS Database',      tech: 'MySQL Relational Schema',          icon: FiDatabase, metric: 'Verified record'  },
    ],
    note: 'Automated candidate document collection and identity ingestion, cutting onboarding from days to minutes.',
  },
  {
    id: 'freelance',
    tab: 'Darul Quran',
    badge: 'Live Freelance',
    nodes: [
      { name: 'Public Web Portal',   tech: 'React & Tailwind CSS',           icon: FiCpu,    metric: '100% responsive' },
      { name: 'Secured Admin CMS',   tech: 'Role-Based Access Control',      icon: FiServer, metric: 'JWT protected'   },
      { name: 'Prisma ORM Layer',    tech: 'Node.js & Express API',          icon: FiServer, metric: 'Type-safe'       },
      { name: 'Cloud Storage & DB',  tech: 'AWS S3 + MySQL Database',        icon: FiCloud,  metric: 'Auto backups'    },
    ],
    note: 'Shipped solo end-to-end: domain mapping, media pipelines on AWS S3, and institutional database.',
  },
]

// ─── SVG Connector — animated data-flow line between node rows ───────────────
// Draws a vertical dashed line with a travelling dot to signal "data flowing".
// Pure SVG + CSS — zero extra libraries, zero bundle cost.
function FlowConnector({ active }) {
  return (
    <div className="flex justify-center items-center h-4 my-0.5 relative" aria-hidden="true">
      <svg width="2" height="16" viewBox="0 0 2 16" fill="none" className="overflow-visible">
        {/* Static dashed track */}
        <line
          x1="1" y1="0" x2="1" y2="16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 3"
          className="text-slate-300 dark:text-slate-700"
        />
        {/* Travelling pulse dot — only animates on the active connector */}
        {active && (
          <circle r="2.5" cx="1" fill="currentColor" className="text-primary dark:text-primary-light">
            <animateMotion
              dur="0.9s"
              repeatCount="indefinite"
              path="M0,0 L0,16"
            />
          </circle>
        )}
      </svg>
    </div>
  )
}

// ─── Hero testimonial snippet ────────────────────────────────────────────────
// One real quote from Makinus Director — highest-authority social proof.
// Trimmed to fit in a compact card; full quote lives in Credentials section.
const HERO_QUOTE = {
  text: 'He has proven his capabilities across our production systems.',
  name: 'Director, Makinus',
  initials: 'MK',
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Hero() {
  const [archIndex, setArchIndex]           = useState(0)
  const [activeNodeIndex, setActiveNodeIndex] = useState(0)
  const [isPaused, setIsPaused]             = useState(false)
  const intervalRef                          = useRef(null)

  const activeArch = ARCHITECTURES[archIndex]

  // Automated step loop — advances nodes → then advances architecture tab → loops
  useEffect(() => {
    if (isPaused) return
    intervalRef.current = setInterval(() => {
      setActiveNodeIndex(prev => {
        if (prev < activeArch.nodes.length - 1) return prev + 1
        setArchIndex(a => (a + 1) % ARCHITECTURES.length)
        return 0
      })
    }, 2200)
    return () => clearInterval(intervalRef.current)
  }, [isPaused, activeArch.nodes.length])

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

            {/* ── NAME + ROLE TAGLINE ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              {/*
                H1: personal brand anchor.
                font-display (Syne 800) is applied globally via index.css h1 rule.
                text-display-xl / text-display-lg are the new Tailwind scale tokens.
              */}
              <h1
                id="hero-heading"
                className="text-[clamp(1.85rem,7.5vw,3.75rem)] font-display font-extrabold
                           tracking-tight text-slate-900 dark:text-white leading-[1.05]"
              >
                Mohamed Sharik A
              </h1>

              {/*
                Role tagline — one line, scannable in < 2 seconds.
                Stack keywords here (React, .NET, Node) are what ATS and
                non-technical recruiters scan for.
              */}
              <div className="text-base sm:text-lg md:text-xl font-semibold text-primary dark:text-primary-light flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span>Full-Stack Engineer</span>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>
                <span className="text-slate-700 dark:text-slate-300 text-sm sm:text-base md:text-lg font-mono">
                  React · .NET · Node · Azure
                </span>
              </div>
            </motion.div>

            {/* ── VALUE PROPOSITION — one sentence only ── */}
            {/*
              Rule: one sentence. Recruiter has 10 seconds.
              • Opens with the outcome ("production systems at scale")
              • Closes with concrete proof ("70+ retail outlets")
              • "South India" signals geography for regional recruiters
            */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl"
            >
              I build production systems that hold up under real-world load — currently
              shipping features at{' '}
              <span className="font-semibold text-slate-900 dark:text-white
                               underline decoration-primary/40 underline-offset-4">
                Makinus
              </span>
              , powering a{' '}
              <span className="font-semibold text-slate-900 dark:text-white
                               bg-slate-100 dark:bg-surface-800
                               px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                70+ outlet retail chain
              </span>{' '}
              across South India.
            </motion.p>

            {/* ── CTAs ── */}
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
                onClick={() => trackResumeDownload('Hero CTA')}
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
                <FiDownload size={15} />
                Download Resume
              </a>
            </motion.div>

            {/* ── SOCIAL CHANNELS ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-500 mr-1">
                Contact:
              </span>

              {[
                {
                  key: 'linkedin',
                  icon: <FiLinkedin size={15} />,
                  label: 'LinkedIn',
                  href: siteConfig.socials.linkedin.url,
                  hover: siteConfig.socials.linkedin.hoverClass,
                },
                {
                  key: 'whatsapp',
                  icon: <FaWhatsapp size={15} />,
                  label: 'WhatsApp',
                  href: siteConfig.socials.whatsapp.url,
                  hover: siteConfig.socials.whatsapp.hoverClass,
                },
                {
                  key: 'github',
                  icon: <FiGithub size={15} />,
                  label: 'GitHub',
                  href: siteConfig.socials.github.url,
                  hover: siteConfig.socials.github.hoverClass,
                },
                {
                  key: 'email',
                  icon: <FiMail size={15} />,
                  label: 'Email',
                  href: siteConfig.socials.email.url,
                  hover: siteConfig.socials.email.hoverClass,
                },
              ].map(({ key, icon, label, href, hover }) => (
                <a
                  key={key}
                  href={href}
                  target={key !== 'email' ? '_blank' : undefined}
                  rel={key !== 'email' ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  onClick={() => trackOutboundLink(label, href)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                              border border-slate-200 dark:border-slate-800
                              bg-white dark:bg-surface-900
                              text-slate-700 dark:text-slate-300
                              transition-all duration-200 ${hover}`}
                >
                  {icon}
                  <span>{label}</span>
                </a>
              ))}
            </motion.div>

            {/* ── HERO TESTIMONIAL SNIPPET ── */}
            {/*
              One real quote from Makinus Director placed at the moment of decision.
              Psychology: face + name + quote = trust in < 3 seconds.
              Full testimonials live in the Credentials section.
            */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex items-start gap-3 p-4 rounded-xl
                         bg-white dark:bg-surface-900
                         border border-slate-200 dark:border-slate-800
                         shadow-xs max-w-md w-full"
              role="blockquote"
              aria-label="Endorsement from Makinus leadership"
            >
              {/* Avatar initials */}
              <div className="w-9 h-9 rounded-full bg-slate-900 dark:bg-white
                              text-white dark:text-slate-900
                              font-mono font-bold text-xs
                              flex items-center justify-center flex-shrink-0 shadow-xs"
                   aria-hidden="true"
              >
                {HERO_QUOTE.initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  &ldquo;{HERO_QUOTE.text}&rdquo;
                </p>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                  — {HERO_QUOTE.name}
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN — Live System Inspector ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="card-surface p-5 sm:p-6 shadow-card hover:shadow-card-hover
                         dark:shadow-card-dark dark:hover:shadow-card-hover-dark
                         transition-shadow duration-300 relative group"
              role="region"
              aria-label="Live system architecture inspector"
              aria-live="polite"
            >

              {/* Card header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100">
                    Live System Inspector
                  </span>
                  <button
                    onClick={() => setIsPaused(p => !p)}
                    title={isPaused ? 'Resume auto-cycle' : 'Pause auto-cycle'}
                    aria-label={isPaused ? 'Resume auto-cycle' : 'Pause auto-cycle'}
                    className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    {isPaused
                      ? <FiPlay  size={11} className="text-amber-500" />
                      : <FiPause size={11} />
                    }
                  </button>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md
                                 bg-emerald-50 dark:bg-emerald-950/40
                                 text-emerald-700 dark:text-emerald-400
                                 border border-emerald-200 dark:border-emerald-800/60
                                 font-semibold shadow-2xs">
                  {activeArch.badge}
                </span>
              </div>

              {/* Architecture tab selector */}
              <div className="flex gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-surface-850 mb-4 border border-slate-200/80 dark:border-slate-800">
                {ARCHITECTURES.map((arch, idx) => (
                  <button
                    key={arch.id}
                    onClick={() => { setArchIndex(idx); setActiveNodeIndex(0) }}
                    aria-pressed={activeArch.id === arch.id}
                    className={`flex-1 py-1.5 px-2 rounded-md text-[11px] font-medium font-mono
                                transition-all duration-200 relative
                                ${activeArch.id === arch.id
                                  ? 'bg-white dark:bg-surface-900 text-slate-900 dark:text-white shadow-xs font-bold'
                                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                                }`}
                  >
                    <span>{arch.tab}</span>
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

              {/* Architecture node list with SVG flow connectors */}
              <div className="mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArch.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-0"
                  >
                    {activeArch.nodes.map((node, i) => {
                      const Icon    = node.icon
                      const isActive = activeNodeIndex === i
                      // Connector shows between node i and node i+1,
                      // and pulses when node i is active (data "flowing" to next)
                      const showConnector = i < activeArch.nodes.length - 1

                      return (
                        <div key={node.name}>
                          {/* Node row */}
                          <div
                            onClick={() => setActiveNodeIndex(i)}
                            className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer
                                        flex items-center justify-between
                                        ${isActive
                                          ? 'bg-primary/10 dark:bg-primary/15 border-primary/50 dark:border-primary/60 shadow-sm scale-[1.01]'
                                          : 'bg-slate-50 dark:bg-surface-850/80 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                        }`}
                            role="button"
                            tabIndex={0}
                            aria-label={`${node.name}: ${node.tech}`}
                            aria-current={isActive ? 'true' : undefined}
                            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setActiveNodeIndex(i) }}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300
                                              ${isActive
                                                ? 'bg-primary text-white shadow-xs scale-105'
                                                : 'bg-white dark:bg-surface-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                                              }`}>
                                <Icon size={14} aria-hidden="true" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                                  <span>{node.name}</span>
                                  {isActive && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" aria-hidden="true" />
                                  )}
                                </div>
                                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                  {node.tech}
                                </div>
                              </div>
                            </div>

                            {/* Metric badge */}
                            <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border transition-colors whitespace-nowrap
                                            ${isActive
                                              ? 'bg-primary/20 border-primary/40 text-primary dark:text-primary-light'
                                              : 'bg-white dark:bg-surface-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                                            }`}>
                              {node.metric}
                            </span>
                          </div>

                          {/* SVG flow connector between nodes */}
                          {showConnector && (
                            <FlowConnector active={isActive} />
                          )}
                        </div>
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer note */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                <FiCheck className="text-emerald-500 mt-0.5 flex-shrink-0" size={14} aria-hidden="true" />
                <p className="leading-relaxed">{activeArch.note}</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

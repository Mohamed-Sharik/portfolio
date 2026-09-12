import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollLock } from '../hooks/useScrollLock'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { trackProjectView, trackProjectLink } from '../hooks/useAnalytics'
import { FiShoppingCart, FiMonitor, FiUsers, FiSettings, FiX, FiGithub, FiExternalLink, FiBookOpen } from 'react-icons/fi'

const projects = [
  {
    icon: FiBookOpen,
    title: 'Darul Quran MPM — Madrasa Platform',
    category: 'Freelance • Live',
    color: 'from-teal-500 to-green-500',
    accent: 'teal',
    freelance: true,
    liveUrl: 'https://darulquranmpm.com',
    metrics: 'Live in production • Public site + Admin portal',
    problem: 'An Islamic education center (madrasa / maktab) needed a professional online presence along with an admin system to manage its content and day-to-day records digitally — replacing manual, offline processes.',
    solution: 'Independently designed and built a complete two-part web platform end to end as a freelance project: a public-facing website for the institution and a separate secured admin portal to manage its data and content.',
    contributions: [
      'Built the public website for the education center from the ground up',
      'Developed a separate secured admin portal to manage records and content',
      'Designed responsive, mobile-first layouts across both portals',
      'Handled deployment, domain and subdomain setup for production',
    ],
    impact: 'Gave the institution a credible online presence and a self-service admin system, moving its operations from manual processes to a managed digital platform.',
    tech: ['React', 'Node.js', 'Express.js', 'Prisma', 'MySQL', 'Tailwind CSS'],
  },
  {
    icon: FiShoppingCart,
    title: 'E-Commerce Platform',
    category: 'Full Stack Web Application',
    color: 'from-blue-500 to-cyan-500',
    accent: 'blue',
    metrics: 'Product catalog • Cart & checkout • Admin dashboard',
    problem: 'Business needed a scalable online store with real-time inventory, order management, and a seamless checkout experience.',
    solution: 'Built a full-stack e-commerce system with a React frontend, .NET Core REST API backend, and MSSQL database — supporting product catalog, cart, orders, and admin dashboard.',
    contributions: [
      'Designed and built RESTful APIs for products, orders, and user management',
      'Implemented cart and checkout flow with real-time stock validation',
      'Integrated Azure Blob Storage for product image management',
      'Built responsive admin dashboard for inventory and order tracking',
    ],
    impact: 'Gave the business a reliable online sales channel with streamlined, less error-prone order fulfillment.',
    tech: ['React', 'TypeScript', '.NET Core', 'MSSQL', 'Azure Blob Storage', 'Tailwind CSS'],
  },
  {
    icon: FiMonitor,
    title: 'Retail & F&B POS Systems',
    category: 'Business Operations Software',
    color: 'from-indigo-500 to-purple-500',
    accent: 'indigo',
    metrics: '70+ outlet café chain • jewellery retail (Madurai & Kerala) • fast billing',
    problem: 'High-volume retail and food-service businesses need fast, reliable point-of-sale systems for billing, inventory, and daily sales reporting across many outlets.',
    solution: 'Worked across two production POS products — extending and maintaining the system powering a well-known South Indian café chain with 70+ outlets, and building a jewellery-retail POS deployed for clients in Madurai and Kerala.',
    contributions: [
      'Maintain and extend POS features for a 70+ outlet national café chain',
      'Built a jewellery-retail POS from the ground up, live with clients in Madurai & Kerala',
      'Developed billing, inventory and discount management with barcode support',
      'Optimized SQL queries for fast, responsive transaction processing',
    ],
    impact: 'Reliable billing at scale across dozens of outlets, with faster checkout and accurate daily sales reporting.',
    tech: ['React', '.NET Core', 'ADO.NET', 'MSSQL', 'Entity Framework', 'Bootstrap'],
  },
  {
    icon: FiUsers,
    title: 'HRMS WhatsApp Onboarding',
    category: 'Middleware Integration',
    color: 'from-emerald-500 to-teal-500',
    accent: 'emerald',
    metrics: 'Automated onboarding • WhatsApp-driven • Faster turnaround',
    problem: 'HR team needed to onboard new employees digitally via WhatsApp — collecting documents, forms, and approvals without manual intervention.',
    solution: 'Built a middleware service bridging the WhatsApp Business API with the HRMS backend, automating the entire onboarding workflow through conversational flows.',
    contributions: [
      'Designed and implemented WhatsApp webhook integration with Node.js',
      'Built state-machine-based conversation flow engine for onboarding steps',
      'Integrated Azure Service Bus for reliable async message processing',
      'Connected middleware to HRMS database for real-time employee record creation',
    ],
    impact: 'Sharply reduced manual HR data entry and shortened onboarding turnaround through end-to-end automation.',
    tech: ['Node.js', 'Express.js', 'Azure Service Bus', 'WhatsApp API', 'MySQL', 'Azure Key Vault'],
  },
  {
    icon: FiSettings,
    title: 'Backend Automation Service',
    category: 'Windows Service / Scheduled Jobs',
    color: 'from-orange-500 to-amber-500',
    accent: 'orange',
    metrics: 'Scheduled jobs • Retry & dead-letter handling • 24/7 operation',
    problem: 'Business processes required automated background tasks — data sync, report generation, and third-party API polling — without manual triggers.',
    solution: 'Developed a robust Windows Service using .NET that runs scheduled background jobs, handles retries, logs failures, and integrates with Azure services.',
    contributions: [
      'Built configurable Windows Service with .NET BackgroundService',
      'Implemented retry logic and dead-letter handling for failed jobs',
      'Integrated Azure Redis Cache for job state management',
      'Set up structured logging and alerting for production monitoring',
    ],
    impact: 'Automated recurring workflows, removing repetitive manual work and improving reliability of background processing.',
    tech: ['.NET Core', 'C#', 'Azure Redis', 'Azure Service Bus', 'MSSQL', 'Windows Service'],
  },
]

const cardStyle = {
  badge: 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700/60',
  dot: 'bg-zinc-400 dark:bg-zinc-600',
  border: 'border-zinc-200/80 dark:border-zinc-800/80',
  hover: 'hover:border-zinc-300 dark:hover:border-zinc-700',
  tag: 'bg-zinc-100/80 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/40',
}

function ProjectModal({ project, onClose }) {
  const Icon = project.icon

  useScrollLock()
  const dialogRef = useFocusTrap(onClose)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden focus:outline-none"
      >
        {/* Modal header */}
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 text-zinc-900 dark:text-white flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shadow-sm flex-shrink-0 text-zinc-900 dark:text-zinc-100">
                <Icon size={22} />
              </div>
              <div>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${cardStyle.badge}`}>{project.category}</span>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mt-1">{project.title}</h3>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors focus-visible:ring-2 focus-visible:ring-zinc-500 flex-shrink-0"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Problem */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">The Problem</p>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm sm:text-base">{project.problem}</p>
          </div>

          {/* Solution */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">What I Built</p>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm sm:text-base">{project.solution}</p>
          </div>

          {/* Contributions */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">Key Contributions</p>
            <ul className="space-y-2">
              {project.contributions.map(c => (
                <li key={c} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${cardStyle.dot} flex-shrink-0`} />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Impact */}
          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">Impact</p>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{project.impact}</p>
          </div>

          {/* Tech */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className={`px-3 py-1 text-xs font-medium rounded-lg ${cardStyle.tag}`}>{t}</span>
              ))}
            </div>
          </div>

          {project.liveUrl ? (
            <div className="flex flex-wrap gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackProjectLink(project.title, 'Live Site', project.liveUrl)}
                className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm hover:shadow-md transition-all"
              >
                <FiExternalLink size={13} /> Visit Live Site
              </a>
              {project.adminUrl && (
                <a
                  href={project.adminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectLink(project.title, 'Admin Portal', project.adminUrl)}
                  className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 transition-all"
                >
                  <FiExternalLink size={13} /> Admin Portal
                </a>
              )}
            </div>
          ) : (
            <div className="flex gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <span className="flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500 cursor-not-allowed">
                <FiGithub size={13} /> Private Repo
              </span>
              <span className="flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500 cursor-not-allowed">
                <FiExternalLink size={13} /> Internal System
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          {/* Section header */}
          <div className="mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
              Selected Work
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">
              What I've Built
            </h2>
            <p className="mt-3 text-zinc-500 dark:text-zinc-400 max-w-lg text-sm sm:text-base">
              Production systems shipped at{' '}
              <span className="font-semibold text-zinc-900 dark:text-white">Makinus</span>, plus an
              independent{' '}
              <span className="font-semibold text-zinc-900 dark:text-white">freelance platform</span> built and
              shipped solo.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            {projects.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.article
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
                  whileHover={{ y: -3 }}
                  onClick={() => setActive(p)}
                  className="group relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-4 transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-xl dark:hover:shadow-zinc-950/60 cursor-pointer"
                >
                  {/* Header */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-center flex-shrink-0 text-zinc-800 dark:text-zinc-200 shadow-sm group-hover:scale-105 transition-transform duration-200">
                      <Icon size={19} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cardStyle.badge}`}>{p.category}</span>
                      <h3 className="font-bold text-zinc-900 dark:text-white text-lg leading-tight mt-1">{p.title}</h3>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">{p.metrics}</p>
                    </div>
                  </div>

                  {/* Problem preview */}
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">{p.problem}</p>

                  {/* Top 2 contributions */}
                  <ul className="space-y-1.5">
                    {p.contributions.slice(0, 2).map(c => (
                      <li key={c} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${cardStyle.dot} flex-shrink-0`} />
                        {c}
                      </li>
                    ))}
                  </ul>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map(t => (
                      <span key={t} className={`px-2.5 py-0.5 text-xs font-medium rounded-md ${cardStyle.tag}`}>{t}</span>
                    ))}
                    {p.tech.length > 4 && (
                      <span className="px-2.5 py-0.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500">
                        +{p.tech.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* CTAs */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    <button
                      onClick={() => {
                        trackProjectView(p.title, p.category)
                        setActive(p)
                      }}
                      aria-label={`View ${p.title} case study`}
                      className="text-xs font-semibold flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                    >
                      View Case Study →
                    </button>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => {
                          e.stopPropagation()
                          trackProjectLink(p.title, 'Live Site', p.liveUrl)
                        }}
                        className="text-xs font-semibold flex items-center gap-1.5 px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 transition-all duration-200"
                      >
                        <FiExternalLink size={13} /> Live Site
                      </a>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}

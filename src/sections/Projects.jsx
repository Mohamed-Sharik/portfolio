import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiShoppingCart, FiMonitor, FiUsers, FiSettings, FiX, FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    icon: FiShoppingCart,
    title: 'E-Commerce Platform',
    category: 'Full Stack Web Application',
    color: 'from-blue-500 to-cyan-500',
    accent: 'blue',
    metrics: '10K+ products • 500+ daily orders • 99.9% uptime',
    problem: 'Business needed a scalable online store with real-time inventory, order management, and a seamless checkout experience.',
    solution: 'Built a full-stack e-commerce system with a React frontend, .NET Core REST API backend, and MSSQL database — supporting product catalog, cart, orders, and admin dashboard.',
    contributions: [
      'Designed and built RESTful APIs for products, orders, and user management',
      'Implemented cart and checkout flow with real-time stock validation',
      'Integrated Azure Blob Storage for product image management',
      'Built responsive admin dashboard for inventory and order tracking',
    ],
    impact: 'Reduced order fulfillment errors by 85% and enabled 3x revenue growth through online channel.',
    tech: ['React', 'TypeScript', '.NET Core', 'MSSQL', 'Azure Blob Storage', 'Tailwind CSS'],
  },
  {
    icon: FiMonitor,
    title: 'POS System',
    category: 'Business Operations Software',
    color: 'from-indigo-500 to-purple-500',
    accent: 'indigo',
    metrics: '200+ transactions/day • <500ms response time • 15+ stores',
    problem: 'Retail business required a fast, reliable point-of-sale system to handle billing, inventory, and daily sales reporting.',
    solution: 'Developed a full-featured POS application with real-time billing, product search, discount management, and end-of-day reporting.',
    contributions: [
      'Built high-performance billing engine with barcode scanning support',
      'Developed inventory management module with low-stock alerts',
      'Created sales analytics dashboard with daily/weekly/monthly reports',
      'Optimized SQL queries for sub-second transaction processing',
    ],
    impact: 'Achieved sub-500ms transaction processing and reduced checkout time by 60%.',
    tech: ['React', '.NET Core', 'ADO.NET', 'MSSQL', 'Entity Framework', 'Bootstrap'],
  },
  {
    icon: FiUsers,
    title: 'HRMS WhatsApp Onboarding',
    category: 'Middleware Integration',
    color: 'from-emerald-500 to-teal-500',
    accent: 'emerald',
    metrics: '100+ employees onboarded • 90% automation rate • 48hr → 2hr turnaround',
    problem: 'HR team needed to onboard new employees digitally via WhatsApp — collecting documents, forms, and approvals without manual intervention.',
    solution: 'Built a middleware service bridging the WhatsApp Business API with the HRMS backend, automating the entire onboarding workflow through conversational flows.',
    contributions: [
      'Designed and implemented WhatsApp webhook integration with Node.js',
      'Built state-machine-based conversation flow engine for onboarding steps',
      'Integrated Azure Service Bus for reliable async message processing',
      'Connected middleware to HRMS database for real-time employee record creation',
    ],
    impact: 'Eliminated 95% of manual HR data entry and reduced onboarding time from 48 hours to 2 hours.',
    tech: ['Node.js', 'Express.js', 'Azure Service Bus', 'WhatsApp API', 'MySQL', 'Azure Key Vault'],
  },
  {
    icon: FiSettings,
    title: 'Backend Automation Service',
    category: 'Windows Service / Scheduled Jobs',
    color: 'from-orange-500 to-amber-500',
    accent: 'orange',
    metrics: '50+ automated jobs • 99.5% success rate • 24/7 monitoring',
    problem: 'Business processes required automated background tasks — data sync, report generation, and third-party API polling — without manual triggers.',
    solution: 'Developed a robust Windows Service using .NET that runs scheduled background jobs, handles retries, logs failures, and integrates with Azure services.',
    contributions: [
      'Built configurable Windows Service with .NET BackgroundService',
      'Implemented retry logic and dead-letter handling for failed jobs',
      'Integrated Azure Redis Cache for job state management',
      'Set up structured logging and alerting for production monitoring',
    ],
    impact: 'Automated 50+ recurring workflows, saving 20+ hours/week of manual work with 99.5% reliability.',
    tech: ['.NET Core', 'C#', 'Azure Redis', 'Azure Service Bus', 'MSSQL', 'Windows Service'],
  },
]

const accentMap = {
  blue: {
    badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
    dot: 'bg-blue-500',
    border: 'border-blue-200/60 dark:border-blue-700/30',
    hover: 'hover:border-blue-300 dark:hover:border-blue-600',
    tag: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-100 dark:border-blue-800/30',
  },
  indigo: {
    badge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
    dot: 'bg-indigo-500',
    border: 'border-indigo-200/60 dark:border-indigo-700/30',
    hover: 'hover:border-indigo-300 dark:hover:border-indigo-600',
    tag: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 border-indigo-100 dark:border-indigo-800/30',
  },
  emerald: {
    badge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    border: 'border-emerald-200/60 dark:border-emerald-700/30',
    hover: 'hover:border-emerald-300 dark:hover:border-emerald-600',
    tag: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-100 dark:border-emerald-800/30',
  },
  orange: {
    badge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
    dot: 'bg-orange-500',
    border: 'border-orange-200/60 dark:border-orange-700/30',
    hover: 'hover:border-orange-300 dark:hover:border-orange-600',
    tag: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 border-orange-100 dark:border-orange-800/30',
  },
}

function ProjectModal({ project, onClose }) {
  const a = accentMap[project.accent]
  const Icon = project.icon
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 shadow-2xl"
      >
        {/* Modal header */}
        <div className={`p-6 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r ${project.color} bg-opacity-5`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                <Icon size={22} className="text-white" />
              </div>
              <div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${a.badge}`}>{project.category}</span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">{project.title}</h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Problem */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">The Problem</p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{project.problem}</p>
          </div>

          {/* Solution */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">What I Built</p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{project.solution}</p>
          </div>

          {/* Contributions */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">Key Contributions</p>
            <ul className="space-y-2">
              {project.contributions.map(c => (
                <li key={c} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${a.dot} flex-shrink-0`} />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Impact */}
          <div className={`p-4 rounded-xl border ${a.border} bg-gray-50 dark:bg-gray-800/50`}>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5">Impact</p>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{project.impact}</p>
          </div>

          {/* Tech */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className={`px-3 py-1 text-xs font-medium rounded-lg border ${a.tag}`}>{t}</span>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            <span className="flex items-center gap-1.5 text-xs text-gray-400 cursor-not-allowed">
              <FiGithub size={13} /> Private Repo
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400 cursor-not-allowed">
              <FiExternalLink size={13} /> Internal System
            </span>
          </div>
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
          {/* Left-aligned section header */}
          <div className="mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-indigo-500 dark:text-indigo-400">
              Selected Work
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
              What I've Built
            </h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-lg text-sm sm:text-base">
              Production systems shipped at{' '}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">Makinus</span> — not side projects.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            {projects.map((p, i) => {
              const Icon = p.icon
              const a = accentMap[p.accent]
              return (
                <motion.article
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
                  whileHover={{ y: -3 }}
                  className={`group relative rounded-2xl border ${a.border} ${a.hover} bg-white dark:bg-gray-900 p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-gray-950/50 cursor-default`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <Icon size={19} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${a.badge}`}>{p.category}</span>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight mt-1">{p.title}</h3>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">{p.metrics}</p>
                    </div>
                  </div>

                  {/* Problem preview */}
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">{p.problem}</p>

                  {/* Top 2 contributions */}
                  <ul className="space-y-1.5">
                    {p.contributions.slice(0, 2).map(c => (
                      <li key={c} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${a.dot} flex-shrink-0`} />
                        {c}
                      </li>
                    ))}
                  </ul>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map(t => (
                      <span key={t} className={`px-2.5 py-0.5 text-xs font-medium rounded-md border ${a.tag}`}>{t}</span>
                    ))}
                    {p.tech.length > 4 && (
                      <span className="px-2.5 py-0.5 text-xs font-medium rounded-md border border-gray-200 dark:border-gray-700 text-gray-400">
                        +{p.tech.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* View details CTA */}
                  <button
                    onClick={() => setActive(p)}
                    className={`mt-auto self-start text-xs font-semibold flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r ${p.color} text-white shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5`}
                  >
                    View Case Study →
                  </button>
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

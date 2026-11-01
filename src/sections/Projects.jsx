import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollLock } from '../hooks/useScrollLock'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { trackProjectView, trackProjectLink } from '../hooks/useAnalytics'
import SectionTitle from '../components/SectionTitle'
import { FiShoppingCart, FiMonitor, FiUsers, FiSettings, FiX, FiGithub, FiExternalLink, FiBookOpen, FiArrowUpRight } from 'react-icons/fi'

const projects = [
  {
    icon: FiBookOpen,
    title: 'Darul Quran MPM — Madrasa Platform',
    category: 'Freelance • Live',
    featured: true,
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
    metrics: '70+ outlet café chain • jewellery retail (Madurai & Kerala)',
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
    metrics: 'Automated onboarding • WhatsApp-driven',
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

function ProjectModal({ project, onClose }) {
  const Icon = project.icon

  useScrollLock()
  const dialogRef = useFocusTrap(onClose)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 16 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-paper-50 dark:bg-ink-850 border border-ink-900/10 dark:border-paper-100/10 shadow-2xl overflow-hidden focus:outline-none"
      >
        <div className="p-6 border-b border-ink-900/10 dark:border-paper-100/10 flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border border-primary/40 flex items-center justify-center flex-shrink-0 text-primary-dark dark:text-primary-light">
                <Icon size={20} />
              </div>
              <div>
                <span className="annotation">{project.category}</span>
                <h3 className="text-xl font-display font-medium text-ink-900 dark:text-paper-100 mt-1">{project.title}</h3>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="p-2 text-ink-500 hover:text-ink-900 dark:text-paper-300/60 dark:hover:text-paper-100 hover:bg-ink-900/5 dark:hover:bg-paper-100/5 transition-colors focus-visible:ring-1 focus-visible:ring-primary flex-shrink-0"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          <div>
            <p className="annotation mb-2">The Problem</p>
            <p className="text-ink-700 dark:text-paper-200/90 leading-relaxed text-sm sm:text-base">{project.problem}</p>
          </div>

          <div>
            <p className="annotation mb-2">What I Built</p>
            <p className="text-ink-700 dark:text-paper-200/90 leading-relaxed text-sm sm:text-base">{project.solution}</p>
          </div>

          <div>
            <p className="annotation mb-3">Key Contributions</p>
            <ul className="space-y-2">
              {project.contributions.map(c => (
                <li key={c} className="flex items-start gap-3 text-sm text-ink-700 dark:text-paper-200/90">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 border-l-2 border-primary bg-ink-900/[0.02] dark:bg-paper-100/[0.03]">
            <p className="annotation mb-1.5">Impact</p>
            <p className="text-sm text-ink-700 dark:text-paper-200/90 leading-relaxed">{project.impact}</p>
          </div>

          <div>
            <p className="annotation mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="px-3 py-1 text-xs font-mono text-ink-600 dark:text-paper-300/80 border border-ink-900/10 dark:border-paper-100/10">{t}</span>
              ))}
            </div>
          </div>

          {project.liveUrl ? (
            <div className="flex flex-wrap gap-3 pt-2 border-t border-ink-900/10 dark:border-paper-100/10">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackProjectLink(project.title, 'Live Site', project.liveUrl)}
                className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 bg-ink-900 dark:bg-primary text-paper-50 dark:text-ink-950 hover:bg-primary dark:hover:bg-primary-light transition-all"
              >
                <FiExternalLink size={13} /> Visit Live Site
              </a>
              {project.adminUrl && (
                <a
                  href={project.adminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectLink(project.title, 'Admin Portal', project.adminUrl)}
                  className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 border border-ink-900/15 dark:border-paper-100/15 text-ink-700 dark:text-paper-300 hover:border-primary/60 transition-all"
                >
                  <FiExternalLink size={13} /> Admin Portal
                </a>
              )}
            </div>
          ) : (
            <div className="flex gap-3 pt-2 border-t border-ink-900/10 dark:border-paper-100/10">
              <span className="flex items-center gap-1.5 text-xs text-ink-400 dark:text-paper-300/40 cursor-not-allowed">
                <FiGithub size={13} /> Private Repo
              </span>
              <span className="flex items-center gap-1.5 text-xs text-ink-400 dark:text-paper-300/40 cursor-not-allowed">
                <FiExternalLink size={13} /> Internal System
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({ p, i, onOpen, featured }) {
  const Icon = p.icon
  const num = String(i + 1).padStart(2, '0')

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onOpen(p)}
      className={`blueprint-frame group relative border border-ink-900/10 dark:border-paper-100/10 bg-white dark:bg-ink-850/40 hover:border-primary/40 transition-all duration-300 cursor-pointer text-primary-dark dark:text-primary-light ${
        featured ? 'lg:col-span-2 p-7 lg:p-9' : 'p-6'
      } flex flex-col gap-4`}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 border border-ink-900/10 dark:border-paper-100/10 flex items-center justify-center flex-shrink-0 text-ink-700 dark:text-paper-200 group-hover:border-primary/50 group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors duration-200">
          <Icon size={17} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-ink-400 dark:text-paper-300/40 tabular">{num}</span>
            <span className="annotation">{p.category}</span>
          </div>
          <h3 className={`font-display font-medium text-ink-900 dark:text-paper-100 leading-tight mt-1.5 ${featured ? 'text-xl lg:text-2xl' : 'text-lg'}`}>{p.title}</h3>
          <p className="text-xs text-ink-500 dark:text-paper-300/60 mt-1.5">{p.metrics}</p>
        </div>
        <FiArrowUpRight className="text-ink-300 dark:text-paper-100/20 group-hover:text-primary-dark dark:group-hover:text-primary-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" size={18} />
      </div>

      <p className={`text-sm text-ink-600 dark:text-paper-300/80 leading-relaxed ${featured ? 'line-clamp-3 max-w-2xl' : 'line-clamp-2'}`}>{p.problem}</p>

      <ul className="space-y-1.5">
        {p.contributions.slice(0, featured ? 3 : 2).map(c => (
          <li key={c} className="flex items-start gap-2 text-sm text-ink-600 dark:text-paper-300/80">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 flex-shrink-0" />
            {c}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-auto pt-1 font-mono text-[11px] text-ink-400 dark:text-paper-300/50">
        {p.tech.slice(0, featured ? 6 : 4).map((t, idx) => (
          <span key={t}>{t}{idx < Math.min(p.tech.length, featured ? 6 : 4) - 1 && <span className="text-ink-300 dark:text-paper-100/15 ml-3">/</span>}</span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-2">
        <button
          onClick={e => {
            e.stopPropagation()
            trackProjectView(p.title, p.category)
            onOpen(p)
          }}
          aria-label={`View ${p.title} case study`}
          className="text-xs font-medium flex items-center gap-1.5 px-4 py-2 bg-ink-900 dark:bg-paper-100 text-paper-50 dark:text-ink-950 hover:bg-primary dark:hover:bg-primary-light transition-all duration-200"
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
            className="text-xs font-medium flex items-center gap-1.5 px-4 py-2 border border-ink-900/15 dark:border-paper-100/15 text-ink-700 dark:text-paper-300 hover:border-primary/60 transition-all duration-200"
          >
            <FiExternalLink size={13} /> Live Site
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-max">
        <SectionTitle
          index="01"
          label="Selected Work"
          title="What I've built"
          subtitle={
            <>
              Production systems shipped at{' '}
              <span className="font-semibold text-ink-900 dark:text-paper-100">Makinus</span>, plus an independent{' '}
              <span className="font-semibold text-ink-900 dark:text-paper-100">freelance platform</span> built and shipped solo.
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} onOpen={setActive} featured={p.featured} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}

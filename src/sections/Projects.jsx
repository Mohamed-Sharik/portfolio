import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiExternalLink, FiGithub, FiShoppingCart, FiMonitor, FiUsers, FiSettings } from 'react-icons/fi'

const projects = [
  {
    icon: FiShoppingCart,
    title: 'E-Commerce Platform',
    category: 'Full Stack Web Application',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-100 dark:border-blue-800/30',
    problem:
      'Business needed a scalable online store with real-time inventory, order management, and a seamless checkout experience.',
    solution:
      'Built a full-stack e-commerce system with a React frontend, .NET Core REST API backend, and MSSQL database — supporting product catalog, cart, orders, and admin dashboard.',
    contributions: [
      'Designed and built RESTful APIs for products, orders, and user management',
      'Implemented cart and checkout flow with real-time stock validation',
      'Integrated Azure Blob Storage for product image management',
      'Built responsive admin dashboard for inventory and order tracking',
    ],
    tech: ['React', 'TypeScript', '.NET Core', 'MSSQL', 'Azure Blob Storage', 'Tailwind CSS'],
  },
  {
    icon: FiMonitor,
    title: 'POS System',
    category: 'Business Operations Software',
    color: 'from-indigo-500 to-purple-500',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    border: 'border-indigo-100 dark:border-indigo-800/30',
    problem:
      'Retail business required a fast, reliable point-of-sale system to handle billing, inventory, and daily sales reporting.',
    solution:
      'Developed a full-featured POS application with real-time billing, product search, discount management, and end-of-day reporting using .NET and React.',
    contributions: [
      'Built high-performance billing engine with barcode scanning support',
      'Developed inventory management module with low-stock alerts',
      'Created sales analytics dashboard with daily/weekly/monthly reports',
      'Optimized SQL queries for sub-second transaction processing',
    ],
    tech: ['React', '.NET Core', 'ADO.NET', 'MSSQL', 'Entity Framework', 'Bootstrap'],
  },
  {
    icon: FiUsers,
    title: 'HRMS WhatsApp Onboarding',
    category: 'Middleware Integration',
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-100 dark:border-emerald-800/30',
    problem:
      'HR team needed to onboard new employees digitally via WhatsApp — collecting documents, forms, and approvals without manual intervention.',
    solution:
      'Built a middleware service that bridges the WhatsApp Business API with the HRMS backend, automating the entire onboarding workflow through conversational flows.',
    contributions: [
      'Designed and implemented WhatsApp webhook integration with Node.js',
      'Built state-machine-based conversation flow engine for onboarding steps',
      'Integrated Azure Service Bus for reliable async message processing',
      'Connected middleware to HRMS database for real-time employee record creation',
    ],
    tech: ['Node.js', 'Express.js', 'Azure Service Bus', 'WhatsApp API', 'MySQL', 'Azure Key Vault'],
  },
  {
    icon: FiSettings,
    title: 'Backend Automation Service',
    category: 'Windows Service / Scheduled Jobs',
    color: 'from-orange-500 to-amber-500',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    border: 'border-orange-100 dark:border-orange-800/30',
    problem:
      'Business processes required automated background tasks — data sync, report generation, and third-party API polling — without manual triggers.',
    solution:
      'Developed a robust Windows Service using .NET that runs scheduled background jobs, handles retries, logs failures, and integrates with Azure services for notifications.',
    contributions: [
      'Built configurable Windows Service with .NET BackgroundService',
      'Implemented retry logic and dead-letter handling for failed jobs',
      'Integrated Azure Redis Cache for job state management',
      'Set up structured logging and alerting for production monitoring',
    ],
    tech: ['.NET Core', 'C#', 'Azure Redis', 'Azure Service Bus', 'MSSQL', 'Windows Service'],
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: 'easeOut' },
  }),
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="Projects"
            title="Professional Work"
            subtitle="Real-world systems built and shipped in production — not side projects."
          />

          <div className="grid lg:grid-cols-2 gap-6">
            {projects.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.article
                  key={p.title}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border ${p.border} ${p.bg} p-6 flex flex-col gap-4 transition-shadow duration-300 hover:shadow-xl hover:shadow-gray-200/60 dark:hover:shadow-gray-900/60`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{p.category}</span>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight">{p.title}</h3>
                    </div>
                  </div>

                  {/* Problem / Solution */}
                  <div className="space-y-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">Challenge</span>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5 leading-relaxed">{p.problem}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">Solution</span>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5 leading-relaxed">{p.solution}</p>
                    </div>
                  </div>

                  {/* Contributions */}
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">Key Contributions</span>
                    <ul className="mt-1.5 space-y-1">
                      {p.contributions.map(c => (
                        <li key={c} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${p.color} flex-shrink-0`} />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.tech.map(t => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-1 border-t border-gray-200/60 dark:border-gray-700/40">
                    <span className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 cursor-not-allowed">
                      <FiGithub size={13} /> Private Repo
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 cursor-not-allowed">
                      <FiExternalLink size={13} /> Internal System
                    </span>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

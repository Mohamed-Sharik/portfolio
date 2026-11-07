import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { projects } from '../data/projects'
import {
  FiExternalLink,
  FiServer,
  FiDatabase,
  FiCpu,
  FiCheckCircle,
  FiChevronDown,
  FiChevronUp,
  FiLayers,
  FiArrowUpRight,
  FiShield,
} from 'react-icons/fi'
import { trackProjectView, trackProjectLink } from '../hooks/useAnalytics'

const FILTERS = ['All Systems', 'POS & Retail', 'Cloud & Middleware', 'Full-Stack Web']

function SpotlightCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)

  const toggleExpand = () => {
    if (!expanded) {
      trackProjectView(project.title, project.category)
    }
    setExpanded(prev => !prev)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="card-surface p-6 sm:p-8 hover:border-slate-400/80 dark:hover:border-slate-650 hover:shadow-lg transition-all duration-300 group"
    >
      {/* Header Meta */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold text-primary dark:text-primary-light bg-primary/10 px-2 py-0.5 rounded">
            SYS 0{index + 1}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {project.category}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {project.scaleMetric}
        </span>
      </div>

      {/* Title & Overview */}
      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight group-hover:text-primary dark:group-hover:text-primary-light transition-colors duration-200">
            {project.title}
          </h3>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProjectLink(project.title, 'Live URL', project.liveUrl)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-slate-200 transition-all duration-150 shadow-xs active:scale-[0.98]"
            >
              <span>Visit Live Platform</span>
              <FiArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          )}
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.overview}
        </p>
      </div>

      {/* The Problem & Architecture Breakdown */}
      <div className="mt-5 p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-surface-850 border border-slate-200/80 dark:border-slate-800 space-y-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold mb-1.5 flex items-center gap-1.5">
            <FiShield size={13} className="text-amber-500" />
            <span>The Production Problem</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* Architectural Layers */}
        {project.architecture && (
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold mb-2.5 flex items-center gap-1.5">
              <FiLayers size={13} className="text-primary" />
              <span>System Architecture & Vertical Slice</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
              {project.architecture.frontend && (
                <div className="p-2.5 rounded-lg bg-white dark:bg-surface-900 border border-slate-200/70 dark:border-slate-800 flex items-start gap-2.5 hover:border-primary/40 transition-colors">
                  <FiCpu className="text-primary mt-0.5 flex-shrink-0" size={14} />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Frontend: </span>
                    <span className="text-slate-600 dark:text-slate-400">{project.architecture.frontend}</span>
                  </div>
                </div>
              )}
              {project.architecture.backend && (
                <div className="p-2.5 rounded-lg bg-white dark:bg-surface-900 border border-slate-200/70 dark:border-slate-800 flex items-start gap-2.5 hover:border-primary/40 transition-colors">
                  <FiServer className="text-primary mt-0.5 flex-shrink-0" size={14} />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Backend: </span>
                    <span className="text-slate-600 dark:text-slate-400">{project.architecture.backend}</span>
                  </div>
                </div>
              )}
              {project.architecture.database && (
                <div className="p-2.5 rounded-lg bg-white dark:bg-surface-900 border border-slate-200/70 dark:border-slate-800 flex items-start gap-2.5 hover:border-primary/40 transition-colors">
                  <FiDatabase className="text-primary mt-0.5 flex-shrink-0" size={14} />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Database: </span>
                    <span className="text-slate-600 dark:text-slate-400">{project.architecture.database}</span>
                  </div>
                </div>
              )}
              {(project.architecture.queue || project.architecture.storage || project.architecture.dataAccess) && (
                <div className="p-2.5 rounded-lg bg-white dark:bg-surface-900 border border-slate-200/70 dark:border-slate-800 flex items-start gap-2.5 hover:border-emerald-500/40 transition-colors">
                  <FiServer className="text-emerald-500 mt-0.5 flex-shrink-0" size={14} />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">High-Performance Layer: </span>
                    <span className="text-slate-600 dark:text-slate-400">
                      {project.architecture.queue || project.architecture.storage || project.architecture.dataAccess}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Key Highlights */}
      <div className="mt-5 space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold">
          Key Production Contributions
        </div>
        <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {project.highlights.map(h => (
            <div key={h} className="flex items-start gap-2.5">
              <FiCheckCircle size={15} className="text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Engineering Challenges & Solutions */}
      {project.challenges && (
        <div className="mt-5 pt-3 border-t border-slate-200/80 dark:border-slate-800">
          <button
            onClick={toggleExpand}
            className="flex items-center justify-between w-full py-2 px-3 rounded-lg bg-slate-100/70 dark:bg-surface-850 hover:bg-slate-200/70 dark:hover:bg-surface-800 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>{expanded ? 'Hide Technical Challenges & Bottlenecks' : 'Inspect Solved Technical Challenges & Bottlenecks'}</span>
            </span>
            {expanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 space-y-3 overflow-hidden"
              >
                {project.challenges.map((c, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white dark:bg-surface-900 border border-slate-200 dark:border-slate-800 text-xs space-y-2 shadow-xs"
                  >
                    <div className="font-bold text-rose-600 dark:text-rose-400 flex items-start gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-950/40 text-[10px] font-mono uppercase">Hurdle</span>
                      <span className="text-slate-900 dark:text-slate-100">{c.challenge}</span>
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 leading-relaxed pl-3 border-l-2 border-emerald-500 text-xs sm:text-sm">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">Engineered Fix: </span>
                      {c.solution}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Tech Stack & Status Footer */}
      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map(t => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-surface-850 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-750 hover:border-primary/50 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {project.accessStatus}
        </span>
      </div>
    </motion.article>
  )
}

function SecondaryCard({ project }) {
  return (
    <div className="card-surface p-5 sm:p-6 space-y-3 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <span>{project.category}</span>
        <span className="text-primary dark:text-primary-light font-semibold">{project.badge}</span>
      </div>
      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
        {project.title}
      </h4>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {project.overview}
      </p>
      <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 pt-1">
        {project.highlights.slice(0, 3).map(h => (
          <li key={h} className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-slate-800">
        {project.tech.map(t => (
          <span key={t} className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-surface-850 text-slate-600 dark:text-slate-400">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All Systems')

  const filterMatches = p => {
    if (selectedFilter === 'All Systems') return true
    if (selectedFilter === 'POS & Retail') return p.category.includes('Operations') || p.title.includes('POS')
    if (selectedFilter === 'Cloud & Middleware') return p.category.includes('Middleware') || p.category.includes('Windows')
    if (selectedFilter === 'Full-Stack Web') return p.category.includes('Full-Stack') || p.category.includes('Freelance')
    return true
  }

  const spotlightFiltered = projects.filter(p => p.spotlight && filterMatches(p))
  const secondaryFiltered = projects.filter(p => !p.spotlight && filterMatches(p))

  return (
    <section id="projects" className="section-padding bg-slate-50/50 dark:bg-surface-950">
      <div className="container-max">
        <SectionTitle
          index="01"
          label="Production Systems & Work"
          title="Engineered for Production Scale"
          subtitle="Real-world distributed systems, point-of-sale infrastructure, and full-stack platforms shipped at Makinus and delivered independently as freelance products."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
                selectedFilter === f
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm scale-[1.02]'
                  : 'bg-white dark:bg-surface-850 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Client Production & IP Confidentiality Notice */}
        <div className="max-w-3xl mx-auto mb-10 p-3.5 sm:p-4 rounded-xl bg-slate-100/80 dark:bg-surface-900/80 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2.5">
            <FiShield size={16} className="text-amber-500 flex-shrink-0" />
            <span>
              <strong className="text-slate-900 dark:text-slate-200 font-semibold">Production Systems Disclosure:</strong> Codebases for commercial client platforms and retail POS are proprietary under NDA. Architectural diagrams, tech stack choices, and performance outcomes are shared above.
            </span>
          </div>
        </div>

        {/* Flagship Spotlight Case Studies */}
        <div className="space-y-8">
          {spotlightFiltered.map((project, idx) => (
            <SpotlightCard key={project.id} project={project} index={idx} />
          ))}
        </div>

        {/* Secondary Engineering Work */}
        {secondaryFiltered.length > 0 && (
          <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Additional Production Architectures & Background Services
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Supplementary enterprise systems deployed across Windows Services, Azure, and cloud storage.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {secondaryFiltered.map(project => (
                <SecondaryCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

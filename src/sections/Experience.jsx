import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { experiences } from '../data/experience'
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi'

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="02"
            label="Work History & Experience"
            title="Engineering Track Record"
            subtitle="Hands-on professional experience delivering scalable business applications, retail point-of-sale systems, and responsive user interfaces."
          />

          <div className="max-w-4xl mx-auto space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="card-surface p-6 sm:p-8 hover:border-slate-400/80 dark:hover:border-slate-700 hover:shadow-lg transition-all duration-300 group"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-surface-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-primary dark:text-primary-light group-hover:scale-105 transition-transform flex-shrink-0 shadow-2xs">
                      <FiBriefcase size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 leading-tight group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                        <span className="text-primary dark:text-primary-light">{exp.company}</span>
                        <span className="text-slate-400">·</span>
                        <span className="flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 font-normal">
                          <FiMapPin size={12} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono">
                    <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 font-semibold">
                      <FiCalendar size={13} />
                      {exp.duration}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold ${
                        exp.current
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 shadow-2xs'
                          : 'bg-slate-100 dark:bg-surface-850 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {exp.current && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                      {exp.current ? 'Active Production Role' : exp.type}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Metrics Callout Grid with Hover Glow */}
                {exp.achievements && (
                  <div className="grid sm:grid-cols-2 gap-3 mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/60">
                    {exp.achievements.map(a => (
                      <div
                        key={a.metric}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-surface-850 border border-slate-200/80 dark:border-slate-800 hover:border-primary/40 transition-colors shadow-2xs"
                      >
                        <div className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span>{a.metric}</span>
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-snug">
                          {a.description}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Detailed Responsibilities */}
                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold mb-2.5">
                    Production Responsibilities & Impact
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {exp.responsibilities.map(r => (
                      <li key={r} className="flex items-start gap-2.5">
                        <FiCheckCircle size={15} className="text-primary mt-0.5 flex-shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  {exp.tech.map(t => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-surface-850 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-750 hover:border-primary/40 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

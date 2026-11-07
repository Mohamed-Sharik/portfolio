import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { testimonials, education, certifications } from '../data/testimonials'
import { FiAward, FiBookOpen, FiCheckCircle, FiStar } from 'react-icons/fi'

export default function Credentials() {
  return (
    <section id="credentials" className="section-padding">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="04"
            label="Credentials & Social Proof"
            title="Leadership Endorsements & Academic Foundation"
            subtitle="Verified feedback from engineering leaders, formal computer science education, and professional certifications."
          />

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Leadership Endorsements */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Executive & Team Endorsements</span>
              </h3>

              <div className="space-y-5">
                {testimonials.map((t, idx) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    whileHover={{ y: -3 }}
                    className="card-surface p-6 sm:p-7 relative hover:border-slate-400/80 dark:hover:border-slate-700 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-1 mb-3 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={14} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed italic">
                      "{t.quote}"
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-mono font-bold text-xs flex items-center justify-center shadow-xs">
                          {t.initials}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-slate-900 dark:text-slate-100">
                            {t.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {t.organization} · {t.role}
                          </div>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-surface-850 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                        {t.relationship}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Academic Degree & Certifications */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <FiBookOpen size={16} className="text-primary dark:text-primary-light" />
                <span>Academic Degree</span>
              </h3>

              {/* Education Card */}
              <div className="card-surface p-6 space-y-4 hover:border-slate-400/80 dark:hover:border-slate-700 hover:shadow-md transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 pb-1">
                    <span>{education.duration}</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60 shadow-2xs">
                      {education.grade}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
                    {education.degree}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    {education.institution} · {education.location}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-2">
                    Core Computer Science Studies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {education.coursework.map(c => (
                      <span
                        key={c}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-surface-850 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-750"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certifications Card */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-2 pt-2">
                  <FiAward size={15} className="text-primary" />
                  <span>Professional Certifications</span>
                </h4>

                <div className="space-y-2.5">
                  {certifications.map(c => (
                    <div
                      key={c.title}
                      className="p-3.5 rounded-xl card-surface flex items-start gap-3 hover:border-primary/40 transition-colors shadow-2xs"
                    >
                      <FiCheckCircle size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {c.title}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                          {c.issuer} · {c.year}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

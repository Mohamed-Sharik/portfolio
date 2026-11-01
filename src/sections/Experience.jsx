import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiBriefcase, FiCalendar } from 'react-icons/fi'

const experiences = [
  {
    company: 'Makinus',
    role: 'Full Stack Software Developer',
    duration: 'Nov 2024 – Present',
    type: 'Full-time',
    current: true,
    responsibilities: [
      'Architect and develop full-stack web applications using React, .NET Core, and Node.js',
      'Design and build RESTful APIs consumed by web and mobile clients',
      'Integrate Azure services including Service Bus, Blob Storage, Key Vault, and Redis',
      'Deliver scalable business systems: E-commerce, POS, and HRMS onboarding via WhatsApp',
      'Manage and optimize MSSQL and MySQL databases for high-performance queries',
      'Deploy and maintain applications on Linux servers and IIS',
    ],
    tech: ['React', 'TypeScript', '.NET Core', 'Node.js', 'Azure', 'MSSQL', 'MySQL'],
  },
  {
    company: 'GWay ERP Solutions',
    role: 'Frontend Developer Trainee',
    duration: 'June 2024 – Oct 2024',
    type: 'Internship',
    current: false,
    responsibilities: [
      'Built responsive, accessible UI components using HTML, CSS, JavaScript, and React',
      'Converted Figma and design mockups into pixel-perfect functional frontend code',
      'Improved page load performance and UI/UX across multiple modules',
      'Collaborated with backend team to integrate REST APIs into frontend views',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="03"
            label="Experience"
            title="Work History"
            subtitle="Where I've worked and what I've built."
          />

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-3 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-ink-900/10 dark:via-paper-100/10 to-transparent" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-8 sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1 sm:left-3.5 top-6 w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full border-2 border-ink-900/15 dark:border-paper-100/15 bg-paper-100 dark:bg-ink-900 flex items-center justify-center">
                    <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${exp.current ? 'bg-primary' : 'bg-ink-400 dark:bg-paper-300/40'}`} />
                  </div>

                  <div className="blueprint-frame p-5 sm:p-6 border border-ink-900/10 dark:border-paper-100/10 hover:border-primary/40 transition-all duration-300 text-primary-dark dark:text-primary-light">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 border border-ink-900/10 dark:border-paper-100/10 flex items-center justify-center flex-shrink-0 text-ink-700 dark:text-paper-200">
                          <FiBriefcase size={16} />
                        </div>
                        <div>
                          <h3 className="font-display font-medium text-ink-900 dark:text-paper-100 text-base">{exp.role}</h3>
                          <p className="text-ink-600 dark:text-paper-300/80 text-sm">{exp.company}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="flex items-center gap-1.5 text-xs font-mono text-ink-500 dark:text-paper-300/50">
                          <FiCalendar size={12} />
                          {exp.duration}
                        </span>
                        <span className={`text-xs font-mono px-2 py-0.5 ${
                          exp.current
                            ? 'text-primary-dark dark:text-primary-light border border-primary/30'
                            : 'text-ink-500 dark:text-paper-300/50'
                        }`}>
                          {exp.current ? '● active' : exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-1.5 mb-4">
                      {exp.responsibilities.map(r => (
                        <li key={r} className="flex items-start gap-2 text-sm text-ink-600 dark:text-paper-300/80">
                          <span className="mt-2 w-1 h-1 rounded-full bg-ink-400 dark:bg-paper-300/40 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-x-3 gap-y-1 pt-3 border-t border-ink-900/[0.06] dark:border-paper-100/[0.06] font-mono text-[11px] text-ink-500 dark:text-paper-300/50">
                      {exp.tech.map((t, idx) => (
                        <span key={t}>{t}{idx < exp.tech.length - 1 && <span className="text-ink-300 dark:text-paper-100/15 ml-3">/</span>}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

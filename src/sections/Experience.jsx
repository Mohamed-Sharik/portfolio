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
            label="Experience"
            title="Work History"
            subtitle="Where I've worked and what I've built."
          />

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-3 sm:left-6 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800 block" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.55, ease: 'easeOut' }}
                  className="relative pl-8 sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1 sm:left-3.5 top-6 w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#09090b] flex items-center justify-center">
                    <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${exp.current ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-400 dark:bg-zinc-600'}`} />
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-xl dark:hover:shadow-zinc-950/60 transition-all duration-300">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-center flex-shrink-0 text-zinc-700 dark:text-zinc-300">
                          <FiBriefcase size={18} />
                        </div>
                        <div>
                          <h3 className="font-bold text-zinc-900 dark:text-white text-base">{exp.role}</h3>
                          <p className="text-zinc-600 dark:text-zinc-400 font-medium text-sm">{exp.company}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                          <FiCalendar size={12} />
                          {exp.duration}
                        </span>
                        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                          exp.current
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                        }`}>
                          {exp.current ? '● Active' : exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-1.5 mb-4">
                      {exp.responsibilities.map(r => (
                        <li key={r} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                      {exp.tech.map(t => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/40"
                        >
                          {t}
                        </span>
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

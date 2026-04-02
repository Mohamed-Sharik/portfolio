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
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-indigo-300 to-transparent dark:from-indigo-500 dark:via-indigo-700 hidden sm:block" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.55, ease: 'easeOut' }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-3.5 top-6 w-5 h-5 rounded-full border-2 border-indigo-500 bg-white dark:bg-gray-950 hidden sm:flex items-center justify-center">
                    <div className={`w-2 h-2 rounded-full ${exp.current ? 'bg-indigo-500 animate-pulse' : 'bg-indigo-300'}`} />
                  </div>

                  <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-700 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center flex-shrink-0">
                          <FiBriefcase size={18} className="text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white text-base">{exp.role}</h3>
                          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm">{exp.company}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                          <FiCalendar size={12} />
                          {exp.duration}
                        </span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          exp.current
                            ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                        }`}>
                          {exp.current ? '● Active' : exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-1.5 mb-4">
                      {exp.responsibilities.map(r => (
                        <li key={r} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-700">
                      {exp.tech.map(t => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/40"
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

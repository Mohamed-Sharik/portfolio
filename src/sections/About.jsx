import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiCode, FiServer, FiDatabase, FiZap, FiArrowRight, FiX } from 'react-icons/fi'
import { useScrollLock } from '../hooks/useScrollLock'

const highlights = [
  { icon: FiCode, label: 'Frontend', desc: 'React, TypeScript, Tailwind' },
  { icon: FiServer, label: 'Backend', desc: '.NET Core, Node.js, REST APIs' },
  { icon: FiDatabase, label: 'Database', desc: 'MSSQL, MySQL, MariaDB' },
  { icon: FiZap, label: 'Cloud', desc: 'Azure Services, Linux Servers' },
]

const tags = ['Problem Solver', 'Team Player', 'Fast Learner', 'Detail-Oriented']

function AboutModal({ onClose }) {
  useScrollLock()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="More about Mohamed Sharik"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">My story</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5 text-gray-600 dark:text-gray-300 leading-relaxed">
          <p>
            I started out in <span className="font-semibold text-gray-900 dark:text-white">frontend</span> — turning Figma
            designs into pixel-perfect, accessible UIs during my training at GWay — and grew into full-stack work at{' '}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">Makinus</span>, where I now architect and
            deliver complete systems across frontend, backend, and database.
          </p>
          <p>
            What I enjoy most is owning the <span className="font-semibold text-gray-900 dark:text-white">whole vertical slice</span>:
            designing a clean API, getting a slow query under control, wiring up reliable async messaging with Azure Service Bus,
            and finishing with a UI that feels effortless. I care about performance, reliability, and writing code other
            people can actually read.
          </p>
          <p>
            That same ownership carried into a <span className="font-semibold text-teal-600 dark:text-teal-400">freelance project</span> I
            built and shipped solo — a full public site and admin portal for an Islamic education center, now live in production.
          </p>
          <p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
              📚 Currently deepening: Docker, Kubernetes & Microservices
            </span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function About() {
  const [open, setOpen] = useState(false)

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="About Me"
            title="The developer behind the work"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
                I'm a <span className="font-semibold text-gray-900 dark:text-white">Full Stack Developer</span> who likes to
                own a problem end to end — the React UI, the .NET or Node API behind it, and the SQL underneath.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                At <span className="font-semibold text-indigo-600 dark:text-indigo-400">Makinus</span> I ship production
                systems real teams rely on daily — e-commerce, POS across a 70+ outlet retail chain, and WhatsApp-driven HR
                automation. On my own time, I designed and shipped a full madrasa platform solo.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                {tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                Read my full story <FiArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center mb-3 group-hover:bg-indigo-600 transition-colors duration-300">
                    <Icon size={20} className="text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>
      </div>

      <AnimatePresence>
        {open && <AboutModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </section>
  )
}

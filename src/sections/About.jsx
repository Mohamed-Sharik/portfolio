import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiCode, FiServer, FiDatabase, FiZap, FiArrowRight, FiX } from 'react-icons/fi'
import { useScrollLock } from '../hooks/useScrollLock'
import { useFocusTrap } from '../hooks/useFocusTrap'

const highlights = [
  { icon: FiCode, label: 'Frontend', desc: 'React, TypeScript, Tailwind' },
  { icon: FiServer, label: 'Backend', desc: '.NET Core, Node.js, REST APIs' },
  { icon: FiDatabase, label: 'Database', desc: 'MSSQL, MySQL, MariaDB' },
  { icon: FiZap, label: 'Cloud', desc: 'Azure Services, Linux Servers' },
]

const tags = ['Problem Solver', 'Team Player', 'Fast Learner', 'Detail-Oriented']

function AboutModal({ onClose }) {
  useScrollLock()
  const dialogRef = useFocusTrap(onClose)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="More about Mohamed Sharik"
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden focus:outline-none"
      >
        <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 flex-shrink-0">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white">My story</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors focus-visible:ring-2 focus-visible:ring-zinc-500"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5 text-zinc-600 dark:text-zinc-300 leading-relaxed overflow-y-auto text-sm sm:text-base">
          <p>
            I started out in <span className="font-semibold text-zinc-900 dark:text-white">frontend</span> — turning Figma
            designs into pixel-perfect, accessible UIs during my training at GWay — and grew into full-stack work at{' '}
            <span className="font-semibold text-zinc-900 dark:text-white">Makinus</span>, where I now architect and
            deliver complete systems across frontend, backend, and database.
          </p>
          <p>
            What I enjoy most is owning the <span className="font-semibold text-zinc-900 dark:text-white">whole vertical slice</span>:
            designing a clean API, getting a slow query under control, wiring up reliable async messaging with Azure Service Bus,
            and finishing with a UI that feels effortless. I care about performance, reliability, and writing code other
            people can actually read.
          </p>
          <p>
            That same ownership carried into a <span className="font-semibold text-zinc-900 dark:text-white">freelance project</span> I
            built and shipped solo — a full public site and admin portal for an Islamic education center, now live in production.
          </p>
          <p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-semibold border border-zinc-200 dark:border-zinc-700">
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
    <section id="about" className="section-padding bg-zinc-50/50 dark:bg-zinc-950/40 border-y border-zinc-200/60 dark:border-zinc-800/60">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="About Me"
            title="The developer behind the work"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-base sm:text-lg">
                I'm a <span className="font-semibold text-zinc-900 dark:text-white">Full Stack Developer</span> who likes to
                own a problem end to end — the React UI, the .NET or Node API behind it, and the SQL underneath.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                At <span className="font-semibold text-zinc-900 dark:text-white">Makinus</span> I ship production
                systems real teams rely on daily — e-commerce, POS across a 70+ outlet retail chain, and WhatsApp-driven HR
                automation. On my own time, I designed and shipped a full madrasa platform solo.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-semibold text-sm transition-all duration-200 shadow-sm hover:-translate-y-0.5"
              >
                Read my full story <FiArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-center mb-3 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-950 transition-colors duration-200 text-zinc-800 dark:text-zinc-200">
                    <Icon size={18} />
                  </div>
                  <p className="font-semibold text-zinc-900 dark:text-white text-sm">{label}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{desc}</p>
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

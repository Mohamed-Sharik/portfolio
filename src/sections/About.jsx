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

const tags = ['Leads Small Teams', 'Mentors Juniors', 'Accountable & Transparent', 'Dev + DevOps Learner']

function AboutModal({ onClose }) {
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
        aria-label="More about Mohamed Sharik"
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 16 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-paper-50 dark:bg-ink-850 border border-ink-900/10 dark:border-paper-100/10 shadow-2xl overflow-hidden focus:outline-none"
      >
        <div className="flex items-center justify-between p-6 border-b border-ink-900/10 dark:border-paper-100/10 flex-shrink-0">
          <h3 className="text-xl font-display font-medium text-ink-900 dark:text-paper-100">My story</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 text-ink-500 hover:text-ink-900 dark:text-paper-300/60 dark:hover:text-paper-100 hover:bg-ink-900/5 dark:hover:bg-paper-100/5 transition-colors focus-visible:ring-1 focus-visible:ring-primary"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5 text-ink-600 dark:text-paper-200/90 leading-relaxed overflow-y-auto text-sm sm:text-base">
          <p>
            I started out in <span className="font-semibold text-ink-900 dark:text-paper-100">frontend</span> — turning Figma
            designs into pixel-perfect, accessible UIs during my training at GWay — and grew into full-stack work at{' '}
            <span className="font-semibold text-ink-900 dark:text-paper-100">Makinus</span>, where I now architect and
            deliver complete systems across frontend, backend, and database.
          </p>
          <p>
            What I enjoy most is owning the <span className="font-semibold text-ink-900 dark:text-paper-100">whole vertical slice</span>:
            designing a clean API, getting a slow query under control, wiring up reliable async messaging with Azure Service Bus,
            and finishing with a UI that feels effortless. I care about performance, reliability, and writing code other
            people can actually read.
          </p>
          <p>
            That same ownership carried into a <span className="font-semibold text-ink-900 dark:text-paper-100">freelance project</span> I
            built and shipped solo — a full public site and admin portal for an Islamic education center, now live in production.
          </p>
          <p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-primary/30 text-primary-dark dark:text-primary-light text-xs font-mono">
              currently_deepening: Docker, Kubernetes & Microservices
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
    <section id="about" className="section-padding bg-ink-900/[0.015] dark:bg-paper-100/[0.015] border-y border-ink-900/[0.06] dark:border-paper-100/[0.06]">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="02"
            label="About Me"
            title="The developer behind the work"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <p className="text-ink-600 dark:text-paper-200/90 leading-relaxed text-base sm:text-lg">
                I'm a <span className="font-semibold text-ink-900 dark:text-paper-100">Full Stack Developer</span> who likes to
                own a problem end to end — the React UI, the .NET or Node API behind it, and the SQL underneath.
              </p>
              <p className="text-ink-600 dark:text-paper-300/80 leading-relaxed">
                At <span className="font-semibold text-ink-900 dark:text-paper-100">Makinus</span> I ship production
                systems real teams rely on daily — e-commerce, POS across a 70+ outlet retail chain, and WhatsApp-driven HR
                automation. On my own time, I designed and shipped a full madrasa platform solo.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-mono text-ink-600 dark:text-paper-300/80 border border-ink-900/10 dark:border-paper-100/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink-900 dark:bg-paper-100 hover:bg-primary dark:hover:bg-primary-light text-paper-50 dark:text-ink-950 font-medium text-sm transition-all duration-200"
              >
                Read my full story <FiArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="blueprint-frame p-5 border border-ink-900/10 dark:border-paper-100/10 hover:border-primary/40 transition-all duration-300 group text-primary-dark dark:text-primary-light"
                >
                  <div className="w-9 h-9 border border-ink-900/10 dark:border-paper-100/10 flex items-center justify-center mb-3 group-hover:border-primary/50 transition-colors duration-200 text-ink-700 dark:text-paper-200">
                    <Icon size={16} />
                  </div>
                  <p className="font-medium text-ink-900 dark:text-paper-100 text-sm">{label}</p>
                  <p className="text-xs text-ink-500 dark:text-paper-300/60 mt-0.5">{desc}</p>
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

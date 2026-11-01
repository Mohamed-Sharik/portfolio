import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiLinkedin, FiMail, FiDownload, FiGithub } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { trackResumeDownload, trackOutboundLink } from '../hooks/useAnalytics'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

const specs = [
  { k: 'role', v: 'Full Stack Developer' },
  { k: 'focus', v: 'React · .NET Core · Node.js' },
  { k: 'scale', v: '70+ outlets in production' },
  { k: 'status', v: 'Open to opportunities' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-paper-100 dark:bg-ink-900" />
        <div className="absolute inset-0 grid-texture" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(184,137,74,0.1),transparent_70%)] blur-2xl" />
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-14 lg:gap-10 items-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="annotation">Portfolio — Rev. 2026</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium text-ink-900 dark:text-paper-100 leading-[1.05] tracking-tight"
          >
            Mohamed Sharik A
            <span className="block mt-1 font-display-italic text-3xl sm:text-4xl lg:text-5xl text-primary-dark dark:text-primary-light">
              engineers systems that hold up.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-xl text-base sm:text-lg text-ink-600 dark:text-paper-300/80 leading-relaxed"
          >
            Full-stack developer who owns the whole vertical slice — React
            frontends, .NET/Node backends, and the SQL underneath — built to
            run unattended in production, including POS systems serving a{' '}
            <span className="font-semibold text-ink-900 dark:text-paper-100">
              70+ outlet retail chain
            </span>
            .
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2 w-full max-w-md sm:max-w-none"
          >
            <a
              href="/resume.pdf"
              download="Mohamed_Sharik_Resume.pdf"
              onClick={trackResumeDownload}
              className="min-h-[46px] px-6 py-3 rounded-sm bg-ink-900 dark:bg-primary hover:bg-primary dark:hover:bg-primary-light active:scale-[0.98] text-paper-50 dark:text-ink-950 font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2"
            >
              <FiDownload size={16} /> Download Resume
            </a>
            <a
              href="https://wa.me/919786068404?text=Hi%20Sharik%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('WhatsApp')}
              className="min-h-[46px] px-6 py-3 rounded-sm border border-ink-900/15 dark:border-paper-100/15 hover:border-primary/60 active:scale-[0.98] text-ink-800 dark:text-paper-200 font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2"
            >
              <FaWhatsapp size={17} className="text-ink-600 dark:text-paper-300" /> WhatsApp
            </a>
            <Link
              to="projects"
              smooth
              duration={500}
              offset={-72}
              className="min-h-[46px] px-6 py-3 text-ink-500 dark:text-paper-300/70 font-medium text-sm hover:text-primary-dark dark:hover:text-primary-light transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 underline decoration-ink-300 dark:decoration-paper-100/20 underline-offset-4"
            >
              View selected work
            </Link>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-3 mt-1">
            {[
              { icon: FiLinkedin, href: 'https://www.linkedin.com/in/mohamed-sharik', label: 'LinkedIn' },
              { icon: FiGithub, href: 'https://github.com/Mohamed-Sharik', label: 'GitHub' },
              { icon: FiMail, href: 'mailto:mohamedsharik10@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                onClick={() => trackOutboundLink(label, href)}
                className="p-2.5 text-ink-400 dark:text-paper-300/50 hover:text-primary-dark dark:hover:text-primary-light transition-all duration-200"
              >
                <Icon size={19} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Blueprint spec panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="hidden sm:block relative"
        >
          <div className="blueprint-frame text-primary-dark dark:text-primary-light p-7 border border-ink-900/10 dark:border-paper-100/10">
            <div className="flex items-baseline justify-between mb-6 pb-4 border-b border-dashed border-ink-900/15 dark:border-paper-100/15">
              <span className="annotation">Spec — 01</span>
              <span className="font-mono text-[10px] text-ink-400 dark:text-paper-300/40 tabular">ms-dev-profile</span>
            </div>

            <dl className="space-y-5">
              {specs.map(({ k, v }, i) => (
                <motion.div
                  key={k}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="flex items-baseline justify-between gap-4 border-b border-ink-900/[0.06] dark:border-paper-100/[0.06] pb-3"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-400 dark:text-paper-300/50 flex-shrink-0">
                    {k}
                  </dt>
                  <dd className="text-sm text-ink-800 dark:text-paper-100 text-right font-medium">{v}</dd>
                </motion.div>
              ))}
            </dl>

            <div className="mt-6 pt-2 flex items-center justify-between">
              <span className="font-mono text-[10px] text-ink-400 dark:text-paper-300/40">04 / 04</span>
              <div className="flex gap-1">
                {[0, 1, 2, 3].map(i => (
                  <span key={i} className="w-4 h-px bg-primary/60" />
                ))}
              </div>
            </div>
          </div>

          {/* Measurement tick decoration */}
          <div className="absolute -left-5 top-8 bottom-8 w-px bg-ink-900/10 dark:bg-paper-100/10 hidden lg:block">
            {[0, 1, 2, 3, 4].map(i => (
              <span key={i} className="absolute left-0 w-2 h-px bg-ink-900/20 dark:bg-paper-100/20" style={{ top: `${i * 25}%` }} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="annotation">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-px h-8 bg-gradient-to-b from-primary/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiLinkedin, FiMail, FiDownload, FiGithub } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { trackResumeDownload, trackOutboundLink } from '../hooks/useAnalytics'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Refined subtle background ambient spotlight */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-white dark:bg-[#09090b]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-[radial-gradient(ellipse_at_top,rgba(120,119,198,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_70%)]" />
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-5"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1]"
          >
            Mohamed Sharik A
          </motion.h1>

          <motion.p
            variants={item}
            className="text-xl sm:text-2xl font-medium text-zinc-600 dark:text-zinc-400"
          >
            Full Stack Software Developer
          </motion.p>

          <motion.p
            variants={item}
            className="max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed"
          >
            I build end-to-end web applications that solve real business problems —
            from pixel-perfect frontends to robust, scalable backends. My work runs in production, including POS systems serving a <span className="font-semibold text-zinc-900 dark:text-zinc-200">70+ outlet retail chain</span>.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-4 w-full max-w-xs sm:max-w-none mx-auto">
            <a
              href="/resume.pdf"
              download="Mohamed_Sharik_Resume.pdf"
              onClick={trackResumeDownload}
              className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 active:scale-[0.98] text-white dark:text-zinc-950 font-semibold text-sm transition-all duration-200 shadow-sm hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <FiDownload size={16} /> Download Resume
            </a>
            <a
              href="https://wa.me/919786068404?text=Hi%20Sharik%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('WhatsApp')}
              className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 active:scale-[0.98] text-zinc-800 dark:text-zinc-200 font-semibold text-sm transition-all duration-200 shadow-sm hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <FaWhatsapp size={17} className="text-emerald-500" /> Chat on WhatsApp
            </a>
            <Link
              to="projects"
              smooth
              duration={500}
              offset={-64}
              className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold text-sm hover:border-zinc-400 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-white active:scale-[0.98] transition-all duration-200 cursor-pointer hover:-translate-y-0.5 flex items-center justify-center"
            >
              View Projects
            </Link>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-4 mt-2">
            <a
              href="https://www.linkedin.com/in/mohamed-sharik"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onClick={() => trackOutboundLink('LinkedIn')}
              className="p-2.5 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-200"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href="https://github.com/Mohamed-Sharik"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              onClick={() => trackOutboundLink('GitHub')}
              className="p-2.5 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-200"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="mailto:mohamedsharik10@gmail.com"
              aria-label="Email"
              onClick={() => trackOutboundLink('Email', 'mailto:mohamedsharik10@gmail.com')}
              className="p-2.5 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-200"
            >
              <FiMail size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="w-0.5 h-7 bg-gradient-to-b from-zinc-400 dark:from-zinc-600 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  )
}

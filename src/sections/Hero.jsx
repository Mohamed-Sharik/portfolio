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
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-300/20 dark:bg-indigo-700/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-300/20 dark:bg-purple-700/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-5"
        >
          <motion.div variants={item}>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700">
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight"
          >
            Mohamed Sharik A
          </motion.h1>

          <motion.p
            variants={item}
            className="text-xl sm:text-2xl font-medium gradient-text"
          >
            Full Stack Software Developer
          </motion.p>

          <motion.p
            variants={item}
            className="max-w-2xl text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed"
          >
            I build end-to-end web applications that solve real business problems —
            from pixel-perfect frontends to robust, scalable backends. My work runs in production, including POS systems serving a <span className="font-semibold text-indigo-600 dark:text-indigo-400">70+ outlet retail chain</span>.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3 justify-center mt-2">
            <a
              href="/resume.pdf"
              download="Mohamed_Sharik_Resume.pdf"
              onClick={trackResumeDownload}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 flex items-center gap-2"
            >
              <FiDownload size={16} /> Download Resume
            </a>
            <a
              href="https://wa.me/919786068404?text=Hi%20Sharik%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('WhatsApp')}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 flex items-center gap-2"
            >
              <FaWhatsapp size={17} /> Chat on WhatsApp
            </a>
            <Link
              to="projects"
              smooth
              duration={500}
              offset={-64}
              className="px-6 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold text-sm hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
            >
              View Projects
            </Link>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-5 mt-2">
            <a
              href="https://www.linkedin.com/in/mohamed-sharik"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onClick={() => trackOutboundLink('LinkedIn')}
              className="p-2.5 rounded-xl text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-200"
            >
              <FiLinkedin size={22} />
            </a>
            <a
              href="https://github.com/Mohamed-Sharik"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              onClick={() => trackOutboundLink('GitHub')}
              className="p-2.5 rounded-xl text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-200"
            >
              <FiGithub size={22} />
            </a>
            <a
              href="mailto:mohamedsharik10@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-xl text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-200"
            >
              <FiMail size={22} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-xs text-gray-400 dark:text-gray-500 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-8 bg-gradient-to-b from-indigo-400 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  )
}

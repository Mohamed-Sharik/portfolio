import { FiLinkedin, FiMail, FiGithub, FiArrowUp, FiCode } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../data/config'
import { trackOutboundLink, trackResumeDownload } from '../hooks/useAnalytics'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-950 text-xs text-slate-600 dark:text-slate-400">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200/70 dark:border-slate-850">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="font-bold text-sm text-slate-900 dark:text-slate-100 tracking-tight">
              {siteConfig.name}
            </span>
            <span className="font-mono text-xs">
              {siteConfig.title} · Tamil Nadu, India
            </span>
          </div>

          {/* Social Icons with Authentic Brand Colors on Hover */}
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('LinkedIn', 'Footer')}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all duration-200 text-slate-600 dark:text-slate-400 shadow-2xs"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={17} />
            </a>
            <a
              href={siteConfig.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('GitHub', 'Footer')}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-white hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-900 transition-all duration-200 text-slate-600 dark:text-slate-400 shadow-2xs"
              aria-label="GitHub"
            >
              <FiGithub size={17} />
            </a>
            <a
              href={siteConfig.socials.email.url}
              onClick={() => trackOutboundLink('Email', 'Footer')}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-[#EA4335] hover:bg-[#EA4335] hover:text-white transition-all duration-200 text-slate-600 dark:text-slate-400 shadow-2xs"
              aria-label="Email"
            >
              <FiMail size={17} />
            </a>
            <a
              href={siteConfig.socials.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('WhatsApp', 'Footer')}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-200 text-slate-600 dark:text-slate-400 shadow-2xs"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={17} />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a
              href={siteConfig.contact.resumeUrl}
              download="Mohamed_Sharik_Resume.pdf"
              onClick={() => trackResumeDownload('Footer')}
              className="hover:text-primary dark:hover:text-primary-light transition-colors font-medium"
            >
              Download Resume
            </a>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            {/* Portfolio source code — proves this site itself is real, inspectable code */}
            <a
              href={siteConfig.socials.github.portfolioRepo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('Portfolio Source', siteConfig.socials.github.portfolioRepo)}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors font-medium group"
              title="View this portfolio's source code on GitHub"
            >
              <FiCode size={12} className="text-primary dark:text-primary-light" />
              <span>View Source</span>
              <FiGithub size={12} className="opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <span className="font-mono">
              © {new Date().getFullYear()} Mohamed Sharik A · Built for Production
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary dark:hover:border-primary-light hover:text-primary dark:hover:text-primary-light transition-all duration-200 cursor-pointer text-slate-600 dark:text-slate-400 font-medium active:scale-95"
          >
            <span>Back to top</span>
            <FiArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  )
}

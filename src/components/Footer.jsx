import { FiLinkedin, FiMail, FiHeart, FiGithub } from 'react-icons/fi'
import { trackOutboundLink, trackResumeDownload } from '../hooks/useAnalytics'

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-ink-900/[0.06] dark:border-paper-100/[0.06] bg-ink-900/[0.015] dark:bg-ink-900">
      <div className="container-max">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <p className="text-sm text-ink-500 dark:text-paper-300/60 flex items-center gap-1.5">
            Built with <FiHeart size={13} className="text-primary" /> by Mohamed Sharik A
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/mohamed-sharik"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('LinkedIn', 'https://www.linkedin.com/in/mohamed-sharik')}
              className="text-ink-400 dark:text-paper-300/50 hover:text-primary-dark dark:hover:text-primary-light transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href="https://github.com/Mohamed-Sharik"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('GitHub', 'https://github.com/Mohamed-Sharik')}
              className="text-ink-400 dark:text-paper-300/50 hover:text-primary-dark dark:hover:text-primary-light transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="mailto:mohamedsharik10@gmail.com"
              onClick={() => trackOutboundLink('Email', 'mailto:mohamedsharik10@gmail.com')}
              className="text-ink-400 dark:text-paper-300/50 hover:text-primary-dark dark:hover:text-primary-light transition-colors"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>
          </div>
          <p className="text-xs font-mono text-ink-400 dark:text-paper-300/40">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 pt-4 border-t border-ink-900/[0.05] dark:border-paper-100/[0.05]">
          <a
            href="/resume.pdf"
            download="Mohamed_Sharik_Resume.pdf"
            onClick={() => trackResumeDownload('Footer')}
            className="text-xs text-ink-500 dark:text-paper-300/60 hover:text-primary-dark dark:hover:text-primary-light transition-colors"
          >
            Download Resume
          </a>
          <span className="text-ink-300 dark:text-paper-100/15">•</span>
          <a
            href="https://wa.me/919786068404?text=Hi%20Sharik%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutboundLink('WhatsApp', 'Footer')}
            className="text-xs text-ink-500 dark:text-paper-300/60 hover:text-primary-dark dark:hover:text-primary-light transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}

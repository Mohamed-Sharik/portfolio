import { FiLinkedin, FiMail, FiHeart, FiGithub } from 'react-icons/fi'
import { trackOutboundLink, trackResumeDownload } from '../hooks/useAnalytics'

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-[#09090b]">
      <div className="container-max">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <p className="text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
            Built with <FiHeart size={13} className="text-zinc-400 dark:text-zinc-500" /> by Mohamed Sharik A
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/mohamed-sharik"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('LinkedIn', 'https://www.linkedin.com/in/mohamed-sharik')}
              className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href="https://github.com/Mohamed-Sharik"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundLink('GitHub', 'https://github.com/Mohamed-Sharik')}
              className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="mailto:mohamedsharik10@gmail.com"
              onClick={() => trackOutboundLink('Email', 'mailto:mohamedsharik10@gmail.com')}
              className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>
          </div>
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
          <a
            href="/resume.pdf"
            download="Mohamed_Sharik_Resume.pdf"
            onClick={() => trackResumeDownload('Footer')}
            className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            Download Resume
          </a>
          <span className="text-zinc-300 dark:text-zinc-700">•</span>
          <a
            href="https://wa.me/919786068404?text=Hi%20Sharik%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutboundLink('WhatsApp', 'Footer')}
            className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}

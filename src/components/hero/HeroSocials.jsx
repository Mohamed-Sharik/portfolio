import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../../data/config'
import { trackOutboundLink } from '../../hooks/useAnalytics'

const SOCIAL_ITEMS = [
  {
    key: 'linkedin',
    icon: <FiLinkedin size={15} />,
    label: 'LinkedIn',
    href: siteConfig.socials.linkedin.url,
    hover: siteConfig.socials.linkedin.hoverClass,
  },
  {
    key: 'whatsapp',
    icon: <FaWhatsapp size={15} />,
    label: 'WhatsApp',
    href: siteConfig.socials.whatsapp.url,
    hover: siteConfig.socials.whatsapp.hoverClass,
  },
  {
    key: 'github',
    icon: <FiGithub size={15} />,
    label: 'GitHub',
    href: siteConfig.socials.github.url,
    hover: siteConfig.socials.github.hoverClass,
  },
  {
    key: 'email',
    icon: <FiMail size={15} />,
    label: 'Email',
    href: siteConfig.socials.email.url,
    hover: siteConfig.socials.email.hoverClass,
  },
]

export default function HeroSocials() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="flex flex-wrap items-center gap-2.5 pt-1"
    >
      <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-500 mr-1">
        Contact:
      </span>

      {SOCIAL_ITEMS.map(({ key, icon, label, href, hover }) => (
        <a
          key={key}
          href={href}
          target={key !== 'email' ? '_blank' : undefined}
          rel={key !== 'email' ? 'noopener noreferrer' : undefined}
          aria-label={label}
          onClick={() => trackOutboundLink(label, href)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                      border border-slate-200 dark:border-slate-800
                      bg-white dark:bg-surface-900
                      text-slate-700 dark:text-slate-300
                      transition-all duration-200 ${hover}`}
        >
          {icon}
          <span>{label}</span>
        </a>
      ))}
    </motion.div>
  )
}

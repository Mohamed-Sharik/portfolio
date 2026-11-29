import { motion } from 'framer-motion'
import { HERO_QUOTE } from '../../data/architectures'

/**
 * High-authority social proof snippet rendered above the fold
 */
export default function HeroQuote() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.32 }}
      className="flex items-start gap-3 p-4 rounded-xl
                 bg-white dark:bg-surface-900
                 border border-slate-200 dark:border-slate-800
                 shadow-xs max-w-md w-full"
      role="blockquote"
      aria-label="Endorsement from Makinus leadership"
    >
      {/* Avatar initials */}
      <div
        className="w-9 h-9 rounded-full bg-slate-900 dark:bg-white
                   text-white dark:text-slate-900
                   font-mono font-bold text-xs
                   flex items-center justify-center flex-shrink-0 shadow-xs"
        aria-hidden="true"
      >
        {HERO_QUOTE.initials}
      </div>
      <div className="min-w-0">
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
          &ldquo;{HERO_QUOTE.text}&rdquo;
        </p>
        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
          — {HERO_QUOTE.name}
        </p>
      </div>
    </motion.div>
  )
}

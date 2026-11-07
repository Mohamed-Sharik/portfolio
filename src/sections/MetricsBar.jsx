import { motion } from 'framer-motion'
import { siteConfig } from '../data/config'

export default function MetricsBar() {
  return (
    <section className="border-y border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-surface-900/60 backdrop-blur-sm py-10">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="p-5 rounded-xl card-surface hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md transition-all duration-200 group relative overflow-hidden"
            >
              {/* Top Accent Gradient Line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${m.accent} opacity-80 group-hover:opacity-100 transition-opacity`} />

              <div className="flex flex-col items-start pt-1">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                  {m.value}
                </div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {m.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                  {m.detail}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

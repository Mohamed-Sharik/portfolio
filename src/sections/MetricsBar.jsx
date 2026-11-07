import { motion } from 'framer-motion'
import { siteConfig } from '../data/config'

export default function MetricsBar() {
  return (
    <section className="border-y border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-surface-900/60 backdrop-blur-sm py-8 sm:py-10">
      <div className="container-max px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {siteConfig.metrics.map((m, idx) => {
            const isNumeric = /^[\d+%]+$/.test(m.value.trim())

            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                whileHover={{ y: -3 }}
                className="p-3.5 sm:p-5 rounded-xl card-surface hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md transition-all duration-200 group relative overflow-hidden flex flex-col justify-between"
              >
                {/* Top Accent Gradient Line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${m.accent} opacity-80 group-hover:opacity-100 transition-opacity`}
                />

                <div className="flex flex-col items-start pt-1">
                  {/* Fluid clamped value: large numbers stay impactful, text strings fit cleanly */}
                  <div
                    className={`font-extrabold font-mono tracking-tight text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary-light transition-colors ${
                      isNumeric
                        ? 'text-2xl sm:text-3xl lg:text-4xl leading-tight'
                        : 'text-[clamp(1.05rem,3.8vw,1.6rem)] sm:text-2xl lg:text-3xl font-bold leading-tight'
                    }`}
                  >
                    {m.value}
                  </div>

                  <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-1 sm:mt-1.5 leading-snug">
                    {m.label}
                  </div>

                  <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                    {m.detail}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

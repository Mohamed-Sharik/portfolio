import { motion, AnimatePresence } from 'framer-motion'
import { FiPlay, FiPause, FiCheck } from 'react-icons/fi'
import FlowConnector from './FlowConnector'

/**
 * Live System Inspector — interactive card previewing key architectural slices.
 * Users can hover to pause, select tabs, or click individual nodes.
 */
export default function SystemInspector({ architectures, cycle }) {
  const {
    archIndex,
    setArchIndex,
    activeNodeIndex,
    setActiveNodeIndex,
    isPaused,
    setIsPaused,
    togglePause,
    activeArch,
  } = cycle

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="card-surface p-5 sm:p-6 shadow-card hover:shadow-card-hover
                 dark:shadow-card-dark dark:hover:shadow-card-hover-dark
                 transition-shadow duration-300 relative group"
      role="region"
      aria-label="Live system architecture inspector"
      aria-live="polite"
    >
      {/* Card header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100">
            Live System Inspector
          </span>
          <button
            onClick={togglePause}
            title={isPaused ? 'Resume auto-cycle' : 'Pause auto-cycle'}
            aria-label={isPaused ? 'Resume auto-cycle' : 'Pause auto-cycle'}
            className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            {isPaused ? (
              <FiPlay size={11} className="text-amber-500" />
            ) : (
              <FiPause size={11} />
            )}
          </button>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md
                         bg-emerald-50 dark:bg-emerald-950/40
                         text-emerald-700 dark:text-emerald-400
                         border border-emerald-200 dark:border-emerald-800/60
                         font-semibold shadow-2xs">
          {activeArch.badge}
        </span>
      </div>

      {/* Architecture tab selector */}
      <div className="flex gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-surface-850 mb-4 border border-slate-200/80 dark:border-slate-800">
        {architectures.map((arch, idx) => (
          <button
            key={arch.id}
            onClick={() => setArchIndex(idx)}
            aria-pressed={activeArch.id === arch.id}
            className={`flex-1 py-1.5 px-2 rounded-md text-[11px] font-medium font-mono
                        transition-all duration-200 relative
                        ${activeArch.id === arch.id
                          ? 'bg-white dark:bg-surface-900 text-slate-900 dark:text-white shadow-xs font-bold'
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
          >
            <span>{arch.tab}</span>
            {activeArch.id === arch.id && (
              <motion.span
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Architecture node list with SVG flow connectors */}
      <div className="mb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArch.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-0"
          >
            {activeArch.nodes.map((node, i) => {
              const Icon = node.icon
              const isActive = activeNodeIndex === i
              const showConnector = i < activeArch.nodes.length - 1

              return (
                <div key={node.name}>
                  {/* Node row */}
                  <div
                    onClick={() => setActiveNodeIndex(i)}
                    className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer
                                flex items-center justify-between
                                ${isActive
                                  ? 'bg-primary/10 dark:bg-primary/15 border-primary/50 dark:border-primary/60 shadow-sm scale-[1.01]'
                                  : 'bg-slate-50 dark:bg-surface-850/80 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                }`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.name}: ${node.tech}`}
                    aria-current={isActive ? 'true' : undefined}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') setActiveNodeIndex(i)
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300
                                      ${isActive
                                        ? 'bg-primary text-white shadow-xs scale-105'
                                        : 'bg-white dark:bg-surface-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                                      }`}>
                        <Icon size={14} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                          <span>{node.name}</span>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" aria-hidden="true" />
                          )}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {node.tech}
                        </div>
                      </div>
                    </div>

                    {/* Metric badge */}
                    <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border transition-colors whitespace-nowrap
                                    ${isActive
                                      ? 'bg-primary/20 border-primary/40 text-primary dark:text-primary-light'
                                      : 'bg-white dark:bg-surface-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                                    }`}>
                      {node.metric}
                    </span>
                  </div>

                  {/* SVG flow connector between nodes */}
                  {showConnector && <FlowConnector active={isActive} />}
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer note */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
        <FiCheck className="text-emerald-500 mt-0.5 flex-shrink-0" size={14} aria-hidden="true" />
        <p className="leading-relaxed">{activeArch.note}</p>
      </div>
    </div>
  )
}

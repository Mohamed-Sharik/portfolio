import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiTerminal, FiCheck, FiCpu } from 'react-icons/fi'

const BOOT_LOGS = [
  { text: 'INIT: Mohamed Sharik Full-Stack Architecture v2.3', tag: 'BOOT', color: 'text-sky-400' },
  { text: 'CORE: Loading .NET Core 8 Web API & ADO.NET hot-path', tag: 'CLR', color: 'text-indigo-400' },
  { text: 'ATTACH: Connecting 70+ retail POS clusters & telemetry', tag: 'STORE', color: 'text-amber-400' },
  { text: 'QUEUE: Syncing Azure Service Bus async event pipeline', tag: 'CLOUD', color: 'text-cyan-400' },
  { text: 'STATUS: 200 OK — Production environment initialized', tag: 'READY', color: 'text-emerald-400' },
]

export default function DevBootLoader({ onComplete }) {
  const [currentLine, setCurrentLine] = useState(0)
  const [progress, setProgress] = useState(15)
  const [done, setDone] = useState(false)

  useEffect(() => {
    // Fast boot sequence step interval (~220ms per log)
    const logTimer = setInterval(() => {
      setCurrentLine(prev => {
        if (prev < BOOT_LOGS.length - 1) {
          const next = prev + 1
          setProgress(Math.round(((next + 1) / BOOT_LOGS.length) * 100))
          return next
        } else {
          clearInterval(logTimer)
          setProgress(100)
          setTimeout(() => {
            setDone(true)
            setTimeout(onComplete, 400)
          }, 350)
          return prev
        }
      })
    }, 220)

    const handleKeyDown = e => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        setDone(true)
        onComplete()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearInterval(logTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => {
            setDone(true)
            onComplete()
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0a0d14] text-slate-200 select-none cursor-pointer"
        >
          {/* Subtle background matrix glow */}
          <div className="absolute inset-0 bg-radial from-blue-950/20 via-transparent to-transparent pointer-events-none" />

          <div
            onClick={e => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0f1420]/95 backdrop-blur-xl shadow-2xl overflow-hidden relative"
          >
            {/* Terminal Window Chrome */}
            <div className="px-4 py-3 border-b border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-[11px] font-mono text-slate-400 ml-2 flex items-center gap-1.5">
                  <FiTerminal size={12} className="text-primary-light" />
                  <span>sharik@prod-kernel ~ (zsh)</span>
                </span>
              </div>
              <button
                onClick={() => {
                  setDone(true)
                  onComplete()
                }}
                className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider px-2 py-0.5 rounded border border-slate-800 hover:border-slate-700"
              >
                Skip [ESC]
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-4 sm:p-5 font-mono text-xs space-y-2.5 min-h-[180px]">
              {BOOT_LOGS.slice(0, currentLine + 1).map((log, i) => (
                <motion.div
                  key={log.text}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-start gap-2.5 leading-relaxed"
                >
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold border border-current/20 ${log.color} bg-current/5`}>
                    {log.tag}
                  </span>
                  <span className={i === currentLine ? 'text-white font-semibold' : 'text-slate-400'}>
                    {log.text}
                  </span>
                </motion.div>
              ))}

              {currentLine < BOOT_LOGS.length - 1 && (
                <div className="flex items-center gap-2 text-primary-light pt-1">
                  <span className="w-1.5 h-3.5 bg-primary animate-pulse" />
                  <span className="text-slate-500 text-[11px]">compiling modules...</span>
                </div>
              )}
            </div>

            {/* Micro Progress Bar & Telemetry Footer */}
            <div className="px-4 sm:px-5 py-3 border-t border-slate-800/80 bg-slate-950/40 flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                  initial={{ width: '15%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 text-[11px] whitespace-nowrap">
                {progress === 100 ? (
                  <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                    <FiCheck size={13} />
                    <span>READY</span>
                  </span>
                ) : (
                  <span>{progress}%</span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


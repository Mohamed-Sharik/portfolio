import { useEffect, useRef, useState, useCallback } from 'react'

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Glass card that tilts toward the pointer and shows a moving glare. No re-renders: writes CSS vars directly. */
export function TiltCard({ children, className = '', max = 5, as: Tag = 'div', style, ...rest }) {
  const ref = useRef(null)
  const frame = useRef(0)

  const onMove = useCallback(
    (e) => {
      if (e.pointerType === 'touch' || reducedMotion()) return
      const el = ref.current
      if (!el) return
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        el.style.setProperty('--ry', `${(x - 0.5) * 2 * max}deg`)
        el.style.setProperty('--rx', `${(0.5 - y) * 2 * max}deg`)
        el.style.setProperty('--mx', `${x * 100}%`)
        el.style.setProperty('--my', `${y * 100}%`)
        el.dataset.active = 'true'
      })
    },
    [max]
  )
  const onLeave = useCallback(() => {
    cancelAnimationFrame(frame.current)
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.dataset.active = 'false'
  }, [])

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`an-card an-tilt ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Eased 0→1 progress that restarts whenever `key` changes. */
export function useProgress(key, duration = 1100) {
  const [t, setT] = useState(reducedMotion() ? 1 : 0)
  useEffect(() => {
    if (reducedMotion()) return setT(1)
    let raf
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      setT(1 - Math.pow(1 - p, 4)) // easeOutQuart
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setT(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [key, duration])
  return t
}

/** Animated number that tweens from its previous value. */
export function CountUp({ value, format = (n) => Math.round(n).toLocaleString(), duration = 900 }) {
  const [shown, setShown] = useState(reducedMotion() ? value : 0)
  const from = useRef(0)
  useEffect(() => {
    if (reducedMotion()) return setShown(value)
    let raf
    const start = performance.now()
    const a = from.current
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const e = 1 - Math.pow(1 - p, 3)
      setShown(a + (value - a) * e)
      if (p < 1) raf = requestAnimationFrame(tick)
      else from.current = value
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      from.current = value
    }
  }, [value, duration])
  return <>{format(shown)}</>
}

/** Width of an element, kept in sync with ResizeObserver. */
export function useWidth() {
  const ref = useRef(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setW(Math.round(entry.contentRect.width)))
    ro.observe(el)
    setW(Math.round(el.getBoundingClientRect().width))
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}

export function CardHeader({ icon: Icon, title, hint, right }) {
  return (
    <div className="flex items-start justify-between gap-3 mb-5">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className="grid place-items-center w-9 h-9 rounded-xl shrink-0"
          style={{ background: 'color-mix(in srgb, var(--a1) 14%, transparent)', color: 'var(--a1)' }}
        >
          <Icon size={17} />
        </span>
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold leading-tight" style={{ color: 'var(--txt)' }}>
            {title}
          </h2>
          {hint && (
            <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--mut)' }}>
              {hint}
            </p>
          )}
        </div>
      </div>
      {right}
    </div>
  )
}

export const Skel = ({ className = '', style }) => <div className={`an-skel ${className}`} style={style} />

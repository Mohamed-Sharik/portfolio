import { useMemo, useState, useId } from 'react'
import { useWidth, useProgress } from './primitives'

const COLORS = ['var(--a1)', 'var(--a2)', 'var(--a3)', 'var(--a4)', 'var(--a5)', 'var(--a6)']
export const colorAt = (i) => COLORS[i % COLORS.length]

/** Catmull-Rom → cubic Bézier smooth path. */
function smoothPath(pts) {
  if (pts.length < 2) return ''
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`
  }
  return d
}

/* ───────────── Sparkline ───────────── */
export function Sparkline({ values, color = 'var(--a1)', height = 36 }) {
  const id = useId()
  const [ref, w] = useWidth()
  const path = useMemo(() => {
    if (!w || values.length < 2) return null
    const max = Math.max(...values, 1)
    const pts = values.map((v, i) => [(i / (values.length - 1)) * w, height - 3 - (v / max) * (height - 8)])
    const line = smoothPath(pts)
    return { line, area: `${line} L${w},${height} L0,${height} Z` }
  }, [values, w, height])
  return (
    <div ref={ref} style={{ height }} aria-hidden="true">
      {path && (
        <svg width={w} height={height} className="block overflow-visible">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.35" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={path.area} fill={`url(#${id})`} className="an-fade" />
          <path d={path.line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" pathLength="1" className="an-draw" />
        </svg>
      )}
    </div>
  )
}

/* ───────────── Interactive area chart ───────────── */
export function AreaChart({ data, series, height = 300 }) {
  const uid = useId().replace(/:/g, '')
  const [ref, w] = useWidth()
  const [hover, setHover] = useState(null)
  const [hidden, setHidden] = useState({})

  const pad = { l: 36, r: 14, t: 16, b: 28 }
  const active = series.filter((s) => !hidden[s.key])
  const max = Math.max(1, ...data.flatMap((d) => active.map((s) => d[s.key] || 0)))
  const niceMax = max <= 4 ? 4 : Math.ceil(max / 4) * 4
  const iw = Math.max(0, w - pad.l - pad.r)
  const ih = height - pad.t - pad.b
  const x = (i) => pad.l + (data.length < 2 ? iw / 2 : (i / (data.length - 1)) * iw)
  const y = (v) => pad.t + ih - (v / niceMax) * ih

  const paths = useMemo(
    () =>
      series.map((s) => {
        const pts = data.map((d, i) => [x(i), y(d[s.key] || 0)])
        const line = smoothPath(pts)
        return { ...s, pts, line, area: line && `${line} L${pts.at(-1)[0]},${y(0)} L${pts[0][0]},${y(0)} Z` }
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, series, w, niceMax, height]
  )

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - r.left
    const i = Math.round(((px - pad.l) / Math.max(1, iw)) * (data.length - 1))
    setHover(Math.min(data.length - 1, Math.max(0, data.length < 2 ? 0 : i)))
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') setHover((h) => Math.min(data.length - 1, (h ?? -1) + 1))
    if (e.key === 'ArrowLeft') setHover((h) => Math.max(0, (h ?? data.length) - 1))
    if (e.key === 'Escape') setHover(null)
  }

  const ticks = [0, 1, 2, 3, 4].map((i) => (niceMax / 4) * i)
  const step = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(iw / 70))))
  const hd = hover != null ? data[hover] : null
  const tipLeft = hover != null ? Math.min(Math.max(x(hover), 90), w - 90) : 0

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Toggle chart series">
        {series.map((s) => (
          <button
            key={s.key}
            onClick={() => setHidden((h) => ({ ...h, [s.key]: !h[s.key] }))}
            aria-pressed={!hidden[s.key]}
            className="inline-flex items-center gap-2 h-8 px-3 rounded-full text-xs font-medium transition-all"
            style={{
              color: hidden[s.key] ? 'var(--mut)' : 'var(--txt)',
              border: '1px solid var(--card-b)',
              background: hidden[s.key] ? 'transparent' : `color-mix(in srgb, ${s.color} 12%, transparent)`,
              opacity: hidden[s.key] ? 0.6 : 1,
            }}
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
            {s.label}
          </button>
        ))}
      </div>

      <div
        ref={ref}
        className="relative select-none"
        style={{ height }}
        tabIndex={0}
        onKeyDown={onKey}
        role="img"
        aria-label={`Line chart of ${series.map((s) => s.label).join(', ')} over ${data.length} days. Use arrow keys to inspect days.`}
      >
        {w > 0 && (
          <svg width={w} height={height} onPointerMove={onMove} onPointerLeave={() => setHover(null)} className="block touch-pan-y">
            <defs>
              {series.map((s) => (
                <linearGradient key={s.key} id={`${uid}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={s.color} stopOpacity="0.38" />
                  <stop offset="1" stopColor={s.color} stopOpacity="0" />
                </linearGradient>
              ))}
              <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {ticks.map((t) => (
              <g key={t}>
                <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="var(--grid)" strokeDasharray={t === 0 ? '0' : '3 5'} />
                <text x={pad.l - 10} y={y(t) + 4} textAnchor="end" fontSize="10.5" fill="var(--mut)" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {Number.isInteger(t) ? t : t.toFixed(1)}
                </text>
              </g>
            ))}
            {data.map((d, i) =>
              i % step === 0 ? (
                <text key={d.date} x={x(i)} y={height - 8} textAnchor="middle" fontSize="10.5" fill="var(--mut)">
                  {d.label}
                </text>
              ) : null
            )}

            {paths
              .filter((p) => !hidden[p.key])
              .map((p) => (
                <g key={p.key}>
                  <path d={p.area} fill={`url(#${uid}-${p.key})`} className="an-fade" />
                  <path
                    d={p.line}
                    fill="none"
                    stroke={p.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    pathLength="1"
                    className="an-draw"
                    filter={`url(#${uid}-glow)`}
                  />
                </g>
              ))}

            {hover != null && (
              <g pointerEvents="none">
                <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={y(0)} stroke="var(--mut)" strokeOpacity="0.5" strokeDasharray="4 4" />
                {active.map((s) => (
                  <g key={s.key}>
                    <circle cx={x(hover)} cy={y(data[hover][s.key] || 0)} r="9" fill={s.color} opacity="0.2" />
                    <circle cx={x(hover)} cy={y(data[hover][s.key] || 0)} r="4.5" fill="var(--card-solid)" stroke={s.color} strokeWidth="2.5" />
                  </g>
                ))}
              </g>
            )}
          </svg>
        )}

        {hd && (
          <div
            className="absolute pointer-events-none rounded-xl px-3.5 py-2.5 text-xs"
            style={{
              left: tipLeft,
              top: 4,
              transform: 'translateX(-50%)',
              background: 'var(--card-solid)',
              border: '1px solid var(--card-b)',
              boxShadow: '0 12px 30px -8px rgba(0,0,0,.35)',
              minWidth: 150,
            }}
          >
            <p className="an-eyebrow mb-1.5">{hd.full}</p>
            {active.map((s) => (
              <p key={s.key} className="flex items-center justify-between gap-6 py-0.5">
                <span className="flex items-center gap-2" style={{ color: 'var(--txt-2)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                  {s.label}
                </span>
                <b className="an-num" style={{ color: 'var(--txt)' }}>{hd[s.key] || 0}</b>
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ───────────── 3D extruded donut ───────────── */
export function Donut3D({ items, size = 230, depth = 14 }) {
  const [hi, setHi] = useState(null)
  const [tilt, setTilt] = useState({ rx: 58, rz: -12 })
  const t = useProgress(items.length + '-' + items.map((i) => i.value).join(','))
  const total = items.reduce((a, b) => a + b.value, 0) || 1
  const r = size / 2 - 22
  const C = 2 * Math.PI * r
  let acc = 0
  const segs = items.map((it, i) => {
    const frac = it.value / total
    const seg = { ...it, i, frac, off: acc }
    acc += frac
    return seg
  })

  const onMove = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - b.left) / b.width - 0.5
    const ny = (e.clientY - b.top) / b.height - 0.5
    setTilt({ rx: 58 - ny * 22, rz: -12 + nx * 40 })
  }

  const ring = (layer, shade) => (
    <g style={{ transform: `translateY(${layer}px)`, filter: shade ? `brightness(${shade})` : undefined }}>
      {segs.map((s) => {
        const len = Math.max(0, s.frac * C * t - 2)
        return (
          <circle
            key={s.i}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={colorAt(s.i)}
            strokeWidth="34"
            strokeDasharray={`${len} ${C}`}
            strokeDashoffset={-s.off * C * t}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: 'opacity .2s', opacity: hi == null || hi === s.i ? 1 : 0.35 }}
          />
        )
      })}
    </g>
  )

  return (
    <div className="flex flex-col items-center">
      <div
        className="an-stage relative"
        style={{ width: size, height: size * 0.72 + depth }}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ rx: 58, rz: -12 })}
        role="img"
        aria-label={`Donut chart: ${items.map((i) => `${i.label} ${Math.round((i.value / total) * 100)}%`).join(', ')}`}
      >
        <div
          className="an-disc absolute inset-0"
          style={{ '--drx': `${tilt.rx}deg`, '--drz': `${tilt.rz}deg`, top: -size * 0.06 }}
        >
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
            {/* soft ground shadow */}
            <ellipse cx={size / 2} cy={size / 2 + depth + 10} rx={r + 8} ry={r + 8} fill="#000" opacity="0.18" style={{ filter: 'blur(10px)' }} />
            {/* extrusion layers (dark → light) */}
            {Array.from({ length: depth }, (_, k) => depth - k).map((d) => (
              <g key={d}>{ring(d, 0.55)}</g>
            ))}
            {ring(0)}
            {/* hit-targets */}
            {segs.map((s) => (
              <circle
                key={'h' + s.i}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke="transparent"
                strokeWidth="38"
                strokeDasharray={`${s.frac * C} ${C}`}
                strokeDashoffset={-s.off * C}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                onPointerEnter={() => setHi(s.i)}
                onPointerLeave={() => setHi(null)}
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="text-center -mt-1 mb-4 min-h-[44px]" aria-live="polite">
        <p className="an-num text-3xl font-bold" style={{ color: 'var(--txt)' }}>
          {hi != null ? `${Math.round(segs[hi].frac * 100)}%` : total.toLocaleString()}
        </p>
        <p className="an-eyebrow">{hi != null ? segs[hi].label : 'sessions'}</p>
      </div>

      <ul className="w-full grid gap-1.5">
        {segs.map((s) => (
          <li
            key={s.i}
            onPointerEnter={() => setHi(s.i)}
            onPointerLeave={() => setHi(null)}
            className="flex items-center justify-between text-[13px] px-3 py-2 rounded-xl transition-colors"
            style={{ background: hi === s.i ? 'color-mix(in srgb, var(--a1) 10%, transparent)' : 'transparent' }}
          >
            <span className="flex items-center gap-2.5" style={{ color: 'var(--txt-2)' }}>
              <span className="w-2.5 h-2.5 rounded-[4px]" style={{ background: colorAt(s.i) }} />
              {s.label}
            </span>
            <span className="an-num font-semibold" style={{ color: 'var(--txt)' }}>
              {s.value} <span className="font-normal text-xs" style={{ color: 'var(--mut)' }}>· {Math.round(s.frac * 100)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ───────────── Isometric 3D bars ───────────── */
export function IsoBars({ items, height = 260 }) {
  const [hi, setHi] = useState(null)
  const [ref, w] = useWidth()
  const t = useProgress(items.map((i) => i.value).join(','), 1200)
  const n = Math.max(items.length, 1)
  const max = Math.max(...items.map((i) => i.value), 1)

  // iso projection
  const cos = Math.cos(Math.PI / 6)
  const sin = 0.5
  const cell = Math.min(46, (w - 60) / (n * cos + 1.2)) || 30
  const size = cell * 0.82
  const maxH = height - 40 - cell * 1.4
  const ox = 30
  const oy = height - 30 - cell * sin * n

  const proj = (gx, gy, z) => [ox + (gx + gy) * cos * cell, oy + (gx - gy) * sin * cell - z]
  const poly = (pts) => pts.map((p) => p.join(',')).join(' ')

  return (
    <div ref={ref} style={{ height }} role="img" aria-label={`Isometric bar chart: ${items.map((i) => `${i.label} ${i.value}`).join(', ')}`}>
      {w > 0 && (
        <svg width={w} height={height} className="block overflow-visible">
          <defs>
            {items.map((_, i) => (
              <linearGradient key={i} id={`iso-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={colorAt(i)} />
                <stop offset="1" stopColor={colorAt(i)} stopOpacity="0.65" />
              </linearGradient>
            ))}
          </defs>
          {/* floor grid */}
          <g opacity="0.9">
            {Array.from({ length: n + 1 }, (_, k) => (
              <g key={k}>
                <polyline points={poly([proj(k, 0, 0), proj(k, 1, 0)])} stroke="var(--grid)" fill="none" />
              </g>
            ))}
            <polyline points={poly([proj(0, 0, 0), proj(n, 0, 0)])} stroke="var(--grid)" fill="none" />
            <polyline points={poly([proj(0, 1, 0), proj(n, 1, 0)])} stroke="var(--grid)" fill="none" />
          </g>

          {[...items.keys()].map((i) => {
            const it = items[i]
            const h = Math.max(6, (it.value / max) * maxH * t)
            const gx = i
            const a = (cell - size) / 2 / cell
            const x0 = gx + a, x1 = gx + 1 - a, y0 = a, y1 = 1 - a
            const top = [proj(x0, y0, h), proj(x1, y0, h), proj(x1, y1, h), proj(x0, y1, h)]
            const left = [proj(x0, y0, h), proj(x1, y0, h), proj(x1, y0, 0), proj(x0, y0, 0)]
            const right = [proj(x1, y0, h), proj(x1, y1, h), proj(x1, y1, 0), proj(x1, y0, 0)]
            const dim = hi != null && hi !== i
            const lift = hi === i ? -6 : 0
            return (
              <g
                key={i}
                onPointerEnter={() => setHi(i)}
                onPointerLeave={() => setHi(null)}
                style={{ transform: `translateY(${lift}px)`, transition: 'transform .25s cubic-bezier(.16,1,.3,1), opacity .2s', opacity: dim ? 0.4 : 1, cursor: 'pointer' }}
              >
                <polygon points={poly(left)} fill={colorAt(i)} style={{ filter: 'brightness(var(--face-left))' }} />
                <polygon points={poly(right)} fill={colorAt(i)} style={{ filter: 'brightness(var(--face-right))' }} />
                <polygon points={poly(top)} fill={colorAt(i)} />
                <polygon points={poly(top)} fill="#fff" opacity="0.22" />
                <text
                  x={top[0][0] + (top[1][0] - top[0][0]) / 2}
                  y={top[0][1] - 10}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--txt)"
                  style={{ fontFamily: 'Syne, sans-serif', opacity: t > 0.6 ? 1 : 0, transition: 'opacity .3s' }}
                >
                  {it.value}
                </text>
                <text x={left[3][0] + (left[2][0] - left[3][0]) / 2 + cell * 0.1} y={left[3][1] + 16} textAnchor="middle" fontSize="10.5" fill={hi === i ? 'var(--txt)' : 'var(--mut)'}>
                  {it.short}
                </text>
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}

/* ───────────── Ring gauge ───────────── */
export function Ring({ value, color = 'var(--a1)', size = 56, stroke = 6 }) {
  const t = useProgress(value, 1000)
  const r = (size - stroke) / 2
  const C = 2 * Math.PI * r
  return (
    <svg width={size} height={size} aria-hidden="true" className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--grid)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${Math.min(1, value) * C * t} ${C}`}
      />
    </svg>
  )
}

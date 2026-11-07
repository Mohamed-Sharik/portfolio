import { useState, useEffect } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    const themeColor = dark ? '#0C0E12' : '#F8F9FB'
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach(el => {
      el.setAttribute('content', themeColor)
    })
  }, [dark])

  // View Transition API toggle with circular clip-path expansion
  const toggle = e => {
    const newDark = !dark

    // Fallback if View Transitions API is not supported
    if (!document.startViewTransition) {
      setDark(newDark)
      return
    }

    // Capture click coordinates for circular radial reveal
    const x = e?.clientX ?? window.innerWidth / 2
    const y = e?.clientY ?? 0
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const transition = document.startViewTransition(() => {
      setDark(newDark)
    })

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ]
      document.documentElement.animate(
        {
          clipPath: newDark ? clipPath : [...clipPath].reverse(),
        },
        {
          duration: 400,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          pseudoElement: newDark
            ? '::view-transition-new(root)'
            : '::view-transition-old(root)',
        }
      )
    })
  }

  return { dark, toggle }
}

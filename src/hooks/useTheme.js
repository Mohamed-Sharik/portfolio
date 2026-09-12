import { useState, useEffect } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    const themeColor = dark ? '#030712' : '#ffffff'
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

  return { dark, toggle: () => setDark(d => !d) }
}

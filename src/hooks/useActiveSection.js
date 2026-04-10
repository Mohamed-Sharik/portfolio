import { useState, useEffect, useRef } from 'react'

export function useActiveSection(sections) {
  const [active, setActive] = useState('')
  const sectionsRef = useRef(sections)

  useEffect(() => {
    const ids = sectionsRef.current
    const observers = ids.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      )
      observer.observe(el)
      return observer
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  return active
}

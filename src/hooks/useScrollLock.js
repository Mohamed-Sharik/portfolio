import { useEffect } from 'react'

/**
 * Locks background scroll while a modal/overlay is mounted, then restores the
 * exact scroll position on unmount. Uses the position:fixed technique so it
 * works reliably across browsers (including iOS Safari), unlike body overflow alone.
 */
export function useScrollLock() {
  useEffect(() => {
    const { body } = document
    const scrollY = window.scrollY
    // Width of the scrollbar that's about to disappear — compensate so the
    // page content doesn't shift sideways when we lock it.
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const prev = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    }

    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.position = prev.position
      body.style.top = prev.top
      body.style.left = prev.left
      body.style.right = prev.right
      body.style.width = prev.width
      body.style.overflow = prev.overflow
      body.style.paddingRight = prev.paddingRight
      // Restore instantly — bypass the global `scroll-behavior: smooth` so the
      // page snaps back to its position instead of visibly animating.
      const html = document.documentElement
      const prevScrollBehavior = html.style.scrollBehavior
      html.style.scrollBehavior = 'auto'
      window.scrollTo(0, scrollY)
      html.style.scrollBehavior = prevScrollBehavior
    }
  }, [])
}

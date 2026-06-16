import { useEffect, useRef } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

/**
 * Accessibility helper for modals/dialogs. Returns a ref to attach to the
 * dialog container. While mounted it:
 *   - moves focus into the dialog (first focusable element),
 *   - traps Tab / Shift+Tab inside the dialog,
 *   - closes on Escape,
 *   - restores focus to the previously focused element on unmount.
 *
 * @param {() => void} onClose - called when Escape is pressed
 */
export function useFocusTrap(onClose) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const previouslyFocused = document.activeElement

    // Move focus into the dialog on open.
    const focusables = node.querySelectorAll(FOCUSABLE)
    ;(focusables[0] || node).focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab') return

      const items = node.querySelectorAll(FOCUSABLE)
      if (items.length === 0) {
        e.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    node.addEventListener('keydown', onKeyDown)
    return () => {
      node.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose])

  return ref
}

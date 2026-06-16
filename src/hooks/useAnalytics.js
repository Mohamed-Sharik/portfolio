import { useEffect } from 'react'
import ReactGA from 'react-ga4'

/**
 * Tracks how long a user spends in each visible section.
 * Fires a GA4 custom event: category="Section Engagement", action="Time Spent"
 * label = section id, value = seconds spent.
 */
function useSectionEngagement() {
  useEffect(() => {
    const sectionIds = [
      'hero',
      'projects',
      'experience',
      'skills',
      'education',
      'about',
      'testimonials',
      'contact',
    ]

    // Track when each section became visible
    const entryTimes = {}

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id
          if (entry.isIntersecting) {
            // Section entered viewport
            entryTimes[id] = Date.now()
          } else if (entryTimes[id]) {
            // Section left viewport — calculate time spent
            const seconds = Math.round((Date.now() - entryTimes[id]) / 1000)
            if (seconds > 0) {
              ReactGA.event({
                category: 'Section Engagement',
                action: 'Time Spent',
                label: id,
                value: seconds,
              })
            }
            delete entryTimes[id]
          }
        })
      },
      // Fire when at least 40% of the section is visible
      { threshold: 0.4 }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    // Flush time for any sections still in view. `reset` keeps tracking going
    // (used when the tab is merely hidden); without it the entry is cleared
    // (used on terminal page hide).
    const flush = (reset) => {
      Object.entries(entryTimes).forEach(([id, start]) => {
        const seconds = Math.round((Date.now() - start) / 1000)
        if (seconds > 0) {
          ReactGA.event({
            category: 'Section Engagement',
            action: 'Time Spent',
            label: id,
            value: seconds,
          })
        }
        if (reset) entryTimes[id] = Date.now()
        else delete entryTimes[id]
      })
    }

    // `visibilitychange` + `pagehide` fire reliably on mobile/bfcache, unlike
    // `beforeunload`, which browsers often skip on phones.
    const onVisibility = () => { if (document.visibilityState === 'hidden') flush(true) }
    const onPageHide = () => flush(false)

    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', onPageHide)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', onPageHide)
    }
  }, [])
}

/**
 * Tracks resume download clicks.
 * Call this in an onClick handler on the resume download button.
 */
export function trackResumeDownload() {
  ReactGA.event({
    category: 'CTA',
    action: 'Resume Download',
    label: 'Hero Section',
  })
}

/**
 * Tracks contact form submissions.
 * Call this after a successful EmailJS send.
 */
export function trackContactFormSubmit() {
  ReactGA.event({
    category: 'CTA',
    action: 'Contact Form Submitted',
    label: 'Contact Section',
  })
}

/**
 * Tracks outbound link clicks (LinkedIn, WhatsApp, GitHub, etc.)
 * @param {string} label - human-readable label e.g. "LinkedIn", "WhatsApp"
 */
export function trackOutboundLink(label) {
  ReactGA.event({
    category: 'Outbound Link',
    action: 'Click',
    label,
  })
}

/**
 * Main analytics hook — drop this into App.jsx.
 * Initializes GA4 and starts section engagement tracking.
 */
export default function useAnalytics() {
  // Initialize GA4 once on mount
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
    if (measurementId && measurementId !== 'G-XXXXXXXXXX') {
      ReactGA.initialize(measurementId)
    } else {
      console.warn('[Analytics] VITE_GA_MEASUREMENT_ID not set — GA is disabled.')
    }
  }, [])

  // Start tracking section time
  useSectionEngagement()
}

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
      'credentials',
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

    // Flush time for any sections still in view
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
 * Sends the official GA4 standard 'file_download' event schema
 * 
 * @param {string} source - e.g. 'Hero Section', 'Navbar', 'Footer'
 */
export function trackResumeDownload(source = 'Hero Section') {
  try {
    // Official GA4 Standard Recommended Event
    ReactGA.event('file_download', {
      file_name: 'Mohamed_Sharik_Resume.pdf',
      file_extension: 'pdf',
      link_url: '/resume.pdf',
      link_text: 'Resume',
      download_source: source,
    })
  } catch (err) {
    console.debug('[Analytics] trackResumeDownload failed', err)
  }
}

/**
 * Tracks contact form submissions.
 * Sends the official GA4 standard 'generate_lead' event schema.
 */
export function trackContactFormSubmit() {
  try {
    // Official GA4 Standard Recommended Event
    ReactGA.event('generate_lead', {
      currency: 'USD',
      value: 1,
      lead_source: 'Contact Form',
      method: 'EmailJS',
    })
  } catch (err) {
    console.debug('[Analytics] trackContactFormSubmit failed', err)
  }
}

/**
 * Tracks when a user first begins interacting with a form (drop-off funnel calculation).
 * Sends the official GA4 standard 'form_start' event schema.
 * @param {string} formName
 */
let formStartTracked = false

export function resetFormStart() {
  formStartTracked = false
}

export function trackFormStart(formName = 'Contact Form') {
  if (formStartTracked) return
  formStartTracked = true
  try {
    // Official GA4 Standard Recommended Event
    ReactGA.event('form_start', {
      form_name: formName,
      form_id: 'contact-form',
      form_destination: 'EmailJS',
    })
  } catch (err) {
    console.debug('[Analytics] trackFormStart failed', err)
  }
}

/**
 * Tracks project case study inspection.
 * Sends the official GA4 standard 'select_content' event schema.
 * @param {string} projectTitle
 * @param {string} category
 */
export function trackProjectView(projectTitle, category) {
  try {
    // Official GA4 Standard Recommended Event
    ReactGA.event('select_content', {
      content_type: 'project',
      item_id: projectTitle,
      item_name: projectTitle,
      item_category: category,
    })
  } catch (err) {
    console.debug('[Analytics] trackProjectView failed', err)
  }
}

/**
 * Tracks external project links (Live Site, Admin Portal, GitHub).
 * Sends the official GA4 standard 'click' event schema.
 * @param {string} projectTitle
 * @param {string} linkType - 'Live Site' | 'Admin Portal' | 'Source Code'
 * @param {string} url
 */
export function trackProjectLink(projectTitle, linkType, url) {
  try {
    // Official GA4 Standard Recommended Event
    ReactGA.event('click', {
      outbound: true,
      link_url: url,
      link_text: linkType,
      project_name: projectTitle,
      destination_type: linkType,
    })
  } catch (err) {
    console.debug('[Analytics] trackProjectLink failed', err)
  }
}

/**
 * Tracks general outbound link clicks (LinkedIn, WhatsApp, GitHub, Email, Phone).
 * Sends the official GA4 standard 'click' event schema.
 * @param {string} label - human-readable label e.g. "LinkedIn", "WhatsApp", "Email"
 * @param {string} [destination] - optional URL or target
 */
export function trackOutboundLink(label, destination = '') {
  try {
    // Official GA4 Standard Recommended Event
    ReactGA.event('click', {
      outbound: true,
      link_id: label,
      link_url: destination || label,
    })
  } catch (err) {
    console.debug('[Analytics] trackOutboundLink failed', err)
  }
}

/**
 * Tracks theme toggle preferences (dark vs light mode).
 * @param {'dark' | 'light'} theme
 */
export function trackThemeChange(theme) {
  try {
    ReactGA.event('theme_toggle', {
      theme_mode: theme,
    })
  } catch (err) {
    console.debug('[Analytics] trackThemeChange failed', err)
  }
}

/**
 * Tracks in-page navigation clicks (from Navbar or quick links).
 * @param {string} sectionId
 */
export function trackNavClick(sectionId) {
  try {
    ReactGA.event('navigation_click', {
      destination_section: sectionId,
    })
  } catch (err) {
    console.debug('[Analytics] trackNavClick failed', err)
  }
}

/**
 * Main analytics hook — drop this into App.jsx.
 * Initializes GA4, registers initial SPA pageview, and starts section engagement tracking.
 */
export default function useAnalytics() {
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
    if (measurementId && measurementId !== 'G-XXXXXXXXXX') {
      ReactGA.initialize(measurementId)
      ReactGA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search })
    } else {
      console.warn('[Analytics] VITE_GA_MEASUREMENT_ID not set — GA is disabled.')
    }
  }, [])

  // Start tracking section time
  useSectionEngagement()
}

import { describe, it, expect } from 'vitest'
import { siteConfig } from '../data/config'

// ─── siteConfig data integrity ────────────────────────────────────────────────
// If a recruiter clones the repo and the config is missing critical fields,
// the site silently breaks. These tests catch that before deploy.

describe('siteConfig', () => {

  it('has a non-empty name', () => {
    expect(typeof siteConfig.name).toBe('string')
    expect(siteConfig.name.trim().length).toBeGreaterThan(0)
  })

  it('has a non-empty title', () => {
    expect(typeof siteConfig.title).toBe('string')
    expect(siteConfig.title.trim().length).toBeGreaterThan(0)
  })

  it('has a valid contact email', () => {
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    expect(EMAIL_RE.test(siteConfig.contact.email)).toBe(true)
  })

  it('has a resumeUrl that looks like a file path', () => {
    expect(siteConfig.contact.resumeUrl).toMatch(/\.pdf$/)
  })

  it('all social URLs start with https:// (or mailto: for email)', () => {
    const { linkedin, github, whatsapp } = siteConfig.socials
    expect(linkedin.url).toMatch(/^https:\/\//)
    expect(github.url).toMatch(/^https:\/\//)
    expect(whatsapp.url).toMatch(/^https:\/\//)
    // Email social uses mailto:
    expect(siteConfig.socials.email.url).toMatch(/^mailto:/)
  })

  it('portfolio repo URL is set and points to GitHub', () => {
    expect(siteConfig.socials.github.portfolioRepo).toMatch(/^https:\/\/github\.com\//)
  })

  it('metrics array has at least one entry with required fields', () => {
    expect(Array.isArray(siteConfig.metrics)).toBe(true)
    expect(siteConfig.metrics.length).toBeGreaterThan(0)
    siteConfig.metrics.forEach(m => {
      expect(m).toHaveProperty('label')
      expect(m).toHaveProperty('value')
    })
  })

  it('status.available is a boolean', () => {
    expect(typeof siteConfig.status.available).toBe('boolean')
  })
})

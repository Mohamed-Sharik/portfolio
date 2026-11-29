import { describe, it, expect } from 'vitest'
import { filterMatches } from '../utils/projectFilters'

// ─── filterMatches() — Projects section filter predicate ─────────────────────
// Tests confirm filter categories work correctly and don't silently exclude
// or include projects they shouldn't.

// Minimal project shape — only the fields filterMatches() actually reads
const pos       = { title: 'Enterprise Retail & F&B POS Infrastructure', category: 'Distributed Operations Software' }
const darrulQuran = { title: 'Darul Quran MPM — Institutional Web Platform', category: 'Full-Stack Freelance Platform' }
const hrms      = { title: 'Autonomous HRMS WhatsApp Onboarding Middleware', category: 'Middleware & Integration Architecture' }
const ecommerce = { title: 'Omnichannel E-Commerce Platform', category: 'Full-Stack Web Application' }
const bgService = { title: 'Resilient 24/7 Background Automation Service', category: 'Windows Service / Distributed Worker' }

describe('filterMatches()', () => {

  // ── All Systems ─────────────────────────────────────────────────────────────

  it('"All Systems" matches every project', () => {
    const all = [pos, darrulQuran, hrms, ecommerce, bgService]
    all.forEach(p => expect(filterMatches('All Systems', p)).toBe(true))
  })

  // ── POS & Retail ────────────────────────────────────────────────────────────

  it('"POS & Retail" matches the POS project by category', () => {
    expect(filterMatches('POS & Retail', pos)).toBe(true)
  })

  it('"POS & Retail" does NOT match middleware or freelance projects', () => {
    expect(filterMatches('POS & Retail', hrms)).toBe(false)
    expect(filterMatches('POS & Retail', darrulQuran)).toBe(false)
  })

  // ── Cloud & Middleware ──────────────────────────────────────────────────────

  it('"Cloud & Middleware" matches the HRMS middleware project', () => {
    expect(filterMatches('Cloud & Middleware', hrms)).toBe(true)
  })

  it('"Cloud & Middleware" matches a Windows Service project', () => {
    expect(filterMatches('Cloud & Middleware', bgService)).toBe(true)
  })

  it('"Cloud & Middleware" does NOT match the freelance web project', () => {
    expect(filterMatches('Cloud & Middleware', darrulQuran)).toBe(false)
  })

  // ── Full-Stack Web ──────────────────────────────────────────────────────────

  it('"Full-Stack Web" matches the Darul Quran freelance project', () => {
    expect(filterMatches('Full-Stack Web', darrulQuran)).toBe(true)
  })

  it('"Full-Stack Web" matches the Full-Stack e-commerce project', () => {
    expect(filterMatches('Full-Stack Web', ecommerce)).toBe(true)
  })

  it('"Full-Stack Web" does NOT match the POS project', () => {
    expect(filterMatches('Full-Stack Web', pos)).toBe(false)
  })

  // ── Unknown filter — safe fallback ──────────────────────────────────────────

  it('returns true (show all) for an unrecognised filter string', () => {
    expect(filterMatches('Something Unknown', pos)).toBe(true)
  })
})

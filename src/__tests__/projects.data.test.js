import { describe, it, expect } from 'vitest'
import { projects } from '../data/projects'

// ─── projects data schema integrity ──────────────────────────────────────────
// These tests act as a contract: if someone edits projects.js and accidentally
// removes a required field, the test suite catches it before it ships.
// No mocking needed — this is pure data validation.

const REQUIRED_FIELDS = ['id', 'title', 'category', 'badge', 'overview', 'highlights', 'tech', 'accessStatus']

describe('projects data', () => {

  it('has at least one project defined', () => {
    expect(projects.length).toBeGreaterThan(0)
  })

  it('every project has all required fields', () => {
    projects.forEach(project => {
      REQUIRED_FIELDS.forEach(field => {
        expect(project, `Project "${project.id ?? 'unknown'}" is missing field: ${field}`)
          .toHaveProperty(field)
      })
    })
  })

  it('every project id is a non-empty string', () => {
    projects.forEach(p => {
      expect(typeof p.id).toBe('string')
      expect(p.id.trim().length).toBeGreaterThan(0)
    })
  })

  it('every project has at least one tech tag', () => {
    projects.forEach(p => {
      expect(Array.isArray(p.tech)).toBe(true)
      expect(p.tech.length, `Project "${p.id}" has no tech tags`).toBeGreaterThan(0)
    })
  })

  it('every project has at least one highlight', () => {
    projects.forEach(p => {
      expect(Array.isArray(p.highlights)).toBe(true)
      expect(p.highlights.length, `Project "${p.id}" has no highlights`).toBeGreaterThan(0)
    })
  })

  it('project ids are unique (no duplicates)', () => {
    const ids = projects.map(p => p.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('spotlight is a boolean on every project', () => {
    projects.forEach(p => {
      expect(typeof p.spotlight, `Project "${p.id}" spotlight is not boolean`).toBe('boolean')
    })
  })

  it('liveUrl, githubUrl, clientUrl — if present, start with https://', () => {
    const urlFields = ['liveUrl', 'githubUrl', 'clientUrl', 'posUrl']
    projects.forEach(p => {
      urlFields.forEach(field => {
        if (p[field]) {
          expect(p[field], `Project "${p.id}" field "${field}" must start with https://`)
            .toMatch(/^https:\/\//)
        }
      })
    })
  })

  it('the POS project has the client verification link', () => {
    const pos = projects.find(p => p.id === 'retail-pos')
    expect(pos).toBeDefined()
    expect(pos.clientUrl).toBe('https://chaikings.com')
    expect(pos.posUrl).toBe('https://pos.chaikings.com')
  })

  it('the Darul Quran project has a public GitHub repo', () => {
    const dq = projects.find(p => p.id === 'darul-quran')
    expect(dq).toBeDefined()
    expect(dq.githubUrl).toMatch(/^https:\/\/github\.com\//)
    expect(dq.liveUrl).toMatch(/^https:\/\//)
  })
})

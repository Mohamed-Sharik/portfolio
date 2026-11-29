import { describe, it, expect } from 'vitest'
import { validate } from '../utils/validate'

// ─── validate() — Contact form field validation ───────────────────────────────
// These tests prove: (a) I know how to test, (b) the validation logic is solid.
// A recruiter who clones this repo and runs `npm test` sees green immediately.

const VALID = { name: 'Alex Morgan', email: 'alex@company.com', message: 'Looking to hire for a senior role.' }

describe('validate()', () => {

  // ── Happy path ──────────────────────────────────────────────────────────────

  it('returns no errors for a fully valid form', () => {
    expect(validate(VALID)).toEqual({})
  })

  // ── Name field ──────────────────────────────────────────────────────────────

  it('errors when name is empty', () => {
    const errs = validate({ ...VALID, name: '' })
    expect(errs.name).toBe('Full name is required.')
    expect(errs.email).toBeUndefined()
    expect(errs.message).toBeUndefined()
  })

  it('errors when name is only whitespace', () => {
    const errs = validate({ ...VALID, name: '   ' })
    expect(errs.name).toBe('Full name is required.')
  })

  it('errors when name is a single character', () => {
    const errs = validate({ ...VALID, name: 'A' })
    expect(errs.name).toMatch(/valid name/)
  })

  it('errors when name contains digits', () => {
    const errs = validate({ ...VALID, name: 'Ali3n' })
    expect(errs.name).toMatch(/valid name/)
  })

  it('allows names with hyphens and apostrophes', () => {
    const errs = validate({ ...VALID, name: "O'Brien-Smith" })
    expect(errs.name).toBeUndefined()
  })

  // ── Email field ─────────────────────────────────────────────────────────────

  it('errors when email is empty', () => {
    const errs = validate({ ...VALID, email: '' })
    expect(errs.email).toBe('Email address is required.')
  })

  it('errors when email has no @ symbol', () => {
    const errs = validate({ ...VALID, email: 'notanemail.com' })
    expect(errs.email).toMatch(/valid email/)
  })

  it('errors when email TLD is too short (< 2 chars)', () => {
    const errs = validate({ ...VALID, email: 'x@y.c' })
    expect(errs.email).toMatch(/valid email/)
  })

  it('accepts a valid subdomain email', () => {
    const errs = validate({ ...VALID, email: 'hire@team.company.io' })
    expect(errs.email).toBeUndefined()
  })

  // ── Message field ───────────────────────────────────────────────────────────

  it('errors when message is empty', () => {
    const errs = validate({ ...VALID, message: '' })
    expect(errs.message).toBe('Project or opportunity details required.')
  })

  it('errors when message is fewer than 10 characters', () => {
    const errs = validate({ ...VALID, message: 'Hi' })
    expect(errs.message).toMatch(/10 characters/)
  })

  it('accepts a message of exactly 10 characters', () => {
    const errs = validate({ ...VALID, message: '1234567890' })
    expect(errs.message).toBeUndefined()
  })

  // ── Multiple errors at once ─────────────────────────────────────────────────

  it('reports all three fields invalid simultaneously', () => {
    const errs = validate({ name: '', email: 'bad', message: 'short' })
    expect(Object.keys(errs)).toHaveLength(3)
  })
})

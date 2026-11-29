import { describe, it, expect } from 'vitest'
import { ARCHITECTURES, HERO_QUOTE } from '../data/architectures'

describe('ARCHITECTURES data schema', () => {
  it('has at least one architecture architecture pipeline configured', () => {
    expect(ARCHITECTURES.length).toBeGreaterThan(0)
  })

  it('each architecture has id, tab, badge, nodes, and note', () => {
    ARCHITECTURES.forEach(arch => {
      expect(arch).toHaveProperty('id')
      expect(arch).toHaveProperty('tab')
      expect(arch).toHaveProperty('badge')
      expect(arch).toHaveProperty('note')
      expect(Array.isArray(arch.nodes)).toBe(true)
      expect(arch.nodes.length).toBeGreaterThan(0)
    })
  })

  it('each node has name, tech, icon, and metric', () => {
    ARCHITECTURES.forEach(arch => {
      arch.nodes.forEach(node => {
        expect(typeof node.name).toBe('string')
        expect(typeof node.tech).toBe('string')
        expect(typeof node.metric).toBe('string')
        expect(node.icon).toBeDefined()
      })
    })
  })

  it('HERO_QUOTE has valid text, name, and initials', () => {
    expect(HERO_QUOTE.text.length).toBeGreaterThan(0)
    expect(HERO_QUOTE.name.length).toBeGreaterThan(0)
    expect(HERO_QUOTE.initials.length).toBeGreaterThan(0)
  })
})

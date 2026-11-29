import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // Run in Node — our tests are pure functions + data, no DOM needed
    environment: 'node',

    // Glob for test files
    include: ['src/__tests__/**/*.test.{js,jsx}'],

    // Coverage via v8 (built into Node, zero extra binary)
    coverage: {
      provider: 'v8',
      include: ['src/utils/**', 'src/data/**'],
      reporter: ['text', 'lcov'],
    },
  },
})

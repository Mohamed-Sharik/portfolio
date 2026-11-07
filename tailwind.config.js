/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // ─── COLOUR SYSTEM ───────────────────────────────────────────────────────
      colors: {
        // Primary accent — Blue-600/500 (enterprise systems feel, not startup indigo)
        // Usage: CTAs, active states, links, focus rings, highlighted tags
        primary: {
          DEFAULT: '#2563EB', // Blue-600  (light mode CTA bg, dark mode text)
          light:   '#3B82F6', // Blue-500  (dark mode CTA bg, light mode hover)
          dark:    '#1D4ED8', // Blue-700  (pressed / hover on light)
          subtle:  'rgba(37, 99, 235, 0.10)', // tag bg, badge bg
        },

        // Page surfaces — neutral cool-grey, not pure white/black
        // Usage: bg-surface-{n} for every layer; never use raw hex in JSX
        surface: {
          50:  '#F8F9FB', // page bg (light)
          100: '#F1F3F7', // elevated bg: inputs, code blocks (light)
          200: '#E2E6ED', // border (light)
          800: '#252B3A', // border (dark)
          850: '#1C2030', // elevated bg: inputs, code blocks (dark)
          900: '#141720', // card / navbar bg (dark)
          950: '#0C0E12', // page bg (dark)
        },

        // Success / live-status green — keep emerald; it's well-established
        // Usage: availability badge, check icons, "Live in Prod" labels
        production: {
          DEFAULT: '#10B981', // Emerald-500
          subtle:  'rgba(16, 185, 129, 0.10)',
        },

        // Accent variants for metrics bar gradients (keep existing names)
        // These are only used in siteConfig.metrics[].accent (gradient classes)
        // No changes needed — Tailwind safelist handles these via JIT.
      },

      // ─── TYPOGRAPHY ──────────────────────────────────────────────────────────
      // font-display → Syne (headings, H1–H3, section titles, logo)
      // font-sans    → Inter (body copy, descriptions, button labels)
      // font-mono    → JetBrains Mono (tags, timestamps, code, labels)
      //
      // Load order in index.html: Syne 600/700/800 + Inter 400/500/600 + JBMono 400/500
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        sans:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },

      // ─── TYPE SCALE ──────────────────────────────────────────────────────────
      // All values in rem; base = 16px
      // Usage guide:
      //   text-display-xl  → H1 hero name     (3.75rem / 60px desktop)
      //   text-display-lg  → H1 mobile         (2.5rem  / 40px)
      //   text-display-md  → H2 section title  (2.25rem / 36px desktop)
      //   text-display-sm  → H3 card title     (1.375rem / 22px)
      //   Body: use Tailwind's built-in text-base (1rem) / text-sm (0.875rem)
      //   Mono labels: text-xs (0.75rem) / text-[11px]
      fontSize: {
        'display-xl': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '800' }],
        'display-lg': ['2.5rem',  { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '800' }],
        'display-md': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-sm': ['1.375rem',{ lineHeight: '1.3',  letterSpacing: '-0.01em', fontWeight: '600' }],
      },

      // ─── SPACING GRID ────────────────────────────────────────────────────────
      // Base unit: 4px. All values are multiples of 4.
      // Tailwind's default scale already covers 4px increments (p-1 = 4px).
      // These additions fill gaps used in this project:
      spacing: {
        '4.5': '1.125rem',  // 18px — used in tight card rows
        '5.5': '1.375rem',  // 22px — between icon and label
        '7.5': '1.875rem',  // 30px — avatar ring gap
        '13':  '3.25rem',   // 52px — section title accent line width
        '18':  '4.5rem',    // 72px — navbar height
        '22':  '5.5rem',    // 88px — section scroll-padding-top fallback
        '128': '32rem',     // 512px — OG image / hero image max-width
        '750': '1px',       // border hairline alias (slate-750 border in dark)
      },

      // ─── BORDER RADIUS ───────────────────────────────────────────────────────
      borderRadius: {
        'xl':  '0.75rem',   // 12px — cards (card-surface)
        '2xl': '1rem',      // 16px — large modals / expanded cards
        '3xl': '1.5rem',    // 24px — pill badges, availability badge
      },

      // ─── BOX SHADOWS ─────────────────────────────────────────────────────────
      // Named for use-case, not magnitude
      boxShadow: {
        // Existing aliases kept for backward-compat with current JSX
        'xs':   '0 1px 2px 0 rgba(0,0,0,0.05)',
        '2xs':  '0 1px 1px 0 rgba(0,0,0,0.04)',
        // New additions
        'card':        '0 2px 8px -1px rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.04)',
        'card-hover':  '0 8px 24px -4px rgba(0,0,0,0.12), 0 4px 8px -2px rgba(0,0,0,0.06)',
        'accent-glow': '0 4px 14px rgba(37,99,235,0.35)',   // blue CTA hover glow
        'success-glow':'0 4px 14px rgba(16,185,129,0.30)',  // green badge glow
        // Dark-mode equivalents (apply with dark: prefix)
        'card-dark':       '0 2px 8px -1px rgba(0,0,0,0.30)',
        'card-hover-dark': '0 8px 24px -4px rgba(0,0,0,0.50)',
      },

      // ─── ANIMATION ───────────────────────────────────────────────────────────
      // All durations ≤ 600ms. Infinite loops only for the availability badge.
      // Framer Motion handles most animations; these are for CSS-only micro-interactions.
      transitionTimingFunction: {
        // The expo-out curve used in all Framer animations — keep consistent
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '500': '500ms',
      },
      keyframes: {
        // Soft float for the System Inspector card (optional — apply via class)
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        // Data-flow pulse along SVG connector lines (Phase 2 enhancement)
        'flow-pulse': {
          '0%':   { opacity: '0.2', transform: 'scaleX(0)' },
          '50%':  { opacity: '1',   transform: 'scaleX(1)' },
          '100%': { opacity: '0.2', transform: 'scaleX(1)' },
        },
      },
      animation: {
        'float':      'float 4s ease-in-out infinite',
        'flow-pulse': 'flow-pulse 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

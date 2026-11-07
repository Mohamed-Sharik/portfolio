import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  plugins: [
    react(),

    // ── Image Optimiser ──────────────────────────────────────────────────────
    // Compresses PNG/JPEG/WebP/SVG assets in the build output automatically.
    // Impact: avatar + OG image typically save 60-80% size vs unoptimised.
    // Docs: https://github.com/FatehAK/vite-plugin-image-optimizer
    ViteImageOptimizer({
      // PNG: lossless compression via Zopfli/Oxipng
      png: { quality: 85 },
      // JPEG / WebP: lossy compression — 85 is indistinguishable from lossless
      jpeg: { quality: 85 },
      jpg:  { quality: 85 },
      webp: { quality: 85, effort: 6 },
      // SVG: minified via SVGO (removes editor metadata, comments, etc.)
      svg: {
        plugins: [
          { name: 'preset-default' },
          { name: 'removeDimensions' },
        ],
      },
    }),
  ],

  build: {
    // ── Target ───────────────────────────────────────────────────────────────
    // es2020: covers every browser that could plausibly interview your work.
    // Smaller polyfill footprint than es2015.
    target: 'es2020',

    // ── Chunk splitting ──────────────────────────────────────────────────────
    // Keeps vendor code separate from app code so returning visitors get
    // a cache hit on the large framework chunks even after you deploy.
    rollupOptions: {
      output: {
        manualChunks: {
          // React core — changes least often → longest cache lifetime
          'vendor-react':  ['react', 'react-dom', 'react-router-dom'],
          // Framer Motion — large but stable
          'vendor-motion': ['framer-motion'],
          // react-icons — tree-shaken per icon but still worth isolating
          'vendor-icons':  ['react-icons'],
        },
      },
    },

    // ── Performance budget ───────────────────────────────────────────────────
    // Warn (not error) if any chunk exceeds 500KB uncompressed.
    // Target: main app chunk < 200KB gzipped (currently ~55KB gz ✅).
    chunkSizeWarningLimit: 500,

    // ── Source maps ──────────────────────────────────────────────────────────
    // 'hidden' = source maps generated but NOT referenced in JS files.
    // Gives you debugging ability without exposing source to the public.
    sourcemap: 'hidden',
  },

  // ── Dev server ───────────────────────────────────────────────────────────
  server: {
    // Open browser automatically on `npm run dev`
    open: true,
    // Port — keep default 5173 unless it conflicts
    port: 5173,
  },

  // ── SSR config (used by the prerender script, not Vite's SSR mode) ───────
  // This tells Vite which dependencies to NOT bundle when running in Node
  // during the prerender step. react-helmet-async needs special handling.
  ssr: {
    noExternal: ['react-helmet-async'],
  },
})

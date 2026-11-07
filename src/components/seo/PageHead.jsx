/**
 * PageHead.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Manages every <head> tag that matters for recruiter discovery:
 *   • <title> and <meta description>
 *   • Open Graph (LinkedIn / WhatsApp share previews)
 *   • Twitter Card
 *   • JSON-LD Person schema (Google rich results for name searches)
 *   • Canonical URL
 *   • Theme colour (matches your light/dark surface tokens)
 *
 * Usage — drop once inside <Portfolio> (App.jsx):
 *   import PageHead from './components/seo/PageHead'
 *   ...
 *   <PageHead />
 *
 * Powered by react-helmet-async (wraps document.head safely during SSR/prerender).
 * The <HelmetProvider> wrapper lives in main.jsx.
 */

import { Helmet } from 'react-helmet-async'
import { siteConfig } from '../../data/config'

// ─── Static SEO data ──────────────────────────────────────────────────────────
// Kept here (not in config.js) so it stays co-located with the component and
// is easy to update without touching the shared data layer.

const SEO = {
  // <title> — keep under 60 chars; include role + name for branded searches
  title: 'Mohamed Sharik A — Full-Stack Engineer | React · .NET · Azure',

  // <meta description> — keep under 155 chars; first sentence is what Google shows
  description:
    'Full-Stack Software Engineer with 2+ years building production systems at scale. ' +
    'Currently powering 70+ retail outlets at Makinus. React · .NET Core · Node.js · Azure. Open to opportunities.',

  // Canonical — always your primary domain, no trailing slash variation
  canonical: 'https://mohamed-sharik.vercel.app',

  // OG image — 1200×630 image in /public/og-image.jpg
  ogImage: 'https://mohamed-sharik.vercel.app/og-image.jpg',
  ogImageAlt: 'Mohamed Sharik A — Full-Stack Software Engineer',

  // JSON-LD Person schema
  // Validates at: https://validator.schema.org/
  person: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mohamed Sharik A',
    jobTitle: 'Full Stack Software Developer',
    description:
      'Full-stack engineer specialising in React, .NET Core, Node.js and Azure. ' +
      'Currently building production POS infrastructure at Makinus across 70+ retail outlets.',
    url: 'https://mohamed-sharik.vercel.app',
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    sameAs: [
      siteConfig.contact.linkedin,
      siteConfig.contact.github,
    ],
    knowsAbout: [
      'React',
      'TypeScript',
      '.NET Core',
      'C#',
      'Node.js',
      'Express.js',
      'Azure',
      'Azure Service Bus',
      'SQL Server',
      'MySQL',
      'REST API Design',
      'Full Stack Development',
    ],
    // WorksFor lets Google connect your name to Makinus in search results
    worksFor: {
      '@type': 'Organization',
      name: 'Makinus',
    },
  },
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function PageHead() {
  return (
    <Helmet>
      {/* ── Core ── */}
      <title>{SEO.title}</title>
      <meta name="description" content={SEO.description} />
      <meta name="author" content="Mohamed Sharik A" />
      {/* ATS / recruiter keyword density — keep it truthful */}
      <meta
        name="keywords"
        content="Full Stack Developer, React Developer, .NET Developer, Node.js, TypeScript, Azure, REST API, Software Engineer, Available for Hire, Tamil Nadu, India"
      />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={SEO.canonical} />

      {/* ── Theme colour (matches Tailwind surface tokens) ── */}
      <meta name="theme-color" content="#F8F9FB" media="(prefers-color-scheme: light)" />
      <meta name="theme-color" content="#0C0E12" media="(prefers-color-scheme: dark)" />

      {/* ── Open Graph — controls LinkedIn / WhatsApp / Slack previews ── */}
      {/* This is the #1 passive referral driver — when someone shares your URL */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Mohamed Sharik A" />
      <meta property="og:url" content={SEO.canonical} />
      <meta property="og:title" content={SEO.title} />
      <meta property="og:description" content={SEO.description} />
      <meta property="og:image" content={SEO.ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={SEO.ogImageAlt} />
      <meta property="og:locale" content="en_IN" />

      {/* ── Twitter / X Card ── */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={SEO.title} />
      <meta name="twitter:description" content={SEO.description} />
      <meta name="twitter:image" content={SEO.ogImage} />
      <meta name="twitter:image:alt" content={SEO.ogImageAlt} />

      {/* ── JSON-LD Person Schema ── */}
      {/* Enables Google rich results when someone searches "Mohamed Sharik developer" */}
      <script type="application/ld+json">
        {JSON.stringify(SEO.person)}
      </script>
    </Helmet>
  )
}


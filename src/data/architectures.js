import { FiCpu, FiServer, FiDatabase, FiCloud } from 'react-icons/fi'

/**
 * Flagship system architectures featured in the Live System Inspector
 */
export const ARCHITECTURES = [
  {
    id: 'pos',
    tab: 'Retail POS',
    badge: '70+ Outlets in Prod',
    nodes: [
      { name: 'Cashier POS UI',       tech: 'React.js · Keystroke Optimized',    icon: FiCpu,      metric: '< 50ms render'   },
      { name: 'Core Billing API',      tech: '.NET Core 8 Web API',               icon: FiServer,   metric: '35ms avg'        },
      { name: 'Hot-Path Data Engine',  tech: 'ADO.NET & Stored Procs',            icon: FiDatabase, metric: '48ms → 33ms p95' },
      { name: 'Primary Store',         tech: 'MSSQL Server Cluster',              icon: FiDatabase, metric: 'High concurrency' },
    ],
    note: 'Powers daily transactions across a national South Indian café chain with 70+ outlets and jewellery retail.',
  },
  {
    id: 'whatsapp',
    tab: 'HRMS Bot',
    badge: 'Event-Driven',
    nodes: [
      { name: 'WhatsApp Webhook',   tech: 'Meta Cloud API Listener',          icon: FiCloud,    metric: 'Instant receipt' },
      { name: 'Message Buffer',     tech: 'Azure Service Bus Queue',          icon: FiServer,   metric: '0 drops'         },
      { name: 'State Flow Engine',  tech: 'Node.js & Express Worker',         icon: FiCpu,      metric: 'Auto state'      },
      { name: 'HRMS Database',      tech: 'MySQL Relational Schema',          icon: FiDatabase, metric: 'Verified record'  },
    ],
    note: 'Automated candidate document collection and identity ingestion, cutting onboarding from days to minutes.',
  },
  {
    id: 'freelance',
    tab: 'Darul Quran',
    badge: 'Live Freelance',
    nodes: [
      { name: 'Public Web Portal',   tech: 'React & Tailwind CSS',           icon: FiCpu,    metric: '100% responsive' },
      { name: 'Secured Admin CMS',   tech: 'Role-Based Access Control',      icon: FiServer, metric: 'JWT protected'   },
      { name: 'Prisma ORM Layer',    tech: 'Node.js & Express API',          icon: FiServer, metric: 'Type-safe'       },
      { name: 'Cloud Storage & DB',  tech: 'AWS S3 + MySQL Database',        icon: FiCloud,  metric: 'Auto backups'    },
    ],
    note: 'Shipped solo end-to-end: domain mapping, media pipelines on AWS S3, and institutional database.',
  },
]

/**
 * Endorsement snippet placed at the decision threshold
 */
export const HERO_QUOTE = {
  text: 'He has proven his capabilities across our production systems.',
  name: 'Director, Makinus',
  initials: 'MK',
}

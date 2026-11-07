export const projects = [
  {
    id: 'retail-pos',
    title: 'Enterprise Retail & F&B POS Infrastructure',
    shortTitle: 'Retail & Café POS',
    category: 'Distributed Operations Software',
    badge: 'Production Scale',
    spotlight: true,
    scaleMetric: '70+ Outlets in Production',
    overview:
      'High-throughput point-of-sale infrastructure powering a national South Indian café chain with 70+ locations, alongside a custom jewellery-retail POS deployed for commercial clients across Madurai and Kerala.',
    problem:
      'High-volume retail and food & beverage operations cannot afford billing bottlenecks, inaccurate daily inventory reconciliations, or transaction failures during peak rush hours. The system required split-second barcode parsing, discount rule evaluation, and rapid transaction processing across diverse local hardware.',
    architecture: {
      frontend: 'React.js with optimized state workflows for rapid cashier keystroke entry',
      backend: '.NET Core RESTful APIs and Background Worker Services',
      dataAccess: 'ADO.NET for critical hot-path billing + Entity Framework for management modules',
      database: 'Microsoft SQL Server with tuned indexing and transactional stored procedures',
    },
    challenges: [
      {
        challenge: 'High-frequency transaction contention during peak hours',
        solution:
          'Migrated latency-sensitive billing endpoints from heavy ORM abstractions to lightweight, parameterized ADO.NET queries and dedicated stored procedures, cutting database response times by 30%.',
      },
      {
        challenge: 'Reliable receipt printing and barcode scanning integration across varied hardware',
        solution:
          'Engineered event debouncing and streamlined local spooler communication routines, ensuring instantaneous barcode item lookup and reliable checkout receipts.',
      },
    ],
    highlights: [
      'Engineered billing and inventory management with barcode scanner integration',
      'Deployed and actively maintaining system across 70+ outlets in a national café chain',
      'Delivered jewellery-retail POS solution from ground up for clients in Madurai & Kerala',
      'Optimized SQL query performance and data consistency across concurrent registers',
    ],
    tech: ['React.js', '.NET Core', 'C#', 'ADO.NET', 'MSSQL', 'Entity Framework'],
    liveUrl: null,
    githubUrl: null,
    accessStatus: 'Enterprise Client Production System',
  },
  {
    id: 'darul-quran',
    title: 'Darul Quran MPM — Institutional Web Platform & Admin CMS',
    shortTitle: 'Madrasa Web Platform',
    category: 'Full-Stack Freelance Platform',
    badge: 'Live in Production',
    spotlight: true,
    scaleMetric: 'Public Portal + Secured Admin CMS',
    overview:
      'A complete dual-portal platform designed, developed, and deployed independently as a freelance project for an educational institution—replacing manual paper record-keeping with an autonomous web system and administrative portal.',
    problem:
      'The organization previously operated on paper records, manual admissions handling, and offline announcements. They needed a public digital identity to communicate with patrons and parents, coupled with a secured administrative portal for staff to manage media, records, and institution content.',
    architecture: {
      frontend: 'React with responsive, mobile-first Tailwind CSS design',
      backend: 'Node.js & Express.js REST API layer with JWT authentication',
      orm: 'Prisma ORM with strict type schemas and relational modeling',
      storage: 'AWS S3 integration for secure document and photo asset storage',
      database: 'MySQL database hosted with automated backup routines',
    },
    challenges: [
      {
        challenge: 'Independent end-to-end delivery with zero downtime',
        solution:
          'Managed the full lifecycle single-handedly—system architecture, relational schema design, AWS S3 asset bucket policies, DNS mapping, subdomain configuration, and SSL provisioning.',
      },
      {
        challenge: 'Secure administrative content management without technical staff',
        solution:
          'Built an intuitive, self-service admin dashboard with strict role-based access control (RBAC), form validations, and automated media optimization.',
      },
    ],
    highlights: [
      'Built public-facing website and secured administrative portal from scratch',
      'Designed responsive, mobile-first interfaces accessible across all screen sizes',
      'Implemented secure JWT auth, media upload pipelines, and schema migrations',
      'Handled production deployment, domain setup, and cloud storage configuration',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'Prisma ORM', 'MySQL', 'AWS S3', 'Tailwind CSS'],
    liveUrl: 'https://darulquranmpm.com',
    githubUrl: null,
    accessStatus: 'Live in Production',
  },
  {
    id: 'hrms-whatsapp',
    title: 'Autonomous HRMS WhatsApp Onboarding Middleware',
    shortTitle: 'HRMS WhatsApp Onboarding',
    category: 'Middleware & Integration Architecture',
    badge: 'Process Automation',
    spotlight: true,
    scaleMetric: 'Zero-Touch Digital Onboarding',
    overview:
      'An event-driven middleware service bridging the Meta WhatsApp Business API with enterprise HRMS systems, guiding candidates through digital document submission, automated verification, and profile creation without human bottleneck.',
    problem:
      'HR teams faced major onboarding delays manually collecting identification documents, bank details, and consent forms from newly hired distributed employees. The manual intake was error-prone and caused prolonged administrative backlogs.',
    architecture: {
      middleware: 'Node.js & Express.js webhook consumer and dispatch engine',
      queue: 'Azure Service Bus for resilient asynchronous message buffering',
      integration: 'WhatsApp Cloud API for interactive message templates and document capture',
      security: 'Azure Key Vault for API key encryption and webhook signature verification',
      database: 'MySQL database syncing real-time employee onboarding records',
    },
    challenges: [
      {
        challenge: 'Handling webhook traffic spikes and asynchronous media ingestion',
        solution:
          'Integrated Azure Service Bus to queue incoming webhook events, decoupling payload delivery from database writes and preventing dropped messages during network latency.',
      },
      {
        challenge: 'Maintaining conversational state across multi-step document submissions',
        solution:
          'Engineered a finite state machine managing applicant progression, validating file formats before archiving them and updating the candidate status.',
      },
    ],
    highlights: [
      'Built bi-directional WhatsApp webhook pipeline with signature verification',
      'Implemented queue-based async message handling with Azure Service Bus',
      'Automated candidate document ingestion directly into HRMS database records',
      'Significantly reduced onboarding cycle turnaround from days to minutes',
    ],
    tech: ['Node.js', 'Express.js', 'Azure Service Bus', 'WhatsApp API', 'MySQL', 'Azure Key Vault'],
    liveUrl: null,
    githubUrl: null,
    accessStatus: 'Internal Enterprise Middleware',
  },
  {
    id: 'ecommerce-platform',
    title: 'Omnichannel E-Commerce & Inventory Management Platform',
    shortTitle: 'E-Commerce Platform',
    category: 'Full-Stack Web Application',
    badge: 'Enterprise Architecture',
    spotlight: false,
    scaleMetric: 'Catalog · Real-Time Stock · Checkout',
    overview:
      'Full-stack e-commerce system featuring an interactive React storefront, a robust .NET Core REST API backend, and cloud media management for inventory tracking and seamless order processing.',
    problem:
      'Business needed a scalable digital storefront with real-time stock validation, automated inventory deduction upon order placement, and an administrative control panel for product catalog updates.',
    architecture: {
      frontend: 'React & TypeScript with client-side cart persistence and responsive UI',
      backend: '.NET Core Web API with repository pattern and transactional controllers',
      storage: 'Azure Blob Storage for optimized product image assets',
      database: 'Microsoft SQL Server with transactional order processing',
    },
    highlights: [
      'Designed and built secure REST APIs for catalog, orders, and customer accounts',
      'Implemented real-time stock availability validation during cart checkout',
      'Integrated Azure Blob Storage for resilient image uploading and retrieval',
      'Constructed responsive admin dashboard for inventory management and order fulfillment',
    ],
    tech: ['React', 'TypeScript', '.NET Core', 'MSSQL', 'Azure Blob Storage', 'Tailwind CSS'],
    liveUrl: null,
    githubUrl: null,
    accessStatus: 'Commercial Client Product',
  },
  {
    id: 'automation-service',
    title: 'Resilient 24/7 Background Automation Service',
    shortTitle: 'Background Automation Service',
    category: 'Windows Service / Distributed Worker',
    badge: '24/7 System Reliability',
    spotlight: false,
    scaleMetric: 'Scheduled Workflows · Dead-Letter Retry',
    overview:
      'Continuous background worker service built with .NET BackgroundService, managing scheduled synchronization tasks, recurring report generation, and third-party API polling with automated retry policies.',
    problem:
      'Core business processes required automated data sync, daily reconciliation reports, and inter-service syncing running continuously without manual human triggers or crashes.',
    architecture: {
      service: '.NET C# BackgroundService running as a managed Windows Service',
      cache: 'Azure Redis Cache for distributed locking and job execution state',
      queue: 'Azure Service Bus with dead-letter queue routing for failed jobs',
      database: 'Microsoft SQL Server tracking audit logs and sync execution history',
    },
    highlights: [
      'Constructed fault-tolerant Windows Service using .NET BackgroundService',
      'Implemented exponential backoff retry policies and dead-letter queue handling',
      'Integrated Azure Redis Cache to prevent duplicate job execution across nodes',
      'Established structured health logging and failure notifications',
    ],
    tech: ['.NET Core', 'C#', 'Azure Redis', 'Azure Service Bus', 'MSSQL', 'Windows Service'],
    liveUrl: null,
    githubUrl: null,
    accessStatus: 'Core Infrastructure Component',
  },
]


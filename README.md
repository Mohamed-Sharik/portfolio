# Mohamed Sharik A — Portfolio

Personal portfolio built with React (Vite), Tailwind CSS, and Framer Motion.

**Live:** https://mohamedsharik.dev (or your Vercel URL)
**Source:** https://github.com/Mohamed-Sharik/portfolio
**Client project (Darul Quran) source:** https://github.com/Mohamed-Sharik/darulquranmpm-user-frontend

---

## Folder Structure

```
src/
├── data/             # Centralized typed data schemas (config, projects, experience, skills, testimonials)
├── components/       # Reusable UI (Navbar, Footer, SectionWrapper, SectionTitle, PasswordGate)
├── sections/         # Flagship sections (Hero, MetricsBar, Projects, Experience, Skills, Credentials, Contact)
├── pages/            # Analytics dashboard (lazy-loaded, password-gated)
├── hooks/            # Custom hooks (useTheme, useActiveSection, useAnalytics, useScrollLock, useFocusTrap)
├── App.jsx
├── main.jsx
└── index.css
api/                  # Vercel serverless functions (auth.js, analytics.js — GA4 dashboard)
public/               # Static assets (resume.pdf, favicon.svg, og-image.svg, robots.txt, sitemap.xml, manifest)
```

## Environment Variables

Copy these into Vercel (and a local `.env` for dev). See `.env` for the full list:

| Var | Purpose |
|-----|---------|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (client) |
| `GA_PROPERTY_ID` | GA4 property ID for the dashboard |
| `GA_SERVICE_ACCOUNT_EMAIL` / `GA_SERVICE_ACCOUNT_PRIVATE_KEY` | GA Data API service account |
| `ANALYTICS_PASSWORD_HASH` | SHA-256 hash of the `/analytics` password |
| `JWT_SECRET` | Signs the analytics session JWT |

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173

# 4. Run automated test suite
npm test

# 5. Run tests with coverage
npm run test:coverage
```

---

## EmailJS Setup (Contact Form)

1. Create a free account at https://www.emailjs.com
2. Add an **Email Service** (Gmail, Outlook, etc.)
3. Create an **Email Template** with variables: `{{name}}`, `{{email}}`, `{{message}}`
4. Copy your **Service ID**, **Template ID**, and **Public Key**
5. Open `src/sections/Contact.jsx` and replace:

```js
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'
```

---

## Deploy on Vercel

### Option 1 — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite.

### Option 2 — Vercel Dashboard

1. Push the project to a GitHub repository
2. Go to https://vercel.com/new
3. Import the repository
4. Framework preset: **Vite**
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy**

The `vercel.json` file already handles SPA routing.

---

## Customization

| What                  | Where                                      |
|-----------------------|--------------------------------------------|
| Personal info / links | `src/sections/Hero.jsx`, `Contact.jsx`     |
| About text            | `src/sections/About.jsx`                   |
| Skills list           | `src/sections/Skills.jsx`                  |
| Project case studies  | `src/sections/Projects.jsx`                |
| Work experience       | `src/sections/Experience.jsx`              |
| Theme colors          | `tailwind.config.js`                       |

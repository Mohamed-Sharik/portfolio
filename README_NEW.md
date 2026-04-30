# Mohamed Sharik A — Portfolio

Personal portfolio built with React (Vite), Tailwind CSS, and Framer Motion.

---

## 🚀 New Features (Recruiter-Optimized)

- **Resume Download Button** (Hero + Navbar)
- **Schedule Call Integration** (Calendly)
- **Quantifiable Metrics** in all projects
- **Education & Certifications Section**
- **Testimonials Section** for social proof
- **Enhanced SEO** with Open Graph & Structured Data
- **"Currently Learning" Badge** to show growth mindset
- **Quick Action Footer Links**

---

## Folder Structure

```
src/
├── components/       # Reusable UI components (Navbar, Footer, SectionWrapper, SectionTitle)
├── sections/         # Page sections (Hero, About, Skills, Projects, Experience, Education, Testimonials, Contact)
├── hooks/            # Custom hooks (useTheme, useActiveSection)
├── assets/           # Static assets
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚠️ CRITICAL SETUP STEPS

### 1. Add Your Resume PDF

**IMPORTANT:** Place your resume file in the `public/` folder:

```bash
public/
└── resume.pdf  # <-- Add your resume here
```

The portfolio references `/resume.pdf` in multiple places:
- Hero section "Download Resume" button
- Navbar resume button
- Footer quick links

**Naming Convention:** Keep it as `resume.pdf` or update all references in:
- `src/sections/Hero.jsx`
- `src/components/Navbar.jsx`
- `src/components/Footer.jsx`

### 2. Setup Calendly (Schedule Call Feature)

1. Create a free account at https://calendly.com
2. Set up your availability and meeting types
3. Copy your Calendly scheduling link (e.g., `https://calendly.com/your-username`)
4. Update the link in `src/sections/Hero.jsx`:

```jsx
<a
  href="https://calendly.com/YOUR_USERNAME"  // <-- Replace this
  target="_blank"
  rel="noopener noreferrer"
  className="..."
>
  <FiCalendar size={16} /> Schedule a Call
</a>
```

Also update in `src/components/Footer.jsx`

### 3. Update Personal Information

**Education Section** (`src/sections/Education.jsx`):
- Update degree, institution, CGPA, and dates
- Add your actual certifications with credential IDs

**Testimonials Section** (`src/sections/Testimonials.jsx`):
- Replace placeholder testimonials with real LinkedIn recommendations
- Use actual names, roles, and quotes
- If you don't have testimonials yet, remove this section temporarily

**Projects Metrics** (`src/sections/Projects.jsx`):
- Verify all metrics are accurate
- Update based on your actual project impact

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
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

## SEO Optimization

### Update Open Graph Image

1. Create a 1200x630px image showcasing your portfolio
2. Save it as `public/og-image.jpg`
3. The image will be used when sharing your portfolio on LinkedIn, Twitter, etc.

### Update Structured Data

In `index.html`, update:
- Your website URL
- GitHub profile link
- Any other social media profiles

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
| Education             | `src/sections/Education.jsx`               |
| Testimonials          | `src/sections/Testimonials.jsx`            |
| Theme colors          | `tailwind.config.js`                       |

---

## 📊 Why These Changes Matter for Recruiters

### Before vs After:

| Issue | Before | After |
|-------|--------|-------|
| **Resume Access** | No download option | Prominent download button (Hero + Navbar) |
| **Scheduling** | Email only | One-click Calendly integration |
| **Impact Proof** | Generic descriptions | Quantifiable metrics (10K+ products, 85% error reduction) |
| **Credibility** | No social proof | Testimonials section |
| **Education** | Missing | Dedicated section with certifications |
| **SEO** | Basic meta tags | Full Open Graph + Structured Data |
| **Growth Mindset** | Not shown | "Currently Learning" badge |
| **Mobile CTA** | Hidden in menu | Resume button in mobile nav |

---

## ✅ Checklist Before Going Live

- [ ] Add `resume.pdf` to `public/` folder
- [ ] Update Calendly link in Hero and Footer
- [ ] Replace placeholder testimonials with real ones
- [ ] Verify all project metrics are accurate
- [ ] Update education details (degree, CGPA, dates)
- [ ] Add real certification credentials
- [ ] Create and add `og-image.jpg` for social sharing
- [ ] Update EmailJS credentials
- [ ] Test contact form submission
- [ ] Test resume download on mobile
- [ ] Verify all external links work
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse audit (aim for 90+ scores)

---

## License

MIT License - Feel free to use this template for your own portfolio!

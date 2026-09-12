import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiMail, FiPhone, FiLinkedin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { trackContactFormSubmit, trackOutboundLink, trackFormStart } from '../hooks/useAnalytics'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_RE = /^[a-zA-Z\s'-]{2,50}$/

const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'mohamedsharik10@gmail.com →',
    href: 'mailto:mohamedsharik10@gmail.com',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 97860 68404',
    href: 'tel:+919786068404',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'Mohamed Sharik →',
    href: 'https://www.linkedin.com/in/mohamed-sharik',
  },
]

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  else if (!NAME_RE.test(form.name.trim())) errors.name = 'Enter a valid name (letters only, 2–50 chars).'
  if (!form.email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid email address.'
  if (!form.message.trim()) errors.message = 'Message is required.'
  else if (form.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.'
  return errors
}

export default function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleChange = e => {
    const { name, value } = e.target
    const updated = { ...form, [name]: value }
    setForm(updated)
    if (touched[name]) {
      const errs = validate(updated)
      setErrors(prev => ({ ...prev, [name]: errs[name] }))
    }
  }

  const handleBlur = e => {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    const errs = validate(form)
    setErrors(prev => ({ ...prev, [name]: errs[name] }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setStatus('loading')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      trackContactFormSubmit()
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      setTouched({})
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (name) =>
    `w-full px-4 py-2.5 rounded-xl text-sm bg-zinc-50 dark:bg-zinc-900 border ${
      errors[name] && touched[name]
        ? 'border-red-400 dark:border-red-500 focus:ring-red-400/20'
        : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-zinc-500/10'
    } text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 transition-all`

  return (
    <section id="contact" className="section-padding bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200/60 dark:border-zinc-800/60">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="Contact"
            title="Let's Work Together"
            subtitle="Open to full-time roles, freelance projects, and interesting collaborations."
          />

          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Contact info */}
            <div className="space-y-6">
              <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Whether you have a role in mind, a project to discuss, or just want to connect —
                my inbox is always open. I'll get back to you within 24 hours.
              </p>
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    onClick={() => trackOutboundLink(label, href)}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-center flex-shrink-0 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-950 transition-colors duration-200 text-zinc-700 dark:text-zinc-300">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400 dark:text-zinc-500">{label}</p>
                      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <motion.form
              ref={formRef}
              onSubmit={handleSubmit}
              onFocus={() => trackFormStart('Contact Form')}
              noValidate
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="space-y-4 p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 shadow-sm"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name && touched.name)}
                    aria-describedby={errors.name && touched.name ? 'contact-name-error' : undefined}
                    className={fieldClass('name')}
                  />
                  {errors.name && touched.name && (
                    <p id="contact-name-error" role="alert" className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <FiAlertCircle size={11} /> {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="your@email.com"
                    aria-invalid={Boolean(errors.email && touched.email)}
                    aria-describedby={errors.email && touched.email ? 'contact-email-error' : undefined}
                    className={fieldClass('email')}
                  />
                  {errors.email && touched.email && (
                    <p id="contact-email-error" role="alert" className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <FiAlertCircle size={11} /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  placeholder="Tell me about the opportunity or project..."
                  aria-invalid={Boolean(errors.message && touched.message)}
                  aria-describedby={errors.message && touched.message ? 'contact-message-error' : undefined}
                  className={`${fieldClass('message')} resize-none`}
                />
                {errors.message && touched.message && (
                  <p id="contact-message-error" role="alert" className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <FiAlertCircle size={11} /> {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 disabled:opacity-60 disabled:cursor-not-allowed text-white dark:text-zinc-950 font-semibold text-sm transition-all duration-200 shadow-sm hover:-translate-y-0.5"
              >
                {status === 'loading' ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <FiSend size={15} />
                )}
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium"
                >
                  <FiCheckCircle size={15} /> Message sent! I'll get back to you soon.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-red-500 font-medium"
                >
                  <FiAlertCircle size={15} /> Something went wrong. Please try emailing directly.
                </motion.p>
              )}
            </motion.form>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

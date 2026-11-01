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
    `w-full px-4 py-2.5 text-sm bg-transparent border ${
      errors[name] && touched[name]
        ? 'border-red-400 dark:border-red-500 focus:ring-red-400/20'
        : 'border-ink-900/15 dark:border-paper-100/15 focus:border-primary/50 focus:ring-primary/15'
    } text-ink-900 dark:text-paper-100 placeholder-ink-400 dark:placeholder-paper-300/40 focus:outline-none focus:ring-2 transition-all`

  return (
    <section id="contact" className="section-padding bg-ink-900/[0.015] dark:bg-paper-100/[0.015] border-t border-ink-900/[0.06] dark:border-paper-100/[0.06]">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="06"
            label="Contact"
            title="Let's Work Together"
            subtitle="Open to full-time roles, freelance projects, and interesting collaborations."
          />

          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Contact info */}
            <div className="space-y-6">
              <p className="text-ink-600 dark:text-paper-200/90 leading-relaxed">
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
                    className="flex items-center gap-4 p-4 border border-ink-900/10 dark:border-paper-100/10 hover:border-primary/40 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 border border-ink-900/10 dark:border-paper-100/10 flex items-center justify-center flex-shrink-0 group-hover:border-primary/50 transition-colors duration-200 text-ink-700 dark:text-paper-200">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="annotation">{label}</p>
                      <p className="text-sm font-medium text-ink-800 dark:text-paper-200 mt-0.5">{value}</p>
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
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 p-6 border border-ink-900/10 dark:border-paper-100/10"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block annotation mb-1.5">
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
                  <label htmlFor="contact-email" className="block annotation mb-1.5">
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
                <label htmlFor="contact-message" className="block annotation mb-1.5">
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
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-ink-900 dark:bg-primary hover:bg-primary dark:hover:bg-primary-light disabled:opacity-60 disabled:cursor-not-allowed text-paper-50 dark:text-ink-950 font-medium text-sm transition-all duration-200"
              >
                {status === 'loading' ? (
                  <span className="w-4 h-4 border-2 border-paper-50/30 border-t-paper-50 rounded-full animate-spin" />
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

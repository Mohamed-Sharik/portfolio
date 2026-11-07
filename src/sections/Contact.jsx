import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { siteConfig } from '../data/config'
import {
  FiMail,
  FiPhone,
  FiLinkedin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
  FiArrowUpRight,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { trackContactFormSubmit, trackOutboundLink, trackFormStart } from '../hooks/useAnalytics'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_RE = /^[a-zA-Z\s'-]{2,50}$/

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Full name is required.'
  else if (!NAME_RE.test(form.name.trim())) errors.name = 'Please enter a valid name (2–50 characters).'

  if (!form.email.trim()) errors.email = 'Email address is required.'
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.'

  if (!form.message.trim()) errors.message = 'Project or opportunity details required.'
  else if (form.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.'

  return errors
}

export default function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [honeypot, setHoneypot] = useState('')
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

    // Bot trap: if honeypot was filled out, act like success without sending
    if (honeypot) {
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      return
    }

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

  const fieldClasses = name =>
    `w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-surface-900 border ${
      errors[name] && touched[name]
        ? 'border-red-400 dark:border-red-500 focus:ring-red-400/20'
        : 'border-slate-300 dark:border-slate-700 focus:border-primary focus:ring-primary/20'
    } text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 transition-all shadow-2xs`

  return (
    <section id="contact" className="section-padding bg-slate-50/50 dark:bg-surface-950">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="05"
            label="Inquiries & Hiring"
            title="Let's Discuss Engineering Opportunities"
            subtitle="Available for full-time software engineering roles, technical interviews, and high-impact freelance projects."
          />

          <div className="grid lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
            {/* Direct Contact Channels with Authentic Brand Hovers */}
            <div className="lg:col-span-5 space-y-6">
              <div className="card-surface p-6 sm:p-7 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold pb-2 border-b border-slate-200 dark:border-slate-800">
                  <FiClock size={14} />
                  <span>Typically responds within 24 hours</span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Whether you are seeking a full-stack developer to own backend APIs, optimize SQL queries, or ship dependable React frontends, let’s talk.
                </p>

                <div className="space-y-3 pt-2">
                  {/* Gmail with Authentic Google Red Hover */}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    onClick={() => trackOutboundLink('Email', siteConfig.contact.email)}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-xs font-mono transition-all duration-200 group hover:border-[#EA4335] hover:bg-[#EA4335]/5 hover:shadow-[0_4px_16px_rgba(234,67,53,0.15)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-950/40 text-[#EA4335] flex items-center justify-center group-hover:bg-[#EA4335] group-hover:text-white transition-colors duration-200 shadow-2xs">
                        <FiMail size={16} />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-[#EA4335] transition-colors">
                          Google Mail
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          {siteConfig.contact.email}
                        </div>
                      </div>
                    </div>
                    <FiArrowUpRight size={16} className="text-slate-400 group-hover:text-[#EA4335] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  {/* LinkedIn with Authentic LinkedIn Blue Hover */}
                  <a
                    href={siteConfig.socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackOutboundLink('LinkedIn', siteConfig.socials.linkedin.url)}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-xs font-mono transition-all duration-200 group hover:border-[#0A66C2] hover:bg-[#0A66C2]/5 hover:shadow-[0_4px_16px_rgba(10,102,194,0.15)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[#0A66C2] flex items-center justify-center group-hover:bg-[#0A66C2] group-hover:text-white transition-colors duration-200 shadow-2xs">
                        <FiLinkedin size={16} />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-[#0A66C2] transition-colors">
                          LinkedIn Professional
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          mohamed-sharik
                        </div>
                      </div>
                    </div>
                    <FiArrowUpRight size={16} className="text-slate-400 group-hover:text-[#0A66C2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  {/* WhatsApp with Authentic WhatsApp Green Hover */}
                  <a
                    href={siteConfig.socials.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackOutboundLink('WhatsApp', 'Contact Section')}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-xs font-mono transition-all duration-200 group hover:border-[#25D366] hover:bg-[#25D366]/5 hover:shadow-[0_4px_16px_rgba(37,211,102,0.15)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-colors duration-200 shadow-2xs">
                        <FaWhatsapp size={16} />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-[#25D366] transition-colors">
                          WhatsApp Direct
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          {siteConfig.contact.phone}
                        </div>
                      </div>
                    </div>
                    <FiArrowUpRight size={16} className="text-slate-400 group-hover:text-[#25D366] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  {/* Phone Call */}
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-xs font-mono transition-all duration-200 group hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-surface-800 text-slate-700 dark:text-slate-300 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-slate-900 transition-colors duration-200 shadow-2xs">
                        <FiPhone size={16} />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">
                          Direct Phone
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          {siteConfig.contact.phone}
                        </div>
                      </div>
                    </div>
                    <FiArrowUpRight size={16} className="text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Message Form */}
            <div className="lg:col-span-7">
              <motion.form
                ref={formRef}
                onSubmit={handleSubmit}
                onFocus={() => trackFormStart('Contact Form')}
                noValidate
                className="card-surface p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Honeypot field for bot spam prevention */}
                <input
                  type="text"
                  name="_website_gateway"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden opacity-0 pointer-events-none absolute -left-[9999px]"
                  value={honeypot}
                  onChange={e => setHoneypot(e.target.value)}
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Alex Morgan"
                      aria-invalid={Boolean(errors.name && touched.name)}
                      aria-describedby={errors.name && touched.name ? 'contact-name-error' : undefined}
                      className={fieldClasses('name')}
                    />
                    {errors.name && touched.name && (
                      <p id="contact-name-error" role="alert" className="mt-1 text-xs text-red-500 flex items-center gap-1 font-medium">
                        <FiAlertCircle size={11} /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email && touched.email)}
                      aria-describedby={errors.email && touched.email ? 'contact-email-error' : undefined}
                      className={fieldClasses('email')}
                    />
                    {errors.email && touched.email && (
                      <p id="contact-email-error" role="alert" className="mt-1 text-xs text-red-500 flex items-center gap-1 font-medium">
                        <FiAlertCircle size={11} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Message / Opportunity Scope <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={5}
                    placeholder="Tell me about the engineering role, team, or project requirements..."
                    aria-invalid={Boolean(errors.message && touched.message)}
                    aria-describedby={errors.message && touched.message ? 'contact-message-error' : undefined}
                    className={`${fieldClasses('message')} resize-none`}
                  />
                  {errors.message && touched.message && (
                    <p id="contact-message-error" role="alert" className="mt-1 text-xs text-red-500 flex items-center gap-1 font-medium">
                      <FiAlertCircle size={11} /> {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-slate-200 font-semibold text-sm transition-all duration-150 disabled:opacity-60 shadow-sm cursor-pointer active:scale-[0.98]"
                >
                  {status === 'loading' ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white dark:border-slate-900/30 dark:border-t-slate-900 rounded-full animate-spin" />
                  ) : (
                    <FiSend size={15} />
                  )}
                  <span>{status === 'loading' ? 'Dispatching Message...' : 'Send Direct Message'}</span>
                </button>

                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-2 font-semibold"
                  >
                    <FiCheckCircle size={16} />
                    <span>Message delivered successfully. I will review and reply within 24 hours.</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-600 dark:text-red-400 text-xs flex items-center gap-2 font-semibold"
                  >
                    <FiAlertCircle size={16} />
                    <span>Unable to send through the gateway. Please reach out directly at {siteConfig.contact.email}</span>
                  </motion.div>
                )}
              </motion.form>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

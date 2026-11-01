import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiStar } from 'react-icons/fi'

const testimonials = [
  {
    name: 'HR Team',
    role: 'GWay ERP Tech Solutions',
    avatar: 'GW',
    text: 'Sharik demonstrated strong responsibility and dedication during his training period. He handled assigned tasks diligently and maintained a professional approach throughout his tenure.',
    rating: 5,
  },
  {
    name: 'Director',
    role: 'Makinus',
    avatar: 'MK',
    text: 'Sharik has shown excellent client handling and communication skills. The way he coordinates and conveys information reflects the true standards of Makinus. It\'s impressive to see how quickly he has picked up this skill and proven his capabilities.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="Testimonials"
            title="What People Say"
            subtitle="Feedback from colleagues and managers I've worked with."
          />

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-6 border border-ink-900/10 dark:border-paper-100/10 hover:border-primary/40 transition-all duration-300"
              >
                {/* Rating */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} size={13} className="fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-ink-600 dark:text-paper-300/80 leading-relaxed mb-4 font-display-italic text-base">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-ink-900/[0.06] dark:border-paper-100/[0.06]">
                  <div className="w-9 h-9 border border-ink-900/10 dark:border-paper-100/10 flex items-center justify-center text-ink-700 dark:text-paper-200 font-mono font-medium text-xs">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-ink-900 dark:text-paper-100 text-sm">{t.name}</p>
                    <p className="text-xs text-ink-500 dark:text-paper-300/50">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-xs text-ink-400 dark:text-paper-300/40 mt-6"
          >
            Want to add your testimonial?{' '}
            <a href="https://www.linkedin.com/in/mohamed-sharik" target="_blank" rel="noopener noreferrer" className="text-primary-dark dark:text-primary-light hover:underline transition-colors">
              Connect on LinkedIn
            </a>
          </motion.p>
        </SectionWrapper>
      </div>
    </section>
  )
}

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
                className="p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-xl dark:hover:shadow-zinc-950/60 transition-all duration-300"
              >
                {/* Rating */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4 italic">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-800 dark:text-zinc-200 font-bold text-xs">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white text-sm">{t.name}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-xs text-zinc-400 dark:text-zinc-500 mt-6"
          >
            Want to add your testimonial?{' '}
            <a href="https://www.linkedin.com/in/mohamed-sharik" target="_blank" rel="noopener noreferrer" className="text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white underline transition-colors">
              Connect on LinkedIn
            </a>
          </motion.p>
        </SectionWrapper>
      </div>
    </section>
  )
}

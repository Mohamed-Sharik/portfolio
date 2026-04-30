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
                className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
              >
                {/* Rating */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4 italic">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-xs text-gray-400 dark:text-gray-500 mt-6"
          >
            Want to add your testimonial?{' '}
            <a href="https://www.linkedin.com/in/mohamed-sharik" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
              Connect on LinkedIn
            </a>
          </motion.p>
        </SectionWrapper>
      </div>
    </section>
  )
}

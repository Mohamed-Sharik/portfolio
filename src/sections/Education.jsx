import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiAward, FiBookOpen } from 'react-icons/fi'

const education = [
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Sadakathullah Appa College',
    duration: '2020 – 2023',
    grade: 'CGPA: 8.2',
    location: 'Tirunelveli, Tamil Nadu',
    highlights: ['Data Structures & Algorithms', 'Database Management', 'Web Technologies', 'Software Engineering'],
  },
]

const certifications = [
  {
    title: 'Enhancing Soft Skills and Personality',
    issuer: 'NPTEL (IIT)',
    date: '2022',
  },
  {
    title: 'Telephone Etiquette, Communication Skill & Presentation Skill',
    issuer: 'TCS iON',
    date: '2022',
  },
]

export default function Education() {
  return (
    <section id="education" className="section-padding bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200/60 dark:border-zinc-800/60">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="Education & Credentials"
            title="Academic Background"
            subtitle="Formal education and credentials backing my engineering expertise."
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="flex items-center gap-2 text-base font-bold text-zinc-900 dark:text-white mb-4 uppercase tracking-wide">
                <FiBookOpen className="text-zinc-700 dark:text-zinc-300" size={18} />
                Education
              </h3>
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-lg transition-all duration-300"
                >
                  <h4 className="font-bold text-zinc-900 dark:text-white text-base">{edu.degree}</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 font-medium text-sm mt-1">{edu.institution}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{edu.duration}</span>
                    <span>•</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{edu.grade}</span>
                    <span>•</span>
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {edu.highlights.map(h => (
                      <span
                        key={h}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/40"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="flex items-center gap-2 text-base font-bold text-zinc-900 dark:text-white mb-4 uppercase tracking-wide">
                <FiAward className="text-zinc-700 dark:text-zinc-300" size={18} />
                Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all duration-300"
                  >
                    <h4 className="font-semibold text-zinc-900 dark:text-white text-sm">{cert.title}</h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{cert.issuer} • {cert.date}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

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
    <section id="education" className="section-padding bg-ink-900/[0.015] dark:bg-paper-100/[0.015] border-t border-ink-900/[0.06] dark:border-paper-100/[0.06]">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="05"
            label="Education & Credentials"
            title="Academic Background"
            subtitle="Formal education and credentials backing my engineering expertise."
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="flex items-center gap-2 annotation mb-4">
                <FiBookOpen size={14} />
                Education
              </h3>
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="blueprint-frame p-5 border border-ink-900/10 dark:border-paper-100/10 hover:border-primary/40 transition-all duration-300 text-primary-dark dark:text-primary-light"
                >
                  <h4 className="font-display font-medium text-ink-900 dark:text-paper-100 text-base">{edu.degree}</h4>
                  <p className="text-ink-600 dark:text-paper-300/80 text-sm mt-1">{edu.institution}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs font-mono text-ink-500 dark:text-paper-300/50">
                    <span>{edu.duration}</span>
                    <span>·</span>
                    <span className="text-primary-dark dark:text-primary-light">{edu.grade}</span>
                    <span>·</span>
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {edu.highlights.map(h => (
                      <span
                        key={h}
                        className="px-2.5 py-1 text-xs font-mono text-ink-600 dark:text-paper-300/70 border border-ink-900/10 dark:border-paper-100/10"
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
              <h3 className="flex items-center gap-2 annotation mb-4">
                <FiAward size={14} />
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
                    className="p-4 border border-ink-900/10 dark:border-paper-100/10 hover:border-primary/40 transition-all duration-300"
                  >
                    <h4 className="font-medium text-ink-900 dark:text-paper-100 text-sm">{cert.title}</h4>
                    <p className="text-xs font-mono text-ink-500 dark:text-paper-300/50 mt-1">{cert.issuer} · {cert.date}</p>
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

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
    <section id="education" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="Education & Certifications"
            title="Academic Background & Credentials"
            subtitle="Formal education and professional certifications that back my expertise."
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
                <FiBookOpen className="text-indigo-500" size={20} />
                Education
              </h3>
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-lg transition-all duration-300"
                >
                  <h4 className="font-bold text-gray-900 dark:text-white">{edu.degree}</h4>
                  <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm mt-1">{edu.institution}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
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
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/40"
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
              <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
                <FiAward className="text-indigo-500" size={20} />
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
                    className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-md transition-all duration-300"
                  >
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{cert.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{cert.issuer} • {cert.date}</p>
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

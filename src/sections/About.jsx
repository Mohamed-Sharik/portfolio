import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { FiCode, FiServer, FiDatabase, FiZap } from 'react-icons/fi'

const highlights = [
  { icon: FiCode, label: 'Frontend', desc: 'React, TypeScript, Tailwind' },
  { icon: FiServer, label: 'Backend', desc: '.NET Core, Node.js, REST APIs' },
  { icon: FiDatabase, label: 'Database', desc: 'MSSQL, MySQL, MariaDB' },
  { icon: FiZap, label: 'Cloud', desc: 'Azure Services, Linux Servers' },
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="About Me"
            title="Turning complex problems into clean solutions"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
                I'm a <span className="font-semibold text-gray-900 dark:text-white">Full Stack Software Developer</span> with
                hands-on experience building production-grade web applications across diverse business domains.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                At <span className="font-semibold text-indigo-600 dark:text-indigo-400">Makinus</span>, I architect and deliver
                end-to-end solutions — from responsive React frontends to high-performance .NET and Node.js backends —
                powering systems like E-commerce platforms (10K+ products), POS solutions (200+ daily transactions), and HRMS onboarding workflows integrated with WhatsApp (100+ employees automated).
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                I care deeply about <span className="font-semibold text-gray-900 dark:text-white">performance, scalability, and developer experience</span>.
                Whether it's optimizing a database query to achieve sub-500ms response times, integrating Azure Service Bus for reliable messaging, or crafting a pixel-perfect UI,
                I bring the same level of precision and ownership to every layer of the stack.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                  📚 Currently Learning: Docker, Kubernetes, Microservices Architecture
                </span>
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {['Problem Solver', 'Team Player', 'Fast Learner', 'Detail-Oriented'].map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center mb-3 group-hover:bg-indigo-600 transition-colors duration-300">
                    <Icon size={20} className="text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact,
  SiBootstrap, SiTailwindcss, SiNodedotjs, SiExpress,
  SiDotnet, SiMysql, SiMariadb,
  SiLinux, SiRedis, SiGit,
} from 'react-icons/si'
import { FiServer, FiDatabase, FiCloud, FiMonitor } from 'react-icons/fi'

const categories = [
  {
    title: 'Frontend',
    color: 'from-blue-500/10 to-cyan-500/10 dark:from-blue-900/20 dark:to-cyan-900/20',
    border: 'border-blue-100 dark:border-blue-800/40',
    iconColor: 'text-blue-600 dark:text-blue-400',
    skills: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React.js', icon: SiReact },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Backend',
    color: 'from-indigo-500/10 to-purple-500/10 dark:from-indigo-900/20 dark:to-purple-900/20',
    border: 'border-indigo-100 dark:border-indigo-800/40',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'C# / .NET', icon: SiDotnet },
      { name: '.NET Core', icon: SiDotnet },
      { name: 'Entity Framework', icon: FiServer },
      { name: 'ADO.NET', icon: FiServer },
      { name: 'MVC', icon: FiServer },
    ],
  },
  {
    title: 'Database',
    color: 'from-emerald-500/10 to-teal-500/10 dark:from-emerald-900/20 dark:to-teal-900/20',
    border: 'border-emerald-100 dark:border-emerald-800/40',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    skills: [
      { name: 'MS SQL Server', icon: FiDatabase },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MariaDB', icon: SiMariadb },
    ],
  },
  {
    title: 'Tools & Cloud',
    color: 'from-orange-500/10 to-amber-500/10 dark:from-orange-900/20 dark:to-amber-900/20',
    border: 'border-orange-100 dark:border-orange-800/40',
    iconColor: 'text-orange-600 dark:text-orange-400',
    skills: [
      { name: 'VS Code', icon: FiMonitor },
      { name: 'Visual Studio', icon: FiMonitor },
      { name: 'Azure Services', icon: FiCloud },
      { name: 'Redis', icon: SiRedis },
      { name: 'Linux / CLI', icon: SiLinux },
      { name: 'Git', icon: SiGit },
      { name: 'IIS', icon: FiServer },
    ],
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            label="Skills"
            title="My Technical Stack"
            subtitle="Technologies I work with to build full-stack applications from the ground up."
          />

          <div className="grid sm:grid-cols-2 gap-6">
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                custom={ci}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className={`p-6 rounded-2xl bg-gradient-to-br ${cat.color} border ${cat.border}`}
              >
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-sm tracking-wide uppercase">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map(({ name, icon: Icon }) => (
                    <motion.div
                      key={name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm cursor-default"
                    >
                      <Icon size={14} className={cat.iconColor} />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-200">{name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

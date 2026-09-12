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
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'C# / .NET Core', icon: SiDotnet },
      { name: 'Entity Framework', icon: FiServer },
      { name: 'ADO.NET', icon: FiServer },
      { name: 'MVC', icon: FiServer },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MS SQL Server', icon: FiDatabase },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MariaDB', icon: SiMariadb },
    ],
  },
  {
    title: 'Tools & Cloud',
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
                className="p-6 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/40 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300"
              >
                <h3 className="font-bold text-zinc-900 dark:text-white mb-4 text-xs tracking-wider uppercase">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map(({ name, icon: Icon }) => (
                    <motion.div
                      key={name}
                      whileHover={{ scale: 1.04, y: -2 }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60 shadow-sm cursor-default hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                    >
                      <Icon size={14} className="text-zinc-700 dark:text-zinc-300" />
                      <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">{name}</span>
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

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
    n: '01',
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
    n: '02',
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
    n: '03',
    skills: [
      { name: 'MS SQL Server', icon: FiDatabase },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MariaDB', icon: SiMariadb },
    ],
  },
  {
    title: 'Tools & Cloud',
    n: '04',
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
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="04"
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
                className="blueprint-frame p-6 border border-ink-900/10 dark:border-paper-100/10 hover:border-primary/40 transition-all duration-300 text-primary-dark dark:text-primary-light"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-mono text-[10px] text-ink-400 dark:text-paper-300/40 tabular">{cat.n}</span>
                  <h3 className="annotation">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map(({ name, icon: Icon }) => (
                    <motion.div
                      key={name}
                      whileHover={{ y: -2 }}
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-ink-900/10 dark:border-paper-100/10 cursor-default hover:border-primary/50 transition-colors"
                    >
                      <Icon size={14} className="text-ink-700 dark:text-paper-200" />
                      <span className="text-xs font-medium text-ink-700 dark:text-paper-200">{name}</span>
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

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionTitle from '../components/SectionTitle'
import { skillDomains } from '../data/skills'
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiDotnet,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiMysql,
  SiMariadb,
  SiRedis,
  SiLinux,
  SiGit,
  SiPostman,
} from 'react-icons/si'
import { FiServer, FiDatabase, FiLayout, FiCloud, FiShield } from 'react-icons/fi'

const ICONS = {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiDotnet,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiMysql,
  SiMariadb,
  SiRedis,
  SiLinux,
  SiGit,
  SiPostman,
  FiServer,
  FiDatabase,
  FiLayout,
  FiCloud,
  FiShield,
}

const DOMAIN_ICONS = {
  backend: FiServer,
  database: FiDatabase,
  frontend: FiLayout,
  'cloud-devops': FiCloud,
}

function SkillPill({ skill }) {
  const [hovered, setHovered] = useState(false)
  const IconComponent = ICONS[skill.iconKey] || FiServer

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-mono transition-all duration-200 cursor-default select-none border bg-white dark:bg-surface-900 shadow-2xs hover:shadow-sm"
      style={{
        borderColor: hovered ? skill.brandColor : undefined,
        backgroundColor: hovered ? `${skill.brandColor}12` : undefined,
      }}
    >
      <IconComponent
        size={13}
        className="transition-colors duration-200 flex-shrink-0"
        style={{
          color: hovered ? skill.brandColor : undefined,
        }}
      />
      <span
        className="font-medium transition-colors duration-200"
        style={{
          color: hovered ? skill.brandColor : undefined,
        }}
      >
        {skill.name}
      </span>
      {skill.primary && (
        <span
          className="w-1.5 h-1.5 rounded-full transition-colors duration-200"
          style={{
            backgroundColor: skill.brandColor,
          }}
        />
      )}
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-slate-50/50 dark:bg-surface-950">
      <div className="container-max">
        <SectionWrapper>
          <SectionTitle
            index="03"
            label="Technical Competencies"
            title="Full-Stack Technical Stack"
            subtitle="Technologies, frameworks, and architecture patterns applied daily across production systems and high-throughput databases."
          />

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {skillDomains.map((domain, idx) => {
              const DomainIcon = DOMAIN_ICONS[domain.id] || FiServer

              return (
                <motion.div
                  key={domain.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="card-surface p-4 sm:p-6 sm:p-7 hover:border-slate-400/80 dark:hover:border-slate-700 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Domain Header - Responsive flex wrap prevents badge crushing */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 mb-4 border-b border-slate-200/80 dark:border-slate-800">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-100 dark:bg-surface-800 group-hover:bg-primary/10 group-hover:text-primary transition-colors flex items-center justify-center text-slate-700 dark:text-slate-300 flex-shrink-0">
                          <DomainIcon size={16} />
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-snug">
                          {domain.title}
                        </h3>
                      </div>
                      <span className="self-start sm:self-auto text-[10px] sm:text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-surface-850 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-750 whitespace-nowrap shadow-2xs">
                        {domain.badge}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4 sm:mb-5 leading-relaxed">
                      {domain.description}
                    </p>

                    {/* Skill Tags with Authentic Hover Colors */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {domain.skills.map(s => (
                        <SkillPill key={s.name} skill={s} />
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-3.5 border-t border-slate-200/70 dark:border-slate-800 text-[10px] sm:text-[11px] font-mono text-slate-400 dark:text-slate-500 flex items-center justify-between">
                    <span>{domain.skills.length} Proficiencies</span>
                    <span className="text-primary dark:text-primary-light font-semibold">Hover to illuminate</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}

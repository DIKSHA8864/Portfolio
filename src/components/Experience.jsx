import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/portfolio'
import { useRole } from '../context/RoleContext'
import RoleBanner from './RoleBanner'
import Section from './Section'

export default function Experience() {
  const { role } = useRole()
  return (
    <Section id="experience" index="05" eyebrow="Experience" title="Where I've worked">
      <RoleBanner what="experience" />
      <ol className="relative ml-3 border-l border-line sm:ml-4">
        <motion.span
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-violet via-cyan to-transparent"
        />
        {experience.map((job, i) => (
          <motion.li
            key={job.company + job.period}
            initial={{ x: 24 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className={`relative pb-10 pl-8 transition-opacity duration-300 last:pb-0 sm:pl-12 ${role && !job.roles.includes(role) ? 'opacity-60' : ''}`}
          >
            <span className={`absolute -left-[9px] top-1.5 grid h-[17px] w-[17px] place-items-center rounded-full border ${job.current ? 'border-cyan bg-cyan-50' : 'border-violet/60 bg-card'}`} aria-hidden="true">
              <span className={`h-1.5 w-1.5 rounded-full ${job.current ? 'bg-cyan' : 'bg-violet'}`} />
            </span>

            <div className="glass rounded-2xl p-6 transition hover:border-violet/50 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-semibold sm:text-xl">
                    <Briefcase className="h-4 w-4 text-violet-ink" aria-hidden="true" />
                    {job.role}
                  </h3>
                  <p className="mt-1 text-cyan-ink">{job.company}</p>
                </div>
                <p className="flex items-center gap-2 font-mono text-xs text-muted sm:text-sm">
                  {job.current && <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-700">Current</span>}
                  {job.period}
                </p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed text-fg">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}

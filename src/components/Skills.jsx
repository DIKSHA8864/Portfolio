import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'
import { useRole } from '../context/RoleContext'
import { handleGlow } from '../hooks/useGlow'
import { getIcon } from './icons'
import RoleBanner from './RoleBanner'
import Section, { fadeUp, stagger } from './Section'

export default function Skills() {
  const { role } = useRole()

  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Technical skills"
      title="The toolkit"
      intro="Backend, frontend, data and AI. Skills are labelled honestly: hands-on means I've used it in projects or at work; exploring means I'm still learning it."
    >
      <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-muted">
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-cyan" aria-hidden="true" /> Hands-on</span>
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full border border-dashed border-amber-500" aria-hidden="true" /> Exploring</span>
      </div>
      <RoleBanner what="skills" />

      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {skillGroups.map((g) => {
          const Icon = getIcon(g.icon)
          const groupMatch = !role || g.skills.some((s) => s.roles.includes(role))
          return (
            <motion.article
              key={g.title}
              variants={fadeUp}
              onPointerMove={handleGlow}
              className={`glass glow-card group rounded-2xl p-5 transition-opacity duration-300 ${groupMatch ? '' : 'opacity-70'}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet/15 to-cyan/20 text-cyan-ink ring-1 ring-line">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-semibold leading-tight">{g.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {g.skills.map((s) => {
                  const match = !role || s.roles.includes(role)
                  const exploring = s.level === 'exploring'
                  return (
                    <li
                      key={s.name}
                      title={exploring ? 'Exploring: learning, not yet used in production' : 'Hands-on: used in projects or at work'}
                      className={`chip text-[12.5px] transition ${exploring ? 'border-dashed !border-amber-500 text-amber-800' : ''} ${
                        role && match ? '!border-violet/50 bg-violet-soft text-violet-ink' : ''
                      } ${match ? '' : '!border-dashed !bg-page !text-muted'}`}
                    >
                      {s.name}
                      {exploring && <span className="sr-only"> (exploring)</span>}
                    </li>
                  )
                })}
              </ul>
            </motion.article>
          )
        })}
      </motion.div>
    </Section>
  )
}

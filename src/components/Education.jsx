import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import { handleGlow } from '../hooks/useGlow'
import Section, { fadeUp, stagger } from './Section'

export default function Education() {
  return (
    <Section id="education" index="07" eyebrow="Education" title="Academic foundation">
      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-5 md:grid-cols-2"
      >
        {education.map((e) => (
          <motion.article key={e.degree} variants={fadeUp} onPointerMove={handleGlow} className="glass glow-card flex flex-col rounded-2xl p-6 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/15 to-azure/20 text-violet-ink ring-1 ring-line">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-sm text-muted">{e.period}</span>
            </div>
            <h3 className="text-lg font-semibold leading-snug sm:text-xl">{e.degree}</h3>
            <p className="mt-2 text-fg">{e.institution}</p>
            {e.university && <p className="mt-1 text-sm text-muted">{e.university}</p>}
            {e.detail && (
              <p className="mt-5 inline-flex w-fit rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs text-cyan-ink">{e.detail}</p>
            )}
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}

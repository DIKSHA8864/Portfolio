import { motion } from 'framer-motion'
import { about } from '../data/portfolio'
import Section, { fadeUp, stagger } from './Section'

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About me" title={<>Software first, <span className="gradient-text">AI where it counts.</span></>}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="space-y-5 text-base leading-relaxed text-fg sm:text-lg"
        >
          {about.paragraphs.map((p) => (
            <motion.p key={p.slice(0, 24)} variants={fadeUp}>{p}</motion.p>
          ))}
        </motion.div>

        <motion.dl
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="glass h-fit divide-y divide-line rounded-2xl"
        >
          {about.facts.map((f) => (
            <motion.div key={f.label} variants={fadeUp} className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{f.label}</dt>
              <dd className="font-medium text-heading sm:text-right">{f.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </Section>
  )
}

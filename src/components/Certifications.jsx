import { motion } from 'framer-motion'
import { Award, ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/portfolio'
import { handleGlow } from '../hooks/useGlow'
import Section, { fadeUp, stagger } from './Section'

export default function Certifications() {
  return (
    <Section
      id="certifications"
      index="08"
      eyebrow="Certifications & learning"
      title="Always learning"
      intro="Certifications, job simulations and programs that rounded out my training."
    >
      <motion.ul
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {certifications.map((c) => {
          const Wrapper = c.url ? 'a' : 'div'
          const linkProps = c.url ? { href: c.url, target: '_blank', rel: 'noopener noreferrer' } : {}
          return (
            <motion.li key={c.title} variants={fadeUp}>
              <Wrapper {...linkProps} onPointerMove={handleGlow} className="glass glow-card group flex h-full gap-4 rounded-2xl p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-card text-cyan-ink ring-1 ring-line">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-violet-ink">{c.type}</p>
                  <h3 className="mt-1 font-medium leading-snug">
                    {c.title}
                    {c.url && <ArrowUpRight className="ml-1 inline h-4 w-4 text-muted transition group-hover:text-cyan-ink" aria-hidden="true" />}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{c.issuer}</p>
                </div>
              </Wrapper>
            </motion.li>
          )
        })}
      </motion.ul>
    </Section>
  )
}

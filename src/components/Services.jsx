import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { services } from '../data/portfolio'
import { useRole } from '../context/RoleContext'
import { handleGlow } from '../hooks/useGlow'
import { getIcon } from './icons'
import Section, { fadeUp, stagger } from './Section'

export default function Services() {
  const { setContactSubject } = useRole()

  return (
    <Section
      id="services"
      index="06"
      eyebrow="Freelance"
      title={<>What I can build <span className="gradient-text">for you</span></>}
      intro="Available for freelance and contract work. I can take a feature or a whole product from idea to a working, documented build."
    >
      <motion.ul
        variants={stagger(0.05)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {services.map((s) => {
          const Icon = getIcon(s.icon)
          return (
            <motion.li key={s.title} variants={fadeUp} onPointerMove={handleGlow} className="glass glow-card rounded-2xl p-5 sm:p-6">
              <Icon className="h-5 w-5 text-cyan-ink" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg">{s.text}</p>
            </motion.li>
          )
        })}
      </motion.ul>

      <motion.div
        initial={{ y: 20 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mt-10 overflow-hidden rounded-2xl border border-violet/30 bg-gradient-to-br from-violet-soft via-white to-cyan-50 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8"
      >
        <div>
          <h3 className="text-xl font-semibold sm:text-2xl">Have a project in mind?</h3>
          <p className="mt-2 text-fg">Tell me what you need and I&apos;ll reply with how I&apos;d approach it.</p>
        </div>
        <a
          href="#contact"
          onClick={() => setContactSubject('Freelance project enquiry')}
          className="btn-primary mt-5 w-full shrink-0 sm:mt-0 sm:w-auto"
        >
          Let&apos;s Work Together <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </motion.div>
    </Section>
  )
}

import { motion } from 'framer-motion'

export const fadeUp = {
  // Content stays fully visible at rest; it only slides into place.
  hidden: { opacity: 1, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export const stagger = (gap = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
})

/** Section wrapper with a numbered, monospace eyebrow and an animated title. */
export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-24 sm:py-28 ${className}`}>
      <div className="container-x">
        <motion.header
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <motion.p variants={fadeUp} className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan-ink">
            <span className="text-violet-ink">{index}</span>
            <span className="h-px w-8 bg-gradient-to-r from-violet to-cyan" aria-hidden="true" />
            {eyebrow}
          </motion.p>
          <motion.h2 id={`${id}-title`} variants={fadeUp} className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </motion.h2>
          {intro && (
            <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-fg sm:text-lg">
              {intro}
            </motion.p>
          )}
        </motion.header>
        {children}
      </div>
    </section>
  )
}

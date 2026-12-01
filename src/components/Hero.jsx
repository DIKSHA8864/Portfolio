import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react'
import { profile, about, profileCard } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import NeuralField from './NeuralField'
import { fadeUp, stagger } from './Section'

function useTypewriter(words, { type = 70, erase = 35, hold = 1600 } = {}) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0, len = words[0].length, deleting = false, t
    const tick = () => {
      const word = words[i]
      if (!deleting && len === word.length) { deleting = true; t = setTimeout(tick, hold); return }
      if (deleting && len === 0) { deleting = false; i = (i + 1) % words.length }
      len += deleting ? -1 : 1
      setText(words[i].slice(0, len))
      t = setTimeout(tick, deleting ? erase : type)
    }
    t = setTimeout(tick, hold)
    return () => clearTimeout(t)
  }, [words, type, erase, hold])
  return text
}

/** A "model card" styled like an inference console: facts only, no metrics. */
function ProfileConsole() {
  const lines = Object.entries(profileCard).map(([k, v]) => [k, JSON.stringify(v).replace(/,/g, ', ')])
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="glass relative w-full max-w-md rounded-2xl p-1 shadow-[0_24px_60px_-28px_rgba(124,58,237,0.35)]"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">profile.json</span>
      </div>
      <pre className="whitespace-pre-wrap break-words px-5 py-5 font-mono text-[12.5px] leading-7 sm:text-[13px]">
        <code>
          <span className="text-muted">{'{'}</span>
          {'\n'}
          {lines.map(([k, v], i) => (
            <motion.span
              key={k}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.12 }}
              className="block pl-4 -indent-0"
            >
              <span className="text-violet-ink">"{k}"</span>
              <span className="text-muted">: </span>
              <span className="text-cyan-ink">{v}</span>
              {i < lines.length - 1 && <span className="text-muted">,</span>}
            </motion.span>
          ))}
          <span className="text-muted">{'}'}</span>
        </code>
      </pre>
    </motion.div>
  )
}

export default function Hero() {
  const role = useTypewriter(profile.roles)

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <NeuralField className="absolute inset-0 h-full w-full opacity-30" />

      <div className="container-x relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={stagger(0.12)} initial="hidden" animate="show" className="min-w-0">
          <motion.p variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs text-nav shadow-sm sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {about.facts[1].value}
          </motion.p>

          <motion.h1 variants={fadeUp} className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-3 text-lg font-medium text-nav sm:text-xl">{profile.headline}</motion.p>

          <motion.p variants={fadeUp} className="mt-4 font-mono text-base text-heading sm:text-xl" aria-label={profile.roles.join(', ')}>
            <span className="text-violet-ink" aria-hidden="true">&gt; </span>
            <span aria-hidden="true">{role}</span>
            <span className="caret" aria-hidden="true" />
          </motion.p>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-fg sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.ul variants={fadeUp} className="mt-6 flex flex-wrap gap-2" aria-label="Roles">
            {profile.roles.map((r) => (
              <li key={r} className="chip">{r}</li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#projects" className="btn-primary group">
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href={profile.resumeUrl} download className="btn-ghost">
              <Download className="h-4 w-4" aria-hidden="true" /> Download Resume
            </a>
            <div className="flex gap-2 sm:ml-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile (opens in a new tab)">
                <GithubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile (opens in a new tab)">
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cyan-ink" aria-hidden="true" /> {profile.location}
            </span>
            <a href="#roles" className="group inline-flex items-center gap-1.5 text-fg transition hover:text-violet-ink">
              Hiring? Explore my work by role
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        <div className="flex min-w-0 justify-center lg:justify-end [perspective:1200px]">
          <ProfileConsole />
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-violet-ink md:block">
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }} className="block">
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </a>
    </section>
  )
}

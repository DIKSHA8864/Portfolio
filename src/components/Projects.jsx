import { useId, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, ExternalLink, FolderGit2 } from 'lucide-react'
import { profile, projects, roles } from '../data/portfolio'
import { useRole } from '../context/RoleContext'
import { handleGlow } from '../hooks/useGlow'
import { GithubIcon } from './BrandIcons'
import Section from './Section'

function Detail({ label, children }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-ink">{label}</dt>
      <dd className="mt-1 leading-relaxed text-fg">{children}</dd>
    </div>
  )
}

function ProjectCard({ p, role }) {
  const [open, setOpen] = useState(false)
  const detailsId = useId()
  const score = role ? p.relevance?.[role] ?? 0 : 0
  const hasDetails = p.built || p.implementation

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handleGlow}
      className="glass glow-card group flex flex-col rounded-2xl p-6 sm:p-7"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card text-violet-ink ring-1 ring-line transition group-hover:text-cyan-ink">
          <FolderGit2 className="h-5 w-5" aria-hidden="true" />
        </span>
        {score >= 3 && (
          <span className="rounded-full border border-cyan/40 bg-cyan-50 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-cyan-ink">Strong match</span>
        )}
      </div>

      <h3 className="text-xl font-semibold tracking-tight">
        {p.live ? (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-cyan-ink">
            {p.title}
            <ArrowUpRight className="h-4 w-4 opacity-60 transition group-hover:opacity-100" aria-hidden="true" />
          </a>
        ) : p.title}
      </h3>
      {p.tagline && <p className="mt-1 text-sm text-violet-ink">{p.tagline}</p>}

      <p className="mt-4 leading-relaxed text-fg">{p.problem ?? p.description}</p>

      {p.features?.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm text-fg">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      )}

      {hasDetails && (
        <>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={detailsId}
            className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-fg transition hover:text-violet-ink"
          >
            {open ? 'Hide build details' : 'How I built it'}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.dl
                id={detailsId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 overflow-hidden text-sm"
              >
                <div className="h-1" />
                {p.built && <Detail label="What I developed">{p.built}</Detail>}
                {p.implementation && <Detail label="Technical implementation">{p.implementation}</Detail>}
              </motion.dl>
            )}
          </AnimatePresence>
        </>
      )}

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {p.tech.map((t) => (
          <li key={t} className="rounded-md bg-violet-soft px-2 py-1 font-mono text-[11.5px] text-violet-ink">{t}</li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-4 border-t border-line pt-5 [&:not(:first-child)]:mt-6">
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-fg transition hover:text-violet-ink" aria-label={`${p.title} source on GitHub (opens in a new tab)`}>
            <GithubIcon className="h-4 w-4" /> Code
          </a>
        )}
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-cyan-ink transition hover:text-violet-ink" aria-label={`${p.title} live site (opens in a new tab)`}>
            <ExternalLink className="h-4 w-4" aria-hidden="true" /> Live
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { role, setRole } = useRole()
  const [showAll, setShowAll] = useState(false)

  const list = useMemo(() => {
    if (!role) return projects
    return projects
      .filter((p) => (p.relevance?.[role] ?? 0) >= 2)
      .sort((a, b) => (b.relevance[role] ?? 0) - (a.relevance[role] ?? 0))
  }, [role])

  const visible = showAll || role ? list : list.filter((p) => p.featured)
  const hiddenCount = list.length - visible.length

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Projects"
      title={<>Things I&apos;ve <span className="gradient-text">built</span></>}
      intro="Complete, working applications: the problem, what I built, and how. Filter by the role you're hiring for to see the most relevant first."
    >
      <div role="group" aria-label="Filter projects by role" className="mb-8 flex flex-wrap gap-2">
        {[{ id: null, short: 'All' }, ...roles].map((r) => (
          <button
            key={r.id ?? 'all'}
            type="button"
            onClick={() => setRole(r.id)}
            aria-pressed={role === r.id}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${role === r.id ? 'font-medium text-violet-ink' : 'border border-line bg-card text-nav hover:border-violet/50 hover:bg-violet-soft/60 hover:text-violet-ink'}`}
          >
            {role === r.id && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full border border-violet/50 bg-violet-soft" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
            )}
            {r.short}
          </button>
        ))}
      </div>

      <motion.div layout className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => <ProjectCard key={p.title} p={p} role={role} />)}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        {hiddenCount > 0 && (
          <button type="button" onClick={() => setShowAll(true)} className="btn-ghost">
            Show {hiddenCount} more project{hiddenCount > 1 ? 's' : ''}
          </button>
        )}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          <GithubIcon className="h-4 w-4" /> More on GitHub
        </a>
      </div>
    </Section>
  )
}

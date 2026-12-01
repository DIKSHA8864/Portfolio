import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Briefcase, CheckCircle2, FolderGit2, LayoutGrid } from 'lucide-react'
import { experience, projects, roles, skillGroups } from '../data/portfolio'
import { useRole } from '../context/RoleContext'
import { getIcon } from './icons'
import Section from './Section'

function skillsFor(roleId) {
  const seen = new Set()
  const out = []
  for (const g of skillGroups) {
    for (const s of g.skills) {
      if (s.level === 'hands-on' && s.roles.includes(roleId) && !seen.has(s.name)) {
        seen.add(s.name)
        out.push(s.name)
      }
    }
  }
  return out.slice(0, 12)
}

function projectsFor(roleId) {
  return projects
    .filter((p) => (p.relevance?.[roleId] ?? 0) >= 2)
    .sort((a, b) => (b.relevance[roleId] ?? 0) - (a.relevance[roleId] ?? 0))
    .slice(0, 4)
}

function RolePanel({ role }) {
  const skills = useMemo(() => skillsFor(role.id), [role.id])
  const topProjects = useMemo(() => projectsFor(role.id), [role.id])
  const jobs = experience.filter((e) => e.roles.includes(role.id))

  return (
    <motion.div
      key={role.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      id="role-panel"
      role="tabpanel"
      aria-labelledby={`role-tab-${role.id}`}
      className="glass grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]"
    >
      <div className="min-w-0">
        <h3 className="text-xl font-semibold sm:text-2xl">{role.label}</h3>
        <p className="mt-3 leading-relaxed text-fg">{role.summary}</p>

        <h4 className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-muted">What I&apos;ve done</h4>
        <ul className="mt-3 space-y-3">
          {role.contributions.map((c) => (
            <li key={c} className="flex gap-3 leading-relaxed text-fg">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-ink" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>

        <h4 className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-muted">Key technologies</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {skills.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
      </div>

      <div className="min-w-0 space-y-7">
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Most relevant projects</h4>
          <ul className="mt-3 space-y-2">
            {topProjects.map((p) => (
              <li key={p.title}>
                <a href="#projects" className="group flex items-center gap-3 rounded-xl border border-line bg-page px-4 py-3 transition hover:border-violet/40 hover:bg-violet-soft/60">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-violet-ink" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-heading">{p.title}</span>
                    <span className="block truncate text-sm text-muted">{p.tagline}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-violet-ink" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Relevant experience</h4>
          <ul className="mt-3 space-y-2">
            {jobs.map((j) => (
              <li key={j.company} className="flex items-start gap-3 text-sm">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-cyan-ink" aria-hidden="true" />
                <span>
                  <span className="font-medium text-heading">{j.role}</span>
                  <span className="text-muted"> · {j.company} · {j.period}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <a href="#projects" className="btn-primary w-full sm:w-auto">
          See all matching projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  )
}

export default function RoleExplorer() {
  const { role, setRole } = useRole()
  const active = roles.find((r) => r.id === role)

  const onKeyDown = (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return
    const ids = [null, ...roles.map((r) => r.id)]
    const i = ids.indexOf(role)
    const next = ids[(i + (e.key === 'ArrowRight' ? 1 : -1) + ids.length) % ids.length]
    setRole(next)
    document.getElementById(`role-tab-${next ?? 'all'}`)?.focus()
  }

  return (
    <Section
      id="roles"
      index="02"
      eyebrow="Explore by role"
      title={<>Hiring for a <span className="gradient-text">specific role?</span></>}
      intro="Pick the role you're hiring for. The skills, projects and experience across the page will highlight what's relevant to it."
    >
      <div role="tablist" aria-label="Choose a role" onKeyDown={onKeyDown} className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {[{ id: null, short: 'Everything', icon: null }, ...roles].map((r) => {
          const Icon = r.icon ? getIcon(r.icon) : LayoutGrid
          const selected = role === r.id
          return (
            <button
              key={r.id ?? 'all'}
              id={`role-tab-${r.id ?? 'all'}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="role-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setRole(r.id)}
              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-sm transition ${
                selected ? 'border-violet/60 bg-violet-soft font-medium text-violet-ink shadow-sm' : 'border-line-strong bg-card text-nav hover:border-violet/50 hover:bg-violet-soft/50 hover:text-violet-ink'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${selected ? 'text-violet-ink' : 'text-muted'}`} aria-hidden="true" />
              <span className="leading-tight">{r.short}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {active ? (
          <RolePanel key={active.id} role={active} />
        ) : (
          <motion.div
            key="all"
            id="role-panel"
            role="tabpanel"
            aria-labelledby="role-tab-all"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {roles.map((r) => {
              const Icon = getIcon(r.icon)
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className="glass group flex flex-col rounded-2xl p-5 text-left transition hover:-translate-y-1 hover:border-violet/40"
                >
                  <Icon className="h-5 w-5 text-cyan-ink" aria-hidden="true" />
                  <span className="mt-4 font-semibold leading-snug text-heading">{r.label}</span>
                  <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{r.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-violet-ink transition group-hover:text-violet-ink">
                    View <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}

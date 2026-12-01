import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import useActiveSection from '../hooks/useActiveSection'

const ids = navLinks.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'border-b border-line bg-white/85 shadow-[0_1px_12px_-6px_rgba(15,23,42,0.12)] backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5 font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet to-cyan font-mono text-sm text-white">DK</span>
          <span className="hidden text-heading sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${active === l.id ? 'font-medium text-violet-ink' : 'text-nav hover:bg-slate-100 hover:text-heading'}`}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-lg bg-violet-soft ring-1 ring-violet/20" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resumeUrl} download className="hidden items-center gap-2 rounded-lg border border-violet/40 bg-violet-soft px-3.5 py-2 text-sm font-medium text-violet-ink transition hover:-translate-y-0.5 hover:border-violet hover:bg-white sm:inline-flex">
            <Download className="h-4 w-4" aria-hidden="true" /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="icon-btn lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-page lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
              className="container-x flex flex-col gap-1 pt-6"
            >
              {navLinks.map((l, i) => (
                <motion.li key={l.id} variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 rounded-xl px-3 py-3 text-2xl font-medium transition-colors ${active === l.id ? 'text-violet-ink' : 'text-nav hover:text-violet-ink'}`}
                  >
                    <span className="font-mono text-xs text-violet-ink">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="mt-6 px-3">
                <a href={profile.resumeUrl} download className="btn-primary w-full" onClick={() => setOpen(false)}>
                  <Download className="h-4 w-4" aria-hidden="true" /> Download Resume
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

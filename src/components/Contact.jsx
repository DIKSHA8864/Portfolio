import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useRole } from '../context/RoleContext'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import Section, { fadeUp, stagger } from './Section'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Please enter a valid email address.'
  if (!v.subject.trim()) errors.subject = 'Please add a subject.'
  if (v.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

function Field({ id, label, error, as = 'input', ...props }) {
  const Tag = as
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-nav">{label}</label>
      <Tag
        id={id}
        name={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`field ${error ? '!border-rose-500' : ''}`}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-600">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [copied, setCopied] = useState(false)
  const { contactSubject } = useRole()

  // Prefill the subject when a CTA elsewhere (e.g. Services) sets one.
  useEffect(() => {
    if (contactSubject) setValues((v) => (v.subject ? v : { ...v, subject: contactSubject }))
  }, [contactSubject])

  const onChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    if (!profile.formEndpoint) {
      // No backend configured: hand off to the visitor's email app.
      const body = `${values.message}\n\n— ${values.name} (${values.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <Section
      id="contact"
      index="09"
      eyebrow="Contact"
      title={<>Let&apos;s build something <span className="gradient-text">intelligent.</span></>}
      intro="Hiring for a software, backend or AI role, or need something built? I'd love to hear about it."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
          <motion.div variants={fadeUp} className="glass rounded-2xl p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Email</p>
            <p className="mt-2 break-all text-lg font-medium text-heading">{profile.email}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail className="h-4 w-4" aria-hidden="true" /> Email me
              </a>
              <button type="button" onClick={copyEmail} className="btn-ghost" aria-live="polite">
                {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </motion.div>

          {[
            { href: profile.linkedin, label: 'LinkedIn', handle: profile.linkedinHandle, Icon: LinkedinIcon },
            { href: profile.github, label: 'GitHub', handle: profile.githubHandle, Icon: GithubIcon },
          ].map(({ href, label, handle, Icon }) => (
            <motion.a
              key={label}
              variants={fadeUp}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:border-violet/40"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-card text-nav ring-1 ring-line transition group-hover:text-violet-ink">
                <Icon />
              </span>
              <span>
                <span className="block font-medium text-heading">{label}</span>
                <span className="block text-sm text-muted">{handle}</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.form
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
          noValidate
          className="glass space-y-5 rounded-2xl p-6 sm:p-8"
          aria-label="Contact form"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Name" autoComplete="name" value={values.name} onChange={onChange} error={errors.name} placeholder="Your name" />
            <Field id="email" label="Email" type="email" autoComplete="email" value={values.email} onChange={onChange} error={errors.email} placeholder="you@company.com" />
          </div>
          <Field id="subject" label="Subject" value={values.subject} onChange={onChange} error={errors.subject} placeholder="What's this about?" />
          <Field id="message" label="Message" as="textarea" rows={5} value={values.message} onChange={onChange} error={errors.message} placeholder="Tell me about the role or project…" className="resize-y" />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
              {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === 'sent' && (
                <span className="text-emerald-700">
                  {profile.formEndpoint ? 'Thanks! Your message was sent.' : 'Opening your email app to send the message…'}
                </span>
              )}
              {status === 'error' && <span className="text-rose-600">Something went wrong. Please email me directly.</span>}
            </p>
          </div>
        </motion.form>
      </div>
    </Section>
  )
}

import { X } from 'lucide-react'
import { roleById, useRole } from '../context/RoleContext'

/** Small notice shown in a section while a role filter is active. */
export default function RoleBanner({ what }) {
  const { role, setRole } = useRole()
  if (!role) return null
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-violet/30 bg-violet-soft px-4 py-2.5 text-sm" role="status">
      <span className="text-fg">
        Highlighting {what} for <strong className="font-semibold text-heading">{roleById[role].label}</strong>
      </span>
      <button type="button" onClick={() => setRole(null)} className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 font-medium text-violet-ink transition hover:bg-white">
        <X className="h-3.5 w-3.5" aria-hidden="true" /> Show all
      </button>
    </div>
  )
}

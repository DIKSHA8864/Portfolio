import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { roles } from '../data/portfolio'

const RoleContext = createContext(null)
const validIds = new Set(roles.map((r) => r.id))

function readRoleFromUrl() {
  if (typeof window === 'undefined') return null
  const r = new URLSearchParams(window.location.search).get('role')
  return validIds.has(r) ? r : null
}

/**
 * Shared "which role is the visitor hiring for" state. Selecting a role
 * highlights skills, reorders projects and highlights experience. The choice
 * is mirrored to ?role=<id> so a recruiter-specific link can be shared.
 */
export function RoleProvider({ children }) {
  const [role, setRoleState] = useState(readRoleFromUrl)
  const [contactSubject, setContactSubject] = useState('')

  const setRole = useCallback((id) => {
    setRoleState(validIds.has(id) ? id : null)
  }, [])

  useEffect(() => {
    try {
      const url = new URL(window.location.href)
      if (role) url.searchParams.set('role', role)
      else url.searchParams.delete('role')
      window.history.replaceState(null, '', url)
    } catch {
      /* some embedded viewers disallow history updates */
    }
  }, [role])

  return (
    <RoleContext.Provider value={{ role, setRole, contactSubject, setContactSubject }}>
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole must be used inside RoleProvider')
  return ctx
}

export const roleById = Object.fromEntries(roles.map((r) => [r.id, r]))

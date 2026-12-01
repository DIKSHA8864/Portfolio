import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS and Framer Motion.</p>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub (opens in a new tab)"><GithubIcon className="h-4 w-4" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn (opens in a new tab)"><LinkedinIcon className="h-4 w-4" /></a>
          <a href="#top" className="icon-btn" aria-label="Back to top"><ArrowUp className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  )
}

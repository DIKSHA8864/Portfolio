# Diksha Kumari — Portfolio

Personal portfolio of **Diksha Kumari**, AI/ML Engineer and GenAI developer.

Built with React 19, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Editing content

All text, links and lists live in **`src/data/portfolio.js`**: profile, roles, about, skills,
projects, experience, services, education and certifications. Edit that file; no component
changes are needed. Projects with `featured: false` appear behind the "Show more" button.

The resume download serves `public/Diksha_Kumari_Resume.pdf`. Replace that file to update it.

## Configuration

Copy `.env.example` to `.env`:

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_EMAIL` | Email used by the contact button and form fallback. |
| `VITE_FORM_ENDPOINT` | Optional form backend (e.g. Formspree). If empty, the contact form opens the visitor's email app with the message pre-filled. |

## Structure

```
src/
  data/portfolio.js      # all content
  components/            # one component per section + shared pieces
  hooks/                 # active-section tracking, card glow
public/                  # favicon, robots.txt, resume PDF
```

## Deploying

The site is static. `npm run build` and host `dist/` on Vercel, Netlify,
Cloudflare Pages or GitHub Pages (for a project page, set `base` in `vite.config.js`).

## Role-based view

Visitors pick a role (Full Stack, Backend, AI & ML, GenAI & LLM, Software Engineering)
in the "Explore by role" section or the project filters. The page then highlights
matching skills and experience and shows projects ordered by `relevance` for that role
(projects scoring 2 or more appear). The choice is reflected in the URL, so you can
send a recruiter a direct link such as `/?role=backend`.

Skills carry an honest `level`: `hands-on` (used in projects or at work) or `exploring`.

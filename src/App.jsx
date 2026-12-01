import { MotionConfig } from 'framer-motion'
import { RoleProvider } from './context/RoleContext'
import RoleExplorer from './components/RoleExplorer'
import Services from './components/Services'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RoleProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <RoleExplorer />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      </RoleProvider>
    </MotionConfig>
  )
}

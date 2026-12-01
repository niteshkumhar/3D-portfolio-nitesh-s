import { useState } from 'react'
import './App.css'
import AboutSection from './components/ui/sections/AboutSection'
import CapabilitiesSection from './components/ui/sections/CapabilitiesSection'
import CertificatesSection from './components/ui/sections/CertificatesSection'
import ContactSection from './components/ui/sections/ContactSection'
import EducationSection from './components/ui/sections/EducationSection'
import HeroSection from './components/ui/sections/HeroSection'
import ProjectsSection from './components/ui/sections/ProjectsSection'
import SmoothScroll from './components/ui/SmoothScroll'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  return (
    <div className="portfolio" data-theme={theme}>
      <SmoothScroll />
      <div className="screen-grain" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Nitesh Kumhar, home">
          <span className="brand-mark">N</span>
          <span>NITESH KUMHAR<span className="brand-dot">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {[
            ['01', 'About', '#about'],
            ['02', 'Skills', '#skills'],
            ['03', 'Projects', '#projects'],
            ['04', 'Contact', '#contact'],
          ].map(([number, label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              <span>{number}</span>{label}
            </a>
          ))}
          <a className="nav-resume" href="/Nitesh-Kumhar-Resume.pdf" download onClick={() => setMenuOpen(false)}>
            RESUME <span aria-hidden="true">↓</span>
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'light'}
            onClick={() => {
              setTheme((current) => current === 'dark' ? 'light' : 'dark')
              setMenuOpen(false)
            }}
          >
            <span className="theme-toggle-icon" aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
            <span>{theme === 'dark' ? 'LIGHT' : 'DARK'} MODE</span>
          </button>
        </nav>
      </header>

      <main>
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <EducationSection />
        <CertificatesSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default App

import { useState, useEffect } from 'react'

const navLinks = [
  { to: '#home',       label: 'Home' },
  { to: '#skills',     label: 'Skills' },
  { to: '#experience', label: 'Experience' },
  { to: '#projects',   label: 'Projects' },
  { to: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      
      const sections = navLinks.map(link => link.to.substring(1))
      let current = ''
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = section
          }
        }
      }
      if (current && current !== activeSection) {
        setActiveSection(current)
      }
    }
    
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [activeSection])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-strong shadow-lg shadow-black/30 py-3'
          : 'py-5 bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group" aria-label="Ahmad Husein Alatas home">
          <div className="relative w-10 h-10 rounded-2xl bg-qa-panel border border-qa-pass/35 flex items-center justify-center shadow-lg shadow-qa-pass/15 group-hover:-translate-y-0.5 group-hover:border-qa-pass/70 group-hover:shadow-qa-pass/30 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-qa-pass/25 via-transparent to-accent-400/20" />
            <span className="relative font-mono font-black text-qa-light text-sm tracking-tight">AH</span>
            <span className="absolute -right-1 -bottom-1 w-5 h-5 rounded-full bg-qa-pass text-qa-bg flex items-center justify-center shadow-lg shadow-qa-pass/30">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-extrabold text-qa-light text-base tracking-tight">
              Ahmad Husein
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-qa-pass/80 mt-1">
              QA Engineer
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label }) => {
            const isActive = activeSection === to.substring(1)
            return (
              <li key={to}>
                <a
                  href={to}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 transform flex items-center justify-center gap-2 ${
                    isActive
                      ? 'scale-105 bg-emerald-500/10 text-qa-active border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] -translate-y-0.5'
                      : 'scale-100 text-gray-400 hover:text-qa-light hover:bg-white/5 border border-transparent hover:-translate-y-0.5'
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />}
                  {label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-xl text-qa-muted hover:text-qa-light hover:bg-qa-border/50 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          <a
            href="/cv.pdf"
            download
            className="btn-outline text-sm px-4 py-2.5"
            aria-label="Download CV"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>CV</span>
          </a>
          <a
            href="#contact"
            className="btn-primary text-sm px-5 py-2.5"
          >
            <span>Hire Me</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="navbar-mobile-toggle"
          className="md:hidden p-2 rounded-xl glass text-qa-muted hover:text-qa-light transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass-strong mx-4 mt-2 mb-4 rounded-2xl p-4 flex flex-col gap-1">
          {navLinks.map(({ to, label }) => {
            const isActive = activeSection === to.substring(1)
            return (
              <a
                key={to}
                href={to}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 transform flex items-center gap-2 ${
                  isActive
                    ? 'scale-[1.02] bg-emerald-500/10 text-qa-active border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] translate-x-1'
                    : 'scale-100 text-gray-400 hover:text-qa-light hover:bg-white/5 border border-transparent hover:translate-x-1'
                }`}
              >
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />}
                {label}
              </a>
            )
          })}
          <div className="flex gap-2 mt-2">
            <button 
              onClick={() => { toggleTheme(); setMenuOpen(false); }}
              className="btn-outline flex-none justify-center px-3 py-2"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
            <a href="/cv.pdf" download onClick={() => setMenuOpen(false)} className="btn-outline flex-1 justify-center text-sm py-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              CV
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary flex-1 justify-center text-sm py-2">
              Hire Me →
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

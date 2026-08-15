import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/home',       label: 'Home' },
  { to: '/skills',     label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects',   label: 'Projects' },
  { to: '/contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [location])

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
        <NavLink to="/home" className="flex items-center gap-3 group" aria-label="Ahmad Husein Alatas home">
          <div className="relative w-10 h-10 rounded-2xl bg-[#101721] border border-qa-pass/35 flex items-center justify-center shadow-lg shadow-qa-pass/15 group-hover:-translate-y-0.5 group-hover:border-qa-pass/70 group-hover:shadow-qa-pass/30 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-qa-pass/25 via-transparent to-accent-400/20" />
            <span className="relative font-mono font-black text-white text-sm tracking-tight">AH</span>
            <span className="absolute -right-1 -bottom-1 w-5 h-5 rounded-full bg-qa-pass text-qa-bg flex items-center justify-center shadow-lg shadow-qa-pass/30">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-extrabold text-white text-base tracking-tight">
              Ahmad Husein
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-qa-pass/80 mt-1">
              QA Engineer
            </span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 transform flex items-center justify-center gap-2 ${
                    isActive
                      ? 'scale-105 bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] -translate-y-0.5'
                      : 'scale-100 text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:-translate-y-0.5'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />}
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="/contact"
          className="hidden md:inline-flex btn-primary text-sm px-5 py-2.5"
        >
          <span>Hire Me</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>

        {/* Mobile Hamburger */}
        <button
          id="navbar-mobile-toggle"
          className="md:hidden p-2 rounded-xl glass text-dark-200 hover:text-white transition-colors"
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
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 transform flex items-center gap-2 ${
                  isActive
                    ? 'scale-[1.02] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] translate-x-1'
                    : 'scale-100 text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:translate-x-1'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />}
                  {label}
                </>
              )}
            </NavLink>
          ))}
          <a href="/contact" className="btn-primary mt-2 justify-center text-sm">
            Hire Me →
          </a>
        </div>
      </div>
    </header>
  )
}

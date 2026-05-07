import { useState, useEffect } from 'react'
import { Menu, X, Briefcase } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Agency', href: '#agency' },
  { label: 'Services', href: '#services' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)

      const sectionIds = navLinks.map((l) => l.href.replace('#', ''))
      let current = '#home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) current = `#${id}`
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur shadow-lg shadow-black/40'
          : 'bg-charcoal-light'
      } border-b border-gray-700`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('#home')}
          className="flex items-center gap-2 group"
        >
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center group-hover:scale-105 transition-transform">
            <Briefcase size={18} className="text-black" />
          </div>
          <div className="text-left">
            <div className="font-poppins font-800 text-white text-sm leading-tight">
              Ovais Traders
            </div>
            <div className="text-accent text-xs font-semibold">
              License No: 0834 / RWP
            </div>
          </div>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 ${
                  active === link.href
                    ? 'text-accent bg-accent/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://wa.me/923008505501"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex btn-glow items-center gap-2 text-sm"
        >
          Apply Now
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-charcoal-light border-t border-gray-700 px-4 pb-4">
          <ul className="flex flex-col gap-1 mt-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className={`w-full text-left px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                    active === link.href
                      ? 'text-accent bg-accent/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/923008505501"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow inline-block mt-3 w-full text-center text-sm"
          >
            Apply via WhatsApp
          </a>
        </div>
      )}
    </nav>
  )
}
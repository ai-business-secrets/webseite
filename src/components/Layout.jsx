import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import logo from '../img/logovector.svg'
import NewsletterModal from './NewsletterModal'
import ChatBot from './ChatBot'

const navLinks = [
  { to: '/#work', label: 'Themen', description: 'Wo KI wirkt – Sales, Marketing, Systeme.' },
  { to: '/#services', label: 'Fokus', description: 'Vier Säulen: Sales, Marketing, Prozesse, Monetarisierung.' },
  { to: '/#faq', label: 'FAQ', description: 'Häufige Fragen zu AI BUSINESS SECRETS.' },
  { to: '/community', label: 'Community', description: 'Bleib dran, vernetz dich.' },
  { to: '/impressum', label: 'Impressum', description: 'Rechtliche Angaben & Kontakt.' },
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [newsletterModalOpen, setNewsletterModalOpen] = useState(false)
  const [isOverBlueSection, setIsOverBlueSection] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const check = () => {
      const sections = document.querySelectorAll('main [data-blue-section]')
      let over = false
      sections.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.35 && rect.bottom > 80) over = true
      })
      setIsOverBlueSection(over)
    }
    const t = setTimeout(check, 100)
    window.addEventListener('scroll', check, { passive: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener('scroll', check)
    }
  }, [location.pathname])

  const headerLight = isOverBlueSection && !menuOpen

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${headerLight ? 'bg-transparent border-b border-white/10' : 'bg-white/90 backdrop-blur-md border-b border-neutral-100'}`}>
        <div className="max-w-6xl mx-auto px-8 sm:px-10 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
            <img src={logo} alt="Logo" className={`h-12 sm:h-[58px] w-auto transition-all duration-300 ${headerLight ? 'brightness-0 invert opacity-95' : ''}`} />
          </Link>
          <nav className={`hidden md:flex items-center gap-1 text-base font-semibold transition-colors duration-300 ${headerLight ? 'text-white/90' : 'text-neutral-600'}`}>
            {navLinks.map((link, i) => (
              <span key={link.to} className="flex items-center gap-1">
                <span className="relative group">
                  <Link to={link.to} className={`block px-3 py-2 transition-colors ${headerLight ? 'hover:text-white' : 'hover:text-[#09218b]'}`}>{link.label}</Link>
                  <span
                    className={`fixed left-0 right-0 top-[88px] z-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none`}
                    aria-hidden="true"
                  >
                    <span className={`block w-full border-b ${headerLight ? 'bg-white/95 backdrop-blur-md border-neutral-200/50 shadow-lg' : 'bg-white border-neutral-100 shadow-[0_8px_30px_rgba(0,0,0,0.08)]'}`}>
                      <div className="max-w-6xl mx-auto px-8 sm:px-10 py-8 sm:py-10">
                        <p className={`text-lg sm:text-xl font-medium max-w-2xl ${headerLight ? 'text-neutral-700' : 'text-neutral-600'}`}>
                          <span className="font-semibold text-[#09218b]">{link.label}</span>
                          {' — '}
                          {link.description}
                        </p>
                      </div>
                    </span>
                  </span>
                </span>
                {i < navLinks.length - 1 && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${headerLight ? 'bg-white/70' : 'bg-[#5170ff]'}`} aria-hidden="true" />}
              </span>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className={`md:hidden flex flex-col justify-center items-center w-11 h-11 rounded-xl transition-colors ${headerLight ? 'bg-white/15 hover:bg-white/25 border border-white/20' : 'bg-neutral-100 hover:bg-neutral-200 active:bg-neutral-300'}`}
            aria-expanded={menuOpen}
            aria-label="Menü öffnen oder schließen"
          >
            <span className={`w-5 h-0.5 rounded-full transition-all duration-300 ${headerLight ? 'bg-white' : 'bg-neutral-700'} ${menuOpen ? 'rotate-45 translate-y-0.5' : ''}`} />
            <span className={`w-5 h-0.5 rounded-full my-1 transition-all duration-300 ${headerLight ? 'bg-white' : 'bg-neutral-700'} ${menuOpen ? 'opacity-0 scale-0' : ''}`} />
            <span className={`w-5 h-0.5 rounded-full transition-all duration-300 ${headerLight ? 'bg-white' : 'bg-neutral-700'} ${menuOpen ? '-rotate-45 -translate-y-0.5' : ''}`} />
          </button>
        </div>
      </header>

      <NewsletterModal open={newsletterModalOpen} onOpenChange={setNewsletterModalOpen} />

      {/* Fullscreen Mobile Menu – State of the Art */}
      <div
        className={`fixed inset-0 z-[60] md:hidden ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ transition: 'opacity 0.3s ease' }}
        aria-hidden={!menuOpen}
      >
        {/* Vollflächiger Hintergrund mit Gradient + Deko */}
        <div
          className={`absolute inset-0 bg-[#09218b] mobile-menu-open ${menuOpen ? '' : 'opacity-0'}`}
          style={{
            background: 'linear-gradient(165deg, #09218b 0%, #0a1a6e 40%, #05104d 100%)',
          }}
        >
          {/* Dezente Linien im Hintergrund */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M0 400 Q400 300 800 380 T1600 350" stroke="rgba(81, 112, 255, 0.5)" strokeWidth="2" fill="none" />
            <path d="M0 500 Q600 420 1200 480" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="none" />
          </svg>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(81,112,255,0.25),transparent)]" aria-hidden="true" />
        </div>

        {/* Header im Menü: Logo + Close */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-5 pt-5 sm:px-6 sm:pt-6">
          <Link to="/" className="flex items-center shrink-0" onClick={() => setMenuOpen(false)}>
            <img src={logo} alt="Logo" className="h-11 w-auto brightness-0 invert opacity-95" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/25 border border-white/20 transition-colors"
            aria-label="Menü schließen"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Nav zentriert, große Links mit Stagger-Animation */}
        <nav key={menuOpen ? 'open' : 'closed'} className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-24">
          {navLinks.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className={`mobile-menu-link mobile-menu-link-${i + 1} block w-full max-w-xs text-center py-4 text-2xl sm:text-3xl font-bold text-white tracking-tight hover:text-[#a5b8ff] active:text-[#a5b8ff] transition-colors`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Footer im Menü */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-10 pt-8 text-center">
          <p className="text-sm font-medium text-white/60 tracking-wider">KI als Business-Multiplikator</p>
        </div>
      </div>

      <main>
        <Outlet context={{ newsletterModalOpen, setNewsletterModalOpen }} />
      </main>

      <footer className="bg-neutral-50 border-t border-[#5170ff]/20 relative">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#5170ff]/50 to-transparent" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-8 sm:px-10 py-14 sm:py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12">
            {/* Brand */}
            <div className="md:col-span-5 lg:col-span-4">
              <Link to="/" className="inline-block mb-4">
                <img src={logo} alt="AI BUSINESS SECRETS" className="h-11 sm:h-12 w-auto opacity-90 hover:opacity-100 transition-opacity" />
              </Link>
              <p className="text-sm font-bold text-[#5170ff] uppercase tracking-wider mb-3">KI als Business-Multiplikator</p>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-xs">
                Plattform für KI als Umsatz- und Wachstumshebel. <span className="font-semibold text-neutral-700">Business-First, Ergebnisorientiert.</span>
              </p>
            </div>
            {/* Navigation */}
            <div className="md:col-span-4 lg:col-span-3">
              <p className="text-xs font-bold text-[#09218b]/80 uppercase tracking-wider mb-4">Seite</p>
              <nav className="flex flex-col gap-3">
                <Link to="/" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">Home</Link>
                <Link to="/#work" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">Themen</Link>
                <Link to="/#services" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">Fokus</Link>
                <Link to="/#faq" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">FAQ</Link>
                <Link to="/community" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">Community</Link>
              </nav>
            </div>
            {/* Rechtliches + Kontakt */}
            <div className="md:col-span-3 lg:col-span-3">
              <p className="text-xs font-bold text-[#09218b]/80 uppercase tracking-wider mb-4">Rechtliches & Kontakt</p>
              <nav className="flex flex-col gap-3">
                <Link to="/impressum" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">Impressum</Link>
                <Link to="/datenschutz" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">Datenschutz</Link>
                <a href="mailto:mail@business-secrets.ai" className="text-neutral-600 hover:text-[#09218b] font-medium transition-colors w-fit">mail@business-secrets.ai</a>
              </nav>
            </div>
          </div>
          {/* Unterer Streifen */}
          <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-neutral-500">
              © {new Date().getFullYear()} <span className="font-semibold text-neutral-600">AI BUSINESS SECRETS</span>. Alle Rechte vorbehalten.
            </p>
            <button
              type="button"
              onClick={() => setNewsletterModalOpen(true)}
              className="text-sm font-semibold text-[#5170ff] hover:text-[#09218b] transition-colors w-fit inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer p-0"
            >
              Newsletter anmelden
              <span className="text-[#09218b]">→</span>
            </button>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  )
}

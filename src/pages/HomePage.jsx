import { useState, useEffect, useRef } from 'react'
import { useOutletContext } from 'react-router-dom'
import FloatingCard from '../components/FloatingCard'
import NewsletterSection from '../components/NewsletterSection'
import KIReise from '../components/KIReise'
import { compressed } from '../lib/utils'
import heroImg from '../img/Design ohne Titel (2).png'

const faqs = [
  { q: 'Was ist AI BUSINESS SECRETS?', a: 'Eine Brand im Bereich KI, Business, Sales und Marketing. Der Fokus liegt darauf, wie KI echten Business-Impact erzeugt – Umsatz, Skalierung, Automation. Kein Tech-Kanal, keine Tool-Reviews.' },
  { q: 'Für wen ist das gedacht?', a: 'Unternehmer, Coaches, Creator, Agenturen, Selbstständige. Alle, die in Hebeln und Ergebnissen denken und KI strategisch nutzen wollen.' },
  { q: 'Worum geht es inhaltlich?', a: 'Um Sales, Funnels, Marketing-Systeme, Prozesse und Monetarisierung. KI als Hebel für Umsatz und Effizienz – nicht als Spielerei oder Trendthema.' },
  { q: 'Welche Haltung steckt dahinter?', a: 'Business-First. Ergebnisorientiert. KI ist nur wertvoll, wenn sie Geld verdient oder Arbeit eliminiert. Darauf ist die Ausrichtung von AI BUSINESS SECRETS aufgebaut.' },
]

export default function HomePage() {
  const { newsletterModalOpen, setNewsletterModalOpen } = useOutletContext() || {}
  const [reiseOpen, setReiseOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const heroRef = useRef(null)
  const [parallax, setParallax] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const sectionTop = rect.top
      const windowH = typeof window !== 'undefined' ? window.innerHeight : 800
      if (sectionTop < windowH) {
        setParallax(Math.min(Math.max(-sectionTop * 0.4, 0), windowH * 0.5))
      } else {
        setParallax(0)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <KIReise
        open={reiseOpen}
        onClose={(opts) => {
          setReiseOpen(false)
          if (opts?.scrollToWork) {
            setTimeout(() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }), 100)
          }
        }}
      />

      {/* Hero – Mobil: 100vh + geile Elemente unten; Desktop: Text + Bild */}
      <section ref={heroRef} className="relative min-h-screen md:min-h-0 pt-28 sm:pt-32 pb-20 sm:pb-24 md:pt-36 md:pb-24 lg:min-h-[90vh] lg:flex lg:items-center px-8 sm:px-10 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#09218b] z-20" aria-hidden="true" />
        {/* Mobil 100vh: Untere Hälfte – Verlauf + Blobs + Linie, geil gefüllt */}
        <div className="absolute inset-x-0 bottom-0 top-[45%] pointer-events-none z-0 lg:hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#5170ff]/8 to-[#09218b]/15" />
          <svg className="absolute bottom-0 left-0 right-0 w-full h-full min-h-[280px]" viewBox="0 0 400 320" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="heroMobileBlob" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5170ff" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#09218b" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="heroMobileBlob2" x1="50%" y1="100%" x2="50%" y2="0%">
                <stop offset="0%" stopColor="#09218b" stopOpacity="0.08" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 320 Q150 140 400 220 L400 320 L0 320 Z" fill="url(#heroMobileBlob)" />
            <path d="M0 320 Q250 200 400 280 L400 320 L0 320 Z" fill="url(#heroMobileBlob2)" />
            <path d="M0 260 Q200 180 400 240" stroke="#5170ff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.25" />
          </svg>
        </div>
        {/* Dots – Parallax + Drift */}
        <div
          className="absolute inset-0 hero-dots opacity-50 sm:opacity-60 hero-dots-move will-change-transform"
          style={{ transform: `translateY(${parallax * 0.15}px)` }}
          aria-hidden="true"
        />
        {/* SVG Linien/Blobs – Parallax + Drift */}
        <div
          className="absolute inset-0 w-full h-full hero-svg-move will-change-transform"
          style={{ transform: `translateY(${parallax * 0.25}px)` }}
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5170ff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#09218b" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path className="hero-blob-move" d="M0 500 Q400 350 600 480 T1200 420 L1200 800 L0 800 Z" fill="url(#blobGrad)" opacity="0.9" />
            <path className="hero-blob-move" style={{ animationDelay: '1s' }} d="M0 620 Q350 520 700 600 L1200 550 L1200 800 L0 800 Z" fill="url(#blobGrad)" opacity="0.6" />
            <path d="M0 750 Q120 550 80 320 Q60 180 200 120" stroke="#5170ff" strokeWidth="20" fill="none" strokeLinecap="round" opacity="0.4" />
            <path d="M0 600 Q100 400 180 250" stroke="#5170ff" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.3" />
            <path d="M1200 100 Q1050 280 1100 480 Q1150 650 1000 750" stroke="#e85c4a" strokeWidth="18" fill="none" strokeLinecap="round" opacity="0.4" />
            <path d="M1200 280 Q1120 420 1150 580" stroke="#e85c4a" strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.3" />
            <path d="M200 720 Q600 620 1000 700" stroke="#5170ff" strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.25" />
          </svg>
        </div>
        <div
          className="absolute bottom-[28%] left-[6%] hidden md:block hero-svg-move"
          style={{ transform: `translateY(${parallax * 0.2}px)` }}
        >
          <svg className="w-10 h-10 text-[#e85c4a] opacity-50" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 4 L12 16 M8 12 L12 16 L16 12" /></svg>
        </div>
        {/* Floating Cards – nur ab sm, Mobil hero bleibt clean */}
        <div style={{ transform: `translateY(${parallax * 0.2}px)` }} className="absolute inset-0 pointer-events-none hidden sm:block">
          <FloatingCard icon="lightbulb" x="6%" y="18%" delay="animate-delay-1" />
          <FloatingCard icon="book" x="4%" y="50%" delay="animate-delay-3" float="animate-float-slow" />
          <FloatingCard icon="money" x="10%" y="75%" delay="animate-delay-5" />
          <FloatingCard icon="calendar" x="78%" y="15%" delay="animate-delay-2" float="animate-float-slow" />
          <FloatingCard icon="clock" x="82%" y="48%" delay="animate-delay-4" />
          <FloatingCard icon="check" x="76%" y="78%" delay="animate-delay-6" />
        </div>

        {/* Inhalt: Mobil weiter runter, mehr Abstand Seiten, schmalere Textbreite = mehr Zeilenumbrüche */}
        <div className="relative z-10 max-w-6xl mx-auto w-full pt-10 sm:pt-12 lg:pt-0 lg:h-full lg:flex lg:flex-col lg:justify-center">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-start lg:items-center">
            <div className="text-left w-full max-w-2xl lg:max-w-none">
              <p className="text-sm sm:text-base md:text-lg font-bold text-[#5170ff] uppercase tracking-[0.2em] mb-4 sm:mb-4 opacity-0 animate-fade-in-up">Kein Trend. Ein Hebel.</p>
              <h1 className="text-[3rem] leading-[1.15] sm:text-[2.75rem] md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-neutral-900 mb-5 sm:mb-6 opacity-0 animate-fade-in-up animate-delay-1">
                KI, die Umsatz bringt – nicht nur Klicks.
              </h1>
              <p className="text-[0.9375rem] sm:text-base md:text-lg text-neutral-600 max-w-full lg:max-w-xl leading-relaxed mb-12 sm:mb-14 opacity-0 animate-fade-in-up animate-delay-2">
                AI BUSINESS SECRETS: Plattform für KI als Umsatz- und Wachstumshebel. Systeme, Funnels, Sales, Automation – Business-First, Ergebnisorientiert.
              </p>
              <div className="flex flex-row flex-wrap gap-3 sm:gap-4 justify-start opacity-0 animate-fade-in-up animate-delay-3">
                <button
                  type="button"
                  onClick={() => setReiseOpen(true)}
                  className="inline-flex items-center justify-center gap-2 bg-[#5170ff] hover:bg-[#3d5ae8] text-white font-semibold px-6 sm:px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-[#5170ff]/25 hover:shadow-[#5170ff]/40 active:scale-[0.98] text-center text-[0.9375rem] sm:text-base"
                >
                  Mehr erfahren
                </button>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 bg-white border-2 border-[#09218b] text-[#09218b] hover:bg-[#09218b] hover:text-white font-semibold px-6 sm:px-8 py-4 rounded-full transition-all duration-300 text-center text-[0.9375rem] sm:text-base"
                >
                  Fokus ansehen
                </a>
              </div>
              <a
                href="#work"
                className="lg:hidden mt-8 flex flex-col items-center gap-3 group opacity-0 animate-fade-in-up animate-delay-3 block mx-auto w-fit"
                style={{ animationDelay: '0.5s' }}
                aria-label="Weiter zu Themen"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 group-hover:text-[#5170ff] transition-colors">
                  Weiter zu Themen
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                </span>
                <span className="flex flex-col items-center gap-0.5">
                  <span className="w-px h-6 bg-gradient-to-b from-[#5170ff]/60 to-transparent group-hover:from-[#5170ff] transition-colors" />
                  <span className="w-8 h-8 rounded-full border-2 border-neutral-300 group-hover:border-[#5170ff] flex items-center justify-center transition-colors group-hover:bg-[#5170ff]/5">
                    <svg className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#5170ff] animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                  </span>
                </span>
              </a>
            </div>

            {/* Desktop: Bild rechts, normal (nur Mobil hat groß unten andockend) */}
            <div className="hidden lg:flex relative justify-end items-center">
              <div className="relative w-full max-w-md xl:max-w-lg">
                <div className="aspect-[4/5] max-h-[70vh] relative rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#5170ff]/10 to-[#09218b]/20 rounded-2xl" aria-hidden="true" />
                  <img
                    src={compressed('0279__2025-08-30_RB__0086 (1).jpg')}
                    alt="Andreas Spiegel – AI BUSINESS SECRETS"
                    className="relative w-full h-full object-cover object-top rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Mobil: PNG noch größer, nach links verschoben (Bild nicht zentral), unten andocken */}
        <div className="lg:hidden absolute bottom-0 left-0 right-0 z-[5] h-[72vh] min-h-[420px] flex items-end justify-center px-1">
          <img
            src={heroImg}
            alt="Andreas Spiegel – AI BUSINESS SECRETS"
            className="max-h-full w-auto max-w-[min(98vw,580px)] object-contain object-bottom drop-shadow-2xl -translate-x-[10%]"
          />
        </div>
      </section>

      {/* Featured */}
      <section id="work" className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 bg-neutral-50/50 overflow-hidden">
        <svg className="absolute bottom-0 right-0 w-56 h-40 pointer-events-none opacity-25" viewBox="0 0 140 100" fill="none"><path d="M0 100 Q70 40 140 80" stroke="#5170ff" strokeWidth="12" strokeLinecap="round" /></svg>
        <svg className="absolute top-0 left-0 w-40 h-32 pointer-events-none opacity-20" viewBox="0 0 100 80"><path d="M0 60 Q50 20 100 50" stroke="#e85c4a" strokeWidth="10" strokeLinecap="round" /></svg>
        <FloatingCard icon="calendar" x="92%" y="22%" float="animate-float-slow" />
        <FloatingCard icon="check" x="6%" y="78%" float="animate-float-slow" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight mb-10 sm:mb-14 opacity-0 animate-fade-in-up">Wo KI wirkt.</h2>
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: 'Sales & Funnels', tag: 'Umsatz', desc: 'High-Converting Funnels, Lead-Qualifizierung, Offer Engineering. KI, die verkauft – nicht nur informiert.', img: compressed('0279__2025-08-30_RB__0086 (1).jpg') },
              { title: 'Marketing & Reichweite', tag: 'Skalierung', desc: 'Content-Systeme, Growth-Strategien, Messaging. Reichweite und Positionierung mit klarem ROI.', img: compressed('DSC02240 (2).jpg') },
              { title: 'Systeme & Automation', tag: 'Effizienz', desc: 'Workflows, Prozesse, Zeitersparnis. Skalierbare Strukturen statt Beschäftigung.', img: compressed('Design ohne Titel (2).jpg') },
            ].map((item, i) => (
              <article key={i} className={`group bg-white rounded-2xl border border-neutral-100 p-4 sm:p-6 md:p-8 hover:border-neutral-200 hover:shadow-lg transition-all duration-300 overflow-hidden opacity-0 animate-fade-in-up ${['animate-delay-1', 'animate-delay-2', 'animate-delay-3'][i]}`}>
                <div className="aspect-[4/3] rounded-xl mb-4 sm:mb-6 overflow-hidden bg-neutral-100">
                  <img src={item.img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#5170ff] uppercase tracking-wider">{item.tag}</span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-neutral-900 mt-2 mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Blaue Section 1 – nach Featured */}
      <section data-blue-section className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 overflow-hidden" style={{ background: 'linear-gradient(165deg, #09218b 0%, #0a1a6e 50%, #05104d 100%)' }}>
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M0 200 Q400 120 800 180 T1200 150" stroke="rgba(81, 112, 255, 0.5)" strokeWidth="2" fill="none" />
          <path d="M0 300 Q600 240 1200 280" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="none" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(81,112,255,0.2),transparent)]" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4 opacity-0 animate-fade-in-up">Systeme statt Zufall.</h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed opacity-0 animate-fade-in-up animate-delay-1">Funnels, Sales, Automation – planbar, messbar, skalierbar.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-12 sm:py-16 md:py-24 px-8 sm:px-10 border-y border-neutral-100 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#5170ff]/40 to-transparent" aria-hidden="true" />
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-base font-medium text-neutral-500 uppercase tracking-wider mb-12 opacity-0 animate-fade-in-up">Worauf es ankommt</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-16 text-center">
            {[
              { value: 'Umsatz', label: 'KI als Hebel, nicht als Spielerei' },
              { value: 'Systeme', label: 'Funnels, Sales, Automation' },
              { value: 'Skalierung', label: 'Marketing & Prozesse' },
              { value: 'Ergebnis', label: 'Planbar. Messbar.' },
            ].map((stat, i) => (
              <div key={i} className={`opacity-0 animate-fade-in-up ${['animate-delay-1', 'animate-delay-2', 'animate-delay-3', 'animate-delay-4'][i]}`}>
                <div className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-[#09218b] tracking-tight">{stat.value}</div>
                <div className="text-xs sm:text-sm md:text-base text-neutral-600 mt-1 sm:mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 overflow-hidden">
        <svg className="absolute bottom-0 left-0 w-48 h-36 pointer-events-none opacity-20" viewBox="0 0 120 90"><path d="M0 90 Q60 30 120 70" stroke="#e85c4a" strokeWidth="10" strokeLinecap="round" /></svg>
        <svg className="absolute top-1/4 right-0 w-40 h-28 pointer-events-none opacity-20" viewBox="0 0 100 70"><path d="M0 50 Q50 15 100 45" stroke="#5170ff" strokeWidth="8" strokeLinecap="round" /></svg>
        <FloatingCard icon="lightbulb" x="92%" y="30%" float="animate-float-slow" />
        <FloatingCard icon="clock" x="5%" y="70%" float="animate-float-slow" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12 sm:mb-20 opacity-0 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight mb-4 sm:mb-5">Fokus.</h2>
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed">AI BUSINESS SECRETS konzentriert sich auf vier Bereiche, in denen KI Business-Impact erzeugt.</p>
          </div>
          <div className="space-y-6 sm:space-y-8">
            {[
              { title: 'KI für Sales', desc: 'Funnels, Lead-Qualifizierung, Conversion, Sales-Automation, Offer Engineering. Wo KI verkauft – nicht nur informiert.', tags: ['Funnels', 'Sales', 'Offer'] },
              { title: 'KI für Marketing', desc: 'Reichweite, Content-Systeme, Growth, Messaging und Positionierung. Skalierung mit klarem Bezug zum Ergebnis.', tags: ['Reichweite', 'Content', 'Growth'] },
              { title: 'KI für Systeme & Prozesse', desc: 'Automationen, Workflows, Effizienz, Zeitersparnis. Skalierbare Strukturen statt Beschäftigung.', tags: ['Automation', 'Workflows', 'Effizienz'] },
              { title: 'KI für Monetarisierung', desc: 'AI-Services, digitale Produkte, Geschäftsmodelle, Revenue-Systeme. Wie aus KI Umsatz wird.', tags: ['Monetarisierung', 'Produkte', 'Skalierung'] },
            ].map((service, i) => (
              <article key={i} className={`group flex flex-col md:flex-row md:items-center gap-4 sm:gap-6 md:gap-12 p-4 sm:p-6 md:p-10 rounded-2xl border border-neutral-100 hover:border-[#5170ff]/30 hover:bg-neutral-50/50 transition-all duration-300 opacity-0 animate-fade-in-up ${['animate-delay-1', 'animate-delay-2', 'animate-delay-3', 'animate-delay-4'][i]}`}>
                <div className="md:w-2/5">
                  <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-3">{service.title}</h3>
                </div>
                <div className="md:flex-1">
                  <p className="text-neutral-600 text-base md:text-lg leading-relaxed mb-5">{service.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag, j) => (
                      <span key={j} className="text-sm font-medium text-neutral-500 bg-neutral-100 px-3 py-1.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Haltung */}
      <section id="process" className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 bg-neutral-50/50 overflow-hidden">
        <svg className="absolute bottom-0 right-0 w-52 h-32 pointer-events-none opacity-18" viewBox="0 0 130 80"><path d="M0 70 Q65 25 130 55" stroke="#09218b" strokeWidth="10" strokeLinecap="round" /></svg>
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight mb-8 sm:mb-12 opacity-0 animate-fade-in-up">Wofür AI BUSINESS SECRETS steht.</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              'Business-First. Kein Tech-Gerede, kein Tool-Hype – Fokus auf Umsatz und Hebel.',
              'Ergebnisorientiert. KI zählt, wenn sie Geld verdient oder Arbeit eliminiert.',
              'Strategisch. Systeme, Funnels, Automation – planbar und messbar.',
              'Praxisnah. Keine Theorie ohne Umsetzung. Klar, direkt, umsetzbar.',
              'Plattform-Brand. Education, Community, Systeme – kein einzelnes Produkt.',
            ].map((item, i) => (
              <div key={i} className={`p-4 sm:p-6 rounded-2xl bg-white border border-neutral-100 opacity-0 animate-fade-in-up ${['animate-delay-1', 'animate-delay-2', 'animate-delay-3', 'animate-delay-4', 'animate-delay-5'][i]}`}>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kernbotschaft */}
      <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 overflow-hidden">
        <svg className="absolute bottom-0 right-1/4 w-44 h-28 pointer-events-none opacity-18" viewBox="0 0 110 70"><path d="M0 55 Q55 18 110 50" stroke="#5170ff" strokeWidth="8" strokeLinecap="round" /></svg>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-neutral-800 leading-relaxed opacity-0 animate-fade-in-up">„Das Aufkommen von wirklich denkenden Maschinen wird das wichtigste Ereignis in der Menschheitsgeschichte sein.“</p>
          <p className="mt-4 text-base sm:text-lg text-neutral-500 font-medium opacity-0 animate-fade-in-up animate-delay-1">— Max Tegmark</p>
        </div>
      </section>

      {/* Blaue Section 2 – vor FAQ */}
      <section data-blue-section className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 overflow-hidden" style={{ background: 'linear-gradient(165deg, #05104d 0%, #09218b 40%, #0a1a6e 100%)' }}>
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M1200 180 Q800 220 400 180 T0 220" stroke="rgba(81, 112, 255, 0.45)" strokeWidth="2" fill="none" />
          <path d="M0 320 Q400 280 800 300 L1200 280" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_80%,rgba(81,112,255,0.15),transparent)]" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4 opacity-0 animate-fade-in-up">Business-First. Ergebnisorientiert.</h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed opacity-0 animate-fade-in-up animate-delay-1">KI zählt, wenn sie Geld verdient oder Arbeit eliminiert.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 bg-neutral-50/50 overflow-hidden">
        <div className="absolute top-20 right-0 w-32 h-32 hero-dots opacity-50 rounded-full" aria-hidden="true" />
        <FloatingCard icon="book" x="90%" y="75%" float="animate-float-slow" />
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight mb-4 sm:mb-5 opacity-0 animate-fade-in-up">Häufige Fragen</h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-600 mb-10 sm:mb-14 opacity-0 animate-fade-in-up animate-delay-1">Was AI BUSINESS SECRETS ist und worum es geht.</p>
          <div className="space-y-2 sm:space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
                <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between text-left px-4 sm:px-6 py-4 sm:py-5 text-sm sm:text-base md:text-lg font-medium text-neutral-900 hover:bg-neutral-50/50 transition-colors">
                  {faq.q}
                  <span className="text-[#5170ff] text-xl sm:text-2xl ml-2 shrink-0">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-neutral-600 text-sm sm:text-base leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter – direkt über Footer */}
      <NewsletterSection open={newsletterModalOpen} onOpenChange={setNewsletterModalOpen} />
    </>
  )
}

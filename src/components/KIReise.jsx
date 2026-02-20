import { useState, useEffect, useMemo } from 'react'

const STEPS = [
  {
    title: 'Die Reise beginnt.',
    subtitle: 'Du bist einen Klick davon entfernt, KI nicht als Trend zu sehen – sondern als deinen Hebel.',
    bg: 'linear-gradient(160deg, #05104d 0%, #09218b 40%, #0d2aa3 100%)',
  },
  {
    title: 'Was, wenn KI dein Hebel wird?',
    subtitle: 'Nicht mehr raten. Nicht mehr allein. Sondern Systeme, die skalieren – und Umsatz, der wächst.',
    bg: 'linear-gradient(165deg, #09218b 0%, #0a1a6e 50%, #5170ff 100%)',
  },
  {
    title: 'Nicht Klicks. Umsatz.',
    subtitle: 'AI BUSINESS SECRETS steht für einen Fokus: Business-Impact. Sales. Funnels. Automation.',
    bg: 'linear-gradient(170deg, #0a1a6e 0%, #09218b 40%, #5170ff 80%)',
  },
  {
    title: 'Systeme statt Einzelkämpfer.',
    subtitle: 'Die besten nutzen KI nicht für Einzelaktionen – sie bauen Hebel, die dauerhaft laufen.',
    bg: 'linear-gradient(175deg, #05104d 0%, #09218b 35%, #5170ff 90%)',
  },
  {
    title: 'Dein nächster Schritt.',
    subtitle: 'Themen vertiefen. Fokus verstehen. Oder direkt in die Community – wo Umsatzmacher unterwegs sind.',
    bg: 'linear-gradient(180deg, #09218b 0%, #5170ff 50%, #09218b 100%)',
  },
  {
    title: 'Bereit?',
    subtitle: 'Lass uns loslegen. Unten findest du Themen, Fokus und die Chance, dabei zu bleiben.',
    cta: true,
    bg: 'linear-gradient(160deg, #09218b 0%, #5170ff 60%, #0d2aa3 100%)',
  },
]

const PARTICLE_COUNT = 80

function createParticles() {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1 + Math.random() * 2.5,
    duration: 12 + Math.random() * 16,
    delay: Math.random() * 8,
    opacity: 0.15 + Math.random() * 0.4,
  }))
}

export default function KIReise({ open, onClose }) {
  const [step, setStep] = useState(0)
  const [zooming, setZooming] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [introBlack, setIntroBlack] = useState(true)
  const [contentVisible, setContentVisible] = useState(false)

  const particles = useMemo(() => createParticles(), [])

  useEffect(() => {
    if (open) {
      setStep(0)
      setZooming(false)
      setIsExiting(false)
      setIntroBlack(true)
      setContentVisible(false)
      document.body.style.overflow = 'hidden'
      const t1 = setTimeout(() => setIntroBlack(false), 1400)
      const t2 = setTimeout(() => setContentVisible(true), 600)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
        document.body.style.overflow = ''
      }
    }
  }, [open])

  const goNext = () => {
    if (step < STEPS.length - 1) {
      setZooming(true)
      setTimeout(() => {
        setStep((s) => s + 1)
        setZooming(false)
      }, 700)
    } else {
      setIsExiting(true)
      setTimeout(() => onClose({ scrollToWork: true }), 800)
    }
  }

  const goBack = () => {
    if (step > 0) setStep((s) => s - 1)
  }

  if (!open) return null

  const current = STEPS[step]
  const isLast = step === STEPS.length - 1

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden ${isExiting ? 'journey-exit' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="KI Reise"
    >
      {/* Phase 1: Komplett schwarzer Einstieg */}
      <div
        className={`absolute inset-0 z-30 bg-black pointer-events-none transition-opacity duration-1000 ease-out ${
          introBlack ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Leichter Lichtkegel beim Übergang Schwarz → Content */}
      <div
        className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-1500 ease-out ${
          !introBlack && contentVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(81, 112, 255, 0.12) 0%, transparent 60%)',
        }}
      />

      {/* Hintergrund pro Step – zoomt mit beim „Reinfliegen“ */}
      <div
        className={`absolute inset-0 transition-all duration-700 ease-out origin-center ${zooming ? 'journey-bg-zoom-in' : ''}`}
        style={{ background: current.bg }}
      />

      {/* Vignette – filmisch abgedunkelte Ränder */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 90% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Partikel-Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white journey-particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `-${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Dezente Overlays für Tiefe */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(81,112,255,0.2),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(9,33,139,0.35),transparent_40%)]" />

      {/* Film-Grain – sehr dezent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Schließen-Button */}
      <button
        type="button"
        onClick={() => {
          setIsExiting(true)
          setTimeout(() => onClose(), 800)
        }}
        className="absolute top-6 right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20 transition-all"
        aria-label="Reise schließen"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>

      {/* Progress */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i <= step ? 'bg-white w-6' : 'bg-white/30 w-2'
            }`}
          />
        ))}
      </div>

      {/* Inhalt: beim Zoomen aktueller Step „durchfliegen“, sonst neuer Step mit Ankunft von links/rechts/vorne */}
      <div
        key={zooming ? `zoom-${step}` : step}
        className={`journey-content-3d relative z-10 px-8 sm:px-12 max-w-3xl mx-auto text-center ${
          zooming ? 'journey-zoom-through' : step > 0 ? 'journey-arrive' : ''
        }`}
        style={
          step === 0 && !zooming
            ? {
                opacity: contentVisible ? 1 : 0,
                transform: contentVisible ? 'translateY(0) translateZ(0) scale(1)' : 'translateY(80px) translateZ(-80px) scale(0.88)',
                transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 1s cubic-bezier(0.22, 1, 0.36, 1)',
              }
            : undefined
        }
      >
        <p className="text-white/60 text-sm font-semibold uppercase tracking-[0.25em] mb-6 journey-label">
          Schritt {step + 1} von {STEPS.length}
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 sm:mb-8 leading-[1.15] journey-title-arrive">
          {current.title}
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-white/85 leading-relaxed max-w-2xl mx-auto mb-12 sm:mb-14 journey-subtitle-arrive">
          {current.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 journey-buttons-arrive">
          {step > 0 && (
            <button
              type="button"
              onClick={goBack}
              className="order-2 sm:order-1 px-6 py-3 rounded-full border-2 border-white/50 text-white hover:bg-white/10 transition-all text-sm font-semibold"
            >
              Zurück
            </button>
          )}
          <button
            type="button"
            onClick={goNext}
            className="order-1 sm:order-2 inline-flex items-center justify-center gap-2 bg-white text-[#09218b] font-bold px-8 py-4 rounded-full hover:bg-white/95 hover:scale-105 active:scale-[0.98] transition-all duration-300 shadow-xl"
          >
            {isLast ? 'Reise fortsetzen' : 'Weiter'}
            {!isLast && (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

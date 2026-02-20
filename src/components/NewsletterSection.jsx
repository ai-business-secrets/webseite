import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function NewsletterSection({ open: openProp, onOpenChange }) {
  const [openInternal, setOpenInternal] = useState(false)
  const open = openProp !== undefined ? openProp : openInternal
  const setOpen = (v) => (onOpenChange ? onOpenChange(v) : setOpenInternal(v))
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({ vorname: '', email: '', datenschutz: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const navigate = useNavigate()

  const WEBHOOK_URL = 'https://n8n.srv999320.hstgr.cloud/webhook/2961b069-68ef-44d2-ab70-9e01d1a8599c'

  useEffect(() => {
    if (!success || !open) return
    const t = setTimeout(() => {
      setOpen(false)
      setSuccess(false)
      setForm({ vorname: '', email: '', datenschutz: false })
      setErrors({})
      navigate('/community')
    }, 2000)
    return () => clearTimeout(t)
  }, [success, open, navigate])

  const validate = () => {
    const e = {}
    if (!form.vorname.trim()) e.vorname = 'Bitte Vornamen angeben.'
    if (!form.email.trim()) e.email = 'Bitte E-Mail angeben.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Bitte gültige E-Mail angeben.'
    if (!form.datenschutz) e.datenschutz = 'Bitte Datenschutz akzeptieren.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError(null)
    if (!validate()) return
    setLoading(true)
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vorname: form.vorname.trim(),
          email: form.email.trim(),
          datenschutz: form.datenschutz,
        }),
      })
      if (!res.ok) throw new Error('Fehler beim Senden')
      setSuccess(true)
    } catch (err) {
      setSubmitError('Anmeldung fehlgeschlagen. Bitte später erneut versuchen.')
    } finally {
      setLoading(false)
    }
  }

  const handleDone = () => {
    setOpen(false)
    setSuccess(false)
    setForm({ vorname: '', email: '', datenschutz: false })
    setErrors({})
    navigate('/community')
  }

  const closeModal = () => {
    if (!success) setOpen(false)
  }

  return (
    <>
      <section id="newsletter" data-blue-section className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-8 sm:px-10 overflow-hidden bg-[#09218b]">
        {/* Linien wie Hero: organische Kurven, Blobs, hellblau */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="newsletterBlobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5170ff" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          {/* Weiche Blob-Flächen */}
          <path d="M0 220 Q400 120 600 200 T1200 160 L1200 400 L0 400 Z" fill="url(#newsletterBlobGrad)" opacity="0.9" />
          <path d="M0 320 Q350 260 700 300 L1200 280 L1200 400 L0 400 Z" fill="url(#newsletterBlobGrad)" opacity="0.5" />
          {/* Organische Striche links – wie Hero */}
          <path d="M0 380 Q120 220 80 80 Q60 20 180 10" stroke="rgba(81, 112, 255, 0.5)" strokeWidth="20" fill="none" strokeLinecap="round" />
          <path d="M0 320 Q100 180 160 60" stroke="rgba(81, 112, 255, 0.35)" strokeWidth="14" fill="none" strokeLinecap="round" />
          {/* Organische Striche rechts */}
          <path d="M1200 30 Q1050 160 1100 280 Q1150 360 1000 390" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="18" fill="none" strokeLinecap="round" />
          <path d="M1200 180 Q1120 280 1150 340" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="12" fill="none" strokeLinecap="round" />
          {/* Querlaufende Welle */}
          <path d="M150 350 Q550 280 950 320 T1350 290" stroke="rgba(81, 112, 255, 0.4)" strokeWidth="12" fill="none" strokeLinecap="round" />
        </svg>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3 sm:mb-4 opacity-0 animate-fade-in-up">
            Bleib auf der Reise.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 sm:mb-10 opacity-0 animate-fade-in-up animate-delay-1">
            Newsletter für KI als Business-Multiplikator – kein Spam, nur Hebel.
          </p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-white text-[#09218b] font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:bg-white/90 hover:scale-[1.02] shadow-xl opacity-0 animate-fade-in-up animate-delay-2 text-center"
          >
            Jetzt anmelden
          </button>
        </div>
      </section>

      {/* Modal nur, wenn nicht von außen gesteuert (z. B. Layout/Footer) */}
      {!onOpenChange && open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-modal-in"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby={success ? 'success-title' : 'newsletter-title'}
        >
          <div
            className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto animate-modal-content border border-neutral-100"
            onClick={(e) => e.stopPropagation()}
          >
            {!success ? (
              <>
                <div className="h-1.5 rounded-t-3xl bg-gradient-to-r from-[#09218b] via-[#5170ff] to-[#5170ff]" aria-hidden="true" />
                <div className="p-10 md:p-14">
                  <p className="text-[#5170ff] font-semibold text-sm uppercase tracking-wider mb-3">Bleib auf der Reise</p>
                  <h3 id="newsletter-title" className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-3">Newsletter anmelden</h3>
                  <p className="text-lg text-neutral-600 mb-10 max-w-md">KI als Business-Multiplikator – Insights, Hebel, kein Spam. Einmal anmelden, dabei bleiben.</p>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="newsletter-vorname" className="block text-sm font-semibold text-neutral-800 mb-2">Vorname *</label>
                      <input
                        id="newsletter-vorname"
                        type="text"
                        value={form.vorname}
                        onChange={(e) => setForm((f) => ({ ...f, vorname: e.target.value }))}
                        className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 focus:border-[#5170ff] focus:ring-4 focus:ring-[#5170ff]/15 outline-none transition text-base"
                        placeholder="Max"
                      />
                      {errors.vorname && <p className="mt-1.5 text-sm text-[#e85c4a]">{errors.vorname}</p>}
                    </div>
                    <div>
                      <label htmlFor="newsletter-email" className="block text-sm font-semibold text-neutral-800 mb-2">E-Mail *</label>
                      <input
                        id="newsletter-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 focus:border-[#5170ff] focus:ring-4 focus:ring-[#5170ff]/15 outline-none transition text-base"
                        placeholder="max@beispiel.de"
                      />
                      {errors.email && <p className="mt-1.5 text-sm text-[#e85c4a]">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.datenschutz}
                          onChange={(e) => setForm((f) => ({ ...f, datenschutz: e.target.checked }))}
                          className="mt-1 rounded border-neutral-300 accent-[#5170ff] focus:ring-[#5170ff] focus:ring-2 w-5 h-5"
                        />
                        <span className="text-sm text-neutral-600 leading-relaxed">
                          Ich habe die <a href="/datenschutz" className="text-[#5170ff] font-medium underline underline-offset-2 hover:no-underline">Datenschutzerklärung</a> gelesen und akzeptiere sie. *
                        </span>
                      </label>
                      {errors.datenschutz && <p className="mt-1.5 text-sm text-[#e85c4a]">{errors.datenschutz}</p>}
                    </div>
                    {submitError && <p className="text-sm text-[#e85c4a] bg-[#e85c4a]/10 px-4 py-3 rounded-xl">{submitError}</p>}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#5170ff] hover:bg-[#3d5ae8] disabled:opacity-70 disabled:pointer-events-none text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-[#5170ff]/25 hover:shadow-[#5170ff]/35 hover:scale-[1.01] active:scale-[0.99] text-base"
                    >
                      {loading ? 'Wird gesendet…' : 'Jetzt anmelden'}
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="p-12 md:p-16 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#5170ff]/10 mb-8 animate-success-icon">
                  <svg className="w-12 h-12 text-[#5170ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 id="success-title" className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">Du bist dabei.</h3>
                <p className="text-lg text-neutral-600 mb-10 max-w-sm mx-auto">Du bist jetzt auf der Reise – wir melden uns bei dir.</p>
                <button
                  type="button"
                  onClick={handleDone}
                  className="inline-flex items-center justify-center bg-[#09218b] hover:bg-[#0a1a6e] text-white font-semibold px-10 py-4 rounded-full transition-colors text-base"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

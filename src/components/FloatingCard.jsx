const ICON_SVGS = {
  lightbulb: <svg className="w-6 h-6 md:w-7 md:h-7 text-[#09218b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M9 18h6 M10 22h4 M15 9a3 3 0 1 0-6 0c0 2 3 3 3 5M12 3v1" /><path d="M12 2a4 4 0 0 0-4 4c0 3 2 4 2 6h4c0-2 2-3 2-6a4 4 0 0 0-4-4z" /></svg>,
  book: <svg className="w-6 h-6 md:w-7 md:h-7 text-[#09218b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /><path d="M8 7h8" /><path d="M8 11h8" /></svg>,
  money: <svg className="w-6 h-6 md:w-7 md:h-7 text-[#09218b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M12 8v8 M9 12h6" /></svg>,
  calendar: <svg className="w-6 h-6 md:w-7 md:h-7 text-[#09218b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4 M8 2v4 M3 10h18" /></svg>,
  clock: <svg className="w-6 h-6 md:w-7 md:h-7 text-[#09218b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
  check: <svg className="w-6 h-6 md:w-7 md:h-7 text-[#09218b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6L9 17l-5-5" /></svg>,
}

export default function FloatingCard({ icon, x, y, delay = '', float = 'animate-float' }) {
  return (
    <div
      className={`absolute hidden sm:flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-white rounded-2xl shadow-lg border border-neutral-100/80 ${float} ${delay}`}
      style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
      aria-hidden="true"
    >
      {ICON_SVGS[icon]}
    </div>
  )
}

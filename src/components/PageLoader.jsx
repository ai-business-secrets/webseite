import { useEffect, useState } from 'react'
import logo from '../img/logovector.svg'

export default function PageLoader({ visible }) {
  const [shouldRender, setShouldRender] = useState(true)

  useEffect(() => {
    if (!visible) {
      const t = setTimeout(() => setShouldRender(false), 600)
      return () => clearTimeout(t)
    }
    setShouldRender(true)
  }, [visible])

  if (!shouldRender) return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-all duration-500 ease-out ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden="true"
    >
      <div className="relative flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56 md:h-64 md:w-64">
        {/* Rotierender Ring – großer Radius */}
        <div className="absolute inset-0 rounded-full border-2 border-[#5170ff]/25 border-t-[#09218b] loader-ring" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#5170ff] loader-ring loader-ring-delay" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-b-[#e85c4a]/60 loader-ring loader-ring-slow" />
        {/* Logo */}
        <img
          src={logo}
          alt=""
          className="relative z-10 h-16 w-auto loader-logo sm:h-20 md:h-24"
        />
      </div>
      {/* Dezenter Balken unten */}
      <div className="mt-10 h-1 w-24 overflow-hidden rounded-full bg-neutral-100">
        <div className="loader-bar h-full rounded-full bg-[#09218b]" />
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'

function Logo({ light = true }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Lux Living Realty Ghana home">
      <span className="flex h-11 items-end gap-1" aria-hidden="true">
        <span className="h-6 w-1.5 rounded-sm bg-[#d4af37] transition-all duration-300 group-hover:h-8" />
        <span className="h-8 w-1.5 rounded-sm bg-[#d4af37] transition-all duration-300 group-hover:h-10" />
        <span className="h-10 w-1.5 rounded-sm bg-[#d4af37] transition-all duration-300 group-hover:h-7" />
      </span>
      <span className="leading-none">
        <span className={`block text-lg font-bold tracking-[0.14em] ${light ? 'text-white' : 'text-[#0b0e14]'}`}>
          LUX LIVING
        </span>
        <span className={`mt-1 block text-[9px] font-semibold tracking-[0.42em] ${light ? 'text-gray-300' : 'text-gray-500'}`}>
          REALTY GHANA
        </span>
      </span>
    </Link>
  )
}

export default Logo

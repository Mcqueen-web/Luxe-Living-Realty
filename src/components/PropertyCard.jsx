import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

function PropertyCard({ property }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-[#162032]">
      <Link to={`/properties/${property.slug}`} className="relative block h-64 overflow-hidden md:h-72">
        <img
          src={property.image}
          alt={`${property.title} commercial property`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/10" />
        <span className="absolute left-5 top-5 bg-[#d4af37] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b0e14]">
          {property.status}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af37]">{property.type}</p>
        <h3 className="mt-3 text-2xl font-bold text-white">{property.title}</h3>
        <p className="mt-3 flex items-center gap-2 text-sm text-gray-400">
          <MapPin size={16} className="text-[#d4af37]" />
          {property.location}, {property.city}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-sm">
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500">Size</p>
            <p className="mt-1 font-semibold text-gray-200">{property.size}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500">Guide</p>
            <p className="mt-1 font-semibold text-gray-200">{property.price}</p>
          </div>
        </div>
        <Link
          to={`/properties/${property.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#d4af37]"
        >
          View Details <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </article>
  )
}

export default PropertyCard

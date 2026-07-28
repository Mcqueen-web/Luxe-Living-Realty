import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'
import { properties, propertyCities, propertyTypes } from '../data/properties'
import pageprop1 from "../assets/pageprop1.jpg";

function Properties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialType = propertyTypes.includes(searchParams.get('type')) ? searchParams.get('type') : 'All'
  const [query, setQuery] = useState('')
  const [type, setType] = useState(initialType)
  const [city, setCity] = useState('All')

  const filteredProperties = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return properties.filter((property) => {
      const matchesQuery =
        !normalizedQuery ||
        `${property.title} ${property.location} ${property.city} ${property.type}`.toLowerCase().includes(normalizedQuery)
      const matchesType = type === 'All' || property.type === type
      const matchesCity = city === 'All' || property.city === city
      return matchesQuery && matchesType && matchesCity
    })
  }, [query, type, city])

  const handleTypeChange = (event) => {
    const value = event.target.value
    setType(value)
    const nextParams = new URLSearchParams(searchParams)
    if (value === 'All') nextParams.delete('type')
    else nextParams.set('type', value)
    setSearchParams(nextParams, { replace: true })
  }

  const clearFilters = () => {
    setQuery('')
    setType('All')
    setCity('All')
    setSearchParams({}, { replace: true })
  }

  return (
    <>
      <PageHero
        kicker="Property portfolio"
        title="Find a space built for what comes next."
        text="Browse selected commercial opportunities across office, industrial, retail, mixed-use, and development land."
        image={pageprop1}
      />

      <section className="section-space bg-[#0b0e14]">
        <div className="container-shell">
          <Reveal className="border border-white/10 bg-[#121924] p-5 md:p-7">
            <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr_1fr_auto]">
              <label className="relative block">
                <span className="sr-only">Search properties</span>
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by property, location, or type"
                  className="h-13 w-full border border-white/10 bg-[#0b0e14] pl-12 pr-4 text-white outline-none placeholder:text-gray-600 focus:border-[#d4af37]"
                />
              </label>

              <label>
                <span className="sr-only">Filter by property type</span>
                <select
                  value={type}
                  onChange={handleTypeChange}
                  className="h-13 w-full border border-white/10 bg-[#0b0e14] px-4 text-white outline-none focus:border-[#d4af37]"
                >
                  {propertyTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>

              <label>
                <span className="sr-only">Filter by city</span>
                <select
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  className="h-13 w-full border border-white/10 bg-[#0b0e14] px-4 text-white outline-none focus:border-[#d4af37]"
                >
                  {propertyCities.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex h-13 items-center justify-center gap-2 border border-[#d4af37] px-5 font-semibold text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0e14]"
              >
                <SlidersHorizontal size={18} /> Reset
              </button>
            </div>
          </Reveal>

          <div className="mt-8 flex items-center justify-between gap-5">
            <p className="text-sm text-gray-400">
              Showing <span className="font-bold text-white">{filteredProperties.length}</span> {filteredProperties.length === 1 ? 'property' : 'properties'}
            </p>
          </div>

          {filteredProperties.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property, index) => (
                <Reveal key={property.id} delay={index * 0.06} className="h-full">
                  <PropertyCard property={property} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-white/10 bg-[#121924] px-6 py-16 text-center">
              <h2 className="text-2xl font-bold text-white">No matching properties</h2>
              <p className="mt-3 text-gray-400">Try a broader search or clear the filters.</p>
              <button onClick={clearFilters} className="mt-6 bg-[#d4af37] px-6 py-3 font-semibold text-[#0b0e14]">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}

export default Properties

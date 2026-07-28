import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { properties } from '../../data/properties'
import PropertyCard from '../PropertyCard'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'

function FeaturedProperties() {
  return (
    <section className="section-space bg-[#0b0e14]">
      <div className="container-shell">
        <Reveal className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Featured opportunities"
            title="Properties selected for performance"
            text="Explore a sample of current office, industrial, retail, mixed-use, and development opportunities."
            light
          />
          <Link
            to="/properties"
            className="group inline-flex w-fit items-center gap-2 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            View All Properties <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {properties.slice(0, 3).map((property, index) => (
            <Reveal key={property.id} delay={index * 0.1} className="h-full">
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProperties

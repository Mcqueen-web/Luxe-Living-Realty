import { ArrowLeft, Check, MapPin, Maximize2, MessageCircle, Tag } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import CTASection from '../components/CTASection'
import Reveal from '../components/Reveal'
import { properties } from '../data/properties'
import NotFound from './NotFound'

function PropertyDetail() {
  const { slug } = useParams()
  const property = properties.find((item) => item.slug === slug)

  if (!property) return <NotFound />

  return (
    <>
      <section className="bg-[#0b0e14] pt-20 text-white">
        <div className="container-shell py-8">
          <Link to="/properties" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-[#d4af37]">
            <ArrowLeft size={17} /> Back to properties
          </Link>
        </div>

        <div className="container-shell pb-12 md:pb-16">
          <Reveal className="grid gap-4 md:grid-cols-[2fr_1fr] md:grid-rows-2">
            <div className="relative h-90 overflow-hidden md:row-span-2 md:h-155">
              <img src={property.gallery[0]} alt={`${property.title} main view`} className="h-full w-full object-cover" />
              <span className="absolute left-5 top-5 bg-[#d4af37] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b0e14]">
                {property.status}
              </span>
            </div>
            {property.gallery.slice(1).map((image, index) => (
              <div key={image} className="hidden overflow-hidden md:block">
                <img src={image} alt={`${property.title} view ${index + 2}`} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.55fr_0.75fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#b48f20]">{property.type}</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 md:text-6xl">{property.title}</h1>
            <p className="mt-5 flex items-center gap-2 text-lg text-gray-500">
              <MapPin size={20} className="text-[#b48f20]" /> {property.location}, {property.city}
            </p>

            <div className="mt-9 grid gap-4 border-y border-gray-200 py-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Maximize2 className="mt-0.5 text-[#b48f20]" size={21} />
                <div><p className="text-xs uppercase tracking-wider text-gray-500">Size</p><p className="mt-1 font-bold text-gray-950">{property.size}</p></div>
              </div>
              <div className="flex items-start gap-3">
                <Tag className="mt-0.5 text-[#b48f20]" size={21} />
                <div><p className="text-xs uppercase tracking-wider text-gray-500">Guide price</p><p className="mt-1 font-bold text-gray-950">{property.price}</p></div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 text-[#b48f20]" size={21} />
                <div><p className="text-xs uppercase tracking-wider text-gray-500">Availability</p><p className="mt-1 font-bold text-gray-950">Immediate</p></div>
              </div>
            </div>

            <h2 className="mt-10 text-2xl font-bold text-gray-950">Property overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{property.summary}</p>
            <p className="mt-5 leading-relaxed text-gray-600">{property.description}</p>

            <h2 className="mt-10 text-2xl font-bold text-gray-950">Key features</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 border border-gray-200 bg-gray-50 px-4 py-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d4af37]/15 text-[#9a7817]">
                    <Check size={15} />
                  </span>
                  <span className="font-medium text-gray-800">{amenity}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <aside className="sticky top-28 border border-gray-200 bg-gray-50 p-7 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b48f20]">Arrange a viewing</p>
              <h2 className="mt-4 text-2xl font-bold text-gray-950">Interested in this property?</h2>
              <p className="mt-4 leading-relaxed text-gray-600">
                Speak with our advisory team for availability, floor plans, commercial terms, and viewing times.
              </p>
              <a href="https://wa.me/233543237523" target="_blank" rel="noreferrer" className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-[#d4af37] px-6 py-4 font-semibold text-[#0b0e14] hover:bg-[#0b0e14] hover:text-white">
                <MessageCircle size={19} /> WhatsApp for Property Details
              </a>
              <div className="mt-6 border-t border-gray-200 pt-6 text-sm text-gray-600">
                <p className="font-semibold text-gray-950">Lux Living Realty Ghana</p>
                <p className="mt-2">+233 543 237 523</p>
                <p className="mt-1">mcqueen442@gmail.com</p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <CTASection />
    </>
  )
}

export default PropertyDetail

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'

function ServicesPreview() {
  return (
    <section className="section-space bg-gray-50">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            kicker="What we do"
            title="Expertise across the property lifecycle"
            text="From finding a new workplace to selling an investment or shaping a development strategy, our advice stays focused on the outcome you need."
            centered
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map(({ icon: Icon, title, short }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <article className="group flex h-full flex-col border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-xl">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/12 text-[#b48f20]">
                  <Icon size={29} strokeWidth={1.7} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-950">{title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-gray-600">{short}</p>
                <Link to="/services" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-950 hover:text-[#b48f20]">
                  Learn More <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesPreview

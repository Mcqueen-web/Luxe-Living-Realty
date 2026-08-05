import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import Buildabout1 from "../../assets/Buildabout1.jpg";


const stats = [
  ['20+', 'Years of experience'],
  ['150+', 'Successful projects'],
  ['5M+', 'Sq. ft. advised'],
]

function AboutPreview() {
  return (
    <section className="section-space overflow-hidden bg-[#0b0e14] text-white">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            kicker="Built on better advice"
            title="Commercial real estate, handled with clarity."
            text="Lux Living Realty Ghana combines market evidence, practical transaction experience, and a highly personal service model. We work with clients who value direct communication and decisions grounded in commercial reality."
            light
          />

          <div className="mt-10 grid grid-cols-1 border-y border-white/10 sm:grid-cols-3">
            {stats.map(([value, label], index) => (
              <div key={label} className={`py-6 ${index > 0 ? 'sm:border-l sm:border-white/10 sm:pl-6' : ''}`}>
                <p className="text-3xl font-bold text-[#d4af37]">{value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-gray-400">{label}</p>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="group mt-9 inline-flex items-center gap-3 bg-[#d4af37] px-7 py-4 font-semibold text-[#0b0e14] hover:bg-white"
          >
            Discover Our Story <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal delay={0.12} className="group relative h-80 overflow-hidden rounded-sm md:h-125 lg:h-150">
          <img
            src={Buildabout1}     
            alt="Modern commercial office tower"
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors duration-700 group-hover:bg-transparent" />
          <div className="absolute bottom-0 left-0 h-32 w-32 border-b-8 border-l-8 border-[#d4af37]" />
        </Reveal>
      </div>
    </section>
  )
}

export default AboutPreview

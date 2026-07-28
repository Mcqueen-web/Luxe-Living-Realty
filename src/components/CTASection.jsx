import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Buildcta1 from "../assets/Buildcta1.jpg";


function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 text-white md:py-24">
      <img
        src={Buildcta1}
        alt="Modern commercial building exterior"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/95 via-black/75 to-black/45" />
      <div className="container-shell relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d4af37]">Start a conversation</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Ready to Find Your Next Space?</h2>
        </div>
        <Link
          to="/contact"
          className="group inline-flex w-fit items-center gap-3 bg-[#d4af37] px-7 py-4 font-semibold text-[#0b0e14] hover:bg-white"
        >
          Get In Touch <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}

export default CTASection

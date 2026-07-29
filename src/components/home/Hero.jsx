import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import videoProject from "../../assets/Video Project 8.mp4";
import buildhero1 from "../../assets/buildhero1.jpg";


function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0b0e14] pt-20 text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        src={videoProject}
        autoPlay
        loop
        muted
        playsInline
        poster={videoProject}
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-black/95" />

      <div className="container-shell relative z-10 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="max-w-4xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37] md:text-sm">
            Premium Spaces. Prime Locations.
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.4rem]">
            Spaces That Inspire Success
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg md:text-xl">
            We help businesses, investors, and property owners make confident commercial real estate decisions through insight, precision, and trusted local expertise.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/properties"
              className="group inline-flex items-center justify-center gap-3 bg-[#d4af37] px-7 py-4 font-semibold text-[#0b0e14] hover:bg-white"
            >
              Explore Properties
              <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={videoProject}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-4 py-4 font-semibold text-white hover:text-[#d4af37]"
            >
              <PlayCircle size={24} />
              Watch Video
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-gray-400 lg:flex">
        <span className="h-px w-12 bg-[#d4af37]" /> Scroll to explore
      </div>
    </section>
  )
}

export default Hero

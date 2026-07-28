import { motion } from 'framer-motion'

function PageHero({ kicker, title, text, image }) {
  return (
    <section className="relative overflow-hidden bg-[#0b0e14] pt-20 text-white">
      {image && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-r from-[#0b0e14] via-[#0b0e14]/90 to-[#0b0e14]/50" />
      <div className="gold-grid absolute inset-0 opacity-40" />
      <div className="container-shell relative py-24 md:py-32 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37]">{kicker}</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">{text}</p>}
        </motion.div>
      </div>
    </section>
  )
}

export default PageHero

function SectionHeading({ kicker, title, text, light = false, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d4af37]">{kicker}</p>
      <h2 className={`mt-4 text-3xl font-bold tracking-tight md:text-5xl ${light ? 'text-white' : 'text-gray-950'}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-base leading-relaxed md:text-lg ${light ? 'text-gray-400' : 'text-gray-600'}`}>
          {text}
        </p>
      )}
    </div>
  )
}

export default SectionHeading

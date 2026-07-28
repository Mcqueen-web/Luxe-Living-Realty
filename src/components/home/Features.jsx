import { Building2, Gem, TrendingUp, UserRound } from 'lucide-react'
import Reveal from '../Reveal'

const features = [
  { icon: Building2, title: 'Curated Properties', text: 'High-quality commercial opportunities selected for real business and investment value.' },
  { icon: Gem, title: 'Premium Service', text: 'Clear, responsive advice shaped around your objectives—not a one-size-fits-all process.' },
  { icon: UserRound, title: 'Trusted Advisors', text: 'Experienced professionals who stay close to the detail from first brief to completion.' },
  { icon: TrendingUp, title: 'Market Intelligence', text: 'Current evidence and commercial insight to support confident negotiation and strategy.' },
]

function Features() {
  return (
    <section className="relative z-20 bg-[#0b0e14] lg:-mt-24 lg:bg-transparent">
      <div className="container-shell">
        <Reveal className="grid overflow-hidden border border-white/10 bg-[#0f1520]/90 shadow-2xl shadow-black/30 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className={`group p-7 md:p-8 ${index < features.length - 1 ? 'border-b border-white/10 sm:border-b-0' : ''} ${index % 2 === 0 ? 'sm:border-r sm:border-white/10' : ''} ${index < 3 ? 'lg:border-r lg:border-white/10' : 'lg:border-r-0'}`}
            >
              <Icon className="text-[#d4af37] transition-transform duration-300 group-hover:scale-110" size={31} strokeWidth={1.7} />
              <h2 className="mt-5 text-lg font-bold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default Features

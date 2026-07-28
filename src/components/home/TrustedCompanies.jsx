import { Hexagon, Mountain, Shield, Target, Triangle, Zap } from 'lucide-react'
import Reveal from '../Reveal'

const companies = [
  { icon: Hexagon, name: 'Vortex' },
  { icon: Target, name: 'Horizon' },
  { icon: Triangle, name: 'Vertex' },
  { icon: Mountain, name: 'Summit' },
  { icon: Shield, name: 'Aegis' },
  { icon: Zap, name: 'Volt' },
]

function TrustedCompanies() {
  return (
    <section className="border-b border-gray-200 bg-white py-14 md:py-16">
      <div className="container-shell">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.28em] text-gray-500">
            Trusted by ambitious organizations
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-7 opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:gap-x-14">
            {companies.map(({ icon: Icon, name }) => (
              <div key={name} className="group flex items-center gap-2.5">
                <Icon size={25} className="text-gray-700 transition-colors group-hover:text-[#d4af37]" />
                <span className="text-sm font-black tracking-[0.16em] text-gray-800">{name.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default TrustedCompanies

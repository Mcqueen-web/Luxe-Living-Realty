import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/services'
import pageservice1 from "../assets/pageservice1.jpg";

const process = [
  ['01', 'Understand', 'We define the business objective, decision timeline, stakeholders, and commercial constraints.'],
  ['02', 'Analyse', 'We test the market, compare options, review risks, and build a clear evidence base.'],
  ['03', 'Negotiate', 'We create leverage, manage communication, and pursue terms aligned with your priorities.'],
  ['04', 'Deliver', 'We coordinate the final steps and remain available as the property decision moves into action.'],
]

function Services() {
  return (
    <>
      <PageHero
        kicker="Advisory services"
        title="Property expertise that moves decisions forward."
        text="Integrated commercial real estate services for occupiers, owners, investors, and developers."
        image={pageservice1}
      />

      <section className="section-space bg-gray-50">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              kicker="Our capabilities"
              title="Focused advice. Practical execution."
              text="Every assignment is led by the outcome—not by a standard service template. Select a capability below to see how we can support your next move."
              centered
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map(({ icon: Icon, title, short, details }, index) => (
              <Reveal key={title} delay={(index % 4) * 0.06} className="h-full">
                <article className="group h-full border border-gray-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-xl md:p-9">
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#d4af37]/12 text-[#a7831d]">
                      <Icon size={29} strokeWidth={1.7} />
                    </div>
                    <span className="text-sm font-bold text-gray-300">0{index + 1}</span>
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-gray-950">{title}</h2>
                  <p className="mt-4 leading-relaxed text-gray-600">{short}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#b48f20]" /> {detail}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#0b0e14] text-white">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              kicker="How we work"
              title="A disciplined process, without unnecessary complexity."
              text="You always know what stage the assignment is at, what the evidence says, and what decision comes next."
              light
            />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-4">
            {process.map(([number, title, text], index) => (
              <Reveal key={title} delay={index * 0.08} className="bg-[#0f1520] p-7 md:p-8">
                <p className="text-sm font-bold text-[#d4af37]">{number}</p>
                <h3 className="mt-10 text-xl font-bold">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-gray-400">{text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <Link to="/contact" className="group inline-flex items-center gap-3 bg-[#d4af37] px-7 py-4 font-semibold text-[#0b0e14] hover:bg-white">
              Discuss Your Requirement <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
      <CTASection />
    </>
  )
}

export default Services

import { ArrowRight, Compass, Handshake, Lightbulb, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Hall1 from "../assets/Hall1.jpg";
import Hall2 from "../assets/Hall2.jpg";
import Jason from "../assets/Jason.jpg";
import Sarah from "../assets/Sarah.jpg";
import Phili from "../assets/Phili.jpg";


const values = [
  { icon: Compass, title: 'Clarity', text: 'We simplify complex property decisions into clear options, trade-offs, and next steps.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Our advice is evidence-led, direct, and shaped around the client’s interest.' },
  { icon: Lightbulb, title: 'Curiosity', text: 'We ask better questions and look beyond the obvious transaction to the wider business goal.' },
  { icon: Handshake, title: 'Commitment', text: 'Senior attention, reliable communication, and ownership of the detail from start to finish.' },
]

const team = [
  { name: 'Philip Antwi', role: 'Managing Partner', image:Jason },
  { name: 'Sarah Agyeiwaa', role: 'Director, Advisory', image:Sarah },
  { name: 'Michael Owusu', role: 'Director, Transactions', image:Phili },
]

function About() {
  return (
    <>
      <PageHero
        kicker="About Lux Living Realty Ghana"
        title="Independent thinking. Enduring property value."
        text="We built Lux Living Realty Ghana to give real estate clients sharper advice, stronger execution, and a more personal experience."
        image={Hall1}
      />

      <section className="section-space bg-white">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="h-105 overflow-hidden md:h-150">
              <img
                src={Hall2}
                alt="Lux Living Realty Ghana real estate advisory team working together"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-7 right-0 bg-[#d4af37] p-6 text-[#0b0e14] md:right-8 md:p-8">
              <p className="text-4xl font-bold">20+</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em]">Years combined leadership</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              kicker="Our story"
              title="A better advisory experience starts with alignment."
              text="Lux Living Realty Ghana was created around a simple idea: the best property advice begins with a deep understanding of the client’s business, investment strategy, or development ambition."
            />
            <div className="mt-7 space-y-5 leading-relaxed text-gray-600">
              <p>
                We are an independent real estate firm serving occupiers, landlords, investors, and developers. Our team combines local market knowledge with disciplined analysis and hands-on transaction management.
              </p>
              <p>
                Independence lets us stay selective, move quickly, and give direct advice. We measure success by the quality of the decision and the long-term value created—not simply by completing a transaction.
              </p>
            </div>
            <Link to="/contact" className="group mt-8 inline-flex items-center gap-3 bg-[#0b0e14] px-7 py-4 font-semibold text-white hover:bg-[#d4af37] hover:text-[#0b0e14]">
              Meet With Our Team <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-gray-50">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              kicker="Our values"
              title="How we show up in every assignment"
              text="The standards behind our advice, communication, and client relationships."
              centered
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.08} className="h-full">
                <article className="h-full border border-gray-200 bg-white p-7">
                  <Icon size={30} strokeWidth={1.7} className="text-[#b48f20]" />
                  <h3 className="mt-6 text-xl font-bold text-gray-950">{title}</h3>
                  <p className="mt-4 leading-relaxed text-gray-600">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#0b0e14] text-white">
        <div className="container-shell">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Leadership"
              title="Experienced people, personally involved"
              text="Our leadership team stays close to each instruction, bringing accountability and senior judgement to the work."
              light
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.1}>
                <article className="group">
                  <div className="h-105 overflow-hidden bg-[#162032]">
                    <img src={member.image} alt={member.name} className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  </div>
                  <div className="border-x border-b border-white/10 p-6">
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.16em] text-[#d4af37]">{member.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}

export default About

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { insights } from '../../data/insights'
import InsightCard from '../InsightCard'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'

function InsightsPreview() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <Reveal className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Insights & news"
            title="Ideas for smarter property decisions"
            text="Market perspectives, practical guides, and transaction insights from the Luxe Living Realty team."
          />
          <Link
            to="/insights"
            className="group inline-flex w-fit items-center gap-2 border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-950 hover:border-[#d4af37] hover:text-[#b48f20]"
          >
            View All Insights <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {insights.slice(0, 3).map((insight, index) => (
            <Reveal key={insight.id} delay={index * 0.1} className="h-full">
              <InsightCard insight={insight} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InsightsPreview

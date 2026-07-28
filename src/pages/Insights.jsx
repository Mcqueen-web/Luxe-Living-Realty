import { useMemo, useState } from 'react'
import CTASection from '../components/CTASection'
import InsightCard from '../components/InsightCard'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { insights } from '../data/insights'
import pageinsight1 from "../assets/pageinsight1.jpg";

const categories = ['All', ...new Set(insights.map((item) => item.category))]

function Insights() {
  const [category, setCategory] = useState('All')
  const visibleInsights = useMemo(
    () => (category === 'All' ? insights : insights.filter((item) => item.category === category)),
    [category],
  )

  return (
    <>
      <PageHero
        kicker="Research & perspectives"
        title="Insight for better property decisions."
        text="Market commentary, occupier guidance, investment thinking, and practical transaction advice."
        image={pageinsight1}
      />

      <section className="section-space bg-white">
        <div className="container-shell">
          <Reveal className="no-scrollbar flex gap-3 overflow-x-auto pb-3">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`shrink-0 border px-5 py-3 text-sm font-semibold ${
                  category === item
                    ? 'border-[#d4af37] bg-[#d4af37] text-[#0b0e14]'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-[#d4af37] hover:text-[#9a7817]'
                }`}
              >
                {item}
              </button>
            ))}
          </Reveal>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleInsights.map((insight, index) => (
              <Reveal key={insight.id} delay={(index % 3) * 0.08} className="h-full">
                <InsightCard insight={insight} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}

export default Insights

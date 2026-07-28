import { ArrowLeft, Clock, Share2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import CTASection from '../components/CTASection'
import Reveal from '../components/Reveal'
import { insights } from '../data/insights'
import NotFound from './NotFound'

function InsightDetail() {
  const { slug } = useParams()
  const insight = insights.find((item) => item.slug === slug)

  if (!insight) return <NotFound />

  const related = insights.filter((item) => item.id !== insight.id).slice(0, 3)

  return (
    <>
      <article>
        <header className="bg-[#0b0e14] pt-20 text-white">
          <div className="container-shell py-8">
            <Link to="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-[#d4af37]">
              <ArrowLeft size={17} /> Back to insights
            </Link>
          </div>
          <Reveal className="container-shell pb-12 md:pb-16">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d4af37]">{insight.category}</p>
            <h1 className="mt-5 max-w-5xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">{insight.title}</h1>
            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-gray-400">
              <span>{insight.date}</span>
              <span className="flex items-center gap-2"><Clock size={16} /> {insight.readTime}</span>
            </div>
          </Reveal>
          <div className="container-shell h-82.5 overflow-hidden md:h-140">
            <img src={insight.image} alt={insight.title} className="h-full w-full object-cover" />
          </div>
        </header>

        <section className="section-space bg-white">
          <div className="container-shell grid gap-10 lg:grid-cols-[1fr_3fr_1fr]">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Share</p>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                  className="mt-4 inline-flex h-11 w-11 items-center justify-center border border-gray-300 text-gray-700 hover:border-[#d4af37] hover:text-[#9a7817]"
                  aria-label="Copy article link"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="text-xl font-medium leading-relaxed text-gray-800 md:text-2xl">{insight.excerpt}</p>
              <div className="mt-9 space-y-7 text-lg leading-8 text-gray-600">
                {insight.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="mt-12 border-l-4 border-[#d4af37] bg-gray-50 p-7 md:p-9">
                <p className="text-xl font-bold leading-relaxed text-gray-950">
                  Strong property decisions come from combining market evidence with a clear understanding of the business objective.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <aside className="border border-gray-200 bg-gray-50 p-6 lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7817]">Need advice?</p>
                <h2 className="mt-3 text-xl font-bold text-gray-950">Discuss your next property decision.</h2>
                <Link to="/contact" className="mt-6 inline-flex w-full items-center justify-center bg-[#0b0e14] px-5 py-3 font-semibold text-white hover:bg-[#d4af37] hover:text-[#0b0e14]">
                  Contact Luxe Living Realty
                </Link>
              </aside>
            </Reveal>
          </div>
        </section>
      </article>

      <section className="section-space bg-gray-50">
        <div className="container-shell">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9a7817]">Continue reading</p>
            <h2 className="mt-4 text-3xl font-bold text-gray-950 md:text-4xl">Related insights</h2>
          </Reveal>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.08}>
                <Link to={`/insights/${item.slug}`} className="group block border border-gray-200 bg-white p-6 hover:border-[#d4af37]">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a7817]">{item.category}</p>
                  <h3 className="mt-4 text-xl font-bold text-gray-950 group-hover:text-[#9a7817]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-gray-600">{item.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}

export default InsightDetail

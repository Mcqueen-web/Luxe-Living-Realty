import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function InsightCard({ insight }) {
  return (
    <article className="group flex h-full flex-col">
      <Link to={`/insights/${insight.slug}`} className="block h-56 overflow-hidden">
        <img
          src={insight.image}
          alt={insight.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </Link>
      <div className="flex flex-1 flex-col border border-t-0 border-gray-100 bg-gray-50 p-6">
        <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
          <span className="text-[#b48f20]">{insight.category}</span>
          <span>{insight.date}</span>
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug text-gray-950 transition-colors group-hover:text-[#b48f20]">
          <Link to={`/insights/${insight.slug}`}>{insight.title}</Link>
        </h3>
        <p className="mt-4 flex-1 leading-relaxed text-gray-600">{insight.excerpt}</p>
        <Link
          to={`/insights/${insight.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-950 hover:text-[#b48f20]"
        >
          Read More <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}

export default InsightCard

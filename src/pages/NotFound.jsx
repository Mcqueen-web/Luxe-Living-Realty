import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="gold-grid flex min-h-[75vh] items-center bg-[#0b0e14] pt-20 text-white">
      <div className="container-shell py-24 text-center">
        <p className="text-8xl font-bold text-[#d4af37] md:text-9xl">404</p>
        <h1 className="mt-5 text-3xl font-bold md:text-5xl">This page could not be found.</h1>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-gray-400">
          The address may be incorrect, or the property or article may no longer be available.
        </p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 bg-[#d4af37] px-7 py-4 font-semibold text-[#0b0e14] hover:bg-white">
          <ArrowLeft size={18} /> Return Home
        </Link>
      </div>
    </section>
  )
}

export default NotFound

import CTASection from '../components/CTASection'
import AboutPreview from '../components/home/AboutPreview'
import FeaturedProperties from '../components/home/FeaturedProperties'
import Features from '../components/home/Features'
import Hero from '../components/home/Hero'
import ServicesPreview from '../components/home/ServicesPreview'
import TrustedCompanies from '../components/home/TrustedCompanies'

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <TrustedCompanies />
      <AboutPreview />
      <ServicesPreview />
      <FeaturedProperties />
      <CTASection />
    </>
  )
}

export default Home

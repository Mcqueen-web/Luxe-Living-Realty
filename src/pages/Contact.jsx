import { Building2, Clock3, Mail, MapPin, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import contact1 from "../assets/contact1.jpg";
import contact2 from "../assets/contact2.jpg";


const contactDetails = [
  { icon: MessageCircle, label: 'WhatsApp us', value: '+233 543 237 523', href: 'https://wa.me/233543237523' },
  { icon: Mail, label: 'Email us', value: 'mcqueen442@gmail.com', href: 'mailto:mcqueen442@gmail.com' },
  { icon: MapPin, label: 'Visit us', value: 'Santasi, Kumasi, Ghana' },
  { icon: Clock3, label: 'Office hours', value: 'Monday–Friday, 8:30 AM–5:30 PM' },
]

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', interest: 'Find a property', message: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        kicker="Contact us"
        title="Let’s talk about your next property decision."
        text="Tell us what you are looking to achieve. A member of our advisory team will respond with the right next step."
        image={contact1}
      />

      <section className="section-space bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9a7817]">Lux Living Realty Ghana</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 md:text-5xl">Start with a clear conversation.</h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Whether you are searching, leasing, selling, investing, or planning a development, share the basic details and we will connect you with the right person.
            </p>

            <div className="mt-10 space-y-4">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 border-b border-gray-200 pb-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#d4af37]/15 text-[#9a7817]">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-gray-500">{label}</p>
                    {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="mt-1 inline-block font-semibold text-gray-950 hover:text-[#9a7817]">{value}</a> : <p className="mt-1 font-semibold text-gray-950">{value}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-gray-200 bg-gray-50 p-6 md:p-9">
              {submitted ? (
                <div className="flex min-h-120 flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37] text-[#0b0e14]">
                    <Building2 size={30} />
                  </div>
                  <h2 className="mt-6 text-3xl font-bold text-gray-950">Thank you, {form.name}.</h2>
                  <p className="mt-4 max-w-md leading-relaxed text-gray-600">
                    Your enquiry has been recorded in this demo. Connect the form to Formspree, EmailJS, or your own backend to receive live submissions.
                  </p>
                  <button type="button" onClick={() => setSubmitted(false)} className="mt-7 border border-gray-300 px-6 py-3 font-semibold text-gray-900 hover:border-[#d4af37]">
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="text-sm font-semibold text-gray-800">
                      Full name *
                      <input required name="name" value={form.name} onChange={handleChange} className="mt-2 h-13 w-full border border-gray-300 bg-white px-4 font-normal outline-none focus:border-[#d4af37]" />
                    </label>
                    <label className="text-sm font-semibold text-gray-800">
                      Email address *
                      <input required type="email" name="email" value={form.email} onChange={handleChange} className="mt-2 h-13 w-full border border-gray-300 bg-white px-4 font-normal outline-none focus:border-[#d4af37]" />
                    </label>
                    <label className="text-sm font-semibold text-gray-800">
                      Phone number
                      <input name="phone" value={form.phone} onChange={handleChange} className="mt-2 h-13 w-full border border-gray-300 bg-white px-4 font-normal outline-none focus:border-[#d4af37]" />
                    </label>
                    <label className="text-sm font-semibold text-gray-800">
                      Company
                      <input name="company" value={form.company} onChange={handleChange} className="mt-2 h-13 w-full border border-gray-300 bg-white px-4 font-normal outline-none focus:border-[#d4af37]" />
                    </label>
                  </div>

                  <label className="mt-5 block text-sm font-semibold text-gray-800">
                    I would like to *
                    <select required name="interest" value={form.interest} onChange={handleChange} className="mt-2 h-13 w-full border border-gray-300 bg-white px-4 font-normal outline-none focus:border-[#d4af37]">
                      <option>Find a property</option>
                      <option>Lease my property</option>
                      <option>Buy or sell an investment</option>
                      <option>Discuss a development</option>
                      <option>Request a valuation</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label className="mt-5 block text-sm font-semibold text-gray-800">
                    Tell us about your requirement *
                    <textarea required name="message" value={form.message} onChange={handleChange} rows="6" className="mt-2 w-full resize-y border border-gray-300 bg-white p-4 font-normal outline-none focus:border-[#d4af37]" />
                  </label>

                  <button type="submit" className="mt-6 inline-flex w-full items-center justify-center bg-[#d4af37] px-7 py-4 font-semibold text-[#0b0e14] hover:bg-[#0b0e14] hover:text-white sm:w-auto">
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0b0e14] py-5">
        <div className="container-shell">
          <div className="relative h-90 overflow-hidden bg-[#162032]">
            <img
              src={contact2}
              alt="Accra city location"
              className="h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0b0e14]/35">
              <div className="border border-white/15 bg-[#0b0e14]/90 px-7 py-6 text-center text-white backdrop-blur-md">
                <MapPin className="mx-auto text-[#d4af37]" />
                <p className="mt-3 font-bold">Accra Office</p>
                <p className="mt-1 text-sm text-gray-400">Independence Avenue, Accra</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact

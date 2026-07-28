import { Linkedin, Mail, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

const linkGroups = [
  {
    title: 'Properties',
    links: [
      ['Office', '/properties?type=Office'],
      ['Industrial', '/properties?type=Industrial'],
      ['Retail', '/properties?type=Retail'],
      ['Development Land', '/properties?type=Land'],
    ],
  },
  {
    title: 'Services',
    links: [
      ['Tenant Representation', '/services'],
      ['Landlord Leasing', '/services'],
      ['Investment Sales', '/services'],
      ['Development Advisory', '/services'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About Us', '/about'],
      ['Insights', '/insights'],
      ['Contact', '/contact'],
      ['Careers', '/contact'],
    ],
  },
]

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0e14] text-white">
      <div className="container-shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-6 max-w-md leading-relaxed text-gray-400">
              Independent commercial real estate advice for occupiers, owners, investors, and developers seeking better property decisions.
            </p>
            <div className="mt-7 flex gap-3">
              {[Linkedin, MessageCircle, Mail].map((Icon, index) => (
                <a
                  key={index}
                  href={index === 2 ? 'mailto:hello@luxelivingrealty.com' : '#'}
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-gray-300 hover:border-[#d4af37] hover:text-[#d4af37]"
                  aria-label={index === 0 ? 'LinkedIn' : index === 1 ? 'Message us' : 'Email us'}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-[#d4af37]">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-gray-400 hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Luxe Living Realty. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

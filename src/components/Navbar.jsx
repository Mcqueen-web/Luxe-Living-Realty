import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const solid = scrolled || !isHome || open

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        solid
          ? 'border-white/10 bg-[#0b0e14]/95 shadow-2xl shadow-black/10 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="container-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <Logo />

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#d4af37]' : 'text-gray-200 hover:text-[#d4af37]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href="https://wa.me/233543237523" target="_blank" rel="noreferrer"
            className="inline-flex items-center justify-center border border-[#d4af37] px-5 py-3 text-sm font-semibold text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0e14]"
          >
            <MessageCircle size={18} /> WhatsApp Us
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white hover:border-[#d4af37] hover:text-[#d4af37] lg:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-[#0b0e14]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="container-shell flex flex-col py-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `border-b border-white/10 py-4 text-base font-semibold ${
                      isActive ? 'text-[#d4af37]' : 'text-white hover:text-[#d4af37]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href="https://wa.me/233543237523" target="_blank" rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center bg-[#d4af37] px-5 py-3.5 font-semibold text-[#0b0e14]"
              >
                <MessageCircle size={18} className="mr-2" /> WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar

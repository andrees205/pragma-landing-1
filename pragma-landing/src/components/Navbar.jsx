import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../images/logo_pragma1.png'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Ventajas', href: '#ventajas' },
  { label: 'Rutas', href: '#rutas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-[#008100] sticky top-0 z-50 shadow-md">
      <nav className="max-w-7xl mx-auto px-6 lg:px-20 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center">
          <img
            src={logo}
            alt="Pragma Medicamentos"
            className="h-11 w-auto"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/90 hover:text-white text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="bg-[#00C100] hover:bg-[#00a800] text-white text-sm font-bold px-5 py-2 rounded transition-colors"
          >
            Contáctanos
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#006800] px-6 pb-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-white/90 hover:text-white text-base font-medium py-1 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="bg-[#00C100] hover:bg-[#00a800] text-white text-sm font-bold px-5 py-3 rounded text-center transition-colors mt-2"
          >
            Contáctanos
          </a>
        </div>
      )}
    </header>
  )
}

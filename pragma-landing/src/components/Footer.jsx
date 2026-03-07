import { Facebook, MessageCircle } from 'lucide-react'
import logo from '../images/logo_pragma1.png'

const cols = [
  {
    title: 'Empresa',
    links: ['Nosotros', 'Historia', 'Laboratorios'],
  },
  {
    title: 'Servicios',
    links: ['Venta al por mayor', 'Rutas de entrega', 'Catálogo de productos'],
  },
  {
    title: 'Contacto',
    links: ['Santa Ana, El Salvador', '+503 7822-0667', 'pragma@gmail.com'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-black pt-14 lg:pt-16">
      {/* Top */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20 pb-12 flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Brand */}
        <div className="flex flex-col gap-5 lg:w-72 shrink-0">
          <img
            src={logo}
            alt="Pragma Medicamentos"
            className="h-10 w-auto"
          />
          <p className="text-sm text-[#888] leading-relaxed">
            Distribuidora farmacéutica mayorista. Comprometidos con la salud de
            El Salvador desde 2011.
          </p>
          <div className="flex gap-2">
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded bg-[#1A1A1A] hover:bg-[#008100] flex items-center justify-center transition-colors"
            >
              <Facebook size={17} className="text-[#888] group-hover:text-white" />
            </a>
            <a
              href="https://wa.me/50378220667"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded bg-[#1A1A1A] hover:bg-[#008100] flex items-center justify-center transition-colors"
            >
              <MessageCircle size={17} className="text-[#888]" />
            </a>
          </div>
        </div>

        {/* Nav columns */}
        <div className="flex flex-col sm:flex-row gap-10 lg:gap-16 flex-1">
          {cols.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h4 className="text-white text-xs font-bold tracking-widest uppercase">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#888] hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#222]">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#555]">
            © 2026 Pragma Medicamentos. Todos los derechos reservados.
          </p>
          <a
            href="https://pragmamed.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#008100] font-bold hover:text-[#00C100] transition-colors"
          >
            pragmamed.com
          </a>
        </div>
      </div>
    </footer>
  )
}

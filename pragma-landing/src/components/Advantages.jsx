import { Tag, Package, Truck, Headphones, FlaskConical } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const cards = [
  {
    icon: Tag,
    title: 'Precios de mayoreo',
    desc: 'Precios altamente competitivos diseñados para el canal mayorista. Maximiza tu margen de ganancia con cada pedido.',
    highlight: false,
  },
  {
    icon: Package,
    title: 'Amplia gama de productos',
    desc: 'Catálogo completo gracias a alianzas con múltiples laboratorios confiables. Encuentra todo lo que tu negocio necesita en un solo proveedor.',
    highlight: false,
  },
  {
    icon: Truck,
    title: 'Entregas ágiles y seguras',
    desc: 'Rutas semanales directas a tu negocio con seguimiento garantizado. Puntualidad y seguridad en cada entrega, sin excepciones.',
    highlight: false,
  },
  {
    icon: Headphones,
    title: 'Atención personalizada 24/7',
    desc: 'Un equipo dedicado que conoce tu negocio y está disponible para resolver tus necesidades en cualquier momento.',
    highlight: true,
  },
  {
    icon: FlaskConical,
    title: 'Alianzas con laboratorios confiables',
    desc: 'Trabajamos únicamente con laboratorios certificados y de reconocida trayectoria, garantizando la calidad de cada producto.',
    highlight: false,
  },
]

export default function Advantages() {
  const [headerRef, headerInView] = useInView()
  const [gridRef, gridInView] = useInView()

  return (
    <section id="ventajas" className="bg-[#F5F5F5] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col items-center gap-14">
        {/* Header */}
        <div
          ref={headerRef}
          className={`flex flex-col items-center gap-4 text-center max-w-2xl transition-all duration-700 ease-out ${
            headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="w-10 h-[3px] bg-[#00C100]" />
            <span className="text-[#008100] text-xs font-bold tracking-[3px] uppercase">
              Por qué elegirnos
            </span>
            <span className="w-10 h-[3px] bg-[#00C100]" />
          </div>
          <h2 className="text-4xl lg:text-[44px] font-black italic text-black leading-[1.1]">
            Ventajas que nos diferencian
          </h2>
          <p className="text-base lg:text-lg text-[#555] leading-relaxed">
            Construimos relaciones de largo plazo con farmacias y negocios a través
            de un servicio integral y confiable.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full"
        >
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                style={{ transitionDelay: gridInView ? `${index * 80}ms` : '0ms' }}
                className={`flex flex-col gap-4 p-8 rounded-xl transition-all duration-700 ease-out ${
                  gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                } ${
                  card.highlight
                    ? 'bg-[#00C100] text-white'
                    : 'bg-white border border-[#E0E0E0]'
                }`}
              >
                <div
                  className={`w-13 h-13 rounded-xl flex items-center justify-center ${
                    card.highlight ? 'bg-[#008100]' : 'bg-[#E8F5E8]'
                  }`}
                >
                  <Icon
                    size={28}
                    className={card.highlight ? 'text-white' : 'text-[#008100]'}
                  />
                </div>
                <h3
                  className={`text-lg font-bold leading-snug ${
                    card.highlight ? 'text-white' : 'text-black'
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    card.highlight ? 'text-[#E0FFE0]' : 'text-[#555]'
                  }`}
                >
                  {card.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

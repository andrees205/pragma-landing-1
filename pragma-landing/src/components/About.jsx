import { useInView } from '../hooks/useInView'

const stats = [
  { value: '13+', label: 'Años de experiencia' },
  { value: '500+', label: 'Productos en catálogo' },
  { value: '2', label: 'Zonas de cobertura' },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="nosotros" className="bg-white py-20 lg:py-24">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center gap-16 lg:gap-20 transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Left: Text content */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Section label */}
          <div className="flex items-center gap-3">
            <span className="w-10 h-[3px] bg-[#00C100]" />
            <span className="text-[#008100] text-xs font-bold tracking-[3px] uppercase">
              Nuestra Historia
            </span>
          </div>

          <h2 className="text-4xl lg:text-[44px] font-black italic text-black leading-[1.1]">
            Más de 13 años <br /> sirviendo a El Salvador
          </h2>

          <p className="text-base text-[#444] leading-relaxed">
            Fundada en 2011 en Santa Ana, Pragma Medicamentos nació de la necesidad
            de garantizar el acceso a medicamentos de calidad para farmacias y
            negocios. Con respeto, compromiso y excelencia como pilares, hemos
            construido una red de confianza con los mejores laboratorios.
          </p>

          <p className="text-base text-[#444] leading-relaxed">
            Hoy somos un referente en las zonas oriental y central del país, con
            proyección hacia Centroamérica. Nuestras alianzas estratégicas nos
            permiten ofrecer un catálogo amplio, precios competitivos y soluciones
            a la medida.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 mt-2">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-[40px] font-bold text-[#008100] leading-none">
                  {stat.value}
                </span>
                <span className="text-sm text-[#666]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image */}
        <div className="relative w-full lg:w-[520px] h-[380px] lg:h-[480px] shrink-0 rounded-xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1576602976047-174e57a47881?w=1000&q=80"
            alt="Farmacia Pragma — Santa Ana, El Salvador"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-5 left-5 bg-[#008100] text-white text-sm font-bold px-4 py-2 rounded-lg">
            Santa Ana, El Salvador
          </div>
        </div>
      </div>
    </section>
  )
}

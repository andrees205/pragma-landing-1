import { Truck, Check } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const features = [
  'Visitas personalizadas cada semana',
  'Seguimiento activo del mercado',
  'Cobertura en zonas oriental y central',
]

export default function Routes() {
  const [ref, inView] = useInView()

  return (
    <section id="rutas" className="bg-[#008100] py-20 lg:py-24">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center gap-16 lg:gap-20 transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Left: Text */}
        <div className="flex-1 flex flex-col gap-7">
          {/* Label */}
          <div className="flex items-center gap-3">
            <span className="w-10 h-[3px] bg-[#00C100]" />
            <span className="text-[#00C100] text-xs font-bold tracking-[3px] uppercase">
              Rutas y Seguimiento
            </span>
          </div>

          <h2 className="text-4xl lg:text-[44px] font-black italic text-white leading-[1.1]">
            Visitamos tu negocio <br /> cada semana
          </h2>

          <p className="text-base lg:text-lg text-[#C8EEC8] leading-relaxed">
            Nuestros representantes realizan visitas semanales a tu farmacia o
            negocio para entender tus necesidades, hacer seguimiento de inventario
            y garantizar que nunca te quedes sin los medicamentos que tus clientes
            necesitan.
          </p>

          {/* Feature list */}
          <ul className="flex flex-col gap-4">
            {features.map((feat) => (
              <li key={feat} className="flex items-center gap-4">
                <span className="w-7 h-7 rounded-full bg-[#00C100] flex items-center justify-center shrink-0">
                  <Check size={15} className="text-white" strokeWidth={3} />
                </span>
                <span className="text-white text-base">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Visual card */}
        <div className="w-full lg:w-[500px] shrink-0 bg-[#006800] rounded-2xl p-10 flex flex-col items-center gap-8 text-center">
          <div className="w-24 h-24 rounded-full bg-[#00C100] flex items-center justify-center">
            <Truck size={52} className="text-white" />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl font-bold text-white leading-snug">
              Tu proveedor <br /> a domicilio
            </h3>
            <p className="text-sm text-[#A8D8A8] leading-relaxed">
              Llegamos a tu farmacia con todo el inventario que necesitas.
              Planifica tus compras con nuestra visita semanal.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <span className="bg-[#00C100] text-white text-sm font-bold px-4 py-2 rounded-full">
              Zona Oriental
            </span>
            <span className="bg-[#00C100] text-white text-sm font-bold px-4 py-2 rounded-full">
              Zona Central
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

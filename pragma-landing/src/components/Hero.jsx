import { useInView } from '../hooks/useInView'

export default function Hero() {
  const [ref, inView] = useInView(0.05)

  return (
    <section
      id="inicio"
      className="relative min-h-[680px] flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/75" />

      {/* Decorative pill watermark */}
      <div className="absolute right-[-80px] top-[-80px] w-[400px] h-[400px] rounded-full border-[40px] border-[#008100]/10 pointer-events-none" />
      <div className="absolute left-[-60px] bottom-[-60px] w-[300px] h-[300px] rounded-full border-[30px] border-[#00C100]/10 pointer-events-none" />

      {/* Content */}
      <div
        ref={ref}
        className={`relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6 transition-all duration-1000 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Badge */}
        <div className="flex items-center gap-2 bg-[#008100] text-white text-xs font-medium px-4 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-[#00C100] inline-block" />
          Distribuidora Farmacéutica de Confianza · Desde 2011
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-black italic text-white leading-[1.05] tracking-tight">
          Facilitamos el acceso a{' '}
          <br className="hidden sm:block" />
          medicamentos al por mayor
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed">
          Soluciones a la medida para farmacias y negocios.{' '}
          <br className="hidden sm:block" />
          Más de 13 años de experiencia y precios competitivos.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <a
            href="#contacto"
            className="bg-[#00C100] hover:bg-[#00a800] text-white font-bold px-10 py-4 rounded text-base transition-colors"
          >
            Contáctanos Hoy
          </a>
          <a
            href="#ventajas"
            className="border-2 border-white text-white hover:bg-white hover:text-black font-medium px-10 py-4 rounded text-base transition-colors"
          >
            Ver Catálogo
          </a>
        </div>
      </div>
    </section>
  )
}

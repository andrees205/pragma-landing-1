export default function CtaBanner() {
  return (
    <section className="bg-[#00C100] py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-5">
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black italic text-white leading-[1.1]">
          ¿Listo para hacer crecer tu farmacia?
        </h2>
        <p className="text-base lg:text-lg text-[#E0FFE0] leading-relaxed max-w-2xl">
          Únete a las farmacias y negocios que ya confían en Pragma Medicamentos
          para su abastecimiento.
        </p>
        <a
          href="#contacto"
          className="mt-2 bg-black hover:bg-[#111] text-white font-bold px-10 py-4 rounded text-base transition-colors"
        >
          Contáctanos Hoy
        </a>
      </div>
    </section>
  )
}

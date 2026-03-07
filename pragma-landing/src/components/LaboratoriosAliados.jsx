import lab1 from '../images/Mesa de trabajo 1.png'
import lab2 from '../images/Mesa de trabajo 1_2.png'
import lab3 from '../images/Mesa de trabajo 1_3.png'

// Build a set large enough to fill any viewport before looping
const baseLogos = [
  { src: lab1, alt: 'Laboratorio aliado 1' },
  { src: lab2, alt: 'Laboratorio aliado 2' },
  { src: lab3, alt: 'Laboratorio aliado 3' },
]

// Repeat 4× so the track is wide; then we duplicate the whole track for the
// seamless loop (animate -50% = exactly one full copy).
const track = Array.from({ length: 4 }, () => baseLogos).flat()

export default function LaboratoriosAliados() {
  return (
    <section className="bg-white py-14 border-y border-[#E8F5E8]">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20 mb-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="w-10 h-[3px] bg-[#00C100]" />
          <span className="text-[#008100] text-xs font-bold tracking-[3px] uppercase">
            Laboratorios Aliados
          </span>
          <span className="w-10 h-[3px] bg-[#00C100]" />
        </div>
        <h2 className="text-3xl lg:text-[36px] font-black italic text-black leading-tight">
          Respaldados por los mejores laboratorios
        </h2>
        <p className="mt-3 text-sm text-[#666] max-w-xl mx-auto leading-relaxed">
          Trabajamos exclusivamente con laboratorios certificados para garantizar
          la calidad de cada producto en nuestro catálogo.
        </p>
      </div>

      {/* Marquee wrapper */}
      <div
        className="relative overflow-hidden"
        aria-label="Carrusel de laboratorios aliados"
      >
        {/* Left fade edge */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 lg:w-40"
          style={{
            background:
              'linear-gradient(to right, #ffffff 0%, transparent 100%)',
          }}
        />
        {/* Right fade edge */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 lg:w-40"
          style={{
            background:
              'linear-gradient(to left, #ffffff 0%, transparent 100%)',
          }}
        />

        {/*
          The track is rendered twice side-by-side (track + track).
          The keyframe animates from 0 → -50%, which is exactly one full
          copy, creating a perfectly seamless loop.
        */}
        <div className="flex w-max animate-marquee items-center gap-16 px-8">
          {[...track, ...track].map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center shrink-0"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-16 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

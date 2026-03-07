import { useEffect, useRef, useState } from 'react'
import lab1 from '../images/Mesa de trabajo 1.png'
import lab2 from '../images/Mesa de trabajo 1_2.png'
import lab3 from '../images/Mesa de trabajo 1_3.png'

// ─── Tune these two constants to adjust the parallax feel ─────────────────────
const SPEED_FACTOR = 0.5  // horizontal px shifted per 1 px of vertical scroll
// ─────────────────────────────────────────────────────────────────────────────

const baseLogos = [
  { src: lab1, alt: 'Laboratorio aliado 1' },
  { src: lab2, alt: 'Laboratorio aliado 2' },
  { src: lab3, alt: 'Laboratorio aliado 3' },
]

// 8 repetitions → ~6 300 px wide track, giving plenty of content on both
// sides of the viewport for the full scroll range of the page.
const logos = Array.from({ length: 8 }, () => baseLogos).flat()

export default function LaboratoriosAliados() {
  const [scrollY, setScrollY] = useState(0)
  // Negative offset that centers the middle of the track in the viewport at
  // scrollY = 0, so the track has content to reveal in both scroll directions.
  const [baseOffset, setBaseOffset] = useState(0)
  const trackRef = useRef(null)
  const rafRef  = useRef(null)

  // Measure the rendered track width once on mount and compute the center offset.
  // Uses scrollWidth (not getBoundingClientRect) to get the unclipped track width
  // even though the parent has overflow: hidden.
  useEffect(() => {
    if (!trackRef.current) return
    const trackWidth = trackRef.current.scrollWidth
    const vw        = window.innerWidth
    setBaseOffset(-(trackWidth / 2 - vw / 2))
  }, [])

  // Attach a passive scroll listener and schedule state updates through
  // requestAnimationFrame to avoid layout thrashing.
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        setScrollY(window.scrollY)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Core formula (matches the spec):
  //   translateX = scrollPosition * speedFactor
  // baseOffset centers the starting position so the effect works symmetrically.
  //
  //   scroll DOWN  → scrollY ↑  → translateX ↑  → track drifts RIGHT ✓
  //   scroll UP    → scrollY ↓  → translateX ↓  → track drifts LEFT  ✓
  const translateX = baseOffset + scrollY * SPEED_FACTOR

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

      {/* Scroll-linked parallax strip */}
      <div
        className="relative overflow-hidden"
        aria-label="Laboratorios aliados"
      >
        {/* Left edge fade */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 lg:w-40"
          style={{ background: 'linear-gradient(to right, #ffffff 0%, transparent 100%)' }}
        />
        {/* Right edge fade */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 lg:w-40"
          style={{ background: 'linear-gradient(to left, #ffffff 0%, transparent 100%)' }}
        />

        {/* Logo track — translateX is driven entirely by scroll position */}
        <div
          ref={trackRef}
          className="flex w-max items-center gap-16 py-4"
          style={{
            transform: `translateX(${translateX}px)`,
            willChange: 'transform',
          }}
        >
          {logos.map((logo, i) => (
            <div key={i} className="flex items-center justify-center shrink-0">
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

import { useState } from 'react'
import { MapPin, Timer, Phone, Mail, Send } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Dirección',
    value: 'Santa Ana centro, Calle frente a parque colón, El Salvador',
  },
  {
    icon: Timer,
    label: 'Horario',
    value: 'L-V: 8:00am – 6:00pm  |  Sábados: 8:00am – 3:00pm',
  },
  {
    icon: Phone,
    label: 'Teléfonos',
    value: '+503 7822-0667  /  +503 6433-3023',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'pragma@gmail.com',
  },
]

export default function Contact() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({
    nombre: '',
    negocio: '',
    telefono: '',
    mensaje: '',
  })

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const whatsapp = `https://wa.me/50378220667?text=${encodeURIComponent(
      `Hola, soy ${form.nombre} de ${form.negocio}. ${form.mensaje}`
    )}`
    window.open(whatsapp, '_blank')
  }

  return (
    <section id="contacto" className="bg-white py-20 lg:py-24">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 lg:px-20 flex flex-col lg:flex-row gap-16 lg:gap-20 transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Left: Info */}
        <div className="flex-1 flex flex-col gap-7">
          <div className="flex items-center gap-3">
            <span className="w-10 h-[3px] bg-[#00C100]" />
            <span className="text-[#008100] text-xs font-bold tracking-[3px] uppercase">
              Contáctanos
            </span>
          </div>

          <h2 className="text-4xl lg:text-[44px] font-black italic text-black leading-[1.1]">
            Hablemos de tu <br /> negocio hoy
          </h2>

          <p className="text-base text-[#555] leading-relaxed">
            Estamos listos para atenderte. Contáctanos por cualquiera de nuestros
            canales y un representante te responderá a la brevedad.
          </p>

          <ul className="flex flex-col gap-5">
            {contactInfo.map((item) => {
              const InfoIcon = item.icon
              return (
              <li key={item.label} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#E8F5E8] flex items-center justify-center shrink-0">
                  <InfoIcon size={20} className="text-[#008100]" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-[#888] font-bold tracking-wider uppercase">
                    {item.label}
                  </span>
                  <span className="text-sm text-[#222] leading-snug">{item.value}</span>
                </div>
              </li>
              )
            })}
          </ul>
        </div>

        {/* Right: Form */}
        <div className="w-full lg:w-[480px] shrink-0 bg-[#F9F9F9] border border-[#E8E8E8] rounded-xl p-8 lg:p-10 flex flex-col gap-5">
          <div>
            <h3 className="text-xl font-bold text-black">Envíanos un mensaje</h3>
            <p className="text-sm text-[#666] mt-1 leading-relaxed">
              Completa el formulario y te contactaremos en menos de 24 horas.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#444]" htmlFor="nombre">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  className="h-10 rounded border border-[#CCC] bg-white px-3 text-sm text-black placeholder:text-[#AAA] focus:outline-none focus:border-[#008100] transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#444]" htmlFor="negocio">
                  Negocio
                </label>
                <input
                  id="negocio"
                  name="negocio"
                  type="text"
                  placeholder="Nombre del negocio"
                  value={form.negocio}
                  onChange={handleChange}
                  className="h-10 rounded border border-[#CCC] bg-white px-3 text-sm text-black placeholder:text-[#AAA] focus:outline-none focus:border-[#008100] transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#444]" htmlFor="telefono">
                Teléfono
              </label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                placeholder="+503 0000-0000"
                value={form.telefono}
                onChange={handleChange}
                className="h-10 rounded border border-[#CCC] bg-white px-3 text-sm text-black placeholder:text-[#AAA] focus:outline-none focus:border-[#008100] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#444]" htmlFor="mensaje">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                placeholder="¿En qué podemos ayudarte?"
                value={form.mensaje}
                onChange={handleChange}
                className="rounded border border-[#CCC] bg-white px-3 py-2.5 text-sm text-black placeholder:text-[#AAA] focus:outline-none focus:border-[#008100] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 bg-[#008100] hover:bg-[#006800] text-white font-bold text-base rounded flex items-center justify-center gap-2 transition-colors"
            >
              <Send size={17} />
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

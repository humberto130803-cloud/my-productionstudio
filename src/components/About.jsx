import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const values = [
  'Calidez humana y trato cercano',
  'Iluminación dramática y creativa',
  'Experiencia diseñada para ti',
  'Resultados que te hacen sentir rockstar',
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="/post_9.jpg"
                alt="Sesión en My Productionstudio"
                className="w-full h-[480px] md:h-[560px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/60 to-transparent" />
            </div>
            {/* Accent frame */}
            <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border border-[#C9A84C]/30 pointer-events-none" />
            {/* Second image inset */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 md:w-52 md:h-52 overflow-hidden isolate border-2 border-[#0D0D0D]" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="/maps_photo_1.jpg"
                alt="My Productionstudio studio"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span
              className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-4 block"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Quiénes somos
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Más que fotos.
              <br />
              <span className="text-[#C9A84C]">Experiencias.</span>
            </h2>
            <p
              className="text-white/70 leading-relaxed mb-4 text-base md:text-lg"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              En My Productionstudio creemos que todos merecen fotos de calidad profesional.
              Desde quinceañeras hasta graduandos, familias y profesionales — cada sesión
              es diseñada para hacerte sentir especial.
            </p>
            <p
              className="text-white/70 leading-relaxed mb-8 text-base md:text-lg"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Nuestro estudio está ubicado en el corazón de Panamá, equipado con iluminación
              profesional y un ambiente cálido donde tu personalidad brilla naturalmente.
            </p>
            <ul className="space-y-3 mb-10">
              {values.map((v, i) => (
                <motion.li
                  key={v}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 text-white/80"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <FaCheckCircle className="text-[#C9A84C] flex-shrink-0" size={16} />
                  {v}
                </motion.li>
              ))}
            </ul>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] hover:bg-[#E2C47A] text-[#0D0D0D] font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Reserva tu Sesión
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

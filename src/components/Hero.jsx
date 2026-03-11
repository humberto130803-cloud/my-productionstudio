import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden isolate"
      style={{ minHeight: '100dvh', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/post_3.jpg')" }}
      />

      {/* Layered dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/70 via-[#0D0D0D]/50 to-[#0D0D0D]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/60 to-transparent" />

      {/* Gold accent line top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center px-4"
        style={{ minHeight: '100dvh' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-4"
        >
          <span
            className="inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-[#C9A84C] border border-[#C9A84C]/40 px-4 py-1.5"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Estudio de Fotografía Profesional · Panamá
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-none mb-2"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Tu Momento.
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none mb-6"
          style={{ fontFamily: 'var(--font-heading)', color: '#C9A84C' }}
        >
          Tu Historia.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-base md:text-lg text-white/80 max-w-xl mb-10 font-light leading-relaxed tracking-wide"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Quinceaños, graduaciones, parejas, familias y más.
          <br />
          Fotografía con actitud, luz y pasión.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-[#C9A84C] hover:bg-[#E2C47A] text-[#0D0D0D] font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <FaWhatsapp size={20} />
            Reserva tu Sesión
          </a>
          <a
            href="#servicios"
            className="flex items-center gap-2 px-8 py-4 border border-white/30 hover:border-[#C9A84C] text-white hover:text-[#C9A84C] text-sm tracking-widest uppercase transition-all duration-300 font-medium"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="absolute bottom-16 left-0 right-0 flex justify-center gap-8 md:gap-16 px-4"
        >
          {[
            { value: '4.9★', label: 'Google' },
            { value: '24K', label: 'Instagram' },
            { value: '+719', label: 'Publicaciones' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl md:text-3xl font-bold text-[#C9A84C]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-white/50 tracking-widest uppercase mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <FaChevronDown className="text-[#C9A84C]/60" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

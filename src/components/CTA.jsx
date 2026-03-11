import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/post_7.jpg')" }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/60 via-transparent to-[#0D0D0D]/60" />

      {/* Gold horizontal lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block text-xs tracking-[0.3em] uppercase text-[#C9A84C] border border-[#C9A84C]/40 px-4 py-1.5 mb-6"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          ¿Listo para brillar?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Reserva tu Sesión
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold text-[#C9A84C] leading-tight mb-8"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Hoy.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-white/70 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Todos merecen fotos de calidad profesional. Ya sea tu quinceaños, graduación,
          una sesión de pareja o simplemente querer brillar — estamos listos para ti.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-10 py-5 bg-[#C9A84C] hover:bg-[#E2C47A] text-[#0D0D0D] font-bold text-base tracking-widest uppercase transition-all duration-300 hover:scale-105"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <FaWhatsapp size={22} />
          {siteConfig.whatsappText}
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 text-white/30 text-xs tracking-wider"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Sin compromisos — solo cuéntanos qué tienes en mente
        </motion.p>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-4 block"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Encuéntranos
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Nuestra Ubicación
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-[#C9A84C]" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="mt-1 w-10 h-10 flex-shrink-0 border border-[#C9A84C]/40 flex items-center justify-center">
                <FaMapMarkerAlt className="text-[#C9A84C]" size={16} />
              </div>
              <div>
                <p
                  className="text-xs tracking-widest uppercase text-[#C9A84C] mb-1"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Dirección
                </p>
                <p
                  className="text-white/80 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Edificio después de la Nissan, Calle 65 Oeste
                  <br />
                  Plaza 507 Business Center, Local 106A
                  <br />
                  Urb. Los Ángeles, Panamá
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="mt-1 w-10 h-10 flex-shrink-0 border border-[#C9A84C]/40 flex items-center justify-center">
                <FaPhone className="text-[#C9A84C]" size={16} />
              </div>
              <div>
                <p
                  className="text-xs tracking-widest uppercase text-[#C9A84C] mb-1"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Teléfono
                </p>
                <a
                  href={`tel:+507${siteConfig.phone.replace(/-/g, '')}`}
                  className="text-white/80 hover:text-[#C9A84C] transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex gap-4">
              <div className="mt-1 w-10 h-10 flex-shrink-0 border border-[#C9A84C]/40 flex items-center justify-center">
                <FaInstagram className="text-[#C9A84C]" size={16} />
              </div>
              <div>
                <p
                  className="text-xs tracking-widest uppercase text-[#C9A84C] mb-1"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Instagram
                </p>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-[#C9A84C] transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="border-t border-white/10 pt-6">
              <p
                className="text-xs tracking-widest uppercase text-[#C9A84C] mb-4"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Horarios
              </p>
              <div className="space-y-2">
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between">
                    <span
                      className="text-white/60 text-sm"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {h.day}
                    </span>
                    <span
                      className="text-white/80 text-sm font-medium"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-white/40 text-xs mt-3" style={{ fontFamily: 'var(--font-body)' }}>
                * Consulta disponibilidad directamente por WhatsApp
              </p>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 w-full px-6 py-4 bg-[#C9A84C] hover:bg-[#E2C47A] text-[#0D0D0D] font-bold text-sm tracking-widest uppercase transition-all duration-300 justify-center"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <FaWhatsapp size={20} />
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative overflow-hidden isolate border border-white/10"
            style={{ WebkitTransform: 'translateZ(0)', height: 420 }}
          >
            <iframe
              title="My Productionstudio - Ubicación"
              src="https://maps.google.com/maps?q=Plaza+507+Business+Center+Calle+65+Oeste+Los+Angeles+Panama+City&output=embed&z=15"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Gold corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A84C] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C] pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

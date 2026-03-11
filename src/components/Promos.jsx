import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promos() {
  return (
    <section id="promociones" className="py-20 md:py-28 bg-[#111111]">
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
            Promociones activas
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Ofertas Especiales
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-[#C9A84C]" />
        </motion.div>

        {/* Promos grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.promos.map((promo, i) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative overflow-hidden isolate group ${
                i === 0 ? 'md:col-span-2' : ''
              }`}
              style={{ WebkitTransform: 'translateZ(0)' }}
            >
              {/* Background image */}
              <div className={`relative ${i === 0 ? 'h-80 md:h-96' : 'h-72'} overflow-hidden`}>
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/50 to-[#0D0D0D]/10" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-7">
                <span
                  className="text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-2"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {promo.subtitle}
                </span>
                <h3
                  className="text-2xl md:text-3xl font-bold text-white mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {promo.title}
                </h3>
                <p
                  className="text-white/70 text-sm mb-5 max-w-md leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {promo.description}
                </p>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A84C] hover:bg-[#E2C47A] text-[#0D0D0D] font-bold text-sm tracking-widest uppercase transition-all duration-300 w-fit group-hover:scale-105"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <FaWhatsapp size={15} />
                  {promo.cta}
                  <FaArrowRight size={12} />
                </a>
              </div>

              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#C9A84C]/60" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#C9A84C]/60" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

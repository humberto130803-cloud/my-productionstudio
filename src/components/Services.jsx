import { motion } from 'framer-motion'
import {
  FaStar, FaBriefcase, FaGraduationCap, FaUsers,
  FaCamera, FaHeart, FaHome, FaBolt
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  FaStar, FaBriefcase, FaGraduationCap, FaUsers,
  FaCamera, FaHeart, FaHome, FaBolt
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-[#111111]">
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
            Lo que hacemos
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Nuestros Servicios
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-[#C9A84C]" />
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden isolate cursor-pointer"
                style={{ WebkitTransform: 'translateZ(0)' }}
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent" />
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <div className="flex items-center gap-2 mb-2">
                    {Icon && <Icon className="text-[#C9A84C]" size={14} />}
                    <h3
                      className="text-base font-bold text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {service.name}
                    </h3>
                  </div>
                  <p
                    className="text-xs text-white/60 leading-relaxed line-clamp-3 group-hover:text-white/80 transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {service.description}
                  </p>
                  {/* Gold bottom accent */}
                  <div className="mt-3 w-0 group-hover:w-full h-0.5 bg-[#C9A84C] transition-all duration-500" />
                </div>

                {/* Border */}
                <div className="absolute inset-0 border border-white/5 group-hover:border-[#C9A84C]/30 transition-colors duration-300 pointer-events-none" />
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D0D0D] font-semibold text-sm tracking-widest uppercase transition-all duration-300"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Consulta disponibilidad por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}

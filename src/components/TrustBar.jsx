import { motion } from 'framer-motion'
import { FaStar, FaInstagram, FaCamera, FaMapMarkerAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaStar, FaInstagram, FaCamera, FaMapMarkerAlt }

export default function TrustBar() {
  return (
    <section className="bg-[#111111] border-y border-[#C9A84C]/20 py-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {siteConfig.trustBadges.map((badge, i) => {
            const Icon = iconMap[badge.icon]
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-2.5"
              >
                {Icon && <Icon className="text-[#C9A84C]" size={16} />}
                <span
                  className="text-sm md:text-base font-medium text-white/80 tracking-wide"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {badge.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

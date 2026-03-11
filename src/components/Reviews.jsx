import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <FaStar key={i} className="text-[#C9A84C]" size={14} />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="py-20 md:py-28 bg-[#0D0D0D]">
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
            Lo que dicen nuestros clientes
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Reseñas
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-[#C9A84C]" />

          {/* Overall rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-3 mt-8 px-6 py-3 border border-[#C9A84C]/30 bg-[#111111]"
          >
            <FaGoogle className="text-[#C9A84C]" size={18} />
            <span
              className="text-3xl font-bold text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {siteConfig.googleRating}
            </span>
            <StarRating count={5} />
            <span className="text-white/50 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
              en Google
            </span>
          </motion.div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-[#111111] border border-white/5 p-7 hover:border-[#C9A84C]/30 transition-colors duration-300 group"
            >
              {/* Quote mark */}
              <div
                className="text-6xl leading-none text-[#C9A84C]/20 mb-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                &ldquo;
              </div>
              <StarRating count={review.stars} />
              <p
                className="text-white/70 text-sm leading-relaxed mt-4 mb-6 italic"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {review.text}
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-9 h-9 rounded-full bg-[#C9A84C]/20 flex items-center justify-center">
                  <span
                    className="text-[#C9A84C] font-bold text-sm"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p
                    className="text-white font-semibold text-sm"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {review.name}
                  </p>
                  {review.label && (
                    <p
                      className="text-[#C9A84C]/60 text-xs"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {review.label}
                    </p>
                  )}
                </div>
                <FaGoogle className="text-white/20 ml-auto group-hover:text-[#C9A84C]/40 transition-colors" size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

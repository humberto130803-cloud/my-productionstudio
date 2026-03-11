import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  const open = (i) => setSelected(i)
  const close = () => setSelected(null)
  const prev = () => setSelected((s) => (s > 0 ? s - 1 : siteConfig.gallery.length - 1))
  const next = () => setSelected((s) => (s < siteConfig.gallery.length - 1 ? s + 1 : 0))

  // Masonry-like layout using different column spans
  const layout = [2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1]

  return (
    <section id="galeria" className="py-20 md:py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-4 block"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Nuestro trabajo
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Galería
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-[#C9A84C]" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-1.5 md:gap-2">
          {siteConfig.gallery.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`relative overflow-hidden isolate cursor-pointer group ${
                layout[i] === 2 ? 'col-span-2' : 'col-span-1'
              }`}
              style={{ WebkitTransform: 'translateZ(0)' }}
              onClick={() => open(i)}
            >
              <div className="relative" style={{ paddingBottom: layout[i] === 2 ? '56.25%' : '112.5%' }}>
                <img
                  src={src}
                  alt={`My Productionstudio — foto ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 border border-white/80 flex items-center justify-center">
                    <span className="text-white text-xl">+</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/50 text-sm mb-4" style={{ fontFamily: 'var(--font-body)' }}>
            Ve más de nuestro trabajo en Instagram
          </p>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 hover:border-[#C9A84C] text-white/70 hover:text-[#C9A84C] text-sm tracking-widest uppercase transition-all duration-300"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {siteConfig.instagramHandle}
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 text-white/60 hover:text-white p-2 z-50"
            >
              <FaTimes size={24} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-4 text-white/60 hover:text-white p-2 z-50"
            >
              <FaChevronLeft size={28} />
            </button>
            <motion.img
              key={selected}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              src={siteConfig.gallery[selected]}
              alt="Gallery"
              className="max-h-[85dvh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-4 text-white/60 hover:text-white p-2 z-50"
            >
              <FaChevronRight size={28} />
            </button>
            <div className="absolute bottom-4 text-white/40 text-sm">
              {selected + 1} / {siteConfig.gallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

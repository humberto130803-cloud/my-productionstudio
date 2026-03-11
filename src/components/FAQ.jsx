import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const faqs = [
  {
    q: '¿Cómo reservo mi sesión?',
    a: 'Es muy fácil — solo escríbenos por WhatsApp al número 277-4830 y coordinamos fecha y tipo de sesión según tu disponibilidad.',
  },
  {
    q: '¿Cuánto tiempo dura una sesión?',
    a: 'Depende del tipo de sesión. Las sesiones individuales duran aproximadamente 1 hora, mientras que las sesiones grupales o familiares pueden tomar entre 1.5 y 2 horas.',
  },
  {
    q: '¿Cuándo recibo mis fotos?',
    a: 'Entregamos las fotos editadas en un plazo de 5 a 7 días hábiles después de la sesión, directamente por WhatsApp o a través de un enlace de descarga.',
  },
  {
    q: '¿Necesito llevar outfit especial?',
    a: 'Recomendamos traer 2 a 3 opciones de ropa para tener variedad. Si tienes dudas sobre qué vestir para tu tipo de sesión, consúltanos antes y te asesoramos con gusto.',
  },
  {
    q: '¿Tienen estudio físico o trabajan en locaciones externas?',
    a: 'Contamos con estudio físico en Plaza 507 Business Center, Local 106A, Urb. Los Ángeles. También podemos coordinar sesiones en locaciones externas dependiendo del proyecto.',
  },
  {
    q: '¿Hacen sesiones de grupos grandes?',
    a: '¡Claro que sí! Somos especialistas en sesiones grupales de graduación y promovidos. Escríbenos para coordinar tu grupo y cuéntanos cuántas personas serán.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#0D0D0D]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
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
            Preguntas frecuentes
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            FAQ
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-[#C9A84C]" />
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="border border-white/10 hover:border-[#C9A84C]/30 transition-colors duration-300"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span
                  className="text-sm md:text-base font-medium text-white pr-4"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {faq.q}
                </span>
                <span className="text-[#C9A84C] flex-shrink-0">
                  {open === i ? <FaMinus size={14} /> : <FaPlus size={14} />}
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p
                      className="px-6 pb-5 text-sm text-white/60 leading-relaxed"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <p className="text-white/40 text-sm mb-3" style={{ fontFamily: 'var(--font-body)' }}>
            ¿Tienes otra pregunta?
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A84C] hover:underline text-sm"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Escríbenos directamente →
          </a>
        </motion.div>
      </div>
    </section>
  )
}

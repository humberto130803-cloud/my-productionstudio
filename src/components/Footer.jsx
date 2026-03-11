import { FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/5">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span
                className="text-lg font-bold tracking-widest uppercase text-[#C9A84C]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                My Production
              </span>
              <span
                className="text-lg font-light tracking-widest uppercase text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Studio
              </span>
            </div>
            <p
              className="text-white/50 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Estudio de fotografía profesional en Panamá. Capturamos tu esencia con
              iluminación dramática y un toque único.
            </p>
            <div className="flex gap-4 mt-5">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 hover:border-[#C9A84C] flex items-center justify-center text-white/50 hover:text-[#C9A84C] transition-all duration-200"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 hover:border-[#C9A84C] flex items-center justify-center text-white/50 hover:text-[#C9A84C] transition-all duration-200"
              >
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-5"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Navegación
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                ['#inicio', 'Inicio'],
                ['#servicios', 'Servicios'],
                ['#galeria', 'Galería'],
                ['#promociones', 'Promociones'],
                ['#resenas', 'Reseñas'],
                ['#contacto', 'Contacto'],
                ['#faq', 'FAQ'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm text-white/50 hover:text-[#C9A84C] transition-colors duration-200"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h4
              className="text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-5"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Contacto
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <FaMapMarkerAlt className="text-[#C9A84C] mt-0.5 flex-shrink-0" size={14} />
                <p
                  className="text-white/50 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Plaza 507 Business Center<br />
                  Local 106A, Urb. Los Ángeles<br />
                  Calle 65 Oeste, Panamá
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <FaPhone className="text-[#C9A84C] flex-shrink-0" size={14} />
                <a
                  href={`tel:+507${siteConfig.phone.replace(/-/g, '')}`}
                  className="text-white/50 hover:text-[#C9A84C] text-sm transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <FaInstagram className="text-[#C9A84C] flex-shrink-0" size={14} />
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-[#C9A84C] text-sm transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <span style={{ fontFamily: 'var(--font-body)' }}>
            © {new Date().getFullYear()} My Productionstudio. Todos los derechos reservados.
          </span>
          <span style={{ fontFamily: 'var(--font-body)' }}>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

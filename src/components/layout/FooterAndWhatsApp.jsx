// Footer y WhatsApp para constructora
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin } from "lucide-react"
import { PlaceholderLogo } from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

export const Footer = () => (
  <footer style={{ background: "#111111", borderTop: "3px solid #f5a623" }}>
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

        {/* Logo y descripción */}
        <div>
          <PlaceholderLogo size="sm" light className="mb-4" />
          <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(232,228,223,0.4)" }}>{content.business.description}</p>
          <p className="text-xs font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>{content.business.license}</p>
          <div className="flex gap-3 mt-4">
            {[
              { href: content.business.social.instagram, Icon: Instagram },
              { href: content.business.social.facebook,  Icon: Facebook  },
              { href: content.business.social.linkedin,  Icon: Linkedin  },
            ].filter(s => s.href).map(({ href, Icon }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center transition-all duration-200"
                style={{ border: "1px solid rgba(232,228,223,0.12)", color: "rgba(232,228,223,0.4)" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#f5a623"; e.currentTarget.style.color = "#f5a623" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(232,228,223,0.12)"; e.currentTarget.style.color = "rgba(232,228,223,0.4)" }}
              ><Icon size={13} /></a>
            ))}
          </div>
        </div>

        {/* Navegación */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>Navegación</h4>
          <ul className="space-y-2.5">
            {content.nav.links.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm transition-colors duration-200" style={{ color: "rgba(232,228,223,0.4)" }}
                  onMouseEnter={e => e.target.style.color = "#f5a623"}
                  onMouseLeave={e => e.target.style.color = "rgba(232,228,223,0.4)"}
                >{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Horarios */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>Horarios</h4>
          <ul className="space-y-3">
            {Object.values(content.business.hours).map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <Clock size={12} className="mt-0.5 shrink-0" style={{ color: "#f5a623" }} />
                <span className="text-sm" style={{ color: "rgba(232,228,223,0.4)" }}>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>Contacto</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <MapPin size={12} className="mt-0.5 shrink-0" style={{ color: "#f5a623" }} />
              <span className="text-sm" style={{ color: "rgba(232,228,223,0.4)" }}>{content.business.address}, {content.business.city}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={12} style={{ color: "#f5a623" }} />
              <span className="text-sm" style={{ color: "rgba(232,228,223,0.4)" }}>{content.business.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={12} style={{ color: "#f5a623" }} />
              <span className="text-sm" style={{ color: "rgba(232,228,223,0.4)" }}>{content.business.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="h-px mb-5" style={{ background: "rgba(232,228,223,0.06)" }} />
      <div className="flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-xs" style={{ color: "rgba(232,228,223,0.2)" }}>{content.footer.copyright}</p>
        <a href={content.footer.creditUrl} target="_blank" rel="noopener noreferrer"
          className="text-xs transition-colors duration-200" style={{ color: "rgba(232,228,223,0.2)" }}
          onMouseEnter={e => e.target.style.color = "#f5a623"}
          onMouseLeave={e => e.target.style.color = "rgba(232,228,223,0.2)"}
        >{content.footer.credit}</a>
      </div>
    </div>
  </footer>
)

export const WhatsAppButton = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.contact.whatsappMessage)}`
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div className="absolute inset-0 rounded-full" style={{ background: "rgba(37,211,102,0.25)" }}
        animate={{ scale: [1, 1.6, 1.6], opacity: [0.5, 0, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg"
        style={{ background: "#25D366" }}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        aria-label="Cotizar por WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </motion.a>
    </div>
  )
}

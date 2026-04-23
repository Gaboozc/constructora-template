// Navbar constructora — fondo oscuro sólido con acento amarillo
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone } from "lucide-react"
import { PlaceholderLogo } from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -64, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ background: "#1a1a1a", borderBottom: scrolled ? "2px solid #f5a623" : "2px solid rgba(245,166,35,0.2)" }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-18">
            <Link to="/"><PlaceholderLogo size="sm" light /></Link>

            {/* Links desktop */}
            <div className="hidden md:flex items-center gap-7">
              {content.nav.links.map((link) => (
                <Link key={link.href} to={link.href}
                  className="text-xs tracking-[0.18em] uppercase font-semibold transition-colors duration-200"
                  style={{ color: location.pathname === link.href ? "#f5a623" : "rgba(232,228,223,0.55)", fontFamily: "'Oswald', sans-serif" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {/* Teléfono rápido */}
              <a href={`tel:${content.business.phone}`}
                className="hidden lg:flex items-center gap-1.5 text-xs"
                style={{ color: "rgba(232,228,223,0.45)" }}
              >
                <Phone size={12} />{content.business.phone}
              </a>
              {/* CTA amarillo */}
              <Link to="/contacto"
                className="hidden md:inline-flex px-5 py-2.5 text-xs tracking-[0.15em] uppercase font-semibold transition-all duration-200"
                style={{ background: "#f5a623", color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}
                onMouseEnter={e => e.currentTarget.style.background = "#d4891e"}
                onMouseLeave={e => e.currentTarget.style.background = "#f5a623"}
              >
                {content.nav.ctaText}
              </Link>
              <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ color: "#e8e4df" }}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Menú móvil */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-start px-10"
            style={{ background: "#1a1a1a" }}
          >
            {content.nav.links.map((link, i) => (
              <motion.div key={link.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                <Link to={link.href} className="block font-display text-4xl mb-4 tracking-wider"
                  style={{ color: location.pathname === link.href ? "#f5a623" : "#e8e4df", fontFamily: "'Oswald', sans-serif" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38 }} className="mt-6">
              <Link to="/contacto" className="inline-flex px-7 py-3 text-sm tracking-widest uppercase font-semibold"
                style={{ background: "#f5a623", color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}
              >
                {content.nav.ctaText}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
export default Navbar

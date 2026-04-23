// Encabezado de sección — estilo industrial con barra de acento
import { motion } from "framer-motion"
import { fadeInUp, viewportOnce } from "../../styles/animations"

const SectionHeader = ({ eyebrow, title, subtitle, align = "left", light = false, className = "" }) => {
  const tc = light ? "#e8e4df" : "#1a1a1a"
  const ts = light ? "rgba(232,228,223,0.5)" : "#6b6b6b"
  return (
    <motion.div className={`mb-12 ${align === "center" ? "text-center" : ""} ${className}`}
      initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeInUp}
    >
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-3 ${align === "center" ? "justify-center" : ""}`}>
          <div className="w-6 h-0.5" style={{ background: "#f5a623" }} />
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display font-semibold leading-tight mb-3"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: tc, fontFamily: "'Oswald', sans-serif", letterSpacing: "0.03em" }}
      >
        {title}
      </h2>
      <div className={`w-12 h-1 mb-4 ${align === "center" ? "mx-auto" : ""}`} style={{ background: "#f5a623" }} />
      {subtitle && (
        <p className={`text-base leading-relaxed max-w-2xl ${align === "center" ? "mx-auto" : ""}`} style={{ color: ts }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
export default SectionHeader

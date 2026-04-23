// PlaceholderLogo — marca industrial para constructora
import { motion } from "framer-motion"

export const PlaceholderLogo = ({ className = "", size = "md", light = false }) => {
  const s = { sm: { t: "text-sm", s: "text-[8px]", i: 26 }, md: { t: "text-base", s: "text-[9px]", i: 32 }, lg: { t: "text-lg", s: "text-[10px]", i: 38 } }[size] || { t: "text-base", s: "text-[9px]", i: 32 }
  const tc = light ? "#e8e4df" : "#1a1a1a"
  return (
    <motion.div className={`inline-flex items-center gap-2.5 cursor-default select-none ${className}`} whileHover={{ opacity: 0.8 }} transition={{ duration: 0.2 }}>
      {/* Ícono — letra C con viga de acero */}
      <svg width={s.i} height={s.i} viewBox="0 0 36 36" fill="none">
        <rect x="2" y="2" width="32" height="32" rx="3" fill={tc} />
        {/* Viga horizontal superior */}
        <rect x="6" y="7" width="24" height="4" fill="#f5a623" />
        {/* Viga vertical izquierda */}
        <rect x="6" y="7" width="5" height="22" fill="#f5a623" opacity="0.7" />
        {/* Viga horizontal inferior */}
        <rect x="6" y="25" width="24" height="4" fill="#f5a623" />
      </svg>
      <div className="flex flex-col leading-none gap-0.5">
        <span className={`${s.t} font-display font-semibold tracking-wider uppercase`} style={{ color: light ? "#e8e4df" : "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}>Tu Constructora</span>
        <span className={`${s.s} tracking-[0.18em] uppercase`} style={{ color: "#f5a623" }}>Construcción & Desarrollo</span>
      </div>
    </motion.div>
  )
}

export default PlaceholderLogo

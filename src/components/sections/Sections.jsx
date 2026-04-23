// Secciones principales de la constructora — Hero, Stats animados, Proyectos destacados
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Building2, Store, Factory, Wrench } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { heroTitle, heroSubtitle, heroCTA, fadeIn, fadeInUp, fadeInLeft, fadeInRight, staggerContainer, scaleIn, cardHover, viewportOnce } from "../../styles/animations"

// Hero con imagen de fondo y stats en barra inferior
export const Hero = () => (
  <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
    {/* Imagen de fondo con zoom de entrada */}
    <motion.div className="absolute inset-0 z-0" initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.8 }}>
      <img src={content.hero.image} alt="Obra de construcción" className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(26,26,26,0.5) 0%, rgba(26,26,26,0.75) 60%, rgba(26,26,26,0.95) 100%)" }} />
    </motion.div>

    {/* Patrón diagonal sobre imagen */}
    <div className="absolute inset-0 z-0 pattern-diagonal" />

    {/* Contenido del hero */}
    <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full pb-0 pt-28">
      <motion.div className="max-w-3xl mb-12" initial="hidden" animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {/* Eyebrow */}
        <motion.div variants={fadeIn} className="flex items-center gap-3 mb-5">
          <div className="h-0.5 w-8" style={{ background: "#f5a623" }} />
          <span className="text-[11px] tracking-[0.25em] uppercase font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>
            {content.hero.eyebrow}
          </span>
        </motion.div>

        {/* Título Oswald masivo */}
        <motion.h1 variants={heroTitle}
          className="font-display font-semibold mb-5 leading-none"
          style={{ fontSize: "clamp(4rem, 11vw, 9rem)", color: "#e8e4df", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.03em", whiteSpace: "pre-line" }}
        >
          {content.hero.headline}
        </motion.h1>

        {/* Barra amarilla */}
        <motion.div variants={heroSubtitle} className="w-14 h-1 mb-5" style={{ background: "#f5a623" }} />

        {/* Subtítulo */}
        <motion.p variants={heroSubtitle} className="text-base md:text-lg leading-relaxed mb-8 max-w-lg"
          style={{ color: "rgba(232,228,223,0.6)" }}
        >
          {content.hero.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={heroCTA} className="flex flex-col sm:flex-row gap-4">
          <Link to="/proyectos"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-200"
            style={{ background: "#f5a623", color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.background = "#d4891e"}
            onMouseLeave={e => e.currentTarget.style.background = "#f5a623"}
          >
            {content.hero.cta.primary} <ArrowRight size={14} />
          </Link>
          <Link to="/contacto"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-200"
            style={{ border: "2px solid rgba(232,228,223,0.25)", color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#f5a623"; e.currentTarget.style.color = "#f5a623" }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(232,228,223,0.25)"; e.currentTarget.style.color = "#e8e4df" }}
          >
            {content.hero.cta.secondary}
          </Link>
        </motion.div>
      </motion.div>
    </div>

    {/* Barra de stats en la parte inferior */}
    <motion.div
      className="relative z-10 w-full grid grid-cols-2 md:grid-cols-4"
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.6 }}
      style={{ background: "#f5a623" }}
    >
      {content.hero.stats.map((stat, i) => (
        <div key={i} className="py-5 px-6 text-center" style={{ borderRight: i < 3 ? "1px solid rgba(26,26,26,0.15)" : "none" }}>
          <div className="font-display font-semibold text-2xl md:text-3xl" style={{ color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}>{stat.value}</div>
          <div className="text-xs tracking-wider uppercase mt-0.5" style={{ color: "rgba(26,26,26,0.6)" }}>{stat.label}</div>
        </div>
      ))}
    </motion.div>
  </section>
)

// Proyectos destacados
export const FeaturedProjects = () => {
  const featured = content.projects.filter(p => p.featured)
  return (
    <section className="py-24 md:py-28" style={{ background: "#e8e4df" }}>
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader eyebrow="Obra Reciente" title="Proyectos Destacados" className="mb-0" />
          <Link to="/proyectos"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold transition-colors duration-200"
            style={{ color: "#6b6b6b", fontFamily: "'Oswald', sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.color = "#f5a623"}
            onMouseLeave={e => e.currentTarget.style.color = "#6b6b6b"}
          >
            Ver todos <ArrowRight size={12} />
          </Link>
        </div>

        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-5"
          initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
        >
          {featured.map((project) => (
            <motion.div key={project.id} variants={scaleIn} whileHover={cardHover}
              className="overflow-hidden group cursor-default"
              style={{ background: "#1a1a1a" }}
            >
              {/* Imagen */}
              <div className="relative h-56 overflow-hidden">
                <motion.img src={project.image} alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(26,26,26,0.85), transparent 50%)" }} />
                {/* Badge de categoría */}
                <div className="absolute top-3 left-3 px-2.5 py-1 project-badge"
                  style={{ background: project.categoryColor, color: "#ffffff" }}
                >
                  {project.category}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs" style={{ color: "rgba(232,228,223,0.4)" }}>{project.year} · {project.area}</span>
                </div>
                <h3 className="font-display font-semibold text-lg mb-2"
                  style={{ color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(232,228,223,0.45)" }}>
                  {project.description}
                </p>
              </div>

              {/* Línea de acento en hover */}
              <div className="h-0.5 w-0 group-hover:w-full transition-all duration-500" style={{ background: "#f5a623" }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Servicios en grid de 4
const serviceIcons = { "building-2": Building2, store: Store, factory: Factory, wrench: Wrench }

export const ServicesPreview = () => (
  <section className="py-24 md:py-28 section-dark pattern-diagonal">
    <div className="max-w-7xl mx-auto px-5 md:px-10">
      <SectionHeader eyebrow="Especialidades" title="Nuestros Servicios" light
        subtitle={content.services[0]?.description ? undefined : undefined}
      />
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
      >
        {content.services.map((service) => {
          const Icon = serviceIcons[service.icon] || Building2
          return (
            <motion.div key={service.id} variants={fadeInUp}
              className="p-6 group transition-all duration-300"
              style={{ border: "1px solid rgba(232,228,223,0.08)" }}
              whileHover={{ borderColor: "rgba(245,166,35,0.4)", background: "rgba(245,166,35,0.04)" }}
            >
              <div className="w-12 h-12 flex items-center justify-center mb-4" style={{ background: "rgba(245,166,35,0.12)" }}>
                <Icon size={22} style={{ color: "#f5a623" }} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2" style={{ color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(232,228,223,0.45)" }}>
                {service.description}
              </p>
              <ul className="space-y-1">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs" style={{ color: "rgba(232,228,223,0.35)" }}>
                    <div className="w-1 h-1 rounded-full shrink-0" style={{ background: "#f5a623" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  </section>
)

// CTA de cotización
export const QuoteCTA = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.contact.whatsappMessage)}`
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: "#f5a623" }}>
      <div className="absolute inset-0 pattern-diagonal opacity-20" />
      <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-10 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportOnce} transition={{ duration: 0.6 }}>
          <h2 className="font-display font-semibold mb-3 leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}
          >
            {content.contact.headline}
          </h2>
          <p className="text-base mb-8" style={{ color: "rgba(26,26,26,0.65)" }}>{content.contact.subheadline}</p>
          <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-200"
            style={{ background: "#1a1a1a", color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#f5a623">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            {content.contact.cta}
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

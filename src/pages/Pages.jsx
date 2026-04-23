// Página de proyectos con filtros por categoría
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { content } from "../data/content"
import { pageTransition, staggerContainer, scaleIn } from "../styles/animations"
import { QuoteCTA } from "../components/sections/Sections"

const ALL = "Todos"
const cats = [ALL, ...new Set(content.projects.map(p => p.category))]

export const ProyectosPage = () => {
  const [active, setActive] = useState(ALL)
  const filtered = active === ALL ? content.projects : content.projects.filter(p => p.category === active)

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      {/* Banner */}
      <div className="pt-24 pb-12 section-dark pattern-diagonal relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex items-center gap-3 mb-3"><div className="w-6 h-0.5" style={{ background: "#f5a623" }} /><span className="text-[10px] tracking-[0.25em] uppercase font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>Portafolio</span></div>
          <h1 className="font-display font-semibold" style={{ fontSize: "clamp(3rem, 9vw, 6rem)", color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>Nuestros Proyectos</h1>
        </div>
      </div>

      {/* Filtros */}
      <div className="sticky top-16 z-30 py-3" style={{ background: "#1a1a1a", borderBottom: "1px solid rgba(245,166,35,0.2)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex gap-5 overflow-x-auto">
          {cats.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className="text-xs tracking-widest uppercase whitespace-nowrap py-1 transition-colors duration-200 font-semibold"
              style={{ color: active === cat ? "#f5a623" : "rgba(232,228,223,0.4)", borderBottom: active === cat ? "2px solid #f5a623" : "2px solid transparent", fontFamily: "'Oswald', sans-serif" }}
            >{cat}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="py-14" style={{ background: "#e8e4df" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <AnimatePresence mode="wait">
            <motion.div key={active} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" initial="hidden" animate="visible" variants={staggerContainer}>
              {filtered.map(project => (
                <motion.div key={project.id} variants={scaleIn} className="overflow-hidden" style={{ background: "#1a1a1a" }}>
                  <div className="relative h-52 overflow-hidden">
                    <motion.img src={project.image} alt={project.title} className="w-full h-full object-cover" whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }} />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(26,26,26,0.85), transparent 50%)" }} />
                    <div className="absolute top-3 left-3 px-2.5 py-1 project-badge text-white" style={{ background: project.categoryColor }}>{project.category}</div>
                  </div>
                  <div className="p-5">
                    <div className="text-xs mb-1" style={{ color: "rgba(232,228,223,0.4)" }}>{project.year} · {project.location} · {project.area}</div>
                    <h3 className="font-display font-semibold text-lg mb-2" style={{ color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>{project.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(232,228,223,0.4)" }}>{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <QuoteCTA />
    </motion.div>
  )
}

// Página de servicios
export const ServiciosPage = () => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    <div className="pt-24 pb-12 section-dark pattern-diagonal">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-center gap-3 mb-3"><div className="w-6 h-0.5" style={{ background: "#f5a623" }} /><span className="text-[10px] tracking-[0.25em] uppercase font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>Especialidades</span></div>
        <h1 className="font-display font-semibold" style={{ fontSize: "clamp(3rem, 9vw, 6rem)", color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>Servicios</h1>
      </div>
    </div>
    <section className="py-16" style={{ background: "#e8e4df" }}>
      <div className="max-w-5xl mx-auto px-5 md:px-10 space-y-0">
        {content.services.map((s, i) => (
          <div key={s.id} className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8" style={{ borderBottom: "1px solid rgba(26,26,26,0.1)" }}>
            <div className="md:col-span-1"><span className="font-display text-4xl font-semibold" style={{ color: "rgba(245,166,35,0.3)", fontFamily: "'Oswald', sans-serif" }}>{String(s.id).padStart(2, "0")}</span></div>
            <div className="md:col-span-11">
              <h2 className="font-display font-semibold text-3xl mb-3" style={{ color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}>{s.title}</h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#6b6b6b", maxWidth: "560px" }}>{s.description}</p>
              <div className="grid grid-cols-2 gap-2">
                {s.items.map((item, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5" style={{ background: "#f5a623" }} />
                    <span className="text-sm" style={{ color: "#6b6b6b" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    <QuoteCTA />
  </motion.div>
)

// Página Nosotros
export const NosotrosPage = () => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    <div className="pt-24 pb-12 section-dark pattern-diagonal">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-center gap-3 mb-3"><div className="w-6 h-0.5" style={{ background: "#f5a623" }} /><span className="text-[10px] tracking-[0.25em] uppercase font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>La Empresa</span></div>
        <h1 className="font-display font-semibold" style={{ fontSize: "clamp(3rem, 9vw, 6rem)", color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>Nosotros</h1>
      </div>
    </div>

    <section className="py-16 md:py-24" style={{ background: "#e8e4df" }}>
      <div className="max-w-5xl mx-auto px-5 md:px-10">
        {/* Texto y certificaciones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-16">
          <div>
            <h2 className="font-display font-semibold mb-4 leading-tight"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "#1a1a1a", fontFamily: "'Oswald', sans-serif", whiteSpace: "pre-line" }}
            >{content.about.headline}</h2>
            <div className="w-12 h-1 mb-5" style={{ background: "#f5a623" }} />
            <p className="text-base leading-relaxed" style={{ color: "#6b6b6b" }}>{content.about.body}</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-xl mb-5" style={{ color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}>Certificaciones</h3>
            <div className="space-y-3">
              {content.about.certifications.map((cert, i) => (
                <div key={i} className="flex items-center gap-3 p-4" style={{ background: "#1a1a1a" }}>
                  <div className="w-2 h-2 shrink-0" style={{ background: "#f5a623" }} />
                  <span className="font-display font-semibold tracking-wider" style={{ color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Equipo directivo */}
        <h3 className="font-display font-semibold text-2xl mb-8" style={{ color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}>Equipo Directivo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.about.team.map(member => (
            <div key={member.id} className="overflow-hidden" style={{ background: "#1a1a1a" }}>
              <div className="h-56 overflow-hidden">
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-5">
                <h4 className="font-display font-semibold text-base mb-0.5" style={{ color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>{member.name}</h4>
                <p className="text-xs font-semibold mb-1" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>{member.role}</p>
                <p className="text-xs" style={{ color: "rgba(232,228,223,0.4)" }}>{member.years}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <QuoteCTA />
  </motion.div>
)

// Página de contacto
export const ContactoPage = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.contact.whatsappMessage)}`
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      <div className="pt-24 pb-12 section-dark pattern-diagonal">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex items-center gap-3 mb-3"><div className="w-6 h-0.5" style={{ background: "#f5a623" }} /><span className="text-[10px] tracking-[0.25em] uppercase font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>Hablemos</span></div>
          <h1 className="font-display font-semibold" style={{ fontSize: "clamp(3rem, 9vw, 6rem)", color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>Contacto</h1>
        </div>
      </div>

      <section className="py-16 md:py-24" style={{ background: "#e8e4df" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* CTA y pasos */}
            <div>
              <h2 className="font-display font-semibold text-3xl mb-3" style={{ color: "#1a1a1a", fontFamily: "'Oswald', sans-serif" }}>{content.contact.headline}</h2>
              <div className="w-12 h-1 mb-5" style={{ background: "#f5a623" }} />
              <p className="text-base mb-8 leading-relaxed" style={{ color: "#6b6b6b" }}>{content.contact.subheadline}</p>
              <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-widest uppercase text-white transition-all duration-200"
                style={{ background: "#25D366", fontFamily: "'Oswald', sans-serif" }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                {content.contact.cta}
              </motion.a>
            </div>

            {/* Datos de contacto */}
            <div className="p-8" style={{ background: "#1a1a1a" }}>
              <h3 className="font-display font-semibold text-xl mb-6" style={{ color: "#e8e4df", fontFamily: "'Oswald', sans-serif" }}>Datos de Contacto</h3>
              {[
                { label: "Dirección", val: `${content.business.address}, ${content.business.city}` },
                { label: "Teléfono",  val: content.business.phone },
                { label: "Email",     val: content.business.email },
                { label: "Lunes — Viernes", val: content.business.hours.weekdays },
                { label: "Sábado",    val: content.business.hours.saturday },
              ].map(({ label, val }) => (
                <div key={label} className="py-3" style={{ borderBottom: "1px solid rgba(232,228,223,0.06)" }}>
                  <p className="text-[10px] tracking-widest uppercase mb-0.5 font-semibold" style={{ color: "#f5a623", fontFamily: "'Oswald', sans-serif" }}>{label}</p>
                  <p className="text-sm" style={{ color: "rgba(232,228,223,0.55)" }}>{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

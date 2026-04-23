// ============================================================
// content.js — Contenido editable de la Constructora
// ============================================================

export const content = {

  business: {
    name:        "{{Nombre de la Constructora}}",
    nameShort:   "{{CONSTRUCTORA}}",
    tagline:     "{{Construimos el futuro con experiencia y precisión}}",
    description: "{{Empresa constructora con más de X años de experiencia en desarrollo de proyectos residenciales, comerciales e industriales. Calidad, puntualidad y transparencia en cada obra.}}",
    founded:     "{{1998}}",
    license:     "{{Lic. de Obra No. {{000000}}}}",
    phone:       "{{+52 55 0000 0000}}",
    whatsapp:    "{{5215500000000}}",
    email:       "{{contacto@tuconstructora.com}}",
    address:     "{{Calle y número, Colonia}}",
    city:        "{{Ciudad, Estado}}",
    hours: {
      weekdays: "Lunes a Viernes: 8:00 – 18:00",
      saturday: "Sábado: 9:00 – 13:00",
    },
    social: {
      instagram: "{{https://instagram.com/tuconstructora}}",
      facebook:  "{{https://facebook.com/tuconstructora}}",
      linkedin:  "{{https://linkedin.com/company/tuconstructora}}",
    },
  },

  // Hero
  hero: {
    eyebrow:     "{{Construcción · Desarrollo · Remodelación}}",
    headline:    "{{Construimos\nlo que\nImaginas}}",
    subheadline: "{{Más de X años transformando ideas en estructuras sólidas. Obra residencial, comercial e industrial con los más altos estándares de calidad.}}",
    cta: { primary: "Ver Proyectos", secondary: "Solicitar Cotización" },
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85",
    stats: [
      { value: "{{+250}}", label: "Proyectos entregados" },
      { value: "{{25+}}",  label: "Años de experiencia"  },
      { value: "{{98%}}",  label: "Clientes satisfechos" },
      { value: "{{50+}}",  label: "Profesionales"        },
    ],
  },

  // Proyectos
  projects: [
    {
      id: 1,
      title: "{{Residencial Torres del Parque}}",
      category: "Residencial",
      categoryColor: "#2eb8a0",
      location: "{{Ciudad, Estado}}",
      year: "{{2024}}",
      area: "{{3,200 m²}}",
      description: "{{Conjunto residencial de {{12}} unidades con acabados premium, áreas comunes y sistema de domótica integrado.}}",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      featured: true,
    },
    {
      id: 2,
      title: "{{Centro Comercial Axis}}",
      category: "Comercial",
      categoryColor: "#f5a623",
      location: "{{Ciudad, Estado}}",
      year: "{{2023}}",
      area: "{{8,500 m²}}",
      description: "{{Plaza comercial de {{4}} niveles con estacionamiento subterráneo, locales comerciales y área de food court.}}",
      image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      featured: true,
    },
    {
      id: 3,
      title: "{{Bodega Industrial Norte}}",
      category: "Industrial",
      categoryColor: "#6b7f96",
      location: "{{Ciudad, Estado}}",
      year: "{{2023}}",
      area: "{{12,000 m²}}",
      description: "{{Nave industrial con estructura metálica, puentes grúa y oficinas administrativas integradas.}}",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
      featured: true,
    },
    {
      id: 4,
      title: "{{Casa Habitación Lomas}}",
      category: "Residencial",
      categoryColor: "#2eb8a0",
      location: "{{Ciudad, Estado}}",
      year: "{{2022}}",
      area: "{{650 m²}}",
      description: "{{Residencia de lujo con alberca, jardín, cuarto de servicio y acabados importados.}}",
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      featured: false,
    },
    {
      id: 5,
      title: "{{Edificio de Oficinas Reforma}}",
      category: "Comercial",
      categoryColor: "#f5a623",
      location: "{{Ciudad, Estado}}",
      year: "{{2022}}",
      area: "{{5,200 m²}}",
      description: "{{Torre de {{8}} niveles con fachada de vidrio, sistema BMS y certificación LEED Silver.}}",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      featured: false,
    },
    {
      id: 6,
      title: "{{Remodelación Hospital Regional}}",
      category: "Institucional",
      categoryColor: "#ef4444",
      location: "{{Ciudad, Estado}}",
      year: "{{2021}}",
      area: "{{4,800 m²}}",
      description: "{{Ampliación y remodelación de urgencias, quirófanos y área de hospitalización con normativa hospitalaria.}}",
      image: "https://images.unsplash.com/photo-1632153082649-e5c58ba38d5a?w=1200&q=80",
      featured: false,
    },
  ],

  // Servicios
  services: [
    {
      id: 1,
      icon: "building-2",
      title: "Construcción Residencial",
      description: "{{Casas, residencias y condominios desde cero. Proyecto ejecutivo, permisos, construcción y entrega de llaves.}}",
      items: ["Casas habitación", "Condominios", "Conjuntos habitacionales", "Remodelaciones integrales"],
    },
    {
      id: 2,
      icon: "store",
      title: "Construcción Comercial",
      description: "{{Edificios de oficinas, plazas comerciales, hoteles y espacios de hospitalidad con diseño funcional.}}",
      items: ["Edificios de oficinas", "Plazas y locales", "Hoteles y hostales", "Restaurantes y bares"],
    },
    {
      id: 3,
      icon: "factory",
      title: "Construcción Industrial",
      description: "{{Naves, bodegas, plantas de manufactura y parques industriales con especificaciones técnicas avanzadas.}}",
      items: ["Naves industriales", "Bodegas y almacenes", "Plantas de manufactura", "Parques logísticos"],
    },
    {
      id: 4,
      icon: "wrench",
      title: "Remodelación y Ampliación",
      description: "{{Intervenciones en edificaciones existentes: remodelación, ampliación, cambio de uso y rehabilitación estructural.}}",
      items: ["Remodelación integral", "Ampliaciones", "Cambio de uso", "Refuerzo estructural"],
    },
  ],

  // Nosotros — valores y equipo directivo
  about: {
    headline:    "{{Más de X años\nConstruyendo Confianza}}",
    body:        "{{Somos una empresa familiar con visión empresarial. Desde nuestra fundación en {{año}}, hemos completado más de {{250}} proyectos en toda la república, manteniendo siempre nuestro compromiso con la calidad, los tiempos de entrega y la transparencia con nuestros clientes.}}",
    certifications: ["{{ISO 9001:2015}}", "{{CMIC Certificado}}", "{{IMSS Regularizado}}", "{{Lic. de Obra Vigente}}"],
    team: [
      {
        id: 1,
        name: "{{Ing. Nombre Apellido}}",
        role: "Director General",
        photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
        years: "{{25}} años de experiencia",
      },
      {
        id: 2,
        name: "{{Ing. Nombre Apellido}}",
        role: "Director de Obra",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
        years: "{{18}} años de experiencia",
      },
      {
        id: 3,
        name: "{{Arq. Nombre Apellido}}",
        role: "Directora de Proyectos",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
        years: "{{15}} años de experiencia",
      },
    ],
  },

  // Contacto
  contact: {
    headline:        "{{Solicita tu Cotización}}",
    subheadline:     "{{Sin costo y sin compromiso. Nos adaptamos a tu presupuesto y plazos.}}",
    whatsappMessage: "Hola, me interesa solicitar una cotización para un proyecto de construcción. ¿Podrían contactarme?",
    cta:             "Cotizar por WhatsApp",
  },

  nav: {
    links: [
      { label: "Inicio",    href: "/"          },
      { label: "Proyectos", href: "/proyectos"  },
      { label: "Servicios", href: "/servicios"  },
      { label: "Nosotros",  href: "/nosotros"   },
      { label: "Contacto",  href: "/contacto"   },
    ],
    ctaText: "Cotizar Proyecto",
  },

  footer: {
    tagline:   "{{Solidez, experiencia y compromiso en cada obra.}}",
    copyright: `© ${new Date().getFullYear()} {{Nombre de la Constructora}}. Todos los derechos reservados.`,
    credit:    "Diseñado por AlphaDev Studios",
    creditUrl: "https://alphadevstudios.com",
  },
}

export default content

import { IMG } from "./images";

export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const en = {
  meta: {
    title: "Iconos | Premium Car Wrapping & Vinyl",
    description:
      "Every car has an icon in it. Full wraps, color-shift finishes, PPF and fleet branding that make your build unmistakable — with a written warranty.",
    ogDescription:
      "Premium vinyl and precision installs that make every build an identity — wrapped in Iconos signature orange.",
  },
  nav: {
    skipToContent: "Skip to content",
    links: [
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
      { label: "Process", href: "#process" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    quote: "Get a Quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: " — back to top",
    langLabel: "Language",
  },
  hero: {
    imgAlt:
      "Matte gunmetal grey vinyl-wrapped sports coupe with orange rim lighting in a dark studio",
    badge: "Certified 3M & Avery Dennison Installer",
    titleA: "Make your car an Icon.",
    titleB: "One precision wrap at a time.",
    subtitle:
      "Premium vinyl, signature color and precision installs — engineered under one roof to make everyday builds unmistakable. Factory paint stays perfect underneath.",
    cta: "Get a Free Quote",
    viewWork: "View Our Work",
    ctaHeadlineA: "Make your car",
    ctaHeadlineB: "an icon.",
    swipeRight: "Swipe to explore",
    stats: [
      { value: "1,200+", label: "Vehicles wrapped" },
      { value: "12 yrs", label: "Install experience" },
      { value: "5 yr", label: "Written warranty" },
    ],
    carteles: [
      {
        tag: "Speed",
        titleA: "Done in days,",
        titleB: "not weeks.",
        sub: "Streamlined bays and a set handover date from day one.",
      },
      {
        tag: "Quality",
        titleA: "Precision on",
        titleB: "every panel.",
        sub: "Certified installers, tucked edges, zero lifting after a year.",
      },
      {
        tag: "Materials",
        titleA: "Cast vinyl only.",
        titleB: "5-year warranty.",
        sub: "3M & Avery Dennison films that protect paint underneath.",
      },
    ],
  },
  finishes: {
    label: "Available wrap finishes",
    items: [
      "Gloss",
      "Matte",
      "Satin",
      "Chrome",
      "Color-Shift",
      "Brushed Metal",
      "Carbon Fiber",
      "Pearl",
    ],
  },
  services: {
    eyebrow: "Iconic builds",
    title: "Every finish that turns heads.",
    description:
      "From subtle chrome deletes to full liveries — every install is a statement, backed by our signature orange and a written warranty.",
    items: [
      {
        title: "Full Color Change",
        desc: "Complete exterior transformation in any finish — matte, satin, gloss, chrome or color-shift. Paint stays protected underneath.",
        icon: "car",
      },
      {
        title: "Partial Wraps & Accents",
        desc: "Hoods, roofs, mirrors, spoilers and stripes. Maximum visual impact with a targeted budget.",
        icon: "layers",
      },
      {
        title: "Paint Protection Film",
        desc: "Self-healing PPF shields against rock chips, scratches and UV. Invisible armor for high-impact zones or the full body.",
        icon: "shield",
      },
      {
        title: "Chrome Delete",
        desc: "De-chrome trims, grilles and window surrounds in satin or gloss black for a clean, aggressive stance.",
        icon: "x",
      },
      {
        title: "Fleet & Commercial Branding",
        desc: "Rolling billboards that work 24/7. Design, print and install for single vans or full fleets.",
        icon: "truck",
      },
      {
        title: "Custom Livery Design",
        desc: "One-off show-car graphics engineered in-house and printed on premium cast vinyl.",
        icon: "pen",
      },
    ],
  },
  gallery: {
    eyebrow: "Recent builds",
    title: "Proof, panel by panel",
    description:
      "A selection of recent installs straight out of our bays. Every edge tucked, every seam hidden.",
    badge: "Wrapped",
    items: [
      {
        src: IMG.chromeShift,
        alt: "Supercar wrapped in purple-to-blue color-shift satin chrome vinyl under studio spotlights",
        title: "Chameleon Chrome",
        detail: "Lamborghini Aventador · Color-Shift Satin",
      },
      {
        src: IMG.matteNavy,
        alt: "Luxury SUV wrapped in matte deep navy blue vinyl with black wheels",
        title: "Abyss Blue",
        detail: "BMW X7 · Matte Metallic",
      },
      {
        src: IMG.satinEmerald,
        alt: "Classic 911-style sports car wrapped in satin emerald green vinyl",
        title: "British Emerald",
        detail: "Porsche 911 · Satin",
      },
      {
        src: IMG.raceLivery,
        alt: "Track car with custom white, black and lime green geometric race livery wrap",
        title: "Voltage Livery",
        detail: "GT4 Track Build · Custom Print",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "Four steps to a new identity",
    description:
      "A fixed, transparent process — you always know what happens next and when your car comes home.",
    imgAlt:
      "Installer in black gloves smoothing matte black vinyl wrap onto a car door with a squeegee",
    caption: "Inside our install bay",
    steps: [
      {
        num: "01",
        title: "Consultation & Quote",
        desc: "Tell us your vehicle, finish and budget. You get a fixed quote and timeline within 24 hours.",
      },
      {
        num: "02",
        title: "Design & Material",
        desc: "We mock up your look and order certified 3M / Avery Dennison cast vinyl matched to your build.",
      },
      {
        num: "03",
        title: "Precision Install",
        desc: "De-trim, deep clean, panel-by-panel install in a climate-controlled, dust-free bay.",
      },
      {
        num: "04",
        title: "QC & Handover",
        desc: "40-point edge inspection, post-heat cure and care kit. Backed by a 5-year warranty.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Icons in the wild",
    title: "Drivers who made the switch",
    description:
      "Real builds, real owners. 4.9 average rating across 300+ verified reviews.",
    starsLabel: "Rated 5 out of 5 stars",
    items: [
      {
        quote:
          "The satin grey came out better than factory paint. Edges are tucked, zero lifting after a year of daily driving and car washes.",
        name: "Marcus T.",
        car: "Nissan Z · Satin Nardo Grey",
        initials: "MT",
      },
      {
        quote:
          "They wrapped our 12-van fleet in three weeks. Branding is flawless and the team handled design tweaks without any drama.",
        name: "Elena R.",
        car: "Ops Manager, Northline Couriers",
        initials: "ER",
      },
      {
        quote:
          "Color-shift hood and chrome delete transformed the car. Fair price, on-time delivery, and they actually explain aftercare.",
        name: "Dev P.",
        car: "Audi S4 · Chameleon + Chrome Delete",
        initials: "DP",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Packages that fit your icon",
    description:
      "Fixed quotes, no surprises. Final price depends on vehicle size, finish and condition — confirmed before we start.",
    popular: "Most popular",
    cta: "Start this build",
    plans: [
      {
        name: "Accent",
        price: "from $899",
        tagline: "Targeted impact",
        features: [
          "Hood, roof or mirror wrap",
          "Chrome delete trims",
          "Premium cast vinyl",
          "3-year warranty",
          "2–3 day turnaround",
        ],
        featured: false,
      },
      {
        name: "Signature",
        price: "from $2,999",
        tagline: "Full color change",
        features: [
          "Complete exterior wrap",
          "Any matte / satin / gloss finish",
          "Door jambs & edges tucked",
          "5-year warranty",
          "Free care kit + aftercare check",
        ],
        featured: true,
      },
      {
        name: "Show Stopper",
        price: "from $5,499",
        tagline: "Custom everything",
        features: [
          "Bespoke printed livery design",
          "Color-shift & chrome finishes",
          "Wheels, calipers & interior accents",
          "5-year warranty",
          "Priority scheduling",
        ],
        featured: false,
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered",
    description: "Everything owners ask before their first wrap.",
    items: [
      {
        q: "How long does a full wrap last?",
        a: "With proper care, premium cast vinyl lasts 5–7 years. Garaging and hand washing extend its life. Every wrap we install carries a written warranty.",
      },
      {
        q: "Will the wrap damage my paint?",
        a: "No — wrap protects factory paint from UV and minor abrasion, and removes cleanly when installed on OEM paint. We never wrap repainted or failing panels.",
      },
      {
        q: "How long does installation take?",
        a: "Partial work: 1–2 days. Full color change: 4–6 days. Custom liveries and fleets are scheduled per project with a fixed handover date agreed up front.",
      },
      {
        q: "Can I wash a wrapped car normally?",
        a: "Yes. Hand wash or touchless wash is recommended; avoid pressure-washing edges and abrasive brushes. Every handover includes a free care kit and guide.",
      },
      {
        q: "Do you offer a warranty?",
        a: "All installs include a written warranty: 3 years on accent work and 5 years on full wraps, covering lifting, bubbling and adhesive failure.",
      },
    ],
  },
  quote: {
    eyebrow: "Free quote",
    title: "Tell us about your build",
    description:
      "Fixed quote and timeline within 24 hours. No deposit needed to book a consultation, and your factory paint stays protected the whole time.",
    fields: {
      name: "Full name",
      email: "Email",
      phone: "Phone",
      vehicle: "Vehicle (make · model · year)",
      service: "Service",
      message: "Project details",
      messageOptional: "(optional)",
      consent: "I agree to be contacted about my quote request.",
    },
    placeholders: {
      name: "Alex Driver",
      email: "you@example.com",
      phone: "(512) 555-0100",
      vehicle: "BMW M4 · 2023",
      service: "Select a service…",
      message: "Finish, inspiration links, deadlines…",
    },
    options: [
      "Full Wrap",
      "Partial Wrap / Accents",
      "Paint Protection Film (PPF)",
      "Chrome Delete",
      "Commercial Fleet Branding",
      "Window Tint",
    ],
    contact: [
      { label: "Studio", value: "18 Torque Lane, Unit 4, Austin, TX 78744", href: null },
      { label: "Hours", value: "Mon–Sat · 8:00 – 18:00", href: null },
      { label: "Call", value: "(512) 555-0198", href: "tel:+15125550198" },
      { label: "Email", value: "hola@iconos.example", href: "mailto:hola@iconos.example" },
    ],
    submit: "Request My Quote",
    sending: "Sending…",
    success: "Request received — we'll reply within 24 hours.",
    error: "Something went wrong. Please call us or try again in a moment.",
    validation: {
      name: "Please enter your full name.",
      email: "Please enter a valid email address.",
      phoneMin: "Please enter a valid phone number.",
      phoneChars: "Phone may only contain digits, spaces and + ( ) - .",
      vehicle: "Tell us the make, model and year.",
      service: "Please select a service.",
      message: "Please keep your message under 600 characters.",
      consent: "Please agree so we can respond to your request.",
    },
  },
  footer: {
    description:
      "Premium car wrapping in Austin, TX. Cast vinyl only, certified installers, and a written warranty on every build that makes your car an icon.",
    explore: "Explore",
    visit: "Visit",
    hours: "Mon–Sat · 8:00 – 18:00",
    rights: "All rights reserved.",
    tagline: "Make your car an icon · 5-year warranty",
  },
};

export const es: typeof en = {
  meta: {
    title: "Iconos | Envolturas Premium de Autos & Vinilo",
    description:
      "Cada auto lleva un icono dentro. Wraps completos, acabados color-shift, PPF y branding de flotas que hacen tu proyecto inconfundible — con garantía por escrito.",
    ogDescription:
      "Vinilo premium e instalación de precisión que convierten cada proyecto en una identidad — en el naranja firma de Iconos.",
  },
  nav: {
    skipToContent: "Saltar al contenido",
    links: [
      { label: "Servicios", href: "#services" },
      { label: "Galería", href: "#gallery" },
      { label: "Proceso", href: "#process" },
      { label: "Precios", href: "#pricing" },
      { label: "Preguntas", href: "#faq" },
    ],
    quote: "Cotización",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    backToTop: " — volver arriba",
    langLabel: "Idioma",
  },
  hero: {
    imgAlt:
      "Deportivo cupé envuelto en vinilo gris gunmetal mate con iluminación naranja en un estudio oscuro",
    badge: "Instalador certificado 3M y Avery Dennison",
    titleA: "Convierte tu auto en un icono.",
    titleB: "Un wrap de precisión a la vez.",
    subtitle:
      "Vinilo premium, color firma e instalación de precisión — todo bajo un mismo techo para hacer inconfundible un auto común. La pintura de fábrica se mantiene perfecta.",
    cta: "Cotización Gratis",
    viewWork: "Ver Nuestro Trabajo",
    ctaHeadlineA: "Haz tu carro",
    ctaHeadlineB: "un icono.",
    swipeRight: "Desliza para explorar",
    stats: [
      { value: "1,200+", label: "Autos envueltos" },
      { value: "12 años", label: "De experiencia" },
      { value: "5 años", label: "Garantía por escrito" },
    ],
    carteles: [
      {
        tag: "Rapidez",
        titleA: "Listo en días,",
        titleB: "no en semanas.",
        sub: "Bays optimizados y fecha de entrega fija desde el primer día.",
      },
      {
        tag: "Calidad",
        titleA: "Precisión en",
        titleB: "cada panel.",
        sub: "Instaladores certificados, bordes perfectos, cero levantamientos tras un año.",
      },
      {
        tag: "Materiales",
        titleA: "Solo vinilo cast.",
        titleB: "Garantía de 5 años.",
        sub: "Películas 3M y Avery Dennison que protegen la pintura por debajo.",
      },
    ],
  },
  finishes: {
    label: "Acabados de wrap disponibles",
    items: [
      "Brillante",
      "Mate",
      "Satín",
      "Cromo",
      "Color-Shift",
      "Metal Cepillado",
      "Fibra de Carbono",
      "Perla",
    ],
  },
  services: {
    eyebrow: "Trabajos icónicos",
    title: "Cada acabado que gira miradas.",
    description:
      "Desde chrome delete sutil hasta liveries completos — cada instalación es una declaración, respaldada por el naranja firma de Iconos y una garantía por escrito.",
    items: [
      {
        title: "Cambio de Color Completo",
        desc: "Transformación exterior completa en cualquier acabado: mate, satín, brillante, cromo o color-shift. La pintura queda protegida por debajo.",
        icon: "car",
      },
      {
        title: "Wraps Parciales y Acentos",
        desc: "Cofres, techos, espejos, alerones y franjas. Máximo impacto visual con un presupuesto puntual.",
        icon: "layers",
      },
      {
        title: "Película de Protección de Pintura",
        desc: "El PPF auto-reparable protege contra piedras, rayones y rayos UV. Blindaje invisible para zonas de alto impacto o todo el cuerpo.",
        icon: "shield",
      },
      {
        title: "Chrome Delete",
        desc: "Elimina el cromo de molduras, parrillas y marcos de ventanas en negro satín o brillante para una postura limpia y agresiva.",
        icon: "x",
      },
      {
        title: "Branding de Flotas y Comercial",
        desc: "Vallas rodantes que trabajan 24/7. Diseño, impresión e instalación para una van o flotas completas.",
        icon: "truck",
      },
      {
        title: "Diseño de Livery Personalizado",
        desc: "Gráficos únicos de show car diseñados internamente e impresos en vinilo premium de alta calidad.",
        icon: "pen",
      },
    ],
  },
  gallery: {
    eyebrow: "Trabajos recientes",
    title: "Prueba, panel por panel",
    description:
      "Una selección de instalaciones recientes directo de nuestros talleres. Cada borde recogido, cada costura oculta.",
    badge: "Envuelto",
    items: [
      {
        src: IMG.chromeShift,
        alt: "Superdeportivo envuelto en vinilo cromo satín color-shift de púrpura a azul bajo luces de estudio",
        title: "Chrome Camaleón",
        detail: "Lamborghini Aventador · Satin Color-Shift",
      },
      {
        src: IMG.matteNavy,
        alt: "SUV de lujo envuelta en vinilo azul marino mate con rines negros",
        title: "Azul Abismo",
        detail: "BMW X7 · Metálico Mate",
      },
      {
        src: IMG.satinEmerald,
        alt: "Auto deportivo clásico estilo 911 envuelto en vinilo esmeralda satín",
        title: "Esmeralda Británica",
        detail: "Porsche 911 · Satín",
      },
      {
        src: IMG.raceLivery,
        alt: "Auto de pista con livery geométrico impreso en blanco, negro y verde lima",
        title: "Livery Voltage",
        detail: "GT4 de Pista · Impresión Personalizada",
      },
    ],
  },
  process: {
    eyebrow: "Cómo funciona",
    title: "Cuatro pasos hacia una nueva identidad",
    description:
      "Un proceso fijo y transparente: siempre sabes qué sigue y cuándo vuelve tu auto a casa.",
    imgAlt:
      "Instalador con guantes negros alisando vinilo negro mate sobre una puerta de auto con una rasqueta",
    caption: "Dentro de nuestro taller",
    steps: [
      {
        num: "01",
        title: "Consulta y Cotización",
        desc: "Cuéntanos tu vehículo, acabado y presupuesto. Recibes una cotización fija y un plazo en 24 horas.",
      },
      {
        num: "02",
        title: "Diseño y Material",
        desc: "Hacemos un mockup de tu look y pedimos vinilo certificado 3M / Avery Dennison acorde a tu proyecto.",
      },
      {
        num: "03",
        title: "Instalación de Precisión",
        desc: "Desmontaje, limpieza profunda e instalación panel por panel en un cubículo con clima controlado y libre de polvo.",
      },
      {
        num: "04",
        title: "Control de Calidad y Entrega",
        desc: "Inspección de bordes en 40 puntos, curado térmico y kit de cuidado. Con garantía de 5 años.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Iconos en la calle",
    title: "Conductores que dieron el paso",
    description:
      "Trabajos reales, dueños reales. Calificación promedio 4.9 en más de 300 reseñas verificadas.",
    starsLabel: "Calificado 5 de 5 estrellas",
    items: [
      {
        quote:
          "El gris satín quedó mejor que la pintura de fábrica. Bordes perfectos, cero levantamientos después de un año de uso diario y lavados.",
        name: "Marcus T.",
        car: "Nissan Z · Nardo Grey Satín",
        initials: "MT",
      },
      {
        quote:
          "Envolvieron nuestra flota de 12 vans en tres semanas. El branding quedó impecable y el equipo manejó los ajustes de diseño sin complicaciones.",
        name: "Elena R.",
        car: "Gerente de Operaciones, Northline Couriers",
        initials: "ER",
      },
      {
        quote:
          "El cofre color-shift y el chrome delete transformaron el auto. Precio justo, entrega puntual y de verdad explican el cuidado posterior.",
        name: "Dev P.",
        car: "Audi S4 · Camaleón + Chrome Delete",
        initials: "DP",
      },
    ],
  },
  pricing: {
    eyebrow: "Precios",
    title: "Paquetes a la medida de tu icono",
    description:
      "Cotizaciones fijas, sin sorpresas. El precio final depende del tamaño, acabado y estado del vehículo: se confirma antes de empezar.",
    popular: "El más popular",
    cta: "Empezar este proyecto",
    plans: [
      {
        name: "Acento",
        price: "desde $899",
        tagline: "Impacto puntual",
        features: [
          "Wrap de cofre, techo o espejos",
          "Chrome delete en molduras",
          "Vinilo premium de alta calidad",
          "Garantía de 3 años",
          "Entrega en 2–3 días",
        ],
        featured: false,
      },
      {
        name: "Signature",
        price: "desde $2,999",
        tagline: "Cambio de color completo",
        features: [
          "Wrap exterior completo",
          "Cualquier acabado mate / satín / brillante",
          "Bordes y marcos de puertas perfectos",
          "Garantía de 5 años",
          "Kit de cuidado gratis + revisión de mantenimiento",
        ],
        featured: true,
      },
      {
        name: "Show Stopper",
        price: "desde $5,499",
        tagline: "Todo personalizado",
        features: [
          "Diseño de livery impreso a medida",
          "Acabados color-shift y cromo",
          "Rines, calipers y acentos interiores",
          "Garantía de 5 años",
          "Agenda prioritaria",
        ],
        featured: false,
      },
    ],
  },
  faq: {
    eyebrow: "Preguntas",
    title: "Preguntas, respondidas",
    description: "Todo lo que preguntan los dueños antes de su primer wrap.",
    items: [
      {
        q: "¿Cuánto dura un wrap completo?",
        a: "Con el cuidado adecuado, el vinilo premium de alta calidad dura de 5 a 7 años. Guardarlo en cochera y lavarlo a mano prolonga su vida. Cada wrap que instalamos incluye garantía por escrito.",
      },
      {
        q: "¿El wrap daña mi pintura?",
        a: "No: el wrap protege la pintura de fábrica de rayos UV y abrasiones menores, y se retira limpiamente cuando se instala sobre pintura OEM. Nunca envolvemos paneles repintados o en mal estado.",
      },
      {
        q: "¿Cuánto tarda la instalación?",
        a: "Trabajo parcial: 1–2 días. Cambio de color completo: 4–6 días. Los liveries personalizados y flotas se agendan por proyecto con una fecha de entrega fija acordada de antemano.",
      },
      {
        q: "¿Puedo lavar un auto con wrap normalmente?",
        a: "Sí. Se recomienda lavado a mano o automático sin contacto; evita el lavado a presión en los bordes y cepillos abrasivos. Cada entrega incluye un kit de cuidado y guía gratis.",
      },
      {
        q: "¿Ofrecen garantía?",
        a: "Todas las instalaciones incluyen garantía por escrito: 3 años en trabajos de acento y 5 años en wraps completos, cubriendo levantamiento, burbujas y falla del adhesivo.",
      },
    ],
  },
  quote: {
    eyebrow: "Cotización gratis",
    title: "Cuéntanos sobre tu proyecto",
    description:
      "Cotización fija y plazo en 24 horas. No se necesita depósito para agendar una consulta, y tu pintura de fábrica queda protegida todo el tiempo.",
    fields: {
      name: "Nombre completo",
      email: "Correo electrónico",
      phone: "Teléfono",
      vehicle: "Vehículo (marca · modelo · año)",
      service: "Servicio",
      message: "Detalles del proyecto",
      messageOptional: "(opcional)",
      consent: "Acepto ser contactado sobre mi solicitud de cotización.",
    },
    placeholders: {
      name: "Tu Nombre",
      email: "tu@ejemplo.com",
      phone: "(512) 555-0100",
      vehicle: "BMW M4 · 2023",
      service: "Selecciona un servicio…",
      message: "Acabado, links de inspiración, fechas límite…",
    },
    options: [
      "Wrap Completo",
      "Wrap Parcial / Acentos",
      "Película de Protección de Pintura (PPF)",
      "Chrome Delete",
      "Branding de Flotas Comercial",
      "Polarizado (Tint)",
    ],
    contact: [
      { label: "Estudio", value: "18 Torque Lane, Unit 4, Austin, TX 78744", href: null },
      { label: "Horario", value: "Lun–Sáb · 8:00 – 18:00", href: null },
      { label: "Teléfono", value: "(512) 555-0198", href: "tel:+15125550198" },
      { label: "Correo", value: "hola@iconos.example", href: "mailto:hola@iconos.example" },
    ],
    submit: "Solicitar mi Cotización",
    sending: "Enviando…",
    success: "Solicitud recibida: responderemos en 24 horas.",
    error: "Algo salió mal. Llámanos o intenta de nuevo en un momento.",
    validation: {
      name: "Por favor ingresa tu nombre completo.",
      email: "Por favor ingresa un correo electrónico válido.",
      phoneMin: "Por favor ingresa un número de teléfono válido.",
      phoneChars: "El teléfono solo puede contener dígitos, espacios y + ( ) - .",
      vehicle: "Cuéntanos la marca, modelo y año.",
      service: "Por favor selecciona un servicio.",
      message: "Por favor mantén tu mensaje bajo 600 caracteres.",
      consent: "Acepta para poder responder a tu solicitud.",
    },
  },
  footer: {
    description:
      "Wrapping premium en Austin, TX. Solo vinilo de alta calidad, instaladores certificados y garantía por escrito en cada trabajo que convierte tu auto en un icono.",
    explore: "Explora",
    visit: "Visítanos",
    hours: "Lun–Sáb · 8:00 – 18:00",
    rights: "Todos los derechos reservados.",
    tagline: "Convierte tu auto en un icono · Garantía de 5 años",
  },
};

export const dictionaries = { en, es } as const;
export type Dict = typeof en;

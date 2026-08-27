import { IMG, PROJECTS } from "./images";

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
    readMore: "Read more",
    seeMore: "See all services",
    backHome: "Back to home",
    backToServices: "All iconic builds",
    cta: {
      title: "Ready to make yours?",
      description:
        "Fixed quote and timeline within 24 hours. Tell us about your vehicle, the finish and your budget — we take it from there.",
      button: "Get a Free Quote",
    },
    items: [
      {
        slug: "color-change",
        title: "Full Color Change",
        desc: "Complete exterior transformation in any finish — matte, satin, gloss, chrome or color-shift. Paint stays protected underneath.",
        image: IMG.matteNavy,
        imageAlt: "Luxury SUV wrapped in matte deep navy blue vinyl with black wheels",
      },
      {
        slug: "partial-wraps",
        title: "Partial Wraps & Accents",
        desc: "Hoods, roofs, mirrors, spoilers and stripes. Maximum visual impact with a targeted budget.",
        image: IMG.satinEmerald,
        imageAlt: "Classic 911-style sports car wrapped in satin emerald green vinyl",
      },
      {
        slug: "ppf",
        title: "Paint Protection Film",
        desc: "Self-healing PPF shields against rock chips, scratches and UV. Invisible armor for high-impact zones or the full body.",
        image: IMG.install,
        imageAlt: "Installer in black gloves smoothing vinyl wrap onto a car panel with a squeegee",
      },
      {
        slug: "chrome-delete",
        title: "Chrome Delete",
        desc: "De-chrome trims, grilles and window surrounds in satin or gloss black for a clean, aggressive stance.",
        image: IMG.chromeShift,
        imageAlt: "Supercar wrapped in color-shift satin chrome vinyl under studio spotlights",
      },
      {
        slug: "fleet-branding",
        title: "Fleet & Commercial Branding",
        desc: "Rolling billboards that work 24/7. Design, print and install for single vans or full fleets.",
        image: IMG.hero,
        imageAlt: "Matte gunmetal grey vinyl-wrapped sports coupe with orange rim lighting in a dark studio",
      },
      {
        slug: "custom-livery",
        title: "Custom Livery Design",
        desc: "One-off show-car graphics engineered in-house and printed on premium cast vinyl.",
        image: IMG.raceLivery,
        imageAlt: "Track car with custom white, black and lime green geometric race livery wrap",
      },
    ],
    details: [
      {
        slug: "color-change",
        tagline: "Any colour you can imagine — 2,000+ options.",
        intro:
          "A full colour change is the fastest way to a factory-fresh look in the exact colour you want, with the paint underneath protected the whole time.",
        paragraphs: [
          "Choose from more than 2,000 colours across supergloss, gloss, satin, matte, metallic, brushed and textured finishes. If you can picture it, there is a film for it.",
          "A full wrap is completed within a week — and when you are ready for a change, the film removes cleanly in 6–8 hours without leaving any residue on the OEM paint. Perfect for new or leased vehicles.",
        ],
        features: [
          "2,000+ colours across 7 finish families",
          "Full exterior wrap in 4–6 days",
          "Door jambs and edges tucked for a factory look",
          "Protects factory paint from UV and wear",
          "Removable without residue",
        ],
        specs: [
          { label: "Turnaround", value: "4–6 days" },
          { label: "Warranty", value: "5-year written" },
          { label: "Finishes", value: "Matte · Satin · Gloss · Metallic · Color-shift" },
        ],
        images: [
          { src: IMG.chromeShift, alt: "Supercar wrapped in color-shift satin chrome vinyl under studio spotlights" },
          { src: IMG.satinEmerald, alt: "Classic 911-style sports car wrapped in satin emerald green vinyl" },
        ],
      },
      {
        slug: "partial-wraps",
        tagline: "Big visual impact, targeted budget.",
        intro:
          "Roofs, bonnets, mirrors, spoilers or a two-tone split — a partial wrap changes the character of your car in hours, not days.",
        paragraphs: [
          "Partial work protects the most exposed panels from UV damage and wear while giving your build a unique accent.",
          "Single panels can be completed in as little as 1–2 hours, with the full 2,000+ colour range available — including custom prints.",
        ],
        features: [
          "Roofs, bonnets, mirrors, spoilers and stripes",
          "Single panels in 1–2 hours",
          "Two-tone half-and-half finishes",
          "Full colour range plus custom prints",
        ],
        specs: [
          { label: "Turnaround", value: "1–2 days" },
          { label: "Warranty", value: "3-year written" },
          { label: "Areas", value: "Roof · Hood · Mirrors · Stripes" },
        ],
        images: [
          { src: IMG.matteNavy, alt: "Luxury SUV wrapped in matte deep navy blue vinyl with black wheels" },
          { src: IMG.chromeShift, alt: "Supercar wrapped in color-shift satin chrome vinyl under studio spotlights" },
        ],
      },
      {
        slug: "ppf",
        tagline: "Invisible armor that heals itself.",
        intro:
          "Self-healing paint protection film shields your paint from rock chips, scratches and UV — invisible to the eye, impossible to ignore at resale time.",
        paragraphs: [
          "The film's top layer dissipates light scratches with heat, keeping panels flawless year after year.",
          "Available for high-impact zones — front end, door edges, rocker panels — or as a full-body suit for maximum coverage.",
        ],
        features: [
          "Self-healing top coat",
          "Guards against rock chips and scratches",
          "Gloss or satin finish",
          "High-impact zones or full body",
        ],
        specs: [
          { label: "Turnaround", value: "1–3 days" },
          { label: "Warranty", value: "5-year written" },
          { label: "Coverage", value: "Front-end · Track pack · Full body" },
        ],
        images: [
          { src: IMG.install, alt: "Installer in black gloves smoothing vinyl wrap onto a car panel with a squeegee" },
          { src: IMG.matteNavy, alt: "Luxury SUV wrapped in matte deep navy blue vinyl with black wheels" },
        ],
      },
      {
        slug: "chrome-delete",
        tagline: "The black-pack look, factory finish.",
        intro:
          "Chrome isn't for everyone. We remove it from trims, grilles and window surrounds in satin or gloss black for a clean, aggressive stance.",
        paragraphs: [
          "Our dechrome process has been perfected over hundreds of installs: every piece removed, wrapped or replaced with precision for a factory-like finish.",
          "The black-optics look without the manufacturer price tag — completed within a single day.",
        ],
        features: [
          "Trims, grilles and window surrounds",
          "Satin or gloss black",
          "Completed within one day",
          "Factory-like, precise edges",
        ],
        specs: [
          { label: "Turnaround", value: "1 day" },
          { label: "Warranty", value: "3-year written" },
          { label: "Finish", value: "Satin black · Gloss black" },
        ],
        images: [
          { src: IMG.raceLivery, alt: "Track car with custom white, black and lime green geometric race livery wrap" },
          { src: IMG.hero, alt: "Matte gunmetal grey vinyl-wrapped sports coupe with orange rim lighting in a dark studio" },
        ],
      },
      {
        slug: "fleet-branding",
        tagline: "Rolling billboards that work 24/7.",
        intro:
          "Turn a single van or a full fleet into mobile advertising with design, print and install under one roof.",
        paragraphs: [
          "We handle everything in-house: artwork, printing on premium cast vinyl and installation scheduled around your operation.",
          "Durable films keep your brand looking sharp through years of daily service — and wrap removal is clean when the vehicles rotate.",
        ],
        features: [
          "Design, print and install",
          "Single vans to full fleets",
          "Premium cast vinyl for daily service",
          "Scheduled around your downtime",
        ],
        specs: [
          { label: "Turnaround", value: "Per project" },
          { label: "Warranty", value: "3–5 year written" },
          { label: "Includes", value: "Design · Print · Install" },
        ],
        images: [
          { src: IMG.hero, alt: "Matte gunmetal grey vinyl-wrapped sports coupe with orange rim lighting in a dark studio" },
          { src: IMG.install, alt: "Installer in black gloves smoothing vinyl wrap onto a car panel with a squeegee" },
        ],
      },
      {
        slug: "custom-livery",
        tagline: "One-off graphics, show-car quality.",
        intro:
          "When one colour isn't enough, our in-house design team creates bespoke liveries and printed wraps for your wildest projects.",
        paragraphs: [
          "We design, print and install any graphic at any size — from racing liveries to fully themed show-car wraps.",
          "We print only on premium 3M films with laminates rated for more than 10 years of outdoor durability.",
        ],
        features: [
          "In-house design team",
          "Printed on premium 3M films",
          "10+ years outdoor durability",
          "Racing liveries, themes and full prints",
        ],
        specs: [
          { label: "Turnaround", value: "1–2 weeks" },
          { label: "Warranty", value: "5-year written" },
          { label: "Includes", value: "Design · Print · Install" },
        ],
        images: [
          { src: IMG.raceLivery, alt: "Track car with custom white, black and lime green geometric race livery wrap" },
          { src: IMG.satinEmerald, alt: "Classic 911-style sports car wrapped in satin emerald green vinyl" },
        ],
      },
    ],
  },
  gallery: {
    eyebrow: "Recent builds",
    title: "Proof, panel by panel",
    description:
      "A selection of recent installs straight out of our bays. Every edge tucked, every seam hidden.",
    badge: "Wrapped",
    viewProject: "View project",
    seeAll: "See all builds",
    backToGallery: "All recent builds",
    backToHome: "Back to home",
    cta: {
      title: "Want yours next?",
      description:
        "Fixed quote and timeline within 24 hours. Bring us the car — we bring the wrap.",
      button: "Get a Free Quote",
    },
    items: [
      {
        slug: "amarillo-terminado",
        src: PROJECTS["amarillo-terminado"].main,
        alt: "Auto envuelto en vinilo amarillo brillante con acabado de alto contraste",
        title: "Yellow Finish",
        detail: "Full Color Change · Gloss Yellow",
      },
      {
        slug: "gris-satinado",
        src: PROJECTS["gris-satinado"].main,
        alt: "Vehículo envuelto en vinilo gris satinado con acabado suave y elegante",
        title: "Satin Grey",
        detail: "Full Color Change · Satin Grey",
      },
      {
        slug: "morado-midnight",
        src: PROJECTS["morado-midnight"].main,
        alt: "Auto deportivo envuelto en vinilo morado midnight con tono profundo y oscuro",
        title: "Midnight Purple",
        detail: "Full Color Change · Midnight Purple",
      },
      {
        slug: "rojo-terminado",
        src: PROJECTS["rojo-terminado"].main,
        alt: "Vehículo envuelto en vinilo rojo brillante con acabado de fábrica",
        title: "Red Finish",
        detail: "Full Color Change · Gloss Red",
      },
      {
        slug: "rosado-tronasol",
        src: PROJECTS["rosado-tronasol"].main,
        alt: "Auto envuelto en vinilo rosado tronasol con degradado de tonos cálidos",
        title: "Sunset Pink",
        detail: "Full Color Change · Sunset Pink",
      },
      {
        slug: "tiffany-mate",
        src: PROJECTS["tiffany-mate"].main,
        alt: "Vehículo envuelto en vinilo Tiffany mate con tono ikónico y sofisticado",
        title: "Tiffany Matte",
        detail: "Full Color Change · Tiffany Matte",
      },
      {
        slug: "verde-lima",
        src: PROJECTS["verde-lima"].gallery[0],
        alt: "Auto deportivo envuelto en vinilo verde lima con acabado vibrante y llamativo",
        title: "Lime Green",
        detail: "Full Color Change · Lime Green",
      },
    ],
    details: [
      {
        slug: "amarillo-terminado",
        tagline: "Amarillo que no pasa desapercibido.",
        intro:
          "Cambio de color completo en amarillo brillante con acabado de alto contraste que transforma por completo la presencia del vehículo.",
        paragraphs: [
          "El vinilo amarillo se aplicó panel por panel, con cada borde recogido y cada costura alineada para un acabado perfecto en toda la carrocería.",
          "Se agregó una capa de protección superior para facilitar el mantenimiento y extender la vida del acabado.",
        ],
        specs: [
          { label: "Vehicle", value: "Full Color Change" },
          { label: "Finish", value: "Gloss Yellow" },
          { label: "Turnaround", value: "5–6 days" },
        ],
        images: [
          { src: PROJECTS["amarillo-terminado"].main, alt: "Vista principal del auto amarillo terminado" },
          { src: PROJECTS["amarillo-terminado"].antes, alt: "Auto antes del wrap amarillo" },
          { src: PROJECTS["amarillo-terminado"].gallery[0], alt: "Detalle del wrap amarillo en panel lateral" },
          { src: PROJECTS["amarillo-terminado"].gallery[1], alt: "Vista trasera del auto amarillo" },
          { src: PROJECTS["amarillo-terminado"].gallery[2], alt: "Primer plano del acabado amarillo" },
        ],
      },
      {
        slug: "gris-satinado",
        tagline: "Elegancia silenciosa en cada ángulo.",
        intro:
          "Un gris satinado que difumina la luz y resalta las líneas originales de la carrocería con un acabado sofisticado.",
        paragraphs: [
          "El satín es el acabado más difícil de falsar y el más fácil de amar: captura la luz de forma única en cada ángulo.",
          "Los espejos y detalles se envolvieron en tonos a juego para un look continuo y de fábrica.",
        ],
        specs: [
          { label: "Vehicle", value: "Full Color Change" },
          { label: "Finish", value: "Satin Grey" },
          { label: "Turnaround", value: "5–6 days" },
        ],
        images: [
          { src: PROJECTS["gris-satinado"].main, alt: "Vista principal del auto gris satinado" },
          { src: PROJECTS["gris-satinado"].antes, alt: "Auto antes del wrap gris" },
          { src: PROJECTS["gris-satinado"].gallery[0], alt: "Detalle del acabado gris satín" },
          { src: PROJECTS["gris-satinado"].gallery[1], alt: "Vista lateral del auto gris" },
          { src: PROJECTS["gris-satinado"].gallery[2], alt: "Primer plano del panel gris satinado" },
        ],
      },
      {
        slug: "morado-midnight",
        tagline: "Profundidad que solo el midnight puede dar.",
        intro:
          "Un morado midnight con tono profundo y oscuro que cambia de personalidad según la luz ambiente.",
        paragraphs: [
          "El tono midnight requiere una instalación impecable: cualquier imperfección se transparenta en la superficie oscura.",
          "El contraste entre la carrocería morada y los detalles negros crea una presencia única e inconfundible.",
        ],
        specs: [
          { label: "Vehicle", value: "Full Color Change" },
          { label: "Finish", value: "Midnight Purple" },
          { label: "Turnaround", value: "6–7 days" },
        ],
        images: [
          { src: PROJECTS["morado-midnight"].main, alt: "Vista principal del auto morado midnight" },
          { src: PROJECTS["morado-midnight"].antes, alt: "Auto antes del wrap morado" },
          { src: PROJECTS["morado-midnight"].gallery[0], alt: "Detalle del tono midnight en panel" },
          { src: PROJECTS["morado-midnight"].gallery[1], alt: "Vista trasera del auto morado" },
          { src: PROJECTS["morado-midnight"].gallery[2], alt: "Primer plano del acabado midnight" },
        ],
      },
      {
        slug: "rojo-terminado",
        tagline: "Rojo que enciende cada mirada.",
        intro:
          "Cambio de color completo a rojo brillante con acabado de fábrica que transforma el vehículo por completo.",
        paragraphs: [
          "El rojo brillante exige una aplicación perfecta: cada panel debe reflejar uniformidad en el tono y la profundidad del color.",
          "Se utilizó vinilo cast premium para asegurar que el acabado mantenga su brillo y resistencia por años.",
        ],
        specs: [
          { label: "Vehicle", value: "Full Color Change" },
          { label: "Finish", value: "Gloss Red" },
          { label: "Turnaround", value: "5–6 days" },
        ],
        images: [
          { src: PROJECTS["rojo-terminado"].main, alt: "Vista principal del auto rojo terminado" },
          { src: PROJECTS["rojo-terminado"].antes, alt: "Auto antes del wrap rojo" },
          { src: PROJECTS["rojo-terminado"].gallery[0], alt: "Detalle del acabado rojo brillante" },
          { src: PROJECTS["rojo-terminado"].gallery[1], alt: "Vista lateral del auto rojo" },
          { src: PROJECTS["rojo-terminado"].gallery[2], alt: "Primer plano del panel rojo" },
        ],
      },
      {
        slug: "rosado-tronasol",
        tagline: "Colores que capturan el atardecer.",
        intro:
          "Un rosado tronasol con degradado de tonos cálidos que crea una estética única y llamativa.",
        paragraphs: [
          "El degradado tronasol se logró mediante la selección cuidadosa de tonos que se complementan entre sí en cada panel.",
          "Este acabado especial requiere una planificación meticulosa del diseño antes de la instalación.",
        ],
        specs: [
          { label: "Vehicle", value: "Full Color Change" },
          { label: "Finish", value: "Sunset Pink" },
          { label: "Turnaround", value: "6–7 days" },
        ],
        images: [
          { src: PROJECTS["rosado-tronasol"].main, alt: "Vista principal del auto rosado tronasol" },
          { src: PROJECTS["rosado-tronasol"].antes, alt: "Auto antes del wrap rosado" },
          { src: PROJECTS["rosado-tronasol"].gallery[0], alt: "Detalle del degradado tronasol" },
          { src: PROJECTS["rosado-tronasol"].gallery[1], alt: "Vista trasera del auto rosado" },
          { src: PROJECTS["rosado-tronasol"].gallery[2], alt: "Primer plano del tono tronasol" },
          { src: PROJECTS["rosado-tronasol"].gallery[3], alt: "Vista lateral del auto rosado" },
        ],
      },
      {
        slug: "tiffany-mate",
        tagline: "El tono ikónico que todos reconocen.",
        intro:
          "Un Tiffany mate que combina sofisticación y exclusividad con un acabado que no pasa desapercibido.",
        paragraphs: [
          "El Tiffany es un tono que requiere precisión absoluta: cualquier variación en la aplicación se nota inmediatamente.",
          "El acabado mate agrega una textura única que difumina la luz y resalta la forma del vehículo.",
        ],
        specs: [
          { label: "Vehicle", value: "Full Color Change" },
          { label: "Finish", value: "Tiffany Matte" },
          { label: "Turnaround", value: "5–6 days" },
        ],
        images: [
          { src: PROJECTS["tiffany-mate"].main, alt: "Vista principal del auto Tiffany mate" },
          { src: PROJECTS["tiffany-mate"].gallery[0], alt: "Detalle del acabado Tiffany mate" },
          { src: PROJECTS["tiffany-mate"].gallery[1], alt: "Vista lateral del auto Tiffany" },
          { src: PROJECTS["tiffany-mate"].gallery[2], alt: "Primer plano del tono Tiffany" },
          { src: PROJECTS["tiffany-mate"].gallery[3], alt: "Vista trasera del auto Tiffany mate" },
        ],
      },
      {
        slug: "verde-lima",
        tagline: "Verde que domina la carretera.",
        intro:
          "Un verde lima vibrante y llamativo que transforma cualquier vehículo en una declaración de estilo.",
        paragraphs: [
          "El verde lima es un color que exige confianza: se aplica panel por panel con precisión milimétrica.",
          "El acabado brillante maximiza la intensidad del color y crea un efecto visual impactante bajo cualquier luz.",
        ],
        specs: [
          { label: "Vehicle", value: "Full Color Change" },
          { label: "Finish", value: "Lime Green" },
          { label: "Turnaround", value: "5–6 days" },
        ],
        images: [
          { src: PROJECTS["verde-lima"].gallery[0], alt: "Vista principal del auto verde lima" },
          { src: PROJECTS["verde-lima"].antes, alt: "Auto antes del wrap verde" },
          { src: PROJECTS["verde-lima"].gallery[1], alt: "Detalle del acabado verde lima" },
          { src: PROJECTS["verde-lima"].gallery[2], alt: "Vista lateral del auto verde" },
          { src: PROJECTS["verde-lima"].gallery[3], alt: "Primer plano del panel verde lima" },
        ],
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
    customQuote: "Custom quote — no commitment",
    cta: "Start this build",
    plans: [
      {
        name: "Accent",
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
    mapTitle: "Iconos studio location on Google Maps",
    directions: "Get directions",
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
    readMore: "Leer más",
    seeMore: "Ver todos los servicios",
    backHome: "Volver al inicio",
    backToServices: "Todos los trabajos",
    cta: {
      title: "¿Listo para hacer el tuyo?",
      description:
        "Cotización y plazo fijo en 24 horas. Cuéntanos tu vehículo, el acabado y tu presupuesto — nosotros nos encargamos del resto.",
      button: "Cotización Gratis",
    },
    items: [
      {
        slug: "color-change",
        title: "Cambio de Color Completo",
        desc: "Transformación exterior completa en cualquier acabado: mate, satín, brillante, cromo o color-shift. La pintura queda protegida por debajo.",
        image: IMG.matteNavy,
        imageAlt: "SUV de lujo envuelta en vinilo azul marino mate con rines negros",
      },
      {
        slug: "partial-wraps",
        title: "Wraps Parciales y Acentos",
        desc: "Cofres, techos, espejos, alerones y franjas. Máximo impacto visual con un presupuesto puntual.",
        image: IMG.satinEmerald,
        imageAlt: "Auto deportivo clásico estilo 911 envuelto en vinilo esmeralda satín",
      },
      {
        slug: "ppf",
        title: "Película de Protección de Pintura",
        desc: "El PPF auto-reparable protege contra piedras, rayones y rayos UV. Blindaje invisible para zonas de alto impacto o todo el cuerpo.",
        image: IMG.install,
        imageAlt: "Instalador con guantes negros alisando vinilo sobre un panel con espátula",
      },
      {
        slug: "chrome-delete",
        title: "Chrome Delete",
        desc: "Elimina el cromo de molduras, parrillas y marcos de ventanas en negro satín o brillante para una postura limpia y agresiva.",
        image: IMG.chromeShift,
        imageAlt: "Superdeportivo envuelto en vinilo cromo satín color-shift bajo luces de estudio",
      },
      {
        slug: "fleet-branding",
        title: "Branding de Flotas y Comercial",
        desc: "Vallas rodantes que trabajan 24/7. Diseño, impresión e instalación para una van o flotas completas.",
        image: IMG.hero,
        imageAlt: "Cupé envuelto en vinilo gris gunmetal mate con iluminación naranja en un estudio oscuro",
      },
      {
        slug: "custom-livery",
        title: "Diseño de Livery Personalizado",
        desc: "Gráficos únicos de show car diseñados internamente e impresos en vinilo premium de alta calidad.",
        image: IMG.raceLivery,
        imageAlt: "Auto de pista con livery geométrico impreso en blanco, negro y verde lima",
      },
    ],
    details: [
      {
        slug: "color-change",
        tagline: "Cualquier color que imagines — más de 2,000 opciones.",
        intro:
          "El cambio de color completo es la forma más rápida de lograr un look de fábrica en el color exacto que quieres, con la pintura protegida todo el tiempo.",
        paragraphs: [
          "Elige entre más de 2,000 colores en acabados superbrillante, brillante, satín, mate, metálico, cepillado y texturizado. Si lo puedes imaginar, hay una película para eso.",
          "Un wrap completo se instala en menos de una semana — y cuando quieras cambiar de look, la película se retira en 6–8 horas sin dejar residuo en la pintura original. Perfecto para autos nuevos o rentados.",
        ],
        features: [
          "Más de 2,000 colores en 7 familias de acabado",
          "Wrap exterior completo en 4–6 días",
          "Interior de puertas y bordes escondidos para un look de fábrica",
          "Protege la pintura original de rayos UV y desgaste",
          "Removible sin residuo",
        ],
        specs: [
          { label: "Duración", value: "4–6 días" },
          { label: "Garantía", value: "5 años por escrito" },
          { label: "Acabados", value: "Mate · Satín · Brillante · Metálico · Color-shift" },
        ],
        images: [
          { src: IMG.chromeShift, alt: "Superdeportivo envuelto en vinilo cromo satín color-shift bajo luces de estudio" },
          { src: IMG.satinEmerald, alt: "Auto deportivo clásico estilo 911 envuelto en vinilo esmeralda satín" },
        ],
      },
      {
        slug: "partial-wraps",
        tagline: "Gran impacto visual, presupuesto puntual.",
        intro:
          "Techos, cofres, espejos, alerones o un dos tonos — un wrap parcial cambia el carácter de tu auto en horas, no en días.",
        paragraphs: [
          "El trabajo parcial protege los paneles más expuestos de rayos UV y desgaste mientras le da un acento único a tu auto.",
          "Un panel individual se instala en 1–2 horas, con toda la gama de más de 2,000 colores disponible — incluidos impresiones personalizadas.",
        ],
        features: [
          "Techos, cofres, espejos, alerones y franjas",
          "Paneles individuales en 1–2 horas",
          "Acabados dos tonos mitad y mitad",
          "Toda la gama de colores más impresiones custom",
        ],
        specs: [
          { label: "Duración", value: "1–2 días" },
          { label: "Garantía", value: "3 años por escrito" },
          { label: "Zonas", value: "Techo · Cofre · Espejos · Franjas" },
        ],
        images: [
          { src: IMG.matteNavy, alt: "SUV de lujo envuelta en vinilo azul marino mate con rines negros" },
          { src: IMG.chromeShift, alt: "Superdeportivo envuelto en vinilo cromo satín color-shift bajo luces de estudio" },
        ],
      },
      {
        slug: "ppf",
        tagline: "Blindaje invisible que se auto-repara.",
        intro:
          "La película de protección auto-reparable blinda tu pintura contra piedras, rayones y rayos UV — invisible a la vista, imposible de ignorar al vender.",
        paragraphs: [
          "La capa superior de la película disipa los rayones leves con el calor, manteniendo los paneles impecables año tras año.",
          "Disponible para zonas de alto impacto — frente, bordes de puertas, faldones — o como traje completo para máxima cobertura.",
        ],
        features: [
          "Capa superior auto-reparable",
          "Protege contra piedras y rayones",
          "Acabado brillante o satín",
          "Zonas de alto impacto o cuerpo completo",
        ],
        specs: [
          { label: "Duración", value: "1–3 días" },
          { label: "Garantía", value: "5 años por escrito" },
          { label: "Cobertura", value: "Frente · Track pack · Cuerpo completo" },
        ],
        images: [
          { src: IMG.install, alt: "Instalador con guantes negros alisando vinilo sobre un panel con espátula" },
          { src: IMG.matteNavy, alt: "SUV de lujo envuelta en vinilo azul marino mate con rines negros" },
        ],
      },
      {
        slug: "chrome-delete",
        tagline: "El look black-pack, acabado de fábrica.",
        intro:
          "El cromo no es para todos. Eliminamos las molduras, parrillas y marcos de ventanas en negro satín o brillante para una postura limpia y agresiva.",
        paragraphs: [
          "Nuestro proceso de chrome delete está pulido en cientos de instalaciones: cada pieza se retira, envuelve o reemplaza con precisión para un acabado de fábrica.",
          "El look black-optics sin el precio de agencia — completado en un solo día.",
        ],
        features: [
          "Molduras, parrillas y marcos de ventanas",
          "Negro satín o negro brillante",
          "Completado en un día",
          "Bordes precisos, acabado de fábrica",
        ],
        specs: [
          { label: "Duración", value: "1 día" },
          { label: "Garantía", value: "3 años por escrito" },
          { label: "Acabado", value: "Negro satín · Negro brillante" },
        ],
        images: [
          { src: IMG.raceLivery, alt: "Auto de pista con livery geométrico impreso en blanco, negro y verde lima" },
          { src: IMG.hero, alt: "Cupé envuelto en vinilo gris gunmetal mate con iluminación naranja en un estudio oscuro" },
        ],
      },
      {
        slug: "fleet-branding",
        tagline: "Vallas rodantes que trabajan 24/7.",
        intro:
          "Convierte una van o una flota completa en publicidad móvil con diseño, impresión e instalación bajo un mismo techo.",
        paragraphs: [
          "Nos encargamos de todo internamente: arte, impresión en vinilo cast premium e instalación programada alrededor de tu operación.",
          "Las películas duraderas mantienen tu marca impecable durante años de servicio diario — y el retiro del wrap es limpio cuando rotas los vehículos.",
        ],
        features: [
          "Diseño, impresión e instalación",
          "De una van a flotas completas",
          "Vinilo cast premium para servicio diario",
          "Programado alrededor de tus tiempos muertos",
        ],
        specs: [
          { label: "Duración", value: "Por proyecto" },
          { label: "Garantía", value: "3–5 años por escrito" },
          { label: "Incluye", value: "Diseño · Impresión · Instalación" },
        ],
        images: [
          { src: IMG.hero, alt: "Cupé envuelto en vinilo gris gunmetal mate con iluminación naranja en un estudio oscuro" },
          { src: IMG.install, alt: "Instalador con guantes negros alisando vinilo sobre un panel con espátula" },
        ],
      },
      {
        slug: "custom-livery",
        tagline: "Gráficos únicos, calidad show-car.",
        intro:
          "Cuando un solo color no basta, nuestro equipo de diseño interno crea liveries e impresiones personalizadas para tus proyectos más ambiciosos.",
        paragraphs: [
          "Diseñamos, imprimimos e instalamos cualquier gráfico de cualquier tamaño — desde liveries de competencia hasta wraps temáticos completos.",
          "Imprimimos únicamente sobre películas 3M premium con laminados calificados para más de 10 años de durabilidad exterior.",
        ],
        features: [
          "Equipo de diseño interno",
          "Impresión en películas 3M premium",
          "Más de 10 años de durabilidad exterior",
          "Liveries de competencia, temas e impresiones completas",
        ],
        specs: [
          { label: "Duración", value: "1–2 semanas" },
          { label: "Garantía", value: "5 años por escrito" },
          { label: "Incluye", value: "Diseño · Impresión · Instalación" },
        ],
        images: [
          { src: IMG.raceLivery, alt: "Auto de pista con livery geométrico impreso en blanco, negro y verde lima" },
          { src: IMG.satinEmerald, alt: "Auto deportivo clásico estilo 911 envuelto en vinilo esmeralda satín" },
        ],
      },
    ],
  },
  gallery: {
    eyebrow: "Trabajos recientes",
    title: "Prueba, panel por panel",
    description:
      "Una selección de instalaciones recientes directo de nuestros talleres. Cada borde recogido, cada costura oculta.",
    badge: "Envuelto",
    viewProject: "Ver proyecto",
    seeAll: "Ver todos los trabajos",
    backToGallery: "Todos los trabajos recientes",
    backToHome:"Volver al inicio",
    cta: {
      title: "¿Quieres el tuyo siguiente?",
      description:
        "Cotización y plazo fijo en 24 horas. Tú traes el auto — nosotros el wrap.",
      button: "Cotización Gratis",
    },
    items: [
      {
        slug: "amarillo-terminado",
        src: PROJECTS["amarillo-terminado"].main,
        alt: "Auto envuelto en vinilo amarillo brillante con acabado de alto contraste",
        title: "Amarillo Terminado",
        detail: "Cambio de Color Completo · Amarillo Brillante",
      },
      {
        slug: "gris-satinado",
        src: PROJECTS["gris-satinado"].main,
        alt: "Vehículo envuelto en vinilo gris satinado con acabado suave y elegante",
        title: "Gris Satinado",
        detail: "Cambio de Color Completo · Gris Satín",
      },
      {
        slug: "morado-midnight",
        src: PROJECTS["morado-midnight"].main,
        alt: "Auto deportivo envuelto en vinilo morado midnight con tono profundo y oscuro",
        title: "Morado Midnight",
        detail: "Cambio de Color Completo · Morado Midnight",
      },
      {
        slug: "rojo-terminado",
        src: PROJECTS["rojo-terminado"].main,
        alt: "Vehículo envuelto en vinilo rojo brillante con acabado de fábrica",
        title: "Rojo Terminado",
        detail: "Cambio de Color Completo · Rojo Brillante",
      },
      {
        slug: "rosado-tronasol",
        src: PROJECTS["rosado-tronasol"].main,
        alt: "Auto envuelto en vinilo rosado tronasol con degradado de tonos cálidos",
        title: "Rosado Tronasol",
        detail: "Cambio de Color Completo · Rosado Tronasol",
      },
      {
        slug: "tiffany-mate",
        src: PROJECTS["tiffany-mate"].main,
        alt: "Vehículo envuelto en vinilo Tiffany mate con tono ikónico y sofisticado",
        title: "Tiffany Mate",
        detail: "Cambio de Color Completo · Tiffany Mate",
      },
      {
        slug: "verde-lima",
        src: PROJECTS["verde-lima"].gallery[0],
        alt: "Auto deportivo envuelto en vinilo verde lima con acabado vibrante y llamativo",
        title: "Verde Lima",
        detail: "Cambio de Color Completo · Verde Lima",
      },
    ],
    details: [
      {
        slug: "amarillo-terminado",
        tagline: "Amarillo que no pasa desapercibido.",
        intro:
          "Cambio de color completo en amarillo brillante con acabado de alto contraste que transforma por completo la presencia del vehículo.",
        paragraphs: [
          "El vinilo amarillo se aplicó panel por panel, con cada borde recogido y cada costura alineada para un acabado perfecto en toda la carrocería.",
          "Se agregó una capa de protección superior para facilitar el mantenimiento y extender la vida del acabado.",
        ],
        specs: [
          { label: "Vehículo", value: "Cambio de Color Completo" },
          { label: "Acabado", value: "Amarillo Brillante" },
          { label: "Duración", value: "5–6 días" },
        ],
        images: [
          { src: PROJECTS["amarillo-terminado"].main, alt: "Vista principal del auto amarillo terminado" },
          { src: PROJECTS["amarillo-terminado"].antes, alt: "Auto antes del wrap amarillo" },
          { src: PROJECTS["amarillo-terminado"].gallery[0], alt: "Detalle del wrap amarillo en panel lateral" },
          { src: PROJECTS["amarillo-terminado"].gallery[1], alt: "Vista trasera del auto amarillo" },
          { src: PROJECTS["amarillo-terminado"].gallery[2], alt: "Primer plano del acabado amarillo" },
        ],
      },
      {
        slug: "gris-satinado",
        tagline: "Elegancia silenciosa en cada ángulo.",
        intro:
          "Un gris satinado que difumina la luz y resalta las líneas originales de la carrocería con un acabado sofisticado.",
        paragraphs: [
          "El satín es el acabado más difícil de falsar y el más fácil de amar: captura la luz de forma única en cada ángulo.",
          "Los espejos y detalles se envolvieron en tonos a juego para un look continuo y de fábrica.",
        ],
        specs: [
          { label: "Vehículo", value: "Cambio de Color Completo" },
          { label: "Acabado", value: "Gris Satín" },
          { label: "Duración", value: "5–6 días" },
        ],
        images: [
          { src: PROJECTS["gris-satinado"].main, alt: "Vista principal del auto gris satinado" },
          { src: PROJECTS["gris-satinado"].antes, alt: "Auto antes del wrap gris" },
          { src: PROJECTS["gris-satinado"].gallery[0], alt: "Detalle del acabado gris satín" },
          { src: PROJECTS["gris-satinado"].gallery[1], alt: "Vista lateral del auto gris" },
          { src: PROJECTS["gris-satinado"].gallery[2], alt: "Primer plano del panel gris satinado" },
        ],
      },
      {
        slug: "morado-midnight",
        tagline: "Profundidad que solo el midnight puede dar.",
        intro:
          "Un morado midnight con tono profundo y oscuro que cambia de personalidad según la luz ambiente.",
        paragraphs: [
          "El tono midnight requiere una instalación impecable: cualquier imperfección se transparenta en la superficie oscura.",
          "El contraste entre la carrocería morada y los detalles negros crea una presencia única e inconfundible.",
        ],
        specs: [
          { label: "Vehículo", value: "Cambio de Color Completo" },
          { label: "Acabado", value: "Morado Midnight" },
          { label: "Duración", value: "6–7 días" },
        ],
        images: [
          { src: PROJECTS["morado-midnight"].main, alt: "Vista principal del auto morado midnight" },
          { src: PROJECTS["morado-midnight"].antes, alt: "Auto antes del wrap morado" },
          { src: PROJECTS["morado-midnight"].gallery[0], alt: "Detalle del tono midnight en panel" },
          { src: PROJECTS["morado-midnight"].gallery[1], alt: "Vista trasera del auto morado" },
          { src: PROJECTS["morado-midnight"].gallery[2], alt: "Primer plano del acabado midnight" },
        ],
      },
      {
        slug: "rojo-terminado",
        tagline: "Rojo que enciende cada mirada.",
        intro:
          "Cambio de color completo a rojo brillante con acabado de fábrica que transforma el vehículo por completo.",
        paragraphs: [
          "El rojo brillante exige una aplicación perfecta: cada panel debe reflejar uniformidad en el tono y la profundidad del color.",
          "Se utilizó vinilo cast premium para asegurar que el acabado mantenga su brillo y resistencia por años.",
        ],
        specs: [
          { label: "Vehículo", value: "Cambio de Color Completo" },
          { label: "Acabado", value: "Rojo Brillante" },
          { label: "Duración", value: "5–6 días" },
        ],
        images: [
          { src: PROJECTS["rojo-terminado"].main, alt: "Vista principal del auto rojo terminado" },
          { src: PROJECTS["rojo-terminado"].antes, alt: "Auto antes del wrap rojo" },
          { src: PROJECTS["rojo-terminado"].gallery[0], alt: "Detalle del acabado rojo brillante" },
          { src: PROJECTS["rojo-terminado"].gallery[1], alt: "Vista lateral del auto rojo" },
          { src: PROJECTS["rojo-terminado"].gallery[2], alt: "Primer plano del panel rojo" },
        ],
      },
      {
        slug: "rosado-tronasol",
        tagline: "Colores que capturan el atardecer.",
        intro:
          "Un rosado tronasol con degradado de tonos cálidos que crea una estética única y llamativa.",
        paragraphs: [
          "El degradado tronasol se logró mediante la selección cuidadosa de tonos que se complementan entre sí en cada panel.",
          "Este acabado especial requiere una planificación meticulosa del diseño antes de la instalación.",
        ],
        specs: [
          { label: "Vehículo", value: "Cambio de Color Completo" },
          { label: "Acabado", value: "Rosado Tronasol" },
          { label: "Duración", value: "6–7 días" },
        ],
        images: [
          { src: PROJECTS["rosado-tronasol"].main, alt: "Vista principal del auto rosado tronasol" },
          { src: PROJECTS["rosado-tronasol"].antes, alt: "Auto antes del wrap rosado" },
          { src: PROJECTS["rosado-tronasol"].gallery[0], alt: "Detalle del degradado tronasol" },
          { src: PROJECTS["rosado-tronasol"].gallery[1], alt: "Vista trasera del auto rosado" },
          { src: PROJECTS["rosado-tronasol"].gallery[2], alt: "Primer plano del tono tronasol" },
          { src: PROJECTS["rosado-tronasol"].gallery[3], alt: "Vista lateral del auto rosado" },
        ],
      },
      {
        slug: "tiffany-mate",
        tagline: "El tono ikónico que todos reconocen.",
        intro:
          "Un Tiffany mate que combina sofisticación y exclusividad con un acabado que no pasa desapercibido.",
        paragraphs: [
          "El Tiffany es un tono que requiere precisión absoluta: cualquier variación en la aplicación se nota inmediatamente.",
          "El acabado mate agrega una textura única que difumina la luz y resalta la forma del vehículo.",
        ],
        specs: [
          { label: "Vehículo", value: "Cambio de Color Completo" },
          { label: "Acabado", value: "Tiffany Mate" },
          { label: "Duración", value: "5–6 días" },
        ],
        images: [
          { src: PROJECTS["tiffany-mate"].main, alt: "Vista principal del auto Tiffany mate" },
          { src: PROJECTS["tiffany-mate"].gallery[0], alt: "Detalle del acabado Tiffany mate" },
          { src: PROJECTS["tiffany-mate"].gallery[1], alt: "Vista lateral del auto Tiffany" },
          { src: PROJECTS["tiffany-mate"].gallery[2], alt: "Primer plano del tono Tiffany" },
          { src: PROJECTS["tiffany-mate"].gallery[3], alt: "Vista trasera del auto Tiffany mate" },
        ],
      },
      {
        slug: "verde-lima",
        tagline: "Verde que domina la carretera.",
        intro:
          "Un verde lima vibrante y llamativo que transforma cualquier vehículo en una declaración de estilo.",
        paragraphs: [
          "El verde lima es un color que exige confianza: se aplica panel por panel con precisión milimétrica.",
          "El acabado brillante maximiza la intensidad del color y crea un efecto visual impactante bajo cualquier luz.",
        ],
        specs: [
          { label: "Vehículo", value: "Cambio de Color Completo" },
          { label: "Acabado", value: "Verde Lima" },
          { label: "Duración", value: "5–6 días" },
        ],
        images: [
          { src: PROJECTS["verde-lima"].gallery[0], alt: "Vista principal del auto verde lima" },
          { src: PROJECTS["verde-lima"].antes, alt: "Auto antes del wrap verde" },
          { src: PROJECTS["verde-lima"].gallery[1], alt: "Detalle del acabado verde lima" },
          { src: PROJECTS["verde-lima"].gallery[2], alt: "Vista lateral del auto verde" },
          { src: PROJECTS["verde-lima"].gallery[3], alt: "Primer plano del panel verde lima" },
        ],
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
    customQuote: "Cotización a medida · sin compromiso",
    cta: "Empezar este proyecto",
    plans: [
      {
        name: "Acento",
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
    mapTitle: "Ubicación del estudio Iconos en Google Maps",
    directions: "Cómo llegar",
    rights: "Todos los derechos reservados.",
    tagline: "Convierte tu auto en un icono · Garantía de 5 años",
  },
};

export const dictionaries = { en, es } as const;
export type Dict = typeof en;

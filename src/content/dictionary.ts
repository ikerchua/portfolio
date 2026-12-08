import type { Locale } from "./types";

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { about: string; projects: string; journey: string; services: string; contact: string; menu: string; close: string; skip: string };
  theme: { toDark: string; toLight: string };
  language: string;
  hero: {
    prefix: string;
    roles: string[];
    slogan: string;
    description: string;
    ctaProjects: string;
    ctaContact: string;
    scroll: string;
    skipIntro: string;
    replay: string;
    pauseWords: string;
    resumeWords: string;
    portraitAlt: string;
    figure: string;
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    mat: { title: string; intro: string; records: { mark: string; text: string }[] };
  };
  projects: {
    title: string;
    lead: string;
    more: string;
    open: string;
    status: string;
    launch: string;
    stack: string;
    sheet: string;
    back: string;
    why: string;
    what: string;
    shots: string;
    demoData: string;
    ask: string;
    askSubject: string;
  };
  journey: {
    title: string;
    now: string;
    items: { when: string; what: string; where: string; detail?: string }[];
    toolsTitle: string;
    toolsNote: string;
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  services: {
    title: string;
    lead: string;
    items: { name: string; text: string }[];
    stepsTitle: string;
    steps: { name: string; text: string }[];
    note: string;
    cta: string;
    subject: string;
  };
  contact: {
    title: string;
    lead: string;
    write: string;
    copy: string;
    copied: string;
    cv: string;
    soon: string;
    subject: string;
  };
  footer: { privacy: string; drawn: string; sheet: string };
  cv: { title: string; role: string; profile: string; projects: string; education: string; tools: string; languages: string; sport: string; download: string; web: string };
  privacy: { title: string; updated: string; sections: { title: string; text: string }[] };
  notFound: { title: string; text: string; home: string };
};

const es: Dictionary = {
  meta: {
    title: "Iker Francia Bravo · Desarrollador full-stack en Barcelona",
    description: "Estudiante de Ingeniería Informática en la UPC. Construyo apps web, móviles y de escritorio, desde el diseño hasta el despliegue.",
  },
  nav: { about: "Sobre mí", projects: "Proyectos", journey: "Trayectoria", services: "Servicios", contact: "Contacto", menu: "Abrir menú", close: "Cerrar menú", skip: "Saltar al contenido" },
  theme: { toDark: "Cambiar a modo oscuro", toLight: "Cambiar a modo claro" },
  language: "Idioma",
  hero: {
    prefix: "Soy un",
    roles: ["desarrollador full-stack", "entusiasta", "apasionado de la tecnología", "creador de productos", "estudiante de Ingeniería", "competidor", "cinturón negro"],
    slogan: "Compito, construyo y mejoro.",
    description: "Estudio Ingeniería Informática en la UPC y desarrollo mis propios productos, desde el primer boceto hasta el código que se despliega.",
    ctaProjects: "Ver proyectos",
    ctaContact: "Hablemos",
    scroll: "Bajar a Sobre mí",
    skipIntro: "Saltar intro",
    replay: "Repetir intro",
    pauseWords: "Pausar el texto animado",
    resumeWords: "Reanudar el texto animado",
    portraitAlt: "Retrato a línea de Iker Francia Bravo, sonriendo con los brazos cruzados",
    figure: "Fig. 01 · Retrato",
  },
  about: {
    title: "Sobre mí",
    lead: "Me gusta cumplir lo que me propongo y hacerlo un poco mejor cada vez.",
    paragraphs: [
      "Estudio Ingeniería Informática en la Universitat Politècnica de Catalunya. Fuera de clase construyo productos propios: una app de hábitos y entrenamiento, una plataforma de servicios de automatización, un tracker de escritorio y una wallet de criptomonedas, entre otros.",
      "Trabajo el proyecto entero: planifico, diseño, programo, pruebo y despliego. Uso la IA como asistente y para automatizar, y me he formado para llevar ese trabajo hasta producción.",
    ],
    facts: [
      { label: "Base", value: "Barcelona" },
      { label: "Estudios", value: "Ingeniería Informática, UPC" },
      { label: "Enfoque", value: "Full-stack y automatización con IA" },
      { label: "Busco", value: "Clientes y usuarios para mis apps y servicios" },
    ],
    mat: {
      title: "Lo aprendido en el tatami",
      intro: "Soy competitivo y constante, y el taekwondo es donde mejor se ve.",
      records: [
        { mark: "Dan", text: "Cinturón negro de taekwondo." },
        { mark: "1.º", text: "En una competición internacional disputada por vídeo tras la pandemia." },
        { mark: "1.º", text: "En una competición catalana." },
        { mark: "2.º", text: "En varios campeonatos de Catalunya, uno de ellos con una fisura en una vértebra." },
      ],
    },
  },
  projects: {
    title: "Proyectos",
    lead: "Productos propios, todos en desarrollo. Cada ficha cuenta qué problema atacan y con qué están hechos.",
    more: "Más planos en la mesa",
    open: "Abrir ficha",
    status: "Estado",
    launch: "Lanzamiento previsto",
    stack: "Tecnología",
    sheet: "Plano",
    back: "Todos los proyectos",
    why: "El problema",
    what: "Qué hace",
    shots: "Capturas",
    demoData: "Capturas con datos de ejemplo.",
    ask: "Preguntar por este proyecto",
    askSubject: "Me interesa",
  },
  journey: {
    title: "Trayectoria",
    now: "Ahora",
    items: [
      { when: "Ahora", what: "Ingeniería Informática", where: "Universitat Politècnica de Catalunya" },
      { when: "Ahora", what: "Desarrollo full-stack de productos propios", where: "Evorift, NEYVOR y otros" },
      { when: "2026", what: "Desarrollo con IA: de 0 a Producción", where: "BIG School · Brais Moure" },
      { when: "2026", what: "Prácticas", where: "CEM Mundet", detail: "Organización de documentación." },
      { when: "2026", what: "Bachillerato", where: "La Salle Congrés" },
    ],
    toolsTitle: "Herramientas",
    toolsNote: "Solo las que aparecen en el código de mis proyectos.",
    languagesTitle: "Idiomas",
    languages: [
      { name: "Castellano", level: "Nativo" },
      { name: "Catalán", level: "Nativo" },
      { name: "Inglés", level: "B2+" },
      { name: "Alemán", level: "A2" },
    ],
  },
  services: {
    title: "Servicios",
    lead: "A través de NEYVOR, mi marca de tecnología para autónomos y pequeños negocios. Lanzamiento previsto a mediados de enero de 2027.",
    items: [
      { name: "Webs y tiendas", text: "Páginas por sector y tiendas con producto en 3D." },
      { name: "Reservas y recordatorios", text: "Citas online, avisos automáticos y petición de reseñas." },
      { name: "Chatbots y WhatsApp", text: "Atención, pedidos y citas sin tener que estar pendiente del móvil." },
      { name: "Facturas y documentos", text: "Emisión, conciliación y documentos generados en lote." },
      { name: "Datos e informes", text: "Vigilancia de precios, avisos y resúmenes periódicos." },
      { name: "Apps a medida", text: "Si lo que necesitas no está en la lista, lo diseñamos desde cero." },
    ],
    stepsTitle: "Cómo trabajo",
    steps: [
      { name: "Hablamos", text: "Me cuentas tu caso y te digo con franqueza si puedo ayudarte." },
      { name: "Demo", text: "Ves algo funcionando antes de decidir." },
      { name: "Construcción", text: "Trato directo con quien programa, sin intermediarios." },
    ],
    note: "Aquí no se cobra nada: el primer paso es escribirme.",
    cta: "Contar mi caso",
    subject: "Quiero contarte mi caso",
  },
  contact: {
    title: "Contacto",
    lead: "¿Tienes una idea, un negocio que automatizar o un puesto que encaje conmigo? Escríbeme.",
    write: "Escribir un correo",
    copy: "Copiar dirección",
    copied: "Dirección copiada",
    cv: "Descargar CV (PDF)",
    soon: "Próximamente",
    subject: "Contacto desde tu portfolio",
  },
  footer: { privacy: "Privacidad", drawn: "Dibujado y programado en Barcelona", sheet: "Hoja 1 de 1" },
  cv: { title: "Currículum", role: "Estudiante de Ingeniería Informática · Desarrollador full-stack", profile: "Perfil", projects: "Proyectos", education: "Formación y experiencia", tools: "Tecnología", languages: "Idiomas", sport: "Taekwondo", download: "Descargar PDF", web: "Portfolio" },
  privacy: {
    title: "Privacidad",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      { title: "Quién responde", text: "Iker Francia Bravo, Barcelona. Contacto: ikerchuafb@gmail.com." },
      { title: "Qué se recoge", text: "Esta web no usa cookies, analítica ni formularios. Solo guarda en tu navegador el tema elegido y si ya has visto la animación de entrada." },
      { title: "Si me escribes", text: "Usaré tu correo únicamente para responderte. Puedes pedirme que lo borre cuando quieras." },
      { title: "Alojamiento", text: "La web está alojada en Vercel, que puede registrar datos técnicos de acceso (como la dirección IP) para prestar el servicio y protegerlo." },
      { title: "Tus derechos", text: "Puedes ejercer tus derechos de acceso, rectificación, supresión y oposición escribiendo a la dirección anterior, y reclamar ante la Agencia Española de Protección de Datos." },
    ],
  },
  notFound: { title: "Plano no encontrado", text: "Esta página no está en el proyecto.", home: "Volver al inicio" },
};

const ca: Dictionary = {
  meta: {
    title: "Iker Francia Bravo · Desenvolupador full-stack a Barcelona",
    description: "Estudiant d'Enginyeria Informàtica a la UPC. Construeixo apps web, mòbils i d'escriptori, des del disseny fins al desplegament.",
  },
  nav: { about: "Sobre mi", projects: "Projectes", journey: "Trajectòria", services: "Serveis", contact: "Contacte", menu: "Obre el menú", close: "Tanca el menú", skip: "Salta al contingut" },
  theme: { toDark: "Canvia al mode fosc", toLight: "Canvia al mode clar" },
  language: "Idioma",
  hero: {
    prefix: "Soc un",
    roles: ["desenvolupador full-stack", "entusiasta", "apassionat de la tecnologia", "creador de productes", "estudiant d'Enginyeria", "competidor", "cinturó negre"],
    slogan: "Competeixo, construeixo i milloro.",
    description: "Estudio Enginyeria Informàtica a la UPC i desenvolupo els meus propis productes, des del primer esbós fins al codi que es desplega.",
    ctaProjects: "Veure projectes",
    ctaContact: "Parlem",
    scroll: "Baixa a Sobre mi",
    skipIntro: "Salta la intro",
    replay: "Repeteix la intro",
    pauseWords: "Posa en pausa el text animat",
    resumeWords: "Reprèn el text animat",
    portraitAlt: "Retrat a línia de l'Iker Francia Bravo, somrient amb els braços creuats",
    figure: "Fig. 01 · Retrat",
  },
  about: {
    title: "Sobre mi",
    lead: "M'agrada complir el que em proposo i fer-ho una mica millor cada vegada.",
    paragraphs: [
      "Estudio Enginyeria Informàtica a la Universitat Politècnica de Catalunya. Fora de classe construeixo productes propis: una app d'hàbits i entrenament, una plataforma de serveis d'automatització, un tracker d'escriptori i una wallet de criptomonedes, entre d'altres.",
      "Treballo el projecte sencer: planifico, dissenyo, programo, provo i desplego. Faig servir la IA com a assistent i per automatitzar, i m'he format per portar aquesta feina fins a producció.",
    ],
    facts: [
      { label: "Base", value: "Barcelona" },
      { label: "Estudis", value: "Enginyeria Informàtica, UPC" },
      { label: "Enfocament", value: "Full-stack i automatització amb IA" },
      { label: "Busco", value: "Clients i usuaris per a les meves apps i serveis" },
    ],
    mat: {
      title: "El que he après al tatami",
      intro: "Soc competitiu i constant, i on millor es veu és al taekwondo.",
      records: [
        { mark: "Dan", text: "Cinturó negre de taekwondo." },
        { mark: "1r", text: "En una competició internacional disputada per vídeo després de la pandèmia." },
        { mark: "1r", text: "En una competició catalana." },
        { mark: "2n", text: "En diversos campionats de Catalunya, un d'ells amb una fissura en una vèrtebra." },
      ],
    },
  },
  projects: {
    title: "Projectes",
    lead: "Productes propis, tots en desenvolupament. Cada fitxa explica quin problema ataquen i amb què estan fets.",
    more: "Més plànols sobre la taula",
    open: "Obre la fitxa",
    status: "Estat",
    launch: "Llançament previst",
    stack: "Tecnologia",
    sheet: "Plànol",
    back: "Tots els projectes",
    why: "El problema",
    what: "Què fa",
    shots: "Captures",
    demoData: "Captures amb dades d'exemple.",
    ask: "Preguntar per aquest projecte",
    askSubject: "M'interessa",
  },
  journey: {
    title: "Trajectòria",
    now: "Ara",
    items: [
      { when: "Ara", what: "Enginyeria Informàtica", where: "Universitat Politècnica de Catalunya" },
      { when: "Ara", what: "Desenvolupament full-stack de productes propis", where: "Evorift, NEYVOR i altres" },
      { when: "2026", what: "Desenvolupament amb IA: de 0 a Producció", where: "BIG School · Brais Moure" },
      { when: "2026", what: "Pràctiques", where: "CEM Mundet", detail: "Organització de documentació." },
      { when: "2026", what: "Batxillerat", where: "La Salle Congrés" },
    ],
    toolsTitle: "Eines",
    toolsNote: "Només les que apareixen al codi dels meus projectes.",
    languagesTitle: "Idiomes",
    languages: [
      { name: "Castellà", level: "Natiu" },
      { name: "Català", level: "Natiu" },
      { name: "Anglès", level: "B2+" },
      { name: "Alemany", level: "A2" },
    ],
  },
  services: {
    title: "Serveis",
    lead: "A través de NEYVOR, la meva marca de tecnologia per a autònoms i petits negocis. Llançament previst a mitjans de gener de 2027.",
    items: [
      { name: "Webs i botigues", text: "Pàgines per sector i botigues amb producte en 3D." },
      { name: "Reserves i recordatoris", text: "Cites en línia, avisos automàtics i petició de ressenyes." },
      { name: "Chatbots i WhatsApp", text: "Atenció, comandes i cites sense haver d'estar pendent del mòbil." },
      { name: "Factures i documents", text: "Emissió, conciliació i documents generats en lot." },
      { name: "Dades i informes", text: "Vigilància de preus, avisos i resums periòdics." },
      { name: "Apps a mida", text: "Si el que necessites no és a la llista, ho dissenyem des de zero." },
    ],
    stepsTitle: "Com treballo",
    steps: [
      { name: "Parlem", text: "M'expliques el teu cas i et dic amb franquesa si et puc ajudar." },
      { name: "Demo", text: "Veus alguna cosa funcionant abans de decidir." },
      { name: "Construcció", text: "Tracte directe amb qui programa, sense intermediaris." },
    ],
    note: "Aquí no es cobra res: el primer pas és escriure'm.",
    cta: "Explicar el meu cas",
    subject: "Et vull explicar el meu cas",
  },
  contact: {
    title: "Contacte",
    lead: "Tens una idea, un negoci per automatitzar o una posició que encaixi amb mi? Escriu-me.",
    write: "Escriure un correu",
    copy: "Copiar l'adreça",
    copied: "Adreça copiada",
    cv: "Descarregar CV (PDF)",
    soon: "Aviat",
    subject: "Contacte des del teu portfolio",
  },
  footer: { privacy: "Privacitat", drawn: "Dibuixat i programat a Barcelona", sheet: "Full 1 de 1" },
  cv: { title: "Currículum", role: "Estudiant d'Enginyeria Informàtica · Desenvolupador full-stack", profile: "Perfil", projects: "Projectes", education: "Formació i experiència", tools: "Tecnologia", languages: "Idiomes", sport: "Taekwondo", download: "Descarregar PDF", web: "Portfolio" },
  privacy: {
    title: "Privacitat",
    updated: "Última actualització: desembre de 2026",
    sections: [
      { title: "Qui en respon", text: "Iker Francia Bravo, Barcelona. Contacte: ikerchuafb@gmail.com." },
      { title: "Què es recull", text: "Aquest web no fa servir galetes, analítica ni formularis. Només desa al teu navegador el tema triat i si ja has vist l'animació d'entrada." },
      { title: "Si m'escrius", text: "Faré servir el teu correu només per respondre't. Pots demanar-me que l'esborri quan vulguis." },
      { title: "Allotjament", text: "El web està allotjat a Vercel, que pot registrar dades tècniques d'accés (com l'adreça IP) per prestar el servei i protegir-lo." },
      { title: "Els teus drets", text: "Pots exercir els drets d'accés, rectificació, supressió i oposició escrivint a l'adreça anterior, i reclamar davant l'Agència Espanyola de Protecció de Dades." },
    ],
  },
  notFound: { title: "Plànol no trobat", text: "Aquesta pàgina no és al projecte.", home: "Tornar a l'inici" },
};

const en: Dictionary = {
  meta: {
    title: "Iker Francia Bravo · Full-stack developer in Barcelona",
    description: "Computer Engineering student at UPC. I build web, mobile and desktop apps, from design to deployment.",
  },
  nav: { about: "About", projects: "Projects", journey: "Background", services: "Services", contact: "Contact", menu: "Open menu", close: "Close menu", skip: "Skip to content" },
  theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode" },
  language: "Language",
  hero: {
    prefix: "I'm",
    roles: ["a full-stack developer", "an enthusiast", "passionate about tech", "a product builder", "an engineering student", "a competitor", "a black belt"],
    slogan: "I compete, build and improve.",
    description: "I study Computer Engineering at UPC and build my own products, from the first sketch to the code that ships.",
    ctaProjects: "See projects",
    ctaContact: "Let's talk",
    scroll: "Scroll to About",
    skipIntro: "Skip intro",
    replay: "Replay intro",
    pauseWords: "Pause the animated text",
    resumeWords: "Resume the animated text",
    portraitAlt: "Line portrait of Iker Francia Bravo, smiling with arms crossed",
    figure: "Fig. 01 · Portrait",
  },
  about: {
    title: "About",
    lead: "I like finishing what I set out to do, and doing it a bit better each time.",
    paragraphs: [
      "I study Computer Engineering at the Universitat Politècnica de Catalunya. Outside class I build my own products: a habit and training app, an automation services platform, a desktop tracker and a crypto wallet, among others.",
      "I work on the whole project: planning, design, code, testing and deployment. I use AI as an assistant and for automation, and I trained to take that work all the way to production.",
    ],
    facts: [
      { label: "Based in", value: "Barcelona" },
      { label: "Studies", value: "Computer Engineering, UPC" },
      { label: "Focus", value: "Full-stack and AI automation" },
      { label: "Looking for", value: "Clients and users for my apps and services" },
    ],
    mat: {
      title: "What the mat taught me",
      intro: "I am competitive and persistent, and taekwondo is where it shows best.",
      records: [
        { mark: "Dan", text: "Taekwondo black belt." },
        { mark: "1st", text: "In an international competition held by video after the pandemic." },
        { mark: "1st", text: "In a Catalan competition." },
        { mark: "2nd", text: "In several Catalan championships, one of them with a fractured vertebra." },
      ],
    },
  },
  projects: {
    title: "Projects",
    lead: "My own products, all in development. Each sheet explains the problem it tackles and what it is built with.",
    more: "More drawings on the table",
    open: "Open sheet",
    status: "Status",
    launch: "Planned launch",
    stack: "Built with",
    sheet: "Sheet",
    back: "All projects",
    why: "The problem",
    what: "What it does",
    shots: "Screenshots",
    demoData: "Screenshots use sample data.",
    ask: "Ask about this project",
    askSubject: "I'm interested in",
  },
  journey: {
    title: "Background",
    now: "Now",
    items: [
      { when: "Now", what: "Computer Engineering", where: "Universitat Politècnica de Catalunya" },
      { when: "Now", what: "Full-stack development of my own products", where: "Evorift, NEYVOR and others" },
      { when: "2026", what: "AI development: from zero to production", where: "BIG School · Brais Moure" },
      { when: "2026", what: "Internship", where: "CEM Mundet", detail: "Organising paperwork." },
      { when: "2026", what: "Spanish Baccalaureate", where: "La Salle Congrés" },
    ],
    toolsTitle: "Tools",
    toolsNote: "Only the ones that show up in my projects' code.",
    languagesTitle: "Languages",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "Catalan", level: "Native" },
      { name: "English", level: "B2+" },
      { name: "German", level: "A2" },
    ],
  },
  services: {
    title: "Services",
    lead: "Through NEYVOR, my technology brand for freelancers and small businesses. Planned launch: mid January 2027.",
    items: [
      { name: "Websites and shops", text: "Industry sites and shops with 3D products." },
      { name: "Bookings and reminders", text: "Online appointments, automatic notices and review requests." },
      { name: "Chatbots and WhatsApp", text: "Support, orders and bookings without watching your phone." },
      { name: "Invoices and documents", text: "Issuing, reconciliation and documents generated in batches." },
      { name: "Data and reports", text: "Price monitoring, alerts and periodic summaries." },
      { name: "Custom apps", text: "If what you need is not listed, we design it from scratch." },
    ],
    stepsTitle: "How I work",
    steps: [
      { name: "We talk", text: "You describe your situation and I tell you frankly whether I can help." },
      { name: "Demo", text: "You see something working before deciding." },
      { name: "Build", text: "You deal directly with the person writing the code." },
    ],
    note: "Nothing is charged here: the first step is writing to me.",
    cta: "Tell me about your project",
    subject: "I'd like to tell you about my project",
  },
  contact: {
    title: "Contact",
    lead: "Got an idea, a business to automate or a role that fits me? Write to me.",
    write: "Send an email",
    copy: "Copy address",
    copied: "Address copied",
    cv: "Download CV (PDF)",
    soon: "Coming soon",
    subject: "Contact from your portfolio",
  },
  footer: { privacy: "Privacy", drawn: "Drawn and coded in Barcelona", sheet: "Sheet 1 of 1" },
  cv: { title: "Résumé", role: "Computer Engineering student · Full-stack developer", profile: "Profile", projects: "Projects", education: "Education and experience", tools: "Technology", languages: "Languages", sport: "Taekwondo", download: "Download PDF", web: "Portfolio" },
  privacy: {
    title: "Privacy",
    updated: "Last updated: December 2026",
    sections: [
      { title: "Who is responsible", text: "Iker Francia Bravo, Barcelona. Contact: ikerchuafb@gmail.com." },
      { title: "What is collected", text: "This site uses no cookies, analytics or forms. It only stores in your browser the theme you chose and whether you have seen the intro animation." },
      { title: "If you write to me", text: "I will use your email only to reply. You can ask me to delete it at any time." },
      { title: "Hosting", text: "The site is hosted on Vercel, which may log technical access data (such as IP address) to provide and protect the service." },
      { title: "Your rights", text: "You can exercise your rights of access, rectification, erasure and objection by writing to the address above, and complain to the Spanish Data Protection Agency." },
    ],
  },
  notFound: { title: "Drawing not found", text: "This page is not part of the project.", home: "Back home" },
};

export const dictionaries: Record<Locale, Dictionary> = { es, ca, en };
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

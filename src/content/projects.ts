import type { Text, TextList } from "./types";

export type Shot = { src: string; width: number; height: number; alt: Text };
export type Project = {
  slug: string;
  name: string;
  featured: boolean;
  /** Only set where a date was actually given; the rest just say "in development". */
  launch?: Text;
  status: Text;
  tagline: Text;
  problem: Text;
  features: TextList;
  stack: string[];
  shots: Shot[];
  demoData?: boolean;
};

const inDevelopment: Text = { es: "En desarrollo", ca: "En desenvolupament", en: "In development" };
const january: Text = { es: "Mediados de enero de 2027", ca: "Mitjans de gener de 2027", en: "Mid January 2027" };
const shot = (file: string, width: number, height: number, es: string, ca: string, en: string): Shot => ({
  src: `/projects/${file}.webp`,
  width,
  height,
  alt: { es, ca, en },
});

export const projects: Project[] = [
  {
    slug: "evorift",
    name: "Evorift",
    featured: true,
    status: inDevelopment,
    launch: january,
    tagline: {
      es: "Tus hábitos y entrenamientos reales hacen evolucionar un avatar 3D.",
      ca: "Els teus hàbits i entrenaments reals fan evolucionar un avatar 3D.",
      en: "Your real habits and workouts evolve a 3D avatar.",
    },
    problem: {
      es: "La constancia cuesta porque el progreso tarda en verse. Evorift lo hace visible desde el primer día.",
      ca: "La constància costa perquè el progrés triga a veure's. Evorift el fa visible des del primer dia.",
      en: "Staying consistent is hard because progress takes time to show. Evorift makes it visible from day one.",
    },
    features: {
      es: ["Seguimiento de hábitos y entrenamientos", "Experiencia, niveles y rangos por grupo muscular", "Círculos sociales con retos en tiempo real", "Sección para aprender cómo funciona cada músculo y ejercicio"],
      ca: ["Seguiment d'hàbits i entrenaments", "Experiència, nivells i rangs per grup muscular", "Cercles socials amb reptes en temps real", "Secció per aprendre com funciona cada múscul i exercici"],
      en: ["Habit and workout tracking", "Experience, levels and ranks per muscle group", "Social circles with real-time challenges", "A section to learn how each muscle and exercise works"],
    },
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Redis", "React", "React Native", "Three.js"],
    demoData: true,
    shots: [
      shot("evorift-dashboard", 540, 1200, "Panel diario de Evorift", "Tauler diari d'Evorift", "Evorift daily dashboard"),
      shot("evorift-habitos", 540, 1200, "Pantalla de hábitos", "Pantalla d'hàbits", "Habits screen"),
      shot("evorift-entrenamientos", 540, 1200, "Registro de entrenamientos", "Registre d'entrenaments", "Workout log"),
      shot("evorift-circulo", 540, 1200, "Círculo con reto compartido", "Cercle amb repte compartit", "Circle with a shared challenge"),
    ],
  },
  {
    slug: "neyvor",
    name: "NEYVOR",
    featured: true,
    status: inDevelopment,
    launch: january,
    tagline: {
      es: "Tecnología y automatización para autónomos y pequeños negocios.",
      ca: "Tecnologia i automatització per a autònoms i petits negocis.",
      en: "Technology and automation for freelancers and small businesses.",
    },
    problem: {
      es: "Un negocio pequeño pierde horas en citas, facturas y mensajes, y rara vez puede pagar una agencia.",
      ca: "Un negoci petit perd hores en cites, factures i missatges, i poques vegades pot pagar una agència.",
      en: "A small business loses hours to bookings, invoices and messages, and can rarely afford an agency.",
    },
    features: {
      es: ["Webs por sector y tiendas con producto en 3D", "Reservas, recordatorios y reseñas", "Chatbots y automatización por WhatsApp", "Facturación, documentos e informes automáticos", "Demos navegables antes de decidir"],
      ca: ["Webs per sector i botigues amb producte en 3D", "Reserves, recordatoris i ressenyes", "Chatbots i automatització per WhatsApp", "Facturació, documents i informes automàtics", "Demos navegables abans de decidir"],
      en: ["Industry websites and shops with 3D products", "Bookings, reminders and reviews", "Chatbots and WhatsApp automation", "Automatic invoicing, documents and reports", "Clickable demos before you decide"],
    },
    stack: ["TypeScript", "Next.js", "React", "Three.js", "Supabase", "pnpm monorepo"],
    demoData: true,
    shots: [
      shot("neyvor-huerta-clara", 640, 400, "Plantilla de restaurante", "Plantilla de restaurant", "Restaurant template"),
      shot("neyvor-cala-serena", 640, 400, "Plantilla de hotel", "Plantilla d'hotel", "Hotel template"),
      shot("neyvor-zancada", 640, 400, "Tienda con configurador de zapatillas", "Botiga amb configurador de sabatilles", "Shop with a sneaker configurator"),
      shot("neyvor-pulso-norte", 640, 400, "Plantilla de gimnasio", "Plantilla de gimnàs", "Gym template"),
      shot("neyvor-valdoria", 640, 400, "Plantilla inmobiliaria", "Plantilla immobiliària", "Real estate template"),
      shot("neyvor-facturas-tesoreria", 1180, 866, "Demo de tesorería y vencimientos", "Demo de tresoreria i venciments", "Treasury and due dates demo"),
    ],
  },
  {
    slug: "stacklog",
    name: "StackLog",
    featured: true,
    status: inDevelopment,
    tagline: {
      es: "Tracker de póker para Windows, minimalista y 100 % local.",
      ca: "Tracker de pòquer per a Windows, minimalista i 100 % local.",
      en: "A minimalist, fully local poker tracker for Windows.",
    },
    problem: {
      es: "Llevar el control de bankroll y resultados no debería obligar a subir tus datos a la nube.",
      ca: "Controlar el bankroll i els resultats no hauria d'obligar a pujar les teves dades al núvol.",
      en: "Tracking your bankroll and results should not force you to upload your data to the cloud.",
    },
    features: {
      es: ["Bankroll con varias cuentas y monedas", "Importación de historiales y resúmenes de torneo sin duplicados", "Reproductor de manos y estadísticas detalladas", "Simulador de varianza Monte Carlo", "Copias de seguridad automáticas y cifrado opcional AES-256-GCM"],
      ca: ["Bankroll amb diversos comptes i monedes", "Importació d'historials i resums de torneig sense duplicats", "Reproductor de mans i estadístiques detallades", "Simulador de variància Monte Carlo", "Còpies de seguretat automàtiques i xifratge opcional AES-256-GCM"],
      en: ["Bankroll with multiple accounts and currencies", "Hand history and tournament summary import with no duplicates", "Hand replayer and detailed statistics", "Monte Carlo variance simulator", "Automatic backups and optional AES-256-GCM encryption"],
    },
    stack: ["TypeScript", "Electron", "React", "SQLite", "Vite"],
    demoData: true,
    shots: [
      shot("stacklog-dashboard", 1280, 800, "Resumen de bankroll y resultados", "Resum de bankroll i resultats", "Bankroll and results overview"),
      shot("stacklog-stats", 1280, 800, "Estadísticas de beneficio", "Estadístiques de benefici", "Profit statistics"),
      shot("stacklog-tournaments", 1280, 800, "Registro de torneos", "Registre de tornejos", "Tournament log"),
    ],
  },
  {
    slug: "corex-wallet",
    name: "CoreX Wallet",
    featured: false,
    status: inDevelopment,
    tagline: {
      es: "Wallet de criptomonedas multiplataforma para Bitcoin y Ethereum.",
      ca: "Wallet de criptomonedes multiplataforma per a Bitcoin i Ethereum.",
      en: "A cross-platform crypto wallet for Bitcoin and Ethereum.",
    },
    problem: {
      es: "Quería entender de verdad cómo se custodian claves y se firman transacciones: construyendo una wallet. Aún no está publicada ni auditada.",
      ca: "Volia entendre de veritat com es custodien claus i se signen transaccions: construint una wallet. Encara no està publicada ni auditada.",
      en: "I wanted to truly understand key custody and transaction signing, so I started building a wallet. It is not released or audited yet.",
    },
    features: {
      es: ["Creación, importación y verificación de frase semilla (BIP39)", "Cuentas de Bitcoin y Ethereum, con red de pruebas", "Envío, recepción con QR e historial", "Bloqueo por PIN y biometría"],
      ca: ["Creació, importació i verificació de frase llavor (BIP39)", "Comptes de Bitcoin i Ethereum, amb xarxa de proves", "Enviament, recepció amb QR i historial", "Bloqueig per PIN i biometria"],
      en: ["Seed phrase creation, import and verification (BIP39)", "Bitcoin and Ethereum accounts, with testnet", "Send, receive with QR and history", "PIN and biometric lock"],
    },
    stack: ["C#", ".NET MAUI", "NBitcoin", "Nethereum", "SQLite"],
    shots: [],
  },
  {
    slug: "auren-cockpit",
    name: "Auren Cockpit",
    featured: false,
    status: inDevelopment,
    tagline: {
      es: "Un panel local para ver y dirigir varios agentes de programación a la vez.",
      ca: "Un tauler local per veure i dirigir diversos agents de programació alhora.",
      en: "A local dashboard to watch and steer several coding agents at once.",
    },
    problem: {
      es: "Con varios agentes trabajando en terminales distintas es fácil perder de vista qué hace cada uno.",
      ca: "Amb diversos agents treballant en terminals diferents és fàcil perdre de vista què fa cadascun.",
      en: "With several agents working in separate terminals it is easy to lose track of each one.",
    },
    features: {
      es: ["Historial de conversaciones con ramas, herramientas y costes", "Sesiones desde el navegador con control de permisos", "Edición de agentes, skills y ajustes", "Todo en tu equipo, sin servidores externos propios"],
      ca: ["Historial de converses amb branques, eines i costos", "Sessions des del navegador amb control de permisos", "Edició d'agents, skills i ajustos", "Tot al teu equip, sense servidors externs propis"],
      en: ["Conversation history with branches, tools and costs", "Sessions from the browser with a permission gate", "Editing of agents, skills and settings", "Runs on your machine, with no servers of its own"],
    },
    stack: ["TypeScript", "Node.js", "Fastify", "Next.js", "SQLite", "WebSocket"],
    shots: [],
  },
  {
    slug: "obraflow",
    name: "ObraFlow",
    featured: false,
    status: inDevelopment,
    tagline: {
      es: "Gestión para empresas de reformas y pequeñas constructoras.",
      ca: "Gestió per a empreses de reformes i petites constructores.",
      en: "Management software for renovation firms and small builders.",
    },
    problem: {
      es: "Presupuestos, obras, proveedores y gastos suelen vivir en hojas sueltas. ObraFlow es un nombre provisional.",
      ca: "Pressupostos, obres, proveïdors i despeses solen viure en fulls solts. ObraFlow és un nom provisional.",
      en: "Quotes, jobs, suppliers and expenses usually live in scattered sheets. ObraFlow is a working name.",
    },
    features: {
      es: ["Presupuestos y seguimiento comercial automático", "CRM y gestión de obras", "Inventario, proveedores y gastos", "Informes, preparado para varias empresas"],
      ca: ["Pressupostos i seguiment comercial automàtic", "CRM i gestió d'obres", "Inventari, proveïdors i despeses", "Informes, preparat per a diverses empreses"],
      en: ["Quotes and automatic sales follow-up", "CRM and job management", "Inventory, suppliers and expenses", "Reports, ready for multiple companies"],
    },
    stack: ["TypeScript", "Next.js", "Prisma", "SQLite", "Tailwind CSS"],
    shots: [],
  },
  {
    slug: "kairo",
    name: "Kairo",
    featured: false,
    status: inDevelopment,
    tagline: {
      es: "Gestión de tareas para equipos, en formato SaaS.",
      ca: "Gestió de tasques per a equips, en format SaaS.",
      en: "Task management for teams, as a SaaS.",
    },
    problem: {
      es: "Un equipo necesita saber quién hace qué sin convertir eso en otro trabajo.",
      ca: "Un equip necessita saber qui fa què sense convertir-ho en una altra feina.",
      en: "A team needs to know who is doing what without turning that into another job.",
    },
    features: {
      es: ["Tareas compartidas por equipo", "Base de datos relacional con migraciones", "Pagos por suscripción con Stripe en preparación", "Pruebas de extremo a extremo"],
      ca: ["Tasques compartides per equip", "Base de dades relacional amb migracions", "Pagaments per subscripció amb Stripe en preparació", "Proves d'extrem a extrem"],
      en: ["Tasks shared across a team", "Relational database with migrations", "Stripe subscriptions being prepared", "End-to-end tests"],
    },
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Drizzle", "Stripe", "Playwright"],
    shots: [],
  },
  {
    slug: "acreditapro",
    name: "AcreditaPro",
    featured: false,
    status: inDevelopment,
    tagline: {
      es: "Preparación de documentación para acreditar competencias profesionales.",
      ca: "Preparació de documentació per acreditar competències professionals.",
      en: "Paperwork preparation for professional skills accreditation in Spain.",
    },
    problem: {
      es: "Reunir pruebas de tu experiencia para una acreditación es confuso. Es una herramienta privada: no es oficial ni garantiza la acreditación.",
      ca: "Reunir proves de la teva experiència per a una acreditació és confús. És una eina privada: no és oficial ni garanteix l'acreditació.",
      en: "Gathering evidence of your experience is confusing. It is a private tool: not official, and it does not guarantee accreditation.",
    },
    features: {
      es: ["Guía paso a paso del expediente", "Organización de evidencias", "Primera cualificación: asistencia documental y de gestión (ADG310_3)", "Pensada con la protección de datos desde el diseño"],
      ca: ["Guia pas a pas de l'expedient", "Organització d'evidències", "Primera qualificació: assistència documental i de gestió (ADG310_3)", "Pensada amb la protecció de dades des del disseny"],
      en: ["Step-by-step file guidance", "Evidence organisation", "First qualification: documentary and administrative assistance (ADG310_3)", "Data protection considered from the design stage"],
    },
    stack: ["TypeScript", "Next.js", "React", "Stripe", "Tailwind CSS"],
    shots: [],
  },
  {
    slug: "duo",
    name: "Duo",
    featured: false,
    status: inDevelopment,
    tagline: {
      es: "Calendario, hábitos y objetivos para dos personas, sin cuentas.",
      ca: "Calendari, hàbits i objectius per a dues persones, sense comptes.",
      en: "Calendar, habits and goals for two people, no accounts.",
    },
    problem: {
      es: "Cumplir es más fácil acompañado, pero casi todas las apps están pensadas para una sola persona o para equipos.",
      ca: "Complir és més fàcil acompanyat, però gairebé totes les apps estan pensades per a una sola persona o per a equips.",
      en: "Follow-through is easier with company, yet most apps target one person or a whole team.",
    },
    features: {
      es: ["Calendario mensual y semanal compartido", "Cumplimiento por persona", "Tendencias, mapa de calor y rachas", "Versión web, de escritorio y móvil en preparación"],
      ca: ["Calendari mensual i setmanal compartit", "Compliment per persona", "Tendències, mapa de calor i ratxes", "Versió web, d'escriptori i mòbil en preparació"],
      en: ["Shared monthly and weekly calendar", "Per-person completion", "Trends, heat map and streaks", "Web, desktop and mobile versions in the works"],
    },
    stack: ["TypeScript", "React", "Zustand", "Tauri", "Capacitor"],
    shots: [],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** Tool list for the background section, derived from the projects so it cannot drift from them. */
export function toolIndex(list: Project[] = projects) {
  const groups: Record<string, string[]> = {
    "Frontend": ["TypeScript", "React", "Next.js", "React Native", "Three.js", "Tailwind CSS", "Vite", "Zustand"],
    "Backend": ["Node.js", "NestJS", "Fastify", "C#", "PostgreSQL", "SQLite", "Redis", "Prisma", "Drizzle", "Supabase"],
    "Apps & tooling": [".NET MAUI", "Electron", "Tauri", "Capacitor", "Playwright", "Stripe", "NBitcoin", "Nethereum", "WebSocket"],
  };
  return Object.entries(groups).map(([group, tools]) => ({
    group,
    tools: tools
      .map((name) => ({ name, usedIn: list.filter((project) => project.stack.includes(name)).map((project) => project.name) }))
      .filter((tool) => tool.usedIn.length > 0),
  }));
}

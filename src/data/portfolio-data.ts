export interface Project {
  id: number
  title: string
  problem: string
  description: string
  tags: string[]
  status?: string
  scope?: "otros"
  github?: string
  demo?: string
  note?: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface Education {
  title: string
  institution: string
  period: string
  detail?: string
}

export interface PublicRepo {
  name: string
  description: string
  language: string
  url: string
}

export const personalInfo = {
  name: "Ulises Lazarte",
  role: "Coordinador de Operaciones Técnicas · Desarrollo de sistemas internos y automatización",
  tagline: "Redes · Next.js · TypeScript · Python · Técnico electromecánico",
  bio: "Coordino el trabajo de cuadrillas de técnicos de redes en campo y escribo los sistemas con los que se gestiona. El que usa el equipo todos los días lo construí y lo mantengo yo: cronogramas, evidencias, facturación semanal, actas y tableros, sobre Next.js, TypeScript, PostgreSQL y Python.",
  email: "ulises@thnet.com.ar",
  github: "https://github.com/GriffithFan",
  linkedin: "https://www.linkedin.com/in/ulises-lazarte-82a9412ab/",
}

export const about: string[] = [
  "Coordino el trabajo de cuadrillas de técnicos de redes en THNET y escribo los sistemas con los que ese trabajo se gestiona.",
  "Entré en julio de 2024 a la mesa de ayuda, atendiendo instaladores y técnicos de mantenimiento en campo. Dos años ahí alcanzan para aprender dónde se rompen los procesos: cronogramas que no llegan, evidencias que se pierden, trabajo terminado que nadie puede facturar porque no quedó registrado en ningún lado.",
  "Desde julio de 2026 coordino las salidas y los cronogramas de los proyectos de conectividad en escuelas, reparto el trabajo por territorio y sigo el cumplimiento semana a semana. También llevo la habilitación documental de las cuadrillas ante los portales de los clientes, que es lo que define si una obra arranca el lunes.",
  "En paralelo desarrollé el sistema de gestión que hoy usa el equipo todos los días: reparto de trabajo, estados, evidencias, cronogramas, reportes semanales de facturación, actas en Word y tableros por técnico. Next.js, TypeScript, PostgreSQL y Python, sobre un VPS que administro yo, despliegue y respaldos incluidos. La empresa después lo vendió a un cliente del sector.",
  "El resto de lo que hago es automatizar lo repetitivo. Scrapers, integraciones con el CRM, generadores de documentos, un par de aplicaciones móviles y bastantes scripts.",
  "Antes de entrar a THNET pasé seis meses armando computadoras a medida, reparándolas y vendiendo componentes en mostrador.",
  "Y antes de programar estudié electromecánica. Puedo leer un plano, diseñar una pieza, mandarla a imprimir en 3D y después escribir el software que la administra.",
  "Ahora estoy aprendiendo Odoo, para llevar la gestión comercial al mismo lugar al que llevé la operativa.",
]

export const skillGroups: SkillGroup[] = [
  {
    title: "Gestión de operaciones",
    items: [
      "Coordinación de cuadrillas en campo",
      "Planificación de salidas y cronogramas",
      "Administración y carga de datos de proyectos",
      "Soporte a instaladores y técnicos",
    ],
  },
  {
    title: "Automatización de procesos",
    items: [
      "Python",
      "Scraping (Selenium)",
      "Integración con CRM",
      "Generación automática de documentos",
      "SNMP",
      "Scripts CLI",
    ],
  },
  {
    title: "Desarrollo de sistemas",
    items: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "PWA", "Capacitor (Android)"],
  },
  {
    title: "Calidad y pruebas",
    items: [
      "Vitest",
      "Playwright",
      "Pruebas de integraci\u00f3n contra base real",
      "Integraci\u00f3n continua (GitHub Actions)",
      "Pull requests y revisi\u00f3n",
      "Versionado sem\u00e1ntico",
    ],
  },
  {
    title: "Gesti\u00f3n documental y habilitaciones",
    items: [
      "Portales de habilitaci\u00f3n de contratistas",
      "Normativa de higiene y seguridad (SRT 37/2010)",
      "Control de vencimientos y renovaciones",
      "Coordinaci\u00f3n con subcontratistas y auditores",
    ],
  },
  {
    title: "Infraestructura",
    items: ["VPS Linux", "nginx", "Docker", "GitHub Actions", "Respaldos y monitoreo", "Git"],
  },
  {
    title: "Base técnica",
    items: ["Técnico electromecánico", "Lectura de planos", "Diseño e impresión 3D", "Armado y reparación de PC"],
  },
]

export const education: Education[] = [
  {
    title: "Técnico en Programación",
    institution: "Universidad Tecnológica Nacional (UTN)",
    period: "2023 — 2025",
    detail: "Título obtenido.",
  },
  {
    title: "Desarrollo Full Stack y Python",
    institution: "Mastermind — Nate Gentile",
    period: "2022 — 2024",
    detail: "Formación complementaria.",
  },
  {
    title: "Técnico Electromecánico",
    institution: "Escuela técnica",
    period: "2018",
    detail: "Orientación en Automatización.",
  },
]

export const projects: Project[] = [
  {
    id: 1,
    title: "Sistema de gestión de operaciones de campo",
    status: "En producción, usado a diario por el equipo",
    problem: "Cronogramas que no llegan, evidencias que se pierden y trabajo hecho que no se puede facturar porque no quedó registrado.",
    description: "Sistema web para operaciones de campo en proyectos de conectividad escolar: reparto de trabajo por cuadrilla y seguimiento de estados sobre miles de sitios, evidencias, cronogramas y actas automáticas en Word, reportes semanales de facturación y tableros de rendimiento por técnico. Integración con el CRM del cliente, roles y permisos, auditoría de cambios, notificaciones push y PWA. Desarrollado dentro de THNET, que después lo comercializó a un cliente del sector.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Python", "Leaflet", "Docker", "nginx"],
    github: "https://github.com/GriffithFan/carrot-caso-de-estudio",
    note: "El código es privado. Publiqué aparte un caso de estudio con las nueve decisiones de arquitectura y lo que costó cada una. Demostración a pedido.",
  },
  {
    id: 7,
    title: "Control de flota e infracciones de tránsito",
    status: "Versión 0.1.0, diciembre de 2026 · proyecto interno, en pruebas",
    problem: "Los autos de la empresa rotan entre técnicos y las multas llegan semanas después, cuando el auto ya cambió de manos. El dato vivía en una planilla que se pisaba a sí misma, sin historial. Atribuir mal una multa significa reclamarle dinero a la persona equivocada.",
    description: "Guarda el historial de cada entrega, transferencia y devolución, busca quién tenía el auto a la hora exacta de la infracción y propone un responsable para que una persona lo confirme. Muestra qué autos están libres, en uso o en taller, lleva el saldo por técnico y genera un reporte diario. Se usa desde la computadora o el celular. Nada se borra: las correcciones se anulan con motivo y quedan auditadas en la misma transacción.",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Vitest", "Docker", "GitHub Actions"],
    note: "94 pruebas automáticas, 51 unitarias y 43 de integración contra una base PostgreSQL real, con lint, tipos, pruebas y compilación en cada pull request. Las de navegador están escritas pero todavía sin integrar. Una restricción de la propia base impide que un auto tenga dos asignaciones superpuestas, así que la integridad no queda sólo en manos de la aplicación. Las consultas a los portales oficiales son asistidas y no automáticas, porque tienen CAPTCHA, y un error nunca se guarda como «sin multas». Repositorio privado, demostración con datos ficticios a pedido.",
  },
  {
    id: 2,
    title: "Plataforma de operaciones en campo white-label",
    problem: "Un contratista con técnicos repartidos por el territorio necesita saber cada día quién hace qué, si el trabajo pasa la inspección y qué se puede facturar, y eso suele vivir en planillas sueltas y grupos de chat.",
    description: "Plataforma para contratistas que instalan y mantienen infraestructura de red: reparte el trabajo entre cuadrillas, sigue el estado de cada sitio, guarda la evidencia de lo hecho y liquida lo facturable. Incluye stock por número de serie, calendario, mapa de cuadrillas, métricas y mesa de ayuda interna. Pensada para revenderse bajo la marca del comprador: nombre, logos y colores salen de un único archivo de configuración, y los módulos opcionales se activan por variable de entorno. 176 pruebas automáticas y cuatro guiones de Playwright que recorren el flujo diario, la importación y el control de acceso contra la aplicación levantada, y reportan pantallas en blanco, errores de consola y pedidos fallidos.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "JWT", "Leaflet", "Recharts", "Docker", "nginx"],
  },
  {
    id: 8,
    title: "Habilitación documental de contratistas en obra",
    status: "En curso",
    problem: "Un contratista no puede mandar gente a una obra si su documentación no está aprobada en el portal del cliente. Una matrícula mal cargada o un estudio médico vencido alcanzan para que se le corte el ingreso a toda la cuadrilla, y casi siempre se descubre el mismo día, en la puerta.",
    description: "Llevo los requisitos documentales de la empresa y de cada trabajador en los portales de habilitación de dos clientes, una obra de infraestructura y una planta industrial. Pólizas, cargas sociales, declaraciones juradas de personal y vehículos, matrículas de higiene y seguridad, capacitaciones y exámenes médicos. Diagnostico los rechazos del portal y los corrijo, manejo la correspondencia con el organismo auditor y le pido al subcontratista la documentación de su gente. Controlo los vencimientos para renovar antes de que frenen un ingreso, y mantengo un respaldo propio fuera del portal, ordenado por empresa, persona y requisito.",
    tags: ["Portales de habilitación", "Higiene y seguridad", "Res. SRT 37/2010", "Coordinación multi-parte", "Control de vencimientos"],
    note: "Sin nombres de clientes, de obras ni de personas: es documentación laboral de terceros.",
  },
  {
    id: 3,
    scope: "otros",
    title: "Suite de automatización de infraestructura de red",
    problem: "El inventario de equipos, los relevamientos y los reportes de la red se mantenían a mano.",
    description: "Herramientas de línea de comandos en Python para análisis WAN, gestión de dispositivos e inventario de equipos. Se integran con el CRM para cargar inventario y relevamientos, consultan SNMP y arman los reportes que antes se hacían a mano.",
    tags: ["Python", "APIs REST", "SNMP", "Selenium"],
  },
  {
    id: 4,
    scope: "otros",
    title: "Generador automático de actas",
    problem: "Las actas de cada trabajo se completaban a mano, una por una.",
    description: "Genera las actas en Word a partir de los datos de cada caso. Procesa listas de forma secuencial, permite retomar una corrida interrumpida y deja un resumen por caso. Funciona integrado al sistema de gestión y también como ejecutable autónomo para Windows, con interfaz propia.",
    tags: ["Python", "Selenium", "python-docx", "tkinter", "PyInstaller"],
  },
  {
    id: 5,
    scope: "otros",
    title: "App móvil de evidencias en campo",
    problem: "Ordenar y renombrar a mano las fotos de cada trabajo según el formulario que las pide.",
    description: "App Android para que el técnico cargue las evidencias desde el sitio. Genera un ZIP con las fotos y los PDF nombrados según cada apartado del formulario, listo para entregar.",
    tags: ["TypeScript", "Capacitor", "Android"],
  },
  {
    id: 6,
    scope: "otros",
    title: "Tienda online de indumentaria",
    status: "En producción",
    problem: "Vender indumentaria online sin depender de una plataforma de terceros, con el stock y los pedidos en un panel propio.",
    description: "E-commerce de ropa de estilo alternativo japonés: catálogo, carrito, autenticación de usuarios y pasarela de pagos, con panel administrativo para inventario, productos y órdenes. Diseño mobile-first.",
    tags: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Vercel"],
    github: "https://github.com/GriffithFan/tienda_de_ropa_online",
    demo: "https://tienda-de-ropa-online.vercel.app",
  },
  {
    id: 9,
    scope: "otros",
    title: "Sitio de catálogo para MikkaHard",
    problem: "El comercio no tenía dónde mostrar el catálogo fuera del mostrador.",
    description: "Sitio de ventas sobre WordPress, resuelto con código propio en vez de un constructor visual. Carrusel de productos destacados en la portada, buscador y listado de productos con su ficha.",
    tags: ["WordPress", "PHP", "JavaScript", "CSS"],
  },
]

// Elegidos a mano: el código de los sistemas internos es privado.
export const publicRepos: PublicRepo[] = [
  {
    name: "carrot-caso-de-estudio",
    description: "El problema, las nueve decisiones de arquitectura y lo que costó cada una",
    language: "Caso de estudio",
    url: "https://github.com/GriffithFan/carrot-caso-de-estudio",
  },
  {
    name: "tienda_de_ropa_online",
    description: "Tienda online de indumentaria, en producción",
    language: "TypeScript",
    url: "https://github.com/GriffithFan/tienda_de_ropa_online",
  },
  {
    name: "estadisticas_lol",
    description: "Estadísticas de jugadores y partidas sobre la API de Riot Games",
    language: "Python · Vue",
    url: "https://github.com/GriffithFan/estadisticas_lol",
  },
  {
    name: "vue-crypto-dashboard",
    description: "Panel de precios de criptomonedas",
    language: "Vue",
    url: "https://github.com/GriffithFan/vue-crypto-dashboard",
  },
  {
    name: "Crystal-Factory",
    description: "Juego idle para Android, en desarrollo",
    language: "C#",
    url: "https://github.com/GriffithFan/Crystal-Factory",
  },
  {
    name: "Portfolio",
    description: "Este sitio",
    language: "TypeScript",
    url: "https://github.com/GriffithFan/Portfolio",
  },
]

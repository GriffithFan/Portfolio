export interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  github?: string
  demo?: string
  demoNote?: string
}

export interface Skill {
  name: string
  icon: string
  category: 'frontend' | 'backend' | 'tools' | 'ai'
  description?: string
}

export const personalInfo = {
  name: "Ulises Lazarte",
  role: "Full Stack Developer · AI Integration",
  bio: "Desarrollador Full Stack con 1 año de experiencia activa, enfocado en arquitecturas modernas y soluciones impulsadas por IA. Experiencia construyendo aplicaciones web, e-commerce y sistemas corporativos con React, Node.js, Python y WordPress. Especializado en automatización, CLI tools y optimización de workflows de desarrollo.",
  email: "uisesl380@gmail.com",
  github: "https://github.com/GriffithFan",
  linkedin: "https://linkedin.com/in/ulises-lazarte",
}

export const skills: Skill[] = [
  // Frontend
  { name: "React", icon: "SiReact", category: "frontend", description: "Componentes, hooks, context API" },
  { name: "TypeScript", icon: "SiTypescript", category: "frontend", description: "Tipado estático, interfaces, generics" },
  { name: "JavaScript", icon: "SiJavascript", category: "frontend", description: "ES6+, async/await, DOM" },
  { name: "HTML5", icon: "SiHtml5", category: "frontend", description: "Semántica, accesibilidad, SEO" },
  { name: "CSS3", icon: "SiCss3", category: "frontend", description: "Flexbox, Grid, animaciones" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", category: "frontend", description: "Utility-first, responsive design" },
  
  // Backend
  { name: "Node.js", icon: "SiNodedotjs", category: "backend", description: "APIs REST, Express, streams" },
  { name: "Express", icon: "SiExpress", category: "backend", description: "Middleware, routing, auth" },
  { name: "Python", icon: "SiPython", category: "backend", description: "Scripts, automatización, data" },
  { name: "PostgreSQL", icon: "SiPostgresql", category: "backend", description: "SQL, relaciones, índices" },
  { name: "Prisma", icon: "SiPrisma", category: "backend", description: "ORM, migraciones, type-safe" },
  { name: "Pandas", icon: "SiPandas", category: "backend", description: "DataFrames, ETL, análisis" },
  
  // Tools & DevOps
  { name: "Git", icon: "SiGit", category: "tools", description: "Control de versiones, branching" },
  { name: "GitHub", icon: "SiGithub", category: "tools", description: "CI/CD, PRs, colaboración" },
  { name: "VS Code", icon: "SiVisualstudiocode", category: "tools", description: "Extensions, debugging, tasks" },
  { name: "Docker", icon: "SiDocker", category: "tools", description: "Contenedores, compose, images" },
  { name: "Vercel", icon: "SiVercel", category: "tools", description: "Deploy, edge functions, analytics" },
  { name: "WordPress", icon: "SiWordpress", category: "tools", description: "Temas, plugins, e-commerce, CMS" },
  
  // AI & Automation
  { name: "OpenAI", icon: "SiOpenai", category: "ai", description: "GPT API, prompts, embeddings" },
  { name: "Terminal", icon: "FiTerminal", category: "ai", description: "Bash, PowerShell, scripts CLI" },
  { name: "Automatización", icon: "FiZap", category: "ai", description: "Workflows, cron, pipelines" },
  { name: "Web Scraping", icon: "FiCode", category: "ai", description: "Puppeteer, BeautifulSoup, Cheerio" },
]

export const projects: Project[] = [
  {
    id: 1,
    title: "Tienda de Ropa Online · E-commerce",
    description: "Plataforma e-commerce completa con TypeScript. Sistema de gestión de inventario, carrito de compras, procesamiento de pagos y panel administrativo. Desplegada en Vercel con CI/CD automatizado.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    tags: ["TypeScript", "React", "Next.js", "Vercel", "E-commerce"],
    github: "https://github.com/GriffithFan/tienda_de_ropa_online",
    demo: "https://tienda-de-ropa-online.vercel.app"
  },
  {
    id: 2,
    title: "Portal el fabricante · Sistema de Gestión",
    description: "Sistema integral de gestión empresarial con arquitectura frontend/backend. Proyecto vendido y desplegado en VPS. Manejo de dispositivos, autenticación segura, PWA con caché optimizado y dashboards interactivos en producción.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["JavaScript", "Node.js", "React", "PWA", "Express"],
    github: "https://github.com/GriffithFan/portal_el fabricante_final",
    demo: "https://portalel fabricante.info"
  },
  {
    id: 3,
    title: "LoL Statistics · Analytics Platform",
    description: "Aplicación web para análisis de estadísticas de League of Legends. Integración con API oficial de Riot Games, procesamiento de datos en Python, visualizaciones interactivas y perfiles de jugadores detallados.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    tags: ["Python", "JavaScript", "API", "Data Analysis", "Gaming"],
    github: "https://github.com/GriffithFan/estadisticas_lol"
  },
  {
    id: 4,
    title: "el fabricante Automation Suite · Network Tools",
    description: "Suite completa de scripts Python para automatización de redes el fabricante de los equipos. Gestión de dispositivos, análisis de velocidad WAN, recolección de relevamientos, consultas SNMP, web scraping de dashboards y reportes automatizados en Excel. Herramientas CLI portables.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    tags: ["Python", "Automation", "Network", "CLI", "Excel", "SNMP"],
    github: "https://github.com/GriffithFan"
  },
  {
    id: 5,
    title: "Carrot · Portal de Monitoreo el fabricante",
    description: "Aplicación web corporativa full stack para THNET. Centraliza monitoreo de redes el fabricante de los equipos, gestión de predios, sistema de tareas tipo ClickUp, chat interno, stock y facturación en un único panel privado. Roles diferenciados, JWT con cookies HTTP-only, integración API el fabricante y demo aislada con base de datos ficticia.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "el fabricante API", "JWT", "VPS"],
    demo: "https://carrot.thnet.com.ar/demo-app/login",
    demoNote: "Login: admin.demo@carrot.local · Demo.Carrot.2026!",
  },
]

export const experience = {
  years: "3 años",
  activeMonths: "1 año",
  projects: "4+",
  technologies: "16+"
}

import Section from '../components/Section'

interface ExperienceItem {
  id: number
  role: string
  company?: string
  period: string
  summary: string
  highlights: string[]
  technologies: string[]
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Coordinación de Operaciones Técnicas · Desarrollo",
    company: "THNET",
    period: "Jul 2026 — Actualidad",
    summary: "Coordino el trabajo de cuadrillas de técnicos de redes en campo y desarrollo los sistemas internos con los que se gestiona.",
    highlights: [
      "Planificación de salidas y carga de cronogramas para proyectos de conectividad en escuelas de todo el país.",
      "Reparto del trabajo entre cuadrillas por cercanía geográfica y capacidad, y seguimiento de lo facturable.",
      "Habilitación documental de las cuadrillas ante los portales de los clientes: pólizas, declaraciones juradas de personal y vehículos, matrículas de higiene y seguridad, capacitaciones y exámenes médicos. Diagnóstico de rechazos, correspondencia formal con el organismo auditor y control de vencimientos para que no se corte el ingreso a obra.",
      "Administración y carga de datos para un proyecto de infraestructura de transporte.",
      "Sigo desarrollando y manteniendo los sistemas internos, y atiendo consultas puntuales de los técnicos en campo.",
    ],
    technologies: ["Gestión de operaciones", "Habilitación documental", "Planificación", "Next.js", "TypeScript", "PostgreSQL"]
  },
  {
    id: 2,
    role: "Mesa de ayuda · Desarrollo de sistemas internos",
    company: "THNET",
    period: "Jul 2024 — Jul 2026",
    summary: "Soporte a instaladores y técnicos de mantenimiento de redes en campo, y en paralelo el desarrollo de los sistemas con los que ese trabajo se gestiona.",
    highlights: [
      "Soporte diario a instaladores y técnicos en campo, que es donde se ven los problemas antes que en ningún tablero: el cronograma que no llegó, la evidencia que se perdió, el trabajo hecho que no se puede facturar porque no quedó registrado.",
      "Construí desde cero el sistema de gestión de operaciones que el equipo usa a diario: estados, evidencias, cronogramas, reportes semanales de facturación, generación automática de actas y tableros de rendimiento. Next.js, TypeScript, PostgreSQL y Python, desplegado en VPS propio. La empresa terminó comercializándolo a un cliente del sector.",
      "Integraciones con el CRM del cliente y automatización de la carga y transformación de datos.",
      "Scripts y herramientas de línea de comandos para relevamientos, inventario y reportes que antes se hacían a mano.",
    ],
    technologies: ["Mesa de ayuda", "Next.js", "TypeScript", "PostgreSQL", "Prisma", "Python", "Selenium"]
  },
  {
    id: 3,
    role: "Armado, reparación y venta de equipos",
    company: "MikkaHard",
    period: "Ene 2024 — Jun 2024",
    summary: "Venta de componentes y de computadoras armadas a medida, con el servicio técnico de reparación y mantenimiento.",
    highlights: [
      "Armado de equipos a medida: elección de componentes compatibles según el uso y el presupuesto de cada cliente, montaje y puesta a punto.",
      "Diagnóstico y reparación de fallas de hardware, recambio de piezas, limpieza y mantenimiento preventivo.",
      "Instalación de sistema operativo, controladores y software antes de la entrega, y asesoramiento sobre qué equipo convenía para cada uso.",
      "Desarrollo del sitio del comercio en WordPress, con código propio: carrusel de productos destacados en la portada, buscador y listado de productos.",
    ],
    technologies: ["Hardware de PC", "Diagnóstico de fallas", "Armado a medida", "WordPress", "Atención al cliente"]
  }
]

const Experience = () => {
  return (
    <Section id="experience" title="Experiencia">
      <div className="border-t border-line">
        {experiences.map((exp) => (
          <article key={exp.id} className="py-10 md:py-14 grid md:grid-cols-12 gap-y-5 md:gap-x-12">
            <div className="md:col-span-4">
              <p className="font-mono text-sm text-faint mb-3">{exp.period}</p>
              {exp.company && <p className="text-lg font-medium">{exp.company}</p>}
            </div>

            <div className="md:col-span-8">
              <h3 className="font-serif text-2xl md:text-3xl leading-tight tracking-tight mb-4">
                {exp.role}
              </h3>
              <p className="text-lg leading-relaxed mb-6">{exp.summary}</p>

              <ul className="border-t border-line mb-6">
                {exp.highlights.map((item) => (
                  <li key={item} className="py-3 border-b border-line text-muted leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="font-mono text-sm text-muted">{exp.technologies.join(' · ')}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Experience

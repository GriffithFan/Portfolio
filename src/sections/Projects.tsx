import { projects } from '../data/portfolio-data'
import type { Project } from '../data/portfolio-data'
import Section from '../components/Section'

const principales = projects.filter((p) => p.scope !== 'otros')
const otros = projects.filter((p) => p.scope === 'otros')

// Ficha extendida: los proyectos en los que hay algo que contar
const Ficha = ({ project, index }: { project: Project; index: number }) => (
  <li className="border-b border-line py-10 md:py-14 grid md:grid-cols-12 gap-y-5 md:gap-x-12">
    <div className="md:col-span-4 md:sticky md:top-24 md:self-start">
      <div className="flex items-center gap-4 md:block">
        <span className="font-mono text-sm text-faint">{String(index + 1).padStart(2, '0')}</span>
        {project.status && (
          <span className="flex items-center gap-2 font-mono text-xs text-muted md:mt-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            {project.status}
          </span>
        )}
      </div>
      <h3 className="font-serif text-2xl md:text-3xl leading-tight tracking-tight mt-4">
        {project.title}
      </h3>
    </div>

    <dl className="md:col-span-8 space-y-6">
      <div>
        <dt className="label mb-2">Problema</dt>
        <dd className="md:text-lg leading-relaxed">{project.problem}</dd>
      </div>
      <div>
        <dt className="label mb-2">Qué hace</dt>
        <dd className="text-muted leading-relaxed">{project.description}</dd>
      </div>
      <div>
        <dt className="label mb-2">Stack</dt>
        <dd className="font-mono text-sm leading-relaxed">{project.tags.join(' · ')}</dd>
      </div>

      {(project.demo || project.github || project.note) && (
        <div className="space-y-3 pt-1">
          {(project.demo || project.github) && (
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link">
                  Ver en producción ↗
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="link">
                  Código ↗
                </a>
              )}
            </div>
          )}
          {project.note && (
            <p className="text-sm text-muted leading-relaxed max-w-2xl border-l border-line pl-4">
              {project.note}
            </p>
          )}
        </div>
      )}
    </dl>
  </li>
)

// Fila compacta: lo chico va enumerado, sin ocupar el espacio de lo grande
const Fila = ({ project }: { project: Project }) => (
  <li className="border-b border-line py-6 grid md:grid-cols-12 gap-y-2 md:gap-x-12">
    <div className="md:col-span-4">
      <h3 className="leading-snug font-medium">{project.title}</h3>
      <p className="font-mono text-xs text-faint mt-1.5">{project.tags.join(' · ')}</p>
    </div>
    <div className="md:col-span-8">
      <p className="text-muted leading-relaxed">{project.description}</p>
      {(project.demo || project.github) && (
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm mt-3">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link">
              Ver en producción ↗
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="link">
              Código ↗
            </a>
          )}
        </div>
      )}
    </div>
  </li>
)

const Projects = () => {
  return (
    <Section id="projects" title="Proyectos" aside={`${projects.length} en total`}>
      <ol className="border-t border-line">
        {principales.map((project, index) => (
          <Ficha key={project.id} project={project} index={index} />
        ))}
      </ol>

      {otros.length > 0 && (
        <>
          <h3 className="label mt-14 md:mt-20 mb-6">Otros trabajos</h3>
          <ol className="border-t border-line">
            {otros.map((project) => (
              <Fila key={project.id} project={project} />
            ))}
          </ol>
        </>
      )}
    </Section>
  )
}

export default Projects

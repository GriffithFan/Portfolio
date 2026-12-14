import Section from '../components/Section'
import { education } from '../data/portfolio-data'

const Education = () => {
  return (
    <Section id="education" title="Formación">
      <div className="border-t border-line">
        {education.map((item) => (
          <article
            key={`${item.institution}-${item.period}`}
            className="py-7 md:py-9 border-b border-line grid md:grid-cols-12 gap-y-2 md:gap-x-12"
          >
            <div className="md:col-span-4">
              <p className="font-mono text-sm text-faint">{item.period}</p>
            </div>

            <div className="md:col-span-8">
              <h3 className="font-serif text-xl md:text-2xl leading-tight tracking-tight mb-1">
                {item.title}
              </h3>
              <p className="text-muted leading-relaxed">{item.institution}</p>
              {item.detail && (
                <p className="font-mono text-sm text-faint mt-2">{item.detail}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Education

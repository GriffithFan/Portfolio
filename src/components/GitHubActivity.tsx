import { personalInfo, publicRepos } from '../data/portfolio-data'

export default function GitHubActivity() {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="label">Código público</h3>
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="label hover:text-ink transition-colors">
          github.com/GriffithFan ↗
        </a>
      </div>

      <ul className="border-t border-line">
        {publicRepos.map((repo) => (
          <li key={repo.name} className="border-b border-line">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid sm:grid-cols-[minmax(0,13rem)_1fr_auto] items-baseline gap-x-5 gap-y-1 py-3"
            >
              <span className="font-mono text-sm group-hover:text-accent transition-colors">{repo.name}</span>
              <span className="text-sm text-muted min-w-0">{repo.description}</span>
              <span className="label sm:text-right">{repo.language}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="label mt-3">El código de los sistemas internos es privado.</p>
    </div>
  )
}

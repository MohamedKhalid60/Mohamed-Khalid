import { useState } from 'react'

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="project-card reveal" style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
      <div className="project-media">
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.title} loading="lazy" />
        ) : (
          <span className="project-initials">
            {project.title.split(' ').map((w) => w[0]).slice(0, 2).join('')}
          </span>
        )}
        {project.featured && <span className="badge">Featured</span>}
      </div>

      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>

        <p className={`project-desc ${expanded ? 'expanded' : ''}`}>
          {project.description}
        </p>
        <button
          type="button"
          className="see-more"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'See less' : 'See more'}
        </button>

        <div className="tags">
          {(project.tech || []).map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="project-links">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live site ↗</a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
        </div>
      </div>
    </article>
  )
}
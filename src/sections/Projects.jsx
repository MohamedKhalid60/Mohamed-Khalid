import { useEffect, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { loadProjects } from '../services/projectsService.js'
import { fallbackProjects } from '../data/projects.js'

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects)
  const [source, setSource] = useState('local')

  useEffect(() => {
    let cancelled = false
    loadProjects().then(({ projects: loaded, source: loadedFrom }) => {
      if (cancelled) return
      setProjects(loaded)
      setSource(loadedFrom)
    })
    return () => { cancelled = true }
  }, [])

  // بنكرر المشاريع مرتين عشان الحركة تبقى لا نهائية من غير ما تقطع
  const loopProjects = [...projects, ...projects]

  return (
    <section id="projects" className="section">
      <SectionTitle eyebrow="Selected work" title="My projects" />
      <p className="section-note reveal">
        {source === 'firebase'
          ? 'Loaded live from Firebase Firestore.'
          : 'Showing local projects — connect Firebase to manage them from Firestore.'}
      </p>

      <div className="projects-marquee">
        <div className="projects-track">
          {loopProjects.map((project, i) => (
            <ProjectCard key={`${project.id}-${i}`} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
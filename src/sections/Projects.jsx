import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { loadProjects } from '../services/projectsService.js'
import { fallbackProjects } from '../data/projects.js'

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects)
  const [active, setActive] = useState(0)

  const scrollRef = useRef(null)
  const trackRef = useRef(null)
  const virtualRef = useRef(0)
  const pausedRef = useRef(false)
  const resumeTimerRef = useRef(null)
  const normalizeTimerRef = useRef(null)

  const loopProjects = [...projects, ...projects, ...projects]

  useEffect(() => {
    let cancelled = false

    loadProjects().then(({ projects: loaded }) => {
      if (!cancelled) setProjects(loaded)
    })

    return () => { cancelled = true }
  }, [])

  const pauseTemporarily = () => {
    pausedRef.current = true
    clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false
    }, 4000)
  }

  const goTo = (index, behavior = 'smooth') => {
    const el = scrollRef.current
    const slide = trackRef.current?.children[index]
    if (!el || !slide) return

    virtualRef.current = index
    el.scrollTo({
      left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2,
      behavior,
    })
  }

  const move = (direction) => {
    pauseTemporarily()
    goTo(virtualRef.current + direction)
  }

  useLayoutEffect(() => {
    if (!projects.length) return
    virtualRef.current = projects.length
    setActive(0)
    requestAnimationFrame(() => goTo(projects.length, 'auto'))
  }, [projects.length])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = setInterval(() => {
      if (!pausedRef.current && projects.length > 1) {
        goTo(virtualRef.current + 1)
      }
    }, 3800)

    return () => clearInterval(timer)
  }, [projects.length])

  const normalizeLoop = () => {
    const el = scrollRef.current
    const slides = trackRef.current?.children
    const count = projects.length
    if (!el || !slides?.length || count < 2) return

    const setWidth = slides[count].offsetLeft - slides[0].offsetLeft

    if (virtualRef.current < count) {
      el.scrollLeft += setWidth
      virtualRef.current += count
    } else if (virtualRef.current >= count * 2) {
      el.scrollLeft -= setWidth
      virtualRef.current -= count
    }
  }

  const handleScroll = () => {
    const el = scrollRef.current
    const slides = trackRef.current?.children
    if (!el || !slides?.length || !projects.length) return

    const center = el.scrollLeft + el.clientWidth / 2
    let nearest = 0
    let distance = Infinity

    Array.from(slides).forEach((slide, index) => {
      const currentDistance = Math.abs(
        center - (slide.offsetLeft + slide.offsetWidth / 2)
      )

      if (currentDistance < distance) {
        distance = currentDistance
        nearest = index
      }
    })

    virtualRef.current = nearest
    setActive(nearest % projects.length)

    clearTimeout(normalizeTimerRef.current)
    normalizeTimerRef.current = setTimeout(normalizeLoop, 160)
  }

  return (
    <section id="projects" className="section">
      <SectionTitle eyebrow="Selected work" title="My projects" />

      <div className="projects-showcase">
        <button
          type="button"
          className="projects-arrow projects-arrow-left"
          aria-label="Previous project"
          onClick={() => move(-1)}
        >
          ←
        </button>

        <div
          ref={scrollRef}
          className="projects-marquee"
          onScroll={handleScroll}
          onMouseEnter={() => { pausedRef.current = true }}
          onMouseLeave={() => { pausedRef.current = false }}
          onTouchStart={pauseTemporarily}
        >
          <div ref={trackRef} className="projects-track">
            {loopProjects.map((project, index) => {
              const isActive = index % projects.length === active

              return (
                <div
                  key={`${project.id}-${index}`}
                  className={`project-slide ${isActive ? 'active' : ''}`}
                >
                  <ProjectCard
                    project={project}
                    index={index % projects.length}
                    active={isActive}
                  />
                </div>
              )
            })}
          </div>
        </div>

        <button
          type="button"
          className="projects-arrow projects-arrow-right"
          aria-label="Next project"
          onClick={() => move(1)}
        >
          →
        </button>

        <div className="projects-dots">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={index === active ? 'active' : ''}
              aria-label={`Go to ${project.title}`}
              onClick={() => {
                pauseTemporarily()
                goTo(projects.length + index)
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
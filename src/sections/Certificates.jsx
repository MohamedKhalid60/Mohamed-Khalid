import SectionTitle from '../components/SectionTitle.jsx'
import { certificates } from '../data/profile.js'

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <SectionTitle eyebrow="Education & training" title="Courses & Certificates" />
      <div className="certs-grid">
        {certificates.map((cert, i) => (
          <article
            key={cert.title}
            className="cert-card reveal"
            style={{ transitionDelay: `${(i % 3) * 90}ms` }}
          >
            <span className="cert-icon" aria-hidden="true">🎓</span>
            <p className="cert-year">{cert.year}</p>
            <h3>{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
            <p>{cert.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

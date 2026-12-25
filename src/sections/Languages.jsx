import SectionTitle from '../components/SectionTitle.jsx'
import { languages } from '../data/profile.js'

export default function Languages() {
  return (
    <section id="languages" className="section">
      <SectionTitle eyebrow="Communication" title="Languages" />
      <div className="languages reveal">
        {languages.map((lang) => (
          <div key={lang.name} className="language">
            <div className="language-head">
              <strong>{lang.name}</strong>
              <span>{lang.level}</span>
            </div>
            <div className="language-bar">
              <div className="language-fill" style={{ width: `${lang.percent}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

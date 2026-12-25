import SectionTitle from '../components/SectionTitle.jsx'
import { skills } from '../data/profile.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionTitle eyebrow="What I use" title="Skills" />
      <div className="skills reveal">
        {skills.map((skill) => <span key={skill}>{skill}</span>)}
      </div>
    </section>
  )
}

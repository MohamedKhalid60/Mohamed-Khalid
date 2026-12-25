import SectionTitle from '../components/SectionTitle.jsx'
import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="about" className="section">
      <SectionTitle eyebrow="Who I am" title="About me" />
      <p className="about-text reveal">{profile.about}</p>
    </section>
  )
}

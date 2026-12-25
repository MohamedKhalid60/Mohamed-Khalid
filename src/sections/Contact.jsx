import SectionTitle from '../components/SectionTitle.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionTitle eyebrow="Get in touch" title="Let's work together" />
      <p className="reveal">
        I am currently looking for a frontend opportunity where I can contribute and grow.
      </p>
      <div className="contact-links reveal">
        <a href={`mailto:${profile.email}`}>Gmail</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </section>
  )
}

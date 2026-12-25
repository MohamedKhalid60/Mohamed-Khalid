import { useState } from 'react'
import { profile } from '../data/profile.js'

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true)

  return (
    <section className="hero container-fluid">
      <div className="hero-text reveal visible">
        <p className="eyebrow">Hello, I am</p>
        <h1>{profile.name}</h1>
        <h2>{profile.title} — <span className="gradient">{profile.specialty}</span></h2>
        <p className="hero-desc">{profile.summary}</p>
        <div className="hero-actions">
          <a className="btn" href="#projects">View my projects</a>
          <a className="btn ghost" href="#contact">Contact me</a>
        </div>
        <p className="hero-meta">{profile.location} · {profile.availability}</p>
      </div>

      <div className="photo-wrap  filled ">
        {/* حط صورتك في public/profile.jpg وهتظهر هنا */}
        {photoOk ? (
          <img src={profile.photo} alt={profile.name} onError={() => setPhotoOk(false)} />
        ) : (
          <div className="photo-placeholder">MK</div>
        )}
      </div>
    </section>
  )
}

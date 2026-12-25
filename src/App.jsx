import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Certificates from './sections/Certificates.jsx'
import Languages from './sections/Languages.jsx'
import Contact from './sections/Contact.jsx'
import { useReveal } from './hooks/useReveal.js'
import CursorGlow from './components/CursorGlow.jsx'

export default function App() {
  const pageRef = useReveal()

  return (
    <div ref={pageRef}>
      <CursorGlow />
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certificates />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

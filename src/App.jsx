import { useState } from 'react'
import DreamField from './experience/DreamField'
import CursorLens from './experience/CursorLens'
import Intro from './experience/Intro'
import Nav from './experience/Nav'
import Hero from './experience/Hero'
import Marquee from './experience/Marquee'
import Work from './experience/Work'
import CaseOverlay from './experience/CaseOverlay'
import About from './experience/About'
import Contact from './experience/Contact'
import Footer from './experience/Footer'
import { useScrollVar, usePointerVar, usePrefersReducedMotion } from './experience/hooks'
import './experience/experience.css'

export default function App() {
  const [started, setStarted] = useState(false)
  const [openCase, setOpenCase] = useState(null)
  const reduced = usePrefersReducedMotion()

  useScrollVar()
  usePointerVar(reduced)

  return (
    <>
      <DreamField />
      <CursorLens />
      <Intro onDone={() => setStarted(true)} />
      <Nav />
      <main id="main">
        <Hero started={started} />
        <Marquee />
        <Work onOpen={setOpenCase} />
        <About />
        <Contact />
      </main>
      <Footer />
      <CaseOverlay cs={openCase} onClose={() => setOpenCase(null)} onOpen={setOpenCase} />
    </>
  )
}

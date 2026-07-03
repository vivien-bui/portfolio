import { useCallback, useState } from 'react'
import { flushSync } from 'react-dom'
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

/* Tag a work card's image + title so the View Transition can morph them
   into (or back from) the case study's hero + headline. */
function tagCard(id, on) {
  const chapter = document.getElementById(id)
  if (!chapter) return
  const card = chapter.querySelector('.frost-card')
  const title = chapter.querySelector('.chapter-meta h3')
  if (card) card.style.viewTransitionName = on ? 'case-hero' : ''
  if (title) title.style.viewTransitionName = on ? 'case-title' : ''
}

export default function App() {
  const [started, setStarted] = useState(false)
  const [openCase, setOpenCase] = useState(null)
  const reduced = usePrefersReducedMotion()

  useScrollVar()
  usePointerVar(reduced)

  /* Cinematic morph: the card you clicked becomes the case study, and melts
     back into place on close. Falls back to a plain state change wherever
     the View Transitions API is missing or motion is reduced. */
  const morphCase = useCallback(
    (next) => {
      const current = openCase
      if (next?.id === current?.id) return
      if (reduced || !document.startViewTransition) {
        setOpenCase(next)
        return
      }
      if (next && !current) tagCard(next.id, true) // opening from the grid
      const vt = document.startViewTransition(() => {
        flushSync(() => setOpenCase(next))
        /* hand the names over — only one element may carry them per snapshot */
        if (next) tagCard(next.id, false) // the overlay owns them now
        if (!next && current) tagCard(current.id, true) // melting back home
      })
      vt.finished.finally(() => {
        if (current) tagCard(current.id, false)
      })
    },
    [reduced, openCase]
  )

  return (
    <>
      <DreamField />
      <CursorLens />
      <Intro onDone={() => setStarted(true)} />
      <Nav />
      <main id="main">
        <Hero started={started} />
        <Marquee />
        <Work onOpen={morphCase} />
        <About />
        <Contact />
      </main>
      <Footer />
      <CaseOverlay cs={openCase} onClose={() => morphCase(null)} onOpen={morphCase} />
    </>
  )
}

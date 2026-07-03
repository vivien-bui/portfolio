import { useEffect, useRef, useState } from 'react'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

/* Floating glass pill. Hides when scrolling down, returns on the way up.
   The hairline under the links is the focus meter — page scroll progress. */
export default function Nav() {
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('')
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 140 && y > lastY.current)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    LINKS.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <nav className={`nav glass${hidden ? ' nav--hidden' : ''}`} aria-label="Main">
      <a className="nav-mark" href="#top" aria-label="Back to top">
        <span className="nav-mark-v">V</span><span className="nav-mark-b">B</span>
      </a>
      <div className="nav-links">
        {LINKS.map(({ href, label }) => (
          <a key={href} href={href} className={active === href ? 'on' : ''}>
            {label}
          </a>
        ))}
      </div>
      <div className="nav-meter" aria-hidden="true"><span /></div>
    </nav>
  )
}

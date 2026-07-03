import { useEffect, useRef, useState } from 'react'
import { useReveal, usePrefersReducedMotion } from './hooks'

const WORDS = ['arguments', 'obsessions', 'headlines', 'auctions', 'arguments']

/* Floating glass fragments that drift at different depths behind the type. */
const FRAGMENTS = [
  { text: '702M earned impressions', depth: 0.22, cls: 'fr-a' },
  { text: '“Not a fable.”', depth: 0.4, cls: 'fr-b' },
  { text: 'winning bid 400× pack price', depth: 0.3, cls: 'fr-c' },
  { text: '18.8× creative ROI', depth: 0.5, cls: 'fr-d' },
]

export default function Hero({ started }) {
  const rootRef = useReveal([started])
  const reduced = usePrefersReducedMotion()
  const [wordIdx, setWordIdx] = useState(0)
  const [swapping, setSwapping] = useState(false)
  const fragRefs = useRef([])

  /* Rotating italic word — blur crossfade */
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => {
      setSwapping(true)
      setTimeout(() => {
        setWordIdx((i) => (i + 1) % WORDS.length)
        setSwapping(false)
      }, 380)
    }, 3100)
    return () => clearInterval(id)
  }, [reduced])

  /* Depth parallax for the fragments */
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        fragRefs.current.forEach((el, i) => {
          if (el) el.style.transform = `translateY(${-y * FRAGMENTS[i].depth}px)`
        })
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <header className={`hero${started ? ' hero--go' : ''}`} id="top" ref={rootRef}>
      <div className="hero-frags" aria-hidden="true">
        {FRAGMENTS.map((f, i) => (
          <div
            key={f.cls}
            className={`hero-frag glass ${f.cls} ${started ? 'rv in' : 'rv'}`}
            style={{ '--i': i + 5 }}
            ref={(el) => (fragRefs.current[i] = el)}
          >
            {f.text}
          </div>
        ))}
      </div>

      <div className="wrap hero-inner">
        <p className={`kicker rv${started ? ' in' : ''}`} style={{ '--i': 0 }}>
          Vivien Bui — Creative Strategist
        </p>
        <h1>
          <span className={`hero-line rv${started ? ' in' : ''}`} style={{ '--i': 1 }}>
            Strategy that
          </span>
          <span className={`hero-line rv${started ? ' in' : ''}`} style={{ '--i': 2 }}>
            starts{' '}
            <em className={`hero-word${swapping ? ' out' : ''}`}>{WORDS[wordIdx]}</em>
          </span>
          <span className={`hero-line rv${started ? ' in' : ''}`} style={{ '--i': 3 }}>
            the whole country joins.
          </span>
        </h1>
        <p className={`hero-lede rv${started ? ' in' : ''}`} style={{ '--i': 4 }}>
          Five campaigns. 1.2&nbsp;billion earned impressions. One national coriander
          incident. I find the cultural fault line — then build the brand platform on top of it.
        </p>
        <div className={`hero-cta rv${started ? ' in' : ''}`} style={{ '--i': 5 }}>
          <a className="btn-glass" href="#work" data-cursor-label="Drift">
            Enter the work
          </a>
        </div>
      </div>

      <div className={`hero-cue rv${started ? ' in' : ''}`} style={{ '--i': 7 }} aria-hidden="true">
        <span>scroll to focus</span>
        <i />
      </div>
    </header>
  )
}

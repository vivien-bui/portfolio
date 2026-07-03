import { useEffect, useState } from 'react'
import { useReveal, usePrefersReducedMotion } from './hooks'

const WORDS = ['arguments', 'obsessions', 'headlines', 'auctions', 'arguments']

/* Headline stats shown in a fixed row beneath the lede. */
const STATS = [
  { value: '1.2B+', label: 'Earned impressions' },
  { value: '18.8×', label: 'Best creative ROI' },
  { value: '5', label: 'Campaigns, zero safe ones' },
]

export default function Hero({ started }) {
  const rootRef = useReveal([started])
  const reduced = usePrefersReducedMotion()
  const [wordIdx, setWordIdx] = useState(0)
  const [swapping, setSwapping] = useState(false)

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

  return (
    <header className={`hero${started ? ' hero--go' : ''}`} id="top" ref={rootRef}>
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
          Five campaigns. Every one built on a cultural fault line worth taking a side on.
          I find the crack — then build the brand platform on top of it.
        </p>
        <div className={`hero-cta rv${started ? ' in' : ''}`} style={{ '--i': 5 }}>
          <a className="btn-glass" href="#work" data-cursor-label="Drift">
            Enter the work
          </a>
        </div>
        <dl className={`hero-stats rv${started ? ' in' : ''}`} style={{ '--i': 6 }}>
          {STATS.map((s) => (
            <div className="hero-stat" key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`hero-cue rv${started ? ' in' : ''}`} style={{ '--i': 7 }} aria-hidden="true">
        <span>scroll to focus</span>
        <i />
      </div>
    </header>
  )
}

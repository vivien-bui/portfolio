import { useRef, useState } from 'react'
import { caseStudies } from '../data/cases'
import { useReveal, setAtmoTint } from './hooks'
import FrostGlass from './FrostGlass'

/* One case study chapter: ghosted index numeral, frost-veiled imagery the
   cursor wipes clean, meta rail. Hovering leans the whole sky toward the
   project's accent; clicking opens the full case dream. */
function CaseCard({ cs, flip, onOpen }) {
  const veilRef = useRef(null)
  const cardRef = useRef(null)
  const [glFrost, setGlFrost] = useState(false)

  const onMove = (e) => {
    if (glFrost) return
    const veil = veilRef.current
    const card = cardRef.current
    if (!veil || !card) return
    const r = card.getBoundingClientRect()
    veil.style.setProperty('--mx', `${e.clientX - r.left}px`)
    veil.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const onEnter = () => setAtmoTint(cs.accent)
  const onLeave = () => {
    setAtmoTint(null)
    const veil = veilRef.current
    if (veil) {
      veil.style.setProperty('--mx', '-999px')
      veil.style.setProperty('--my', '-999px')
    }
  }

  return (
    <article className={`chapter${flip ? ' chapter--flip' : ''}`} id={cs.id}>
      <span className="chapter-index" aria-hidden="true">{cs.no}</span>

      <button
        type="button"
        className="chapter-card aura rv rv-far"
        style={{ '--aura': cs.accent }}
        onClick={() => onOpen(cs)}
        onPointerMove={onMove}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        data-cursor-label="Open"
        aria-label={`Open case study: ${cs.title}`}
        ref={cardRef}
      >
        <span className="frost-card">
          {cs.card ? (
            <img src={cs.card} alt={cs.cardAlt} loading="lazy" />
          ) : (
            <span className="runway" role="img" aria-label={cs.cardAlt}>
              <span className="runway-glow" />
              <em>AFW</em>
              <small>runway stills in the vault</small>
            </span>
          )}
          {!glFrost && <span className="frost-veil" ref={veilRef} aria-hidden="true" />}
          <FrostGlass onActive={setGlFrost} />
          <span className="frost-hint" aria-hidden="true">wipe the frost</span>
        </span>
      </button>

      <div className="chapter-meta">
        <p className="kicker rv" style={{ '--i': 1 }}>
          {cs.category} — {cs.year}
        </p>
        <h3 className="rv" style={{ '--i': 2 }}>{cs.title}</h3>
        <p className="chapter-tag rv" style={{ '--i': 3 }}>{cs.tagline}</p>
        <div className="chapter-stats rv" style={{ '--i': 4 }}>
          {cs.stats.slice(0, 2).map((s) => (
            <span key={s.label}>
              <b>{`${s.prefix || ''}${s.value}${s.suffix || ''}`}</b> {s.label}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="chapter-open rv"
          style={{ '--i': 5 }}
          onClick={() => onOpen(cs)}
        >
          Read the case <i>→</i>
        </button>
      </div>
    </article>
  )
}

export default function Work({ onOpen }) {
  const rootRef = useReveal()
  return (
    <section className="work" id="work" ref={rootRef}>
      <div className="wrap">
        <div className="work-head">
          <p className="kicker rv" style={{ '--i': 0 }}>Selected work — 01 / 05</p>
          <h2 className="rv" style={{ '--i': 1 }}>
            Everything sleeps under frost <em>until you reach for it.</em>
          </h2>
        </div>
        {caseStudies.map((cs, i) => (
          <CaseCard key={cs.id} cs={cs} flip={i % 2 === 1} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}

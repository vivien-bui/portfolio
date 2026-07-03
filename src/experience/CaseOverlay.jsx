import { useEffect, useRef } from 'react'
import { caseStudies } from '../data/cases'
import { useLockScroll, useCountUp, useReveal } from './hooks'

function Stat({ s }) {
  const ref = useCountUp({
    value: s.value,
    prefix: s.prefix,
    suffix: s.suffix,
    decimals: s.decimals || 0,
  })
  return (
    <div className="ov-stat">
      <div className="ov-stat-value" ref={ref} />
      <div className="ov-stat-label">{s.label}</div>
    </div>
  )
}

/* Full-screen frosted takeover. The frost sweeps in, the case study's true
   colours are finally allowed to fill the screen, and everything the visitor
   was teased with — story, numbers, the campaign's own words — unfolds. */
export default function CaseOverlay({ cs, onClose, onOpen }) {
  const closeRef = useRef(null)
  const scrollerRef = useRef(null)
  const rootRef = useReveal([cs?.id])
  useLockScroll(!!cs)

  useEffect(() => {
    if (!cs) return
    closeRef.current?.focus()
    scrollerRef.current?.scrollTo({ top: 0, behavior: 'instant' })
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cs, onClose])

  if (!cs) return null

  const idx = caseStudies.findIndex((c) => c.id === cs.id)
  const next = caseStudies[(idx + 1) % caseStudies.length]

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={cs.title} ref={rootRef}>
      <div className="overlay-frost" onClick={onClose} />
      <div className="overlay-sheet" style={{ '--accent': cs.accent }} ref={scrollerRef}>
        <button
          type="button"
          className="overlay-close glass"
          onClick={onClose}
          ref={closeRef}
          data-cursor-label="Melt"
          aria-label="Close case study"
        >
          ✕
        </button>

        <header className="ov-head wrap-n">
          <p className="kicker rv" style={{ '--i': 0 }}>
            No.{cs.no} — {cs.category} — {cs.year}
          </p>
          <h2 className="rv" style={{ '--i': 1 }}>{cs.title}</h2>
          <p className="ov-tagline rv" style={{ '--i': 2 }}>{cs.tagline}</p>
        </header>

        {cs.hero && (
          <figure className="ov-hero rv rv-far" style={{ '--i': 3 }}>
            <img src={cs.hero} alt={cs.heroAlt} />
          </figure>
        )}

        <div className="ov-body wrap-n">
          <section className="ov-block rv">
            <h4>The fault line</h4>
            <p>{cs.insight}</p>
          </section>
          <section className="ov-block rv">
            <h4>The play</h4>
            <p>{cs.play}</p>
          </section>

          <section className="ov-block ov-block--wide rv">
            <h4>How it unfolded</h4>
            <ol className="ov-steps">
              {cs.execution.map((step, i) => (
                <li key={i} className="rv" style={{ '--i': i }}>
                  <i>{String(i + 1).padStart(2, '0')}</i>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {cs.clippings && (
            <section className="ov-block ov-block--wide">
              <h4 className="rv">In the campaign’s own words</h4>
              <div className="ov-clippings">
                {cs.clippings.map((c, i) => (
                  <figure
                    key={i}
                    className="clipping glass rv"
                    style={{ '--tilt': `${(i % 2 ? 1 : -1) * (1 + i * 0.4)}deg`, '--i': i }}
                  >
                    <blockquote>“{c.quote}”</blockquote>
                    <figcaption>{c.source}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className="ov-block ov-block--wide">
            <h4 className="rv">The numbers</h4>
            <div className="ov-stats">
              {cs.stats.map((s) => (
                <Stat key={s.label} s={s} />
              ))}
            </div>
            {cs.award && <p className="ov-award rv">🏆 {cs.award}</p>}
          </section>

          {cs.gallery && (
            <section className="ov-block ov-block--wide">
              <div className="ov-gallery">
                {cs.gallery.map((g) => (
                  <img key={g.src} src={g.src} alt={g.alt} loading="lazy" className="rv" />
                ))}
              </div>
            </section>
          )}

          <section className="ov-block ov-block--wide ov-deliv">
            {cs.deliverables.map((d) => (
              <span key={d} className="glass">{d}</span>
            ))}
          </section>

          <button type="button" className="ov-next" onClick={() => onOpen(next)} data-cursor-label="Next">
            <span className="kicker">Next — No.{next.no}</span>
            <strong>{next.title}</strong>
          </button>
        </div>
      </div>
    </div>
  )
}

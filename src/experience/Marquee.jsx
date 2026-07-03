import { caseStudies } from '../data/cases'

/* Slow italic serif drift — the campaigns' own words circling the site. */
export default function Marquee() {
  const lines = caseStudies.map((c) => c.marquee)
  const row = [...lines, ...lines]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((line, i) => (
          <span key={i}>
            <em>{line}</em>
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

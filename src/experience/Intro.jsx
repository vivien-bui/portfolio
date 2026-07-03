import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './hooks'

/* Entry sequence: the name arrives out of focus in a white haze, settles
   sharp, then the haze melts upward to reveal the hero. Runs once per
   session; skipped entirely for reduced motion. */
export default function Intro({ onDone }) {
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState(() =>
    reduced || sessionStorage.getItem('vb-intro') ? 'done' : 'haze'
  )

  useEffect(() => {
    if (phase === 'done') {
      onDone?.()
      return
    }
    sessionStorage.setItem('vb-intro', '1')
    const t1 = setTimeout(() => setPhase('sharp'), 200)
    const t2 = setTimeout(() => setPhase('melt'), 1750)
    const t3 = setTimeout(() => {
      setPhase('done')
      onDone?.()
    }, 2650)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 'done') return null

  return (
    <div className={`intro intro--${phase}`} aria-hidden="true">
      <p className="intro-name">Vivien&nbsp;Bui</p>
      <p className="intro-role">creative strategist</p>
    </div>
  )
}

import { useEffect, useRef } from 'react'

/* The lens: a small dot that tracks the pointer exactly, with a soft glass
   ring trailing lightly behind it. The ring pops open on interactive
   elements and over .frost-card surfaces it turns optically clear (mask
   handled in Work.jsx). Scale/label changes are CSS transitions, not
   JS-driven, so the response feels immediate rather than laggy. */
export default function CursorLens() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.body.classList.add('lens-on')
    const ring = ringRef.current
    const dot = dotRef.current
    const label = labelRef.current

    let tx = -100
    let ty = -100
    let x = tx
    let y = ty
    let raf

    const loop = () => {
      x += (tx - x) * 0.35
      y += (ty - y) * 0.35
      ring.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      dot.style.transform = `translate(${tx}px, ${ty}px)`

      const hit = e.target.closest('[data-cursor-label], a, button, .frost-card')
      const text = hit?.dataset?.cursorLabel
      ring.classList.toggle('lens--clear', !!e.target.closest('.frost-card'))
      ring.classList.toggle('has-label', !!text)
      ring.classList.toggle('is-active', !!hit)
      if (text) label.textContent = text
    }
    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeave = () => { tx = -100; ty = -100 }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.body.classList.remove('lens-on')
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <>
      <div className="lens-dot" ref={dotRef} aria-hidden="true" />
      <div className="lens" ref={ringRef} aria-hidden="true">
        <div className="lens-core">
          <span className="lens-label" ref={labelRef} />
        </div>
      </div>
    </>
  )
}

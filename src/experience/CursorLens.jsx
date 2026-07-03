import { useEffect, useRef } from 'react'

/* The lens: a soft glass orb that replaces the cursor on fine pointers.
   It trails the pointer with lag, swells over interactive elements, and
   shows a label when the target sets data-cursor-label. Over .frost-card
   surfaces it doubles as the defrost lens (mask handled in Work.jsx). */
export default function CursorLens() {
  const orbRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.body.classList.add('lens-on')
    const orb = orbRef.current
    const label = labelRef.current

    let tx = -100
    let ty = -100
    let x = tx
    let y = ty
    let scale = 1
    let targetScale = 1
    let raf

    const loop = () => {
      x += (tx - x) * 0.16
      y += (ty - y) * 0.16
      scale += (targetScale - scale) * 0.14
      orb.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      const hit = e.target.closest('[data-cursor-label], a, button, .frost-card')
      const text = hit?.dataset?.cursorLabel || hit?.closest('[data-cursor-label]')?.dataset?.cursorLabel
      orb.classList.toggle('lens--clear', !!e.target.closest('.frost-card'))
      if (text) {
        label.textContent = text
        orb.classList.add('has-label')
        targetScale = 2.6
      } else {
        orb.classList.remove('has-label')
        targetScale = hit ? 1.7 : 1
      }
    }
    const onDown = () => { targetScale *= 0.82 }
    const onUp = () => { onMove }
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
    <div className="lens" ref={orbRef} aria-hidden="true">
      <span className="lens-label" ref={labelRef} />
    </div>
  )
}

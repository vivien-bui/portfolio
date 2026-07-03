import { useEffect, useRef, useState, useCallback } from 'react'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/* Blur-to-sharp reveals: observes every .rv inside root, adds .in on entry. */
export function useReveal(deps = []) {
  const rootRef = useRef(null)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' }
    )
    root.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return rootRef
}

/* Writes --scroll (0..1 page progress) onto <html>. */
export function useScrollVar() {
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        const p = max > 0 ? window.scrollY / max : 0
        document.documentElement.style.setProperty('--scroll', p.toFixed(4))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
}

/* Writes --px / --py (-1..1 pointer position) onto <html> for parallax. */
export function usePointerVar(disabled) {
  useEffect(() => {
    if (disabled) return
    let raf = 0
    let x = 0
    let y = 0
    const onMove = (e) => {
      x = (e.clientX / window.innerWidth) * 2 - 1
      y = (e.clientY / window.innerHeight) * 2 - 1
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        document.documentElement.style.setProperty('--px', x.toFixed(3))
        document.documentElement.style.setProperty('--py', y.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [disabled])
}

/* Magnetic pull toward the cursor. Returns a ref for the element. */
export function useMagnetic(strength = 0.35, radius = 90) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      if (dist < radius + Math.max(r.width, r.height) / 2) {
        el.style.transition = 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
        el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
      } else {
        el.style.transform = ''
      }
    }
    const onLeave = () => {
      el.style.transition = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.transform = ''
    }
    const zone = el.parentElement || el
    zone.addEventListener('pointermove', onMove)
    zone.addEventListener('pointerleave', onLeave)
    return () => {
      zone.removeEventListener('pointermove', onMove)
      zone.removeEventListener('pointerleave', onLeave)
    }
  }, [strength, radius])
  return ref
}

/* Eased count-up that starts when the element scrolls into view. */
export function useCountUp({ value, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const final = `${prefix}${value.toFixed(decimals)}${suffix}`
    if (reduced) {
      el.textContent = final
      return
    }
    el.textContent = `${prefix}${(0).toFixed(decimals)}${suffix}`
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const dur = 1500
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1)
          const eased = 1 - Math.pow(1 - p, 4)
          el.textContent = `${prefix}${(value * eased).toFixed(decimals)}${suffix}`
          if (p < 1) requestAnimationFrame(tick)
          else el.textContent = final
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value, prefix, suffix, decimals, reduced])
  return ref
}

/* Lock body scroll while `locked` is true (case overlay). */
export function useLockScroll(locked) {
  useEffect(() => {
    if (!locked) return
    document.body.classList.add('no-scroll')
    return () => document.body.classList.remove('no-scroll')
  }, [locked])
}

/* Broadcast / listen for atmosphere tint (project accent bleeding into the sky). */
export function setAtmoTint(color) {
  window.dispatchEvent(new CustomEvent('atmo-tint', { detail: color }))
}

export function useAtmoTint() {
  const [tint, setTint] = useState(null)
  const onTint = useCallback((e) => setTint(e.detail), [])
  useEffect(() => {
    window.addEventListener('atmo-tint', onTint)
    return () => window.removeEventListener('atmo-tint', onTint)
  }, [onTint])
  return tint
}

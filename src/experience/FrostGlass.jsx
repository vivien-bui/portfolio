import { useEffect, useRef, useState } from 'react'

/* Real frost, rendered on the GPU. A crystalline noise field sits over the
   image; the pointer melts it away with ragged, noise-eaten edges and a wet
   highlight ring, and the pane slowly refreezes after you leave. Renders
   nothing (returns inactive) when WebGL, fine pointers, or motion aren't
   available — the CSS veil stays in charge there. */

const MAX_POINTS = 28
const REFREEZE_START = 2.2 // seconds a melt spot stays fully open
const REFREEZE_END = 5.5 // seconds until fully iced over again

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_hover;
uniform vec3 u_pts[${MAX_POINTS}];
uniform int u_count;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  /* crystalline body of the frost — layered, uneven, faintly feathered */
  float body = fbm(p * 6.0);
  float feather = fbm(p * 22.0 + body * 3.0);
  float crystals = fbm(p * 55.0 + vec2(0.0, u_time * 0.015));
  /* dendrites — ridged noise reads as veins of ice, not fog */
  float veins = 1.0 - abs(2.0 * fbm(p * 14.0 + body * 2.0) - 1.0);
  veins = pow(veins, 2.2);
  /* frost grows in from the edges of the pane, like a real window */
  vec2 toEdge = min(uv, 1.0 - uv);
  float edgeDist = min(toEdge.x * aspect, toEdge.y);
  float edgeGrow = 1.0 - smoothstep(0.0, 0.42, edgeDist + (body - 0.5) * 0.22);

  /* how melted is this pixel */
  float melt = 0.0;
  for (int i = 0; i < ${MAX_POINTS}; i++) {
    if (i >= u_count) break;
    vec3 pt = u_pts[i];
    vec2 d = vec2(uv.x * aspect - pt.x * aspect, uv.y - pt.y);
    /* meltwater runs downward: stretch the melt below the touch point */
    if (d.y < 0.0) d.y *= 0.55;
    float dist = length(d);
    float edge = (feather - 0.5) * 0.09; /* ragged ice edge */
    melt += pt.z * smoothstep(0.20, 0.035, dist + edge);
  }
  melt = clamp(melt + u_hover * 0.42, 0.0, 1.0);

  /* frost colour — same warm-honey-to-lilac cast as the site's veil */
  vec3 honey = vec3(1.0, 0.86, 0.60);
  vec3 lilac = vec3(0.74, 0.64, 0.93);
  vec3 tint = mix(honey, lilac, smoothstep(0.15, 0.9, uv.x * 0.6 + (1.0 - uv.y) * 0.55));
  tint = mix(tint, vec3(1.0), 0.35 + 0.3 * body);

  float density = 0.42 + 0.42 * body + 0.34 * veins;
  density = mix(density * 0.82, min(density + 0.3, 1.2), edgeGrow);
  float alpha = density * (0.6 + 0.25 * feather);

  /* glints inside the ice */
  float sparkle = pow(crystals, 9.0) * 2.4;
  tint += sparkle;

  /* wet highlight where ice is actively melting */
  float ring = smoothstep(0.12, 0.4, melt) * (1.0 - smoothstep(0.55, 0.95, melt));
  tint += ring * 0.22;
  alpha += ring * 0.06;

  alpha *= (1.0 - smoothstep(0.28, 0.85, melt));
  gl_FragColor = vec4(tint, clamp(alpha, 0.0, 0.92));
}
`

function meltStrength(age) {
  const bloom = Math.min(age / 0.12, 1) // opens fast
  const refreeze =
    age < REFREEZE_START ? 1 : 1 - Math.min((age - REFREEZE_START) / (REFREEZE_END - REFREEZE_START), 1)
  return bloom * refreeze
}

export default function FrostGlass({ onActive }) {
  const canvasRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) {
      setFailed(true)
      return
    }
    const gl =
      canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false }) ||
      canvas.getContext('experimental-webgl')
    if (!gl) {
      setFailed(true)
      return
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type)
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh))
      return sh
    }
    let prog
    try {
      prog = gl.createProgram()
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
    } catch {
      setFailed(true)
      return
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uHover = gl.getUniformLocation(prog, 'u_hover')
    const uPts = gl.getUniformLocation(prog, 'u_pts')
    const uCount = gl.getUniformLocation(prog, 'u_count')

    const card = canvas.closest('.chapter-card') || canvas.parentElement
    const points = [] // { x, y (0..1, y up), t }
    const ptData = new Float32Array(MAX_POINTS * 3)
    let hover = 0
    let hoverTarget = 0
    let raf = 0
    let visible = false
    let lastMove = 0

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.round(r.width * dpr))
      const h = Math.max(1, Math.round(r.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const now = () => performance.now() / 1000

    const frame = () => {
      raf = 0
      resize()
      const t = now()

      let count = 0
      for (let i = points.length - 1; i >= 0; i--) {
        const age = t - points[i].t
        if (age > REFREEZE_END) {
          points.splice(i, 1)
          continue
        }
      }
      for (let i = 0; i < points.length && count < MAX_POINTS; i++, count++) {
        const pt = points[i]
        ptData[count * 3] = pt.x
        ptData[count * 3 + 1] = pt.y
        ptData[count * 3 + 2] = meltStrength(t - pt.t)
      }

      hover += (hoverTarget - hover) * 0.07

      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, t)
      gl.uniform1f(uHover, hover)
      gl.uniform3fv(uPts, ptData)
      gl.uniform1i(uCount, count)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      const settling = count > 0 || Math.abs(hoverTarget - hover) > 0.004
      if (visible && (settling || hoverTarget > 0)) raf = requestAnimationFrame(frame)
    }
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame)
    }

    const onMove = (e) => {
      const t = now()
      if (t - lastMove < 0.024) return // ~40 pts/sec is plenty
      lastMove = t
      const r = canvas.getBoundingClientRect()
      points.push({ x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height, t })
      if (points.length > MAX_POINTS) points.shift()
      wake()
    }
    const onEnter = () => {
      hoverTarget = 1
      wake()
    }
    const onLeave = () => {
      hoverTarget = 0
      wake()
    }
    card.addEventListener('pointermove', onMove, { passive: true })
    card.addEventListener('pointerenter', onEnter)
    card.addEventListener('pointerleave', onLeave)

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting
        if (visible) wake()
      },
      { rootMargin: '80px' }
    )
    io.observe(canvas)

    const onVis = () => {
      if (!document.hidden) wake()
    }
    document.addEventListener('visibilitychange', onVis)

    onActive?.(true)
    visible = true
    wake()

    return () => {
      card.removeEventListener('pointermove', onMove)
      card.removeEventListener('pointerenter', onEnter)
      card.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
      ro.disconnect()
      io.disconnect()
      if (raf) cancelAnimationFrame(raf)
      onActive?.(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (failed) return null
  return <canvas className="frost-gl" ref={canvasRef} aria-hidden="true" />
}

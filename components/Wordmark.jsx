'use client'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { GROWTH } from '../config.js'
import { useReplayInView } from '../lib/inview.js'

/* Footer ke bilkul neeche poori width ka bara brand naam + uske PEECHE upar jata growth graph.
   - font-size JS se nikalta hai taake naam EXACT screen ki width bhar de
   - akshar (ink) graph ke upar hain, isliye line / area unke peeche se guzarti hai: gaps aur A, R ke andar
     se jhalakti hai, aur akshron ke upar nikalte hi tip + badge (1.0× → 10×) saaf dikhte hain
   - jab banda yahan pahunchta hai sab blur se saaf hota hai, wapas jaye to reset hota hai
   Graph ka data: src/config.js → GROWTH */

const DURATION = 3200
const DELAY = 700
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const fmt = (x) => `${x >= 9.95 ? Math.round(x) : x.toFixed(1)}${GROWTH.unit}`

function smoothPath(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d
}

export default function Wordmark({ text }) {
  const box = useRef(null)
  const row = useRef(null)
  const plot = useRef(null)
  const lineEl = useRef(null)
  const clipRect = useRef(null)
  const tipEl = useRef(null)
  const badgeEl = useRef(null)
  const raf = useRef(0)
  const prog = useRef(0)
  const lenRef = useRef(0)
  const geoRef = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const letters = Array.from(text.toUpperCase())

  const fit = useCallback(() => {
    const b = box.current, r = row.current
    if (!b || !r) return
    b.style.setProperty('--fs', '100px')
    const w = r.getBoundingClientRect().width
    const avail = b.clientWidth
    if (w > 0 && avail > 0) b.style.setProperty('--fs', `${((avail / w) * 100).toFixed(2)}px`)
  }, [])

  useLayoutEffect(() => { fit() }, [fit])
  useEffect(() => {
    const ro = new ResizeObserver(() => { fit(); const el = plot.current; if (el) setSize({ w: Math.round(el.clientWidth), h: Math.round(el.clientHeight) }) })
    ro.observe(box.current)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [fit])

  /* graph ki geometry: pehli value neeche (akshron ke andar), aakhri value sabse upar (akshron ke upar) */
  const geo = useMemo(() => {
    const { w, h } = size
    if (!w || !h) return null
    const vals = GROWTH.values
    const ratios = vals.map((v) => v / vals[0])
    const ymax = Math.max(...ratios)
    const left = 0, right = w - 34, top = h * 0.2, bottom = h * 0.88
    const pts = ratios.map((r, i) => [left + (i / (vals.length - 1)) * (right - left), bottom - ((r - 1) / (ymax - 1)) * (bottom - top)])
    const line = smoothPath(pts)
    const grid = [0.2, 0.42, 0.64, 0.86].map((k) => h * k)
    return { w, h, left, right, top, bottom, ymax, line, area: `${line} L${right},${h} L${left},${h} Z`, grid }
  }, [size])
  geoRef.current = geo

  const apply = useCallback((p) => {
    const g = geoRef.current
    if (!g || !lineEl.current) return
    const L = lenRef.current
    const pt = lineEl.current.getPointAtLength(L * p)
    lineEl.current.style.strokeDashoffset = String(L - L * p)
    clipRect.current.setAttribute('width', Math.max(0, pt.x + 2))
    tipEl.current.setAttribute('transform', `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`)
    badgeEl.current.style.transform = `translate3d(${clamp(pt.x, 52, g.w - 52).toFixed(1)}px,${pt.y.toFixed(1)}px,0)`
    const ratio = 1 + ((g.bottom - pt.y) / (g.bottom - g.top)) * (g.ymax - 1)
    badgeEl.current.textContent = fmt(clamp(ratio, 1, g.ymax))
  }, [])

  useLayoutEffect(() => {
    if (!geo || !lineEl.current) return
    const L = lineEl.current.getTotalLength()
    lenRef.current = L
    lineEl.current.style.strokeDasharray = String(L)
    apply(prog.current)
  }, [geo, apply])

  const play = useCallback(() => {
    cancelAnimationFrame(raf.current)
    box.current.classList.add('is-in')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { prog.current = 1; apply(1); return }
    const t0 = performance.now() + DELAY
    const step = (now) => {
      const t = clamp((now - t0) / DURATION, 0, 1)
      prog.current = ease(t)
      apply(prog.current)
      if (t < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }, [apply])

  const reset = useCallback(() => {
    cancelAnimationFrame(raf.current)
    prog.current = 0
    box.current.classList.remove('is-in')
    apply(0)
  }, [apply])

  useReplayInView(box, { enter: 0.35, onIn: play, onOut: reset })
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return (
    <div className="wm" ref={box} role="img" aria-label={`${text}. Illustrative growth curve behind the name.`}>
      <div className="wm-glow" aria-hidden="true" />

      <div className="wm-plot" ref={plot} aria-hidden="true">
        {geo && (
          <>
            <svg className="wm-svg" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`}>
              <defs>
                <linearGradient id="wm-stroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#7a0a10" /><stop offset=".55" stopColor="#e5131d" /><stop offset="1" stopColor="#ff6a55" />
                </linearGradient>
                <linearGradient id="wm-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#e5131d" stopOpacity=".5" /><stop offset="1" stopColor="#e5131d" stopOpacity=".12" />
                </linearGradient>
                <clipPath id="wm-clip"><rect ref={clipRect} x="0" y="0" width="0" height={geo.h} /></clipPath>
                <filter id="wm-glowf" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <g className="wm-grid">{geo.grid.map((y, i) => <line key={i} x1="0" x2={geo.w} y1={y} y2={y} />)}</g>
              <g clipPath="url(#wm-clip)"><path className="wm-area" d={geo.area} fill="url(#wm-fill)" /></g>
              <path ref={lineEl} className="wm-line" d={geo.line} fill="none" stroke="url(#wm-stroke)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#wm-glowf)" />
              <g ref={tipEl} className="wm-tip">
                <circle className="wm-ring" r="9" /><circle className="wm-ring r2" r="9" /><circle className="wm-core" r="7" />
              </g>
            </svg>
            <div className="wm-badge" ref={badgeEl}>1.0{GROWTH.unit}</div>
          </>
        )}
      </div>

      <div className="wm-row" ref={row} aria-hidden="true">
        {letters.map((c, i) => (
          <span className="wm-l" key={i} style={{ '--i': i }}>{c}</span>
        ))}
      </div>
    </div>
  )
}

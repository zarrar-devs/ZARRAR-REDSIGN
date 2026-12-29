'use client'
import { useEffect, useRef, useState } from 'react'
import { HEADLINE, SITE, SOCIALS } from '../config.js'
import { onScroll, smoothScrollTo } from '../lib/scroll.js'
import Headline from './Headline.jsx'
import Magnetic from './Magnetic.jsx'
import { Arrow, Social, Tile } from './Icons.jsx'

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))

/* loader ka window khulte hi <html> par `site-in` lagti hai — headline ki entry usi pal shuru hoti hai */
function useSiteIn() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const root = document.documentElement
    const sync = () => setOn(root.classList.contains('site-in'))
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])
  return on
}

/* floating chips — x/y viewport %, depth = parallax strength */
const FLOATERS = [
  { icon: 'linkedin', x: 12, y: 25, rot: -9, size: 1.0, depth: 1.0, d: 0 },
  { icon: 'instagram', x: 87, y: 21, rot: 10, size: 0.9, depth: 0.7, d: 1.1 },
  { icon: 'search', x: 5.5, y: 60, rot: -6, size: 0.78, depth: 1.5, d: 2.2 },
  { icon: 'growth', x: 94, y: 61, rot: 8, size: 0.82, depth: 1.25, d: 0.6 },
  { icon: 'chat', x: 17, y: 82, rot: 7, size: 0.85, depth: 0.55, d: 1.7 },
  { icon: 'mail', x: 82, y: 83, rot: -8, size: 0.8, depth: 0.9, d: 2.8 },
]

export default function Hero({ active }) {
  const n = HEADLINE.items.length
  const [{ cur, prev }, setSlide] = useState({ cur: 0, prev: -1 })
  const [inView, setInView] = useState(true)
  const entered = useSiteIn()

  const heroRef = useRef(null)
  const fxRef = useRef(null)
  const ctaRef = useRef(null)
  const footRef = useRef(null)
  const floatRefs = useRef([])
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const prog = useRef(0)

  /* ── rotation ── */
  useEffect(() => {
    if (!active || !inView) return
    const id = setInterval(() => {
      if (document.hidden) return
      setSlide((s) => ({ cur: (s.cur + 1) % n, prev: s.cur }))
    }, HEADLINE.interval)
    return () => clearInterval(id)
  }, [active, inView, n])

  /* ── scroll: heading blur-out + parallax ── */
  useEffect(() => {
    let was = true
    const off = onScroll((y) => {
      const vh = window.innerHeight
      const p = clamp(y / (vh * 0.78))
      prog.current = p

      const fx = fxRef.current, cta = ctaRef.current, foot = footRef.current
      if (fx) {
        const e = p * p * (3 - 2 * p)
        fx.style.transform = `translate3d(0,${(-e * vh * 0.16).toFixed(1)}px,0) scale(${(1 - e * 0.09).toFixed(4)})`
        fx.style.filter = p > 0.002 ? `blur(${(e * 46).toFixed(1)}px)` : 'none'
        fx.style.opacity = (1 - clamp(p * 1.12)).toFixed(3)
      }
      if (cta) {
        const q = clamp(p * 1.6)
        cta.style.transform = `translate3d(0,${(-q * 48).toFixed(1)}px,0)`
        cta.style.filter = q > 0.002 ? `blur(${(q * 16).toFixed(1)}px)` : 'none'
        cta.style.opacity = (1 - q).toFixed(3)
      }
      if (foot) foot.style.opacity = (1 - clamp(p * 3)).toFixed(3)

      const vis = p < 0.999
      if (vis !== was) { was = vis; setInView(vis) }
    })
    return off
  }, [])

  /* ── floating chips: scroll + mouse parallax ── */
  useEffect(() => {
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches
    const m = mouse.current
    const onMove = (e) => {
      m.tx = (e.clientX / window.innerWidth - 0.5) * 2
      m.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (fine) addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    const loop = () => {
      m.x += (m.tx - m.x) * 0.06
      m.y += (m.ty - m.y) * 0.06
      const p = prog.current
      if (p >= 1) { raf = requestAnimationFrame(loop); return }
      const vh = window.innerHeight
      FLOATERS.forEach((f, i) => {
        const el = floatRefs.current[i]
        if (!el) return
        const px = m.x * 22 * f.depth, py = m.y * 18 * f.depth - p * vh * 0.5 * f.depth
        el.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0)`
        el.style.opacity = (1 - clamp(p * 1.3)).toFixed(3)
        el.style.filter = p > 0.01 ? `blur(${(p * 22).toFixed(1)}px)` : 'none'
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove) }
  }, [])

  const linkedin = SOCIALS.find((s) => s.name === 'linkedin')

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-bg" aria-hidden="true" />

      <div className="floaters" aria-hidden="true">
        {FLOATERS.map((f, i) => (
          <div key={f.icon} className="floater" style={{ left: `${f.x}%`, top: `${f.y}%`, '--s': f.size }}>
            <div className="floater-r" data-reveal style={{ '--i': 3 + i * 0.6 }}>
              <div className="floater-fx" ref={(el) => (floatRefs.current[i] = el)}>
                <div className="floater-bob" style={{ '--rot': `${f.rot}deg`, animationDelay: `${-f.d}s` }}>
                  <Tile name={f.icon} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-center">
        <div>
          <div className="hero-fx" ref={fxRef}>
            <Headline cur={cur} prev={prev} entered={entered} />
          </div>
        </div>

        <div data-reveal style={{ '--i': 10 }}>
          <div className="hero-cta" ref={ctaRef}>
            <Magnetic as="a" strength={0.25} className="btn btn-primary" href={SITE.cta.href} target="_blank" rel="noreferrer">
              <span className="btn-t">{SITE.cta.label}</span><Arrow />
            </Magnetic>
            <Magnetic as="a" strength={0.25} className="btn btn-ghost" href="#work"
              onClick={(e) => { e.preventDefault(); smoothScrollTo('#work', { offset: 0 }) }}>
              <span className="btn-t">See our work</span>
            </Magnetic>
            {linkedin && (
              <Magnetic as="a" strength={0.35} className="btn btn-icon" href={linkedin.href} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Social name="linkedin" />
              </Magnetic>
            )}
          </div>
        </div>
      </div>

      <div className="hero-foot" ref={footRef} data-reveal style={{ '--i': 12 }}>
        <span className="cue"><i className="cue-line" />Scroll</span>
        <span className="ticks" aria-hidden="true">
          {HEADLINE.items.map((it, i) => (
            <b key={it.text} className={i === cur ? 'on' : ''}>
              {i === cur && <u key={cur} style={{ animationDuration: `${HEADLINE.interval}ms` }} />}
            </b>
          ))}
          <em>{String(cur + 1).padStart(2, '0')}<s>/</s>{String(n).padStart(2, '0')}</em>
        </span>
      </div>
    </section>
  )
}

'use client'
import { useEffect, useRef, useState } from 'react'
import { SHOWCASE, SITE, WORK } from '../config.js'
import { onScroll } from '../lib/scroll.js'
import Magnetic from './Magnetic.jsx'
import { Arrow } from './Icons.jsx'

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const host = (u) => { try { return new URL(u).host } catch { return u } }

/* Ek project = ek pinned stage.
   Shuru mein sirf beech wali video (chhote browser-card mein).
   Scroll: card thora bada hota hai → peeche se 2 aur videos left/right nikalti hain → project info khulti hai.
   Sirf beech wali video clickable hai (live site); side wali sirf dikhane ke liye. */
function Project({ item, first }) {
  const sec = useRef(null)
  const stage = useRef(null)
  const card = useRef(null)
  const vid = useRef(null)
  const head = useRef(null)
  const info = useRef(null)
  const left = useRef(null)
  const right = useRef(null)
  const vl = useRef(null)
  const vr = useRef(null)
  const visible = useRef(false)
  const sidesOn = useRef(false)
  const sNow = useRef(0)
  const [load, setLoad] = useState(false)
  const [reduce, set_reduce] = useState(false)
  useEffect(() => set_reduce(matchMedia('(prefers-reduced-motion: reduce)').matches), [])

  /* side videos sirf tab chalti hain jab nazar aa rahi hon (CPU bachane ke liye) */
  const syncSides = () => {
    const want = visible.current && sNow.current > 0.02
    if (want === sidesOn.current) return
    sidesOn.current = want
    ;[vl, vr].forEach((r) => { const v = r.current; if (v) { if (want) v.play().catch(() => {}); else v.pause() } })
  }

  useEffect(() => {
    const s = sec.current
    if (reduce) { s.classList.add('is-static'); info.current.classList.add('on'); return }
    let on = false
    return onScroll(() => {
      if (!card.current) return // page badalte waqt aakhri scroll event
      const vw = innerWidth, vh = innerHeight
      const r = s.getBoundingClientRect()
      const p = clamp(-r.top / Math.max(1, r.height - vh))
      const port = vw / vh < 0.9
      const o = port ? 'p' : 'l'
      if (s.dataset.orient !== o) s.dataset.orient = o

      /* beech wali card: 720p source ke hisaab se limit (zyada bada = dhundhli) */
      const ch = port ? 28 : 34
      const w1 = port ? vw * 0.8 : Math.min(vw * 0.72, vh * 0.56 * (16 / 9), 1280)
      const w0 = w1 * 0.78
      const e = ease(clamp(p / 0.35))
      const w = lerp(w0, w1, e)
      const h = (w * 9) / 16 + ch
      const h0 = (w0 * 9) / 16 + ch
      const top1 = Math.max(86, vh * (port ? 0.12 : 0.1))
      const top0 = (vh - h0) / 2 + vh * 0.07
      const y = lerp(top0, top1, e)

      const c = card.current
      c.style.width = `${w.toFixed(1)}px`
      c.style.height = `${h.toFixed(1)}px`
      c.style.setProperty('--ch', `${ch}px`)
      c.style.setProperty('--x', `${Math.round((vw - w) / 2)}px`)
      c.style.setProperty('--y', `${Math.round(y)}px`)

      /* heading blur ho kar upar chali jati hai */
      const hp = clamp(p / 0.25)
      const hd = head.current
      hd.style.opacity = (1 - hp).toFixed(3)
      hd.style.transform = `translate3d(0,${(-hp * 60).toFixed(1)}px,0)`
      hd.style.filter = hp > 0.002 ? `blur(${(hp * 14).toFixed(1)}px)` : 'none'

      /* side videos: card ke peeche se nikalti hain */
      const sv = ease(clamp((p - 0.15) / 0.4))
      sNow.current = sv
      const sw = w1 * (port ? 0.6 : 0.5), sh = sw * 0.625
      const gap = vw * 0.016
      const dx = w1 / 2 + sw / 2 + gap - sw * 0.1
      const cx = vw / 2, cy = y + h / 2
      ;[[left.current, -1], [right.current, 1]].forEach(([el, d]) => {
        el.style.width = `${sw.toFixed(1)}px`
        el.style.height = `${sh.toFixed(1)}px`
        el.style.opacity = clamp(sv * 1.8).toFixed(3)
        el.style.setProperty('--sx', `${Math.round(cx + d * dx * sv - sw / 2)}px`)
        el.style.setProperty('--sy', `${Math.round(cy - sh / 2 + d * h * 0.03 * sv)}px`)
        el.style.setProperty('--sz', `${(-80 * sv).toFixed(1)}px`)
        el.style.setProperty('--sr', `${(-d * 14 * sv).toFixed(2)}deg`)
        el.style.setProperty('--ss', lerp(0.7, 1, sv).toFixed(4))
      })
      syncSides()

      const show = p > 0.55
      if (show !== on) { on = show; info.current.classList.toggle('on', show) }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  /* side cards ka halka mouse parallax (beech wali card seedhi rehti hai = crisp) */
  useEffect(() => {
    if (reduce || !matchMedia('(hover:hover) and (pointer:fine)').matches) return
    const st = stage.current
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const move = (e) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2 }
    const loop = () => {
      x += (tx - x) * 0.07; y += (ty - y) * 0.07
      st.style.setProperty('--mx', `${(x * 16).toFixed(1)}px`)
      st.style.setProperty('--my', `${(y * 10).toFixed(1)}px`)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    addEventListener('pointermove', move, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move) }
  }, [reduce])

  /* video: paas aane par load, dikhne par play, bahar jaate hi pause */
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => {
      visible.current = en.isIntersecting
      if (en.isIntersecting) { setLoad(true); vid.current?.play().catch(() => {}) }
      else vid.current?.pause()
      syncSides()
    }, { rootMargin: '60% 0px' })
    io.observe(sec.current)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [a, b] = item.more || []

  return (
    <section className="work" id={first ? 'work' : undefined} ref={sec} data-orient="l" aria-label={`${item.title} — ${item.kind}`}>
      <div className="work-stage" ref={stage}>
        <div className="work-head" ref={head}>
          <h2>{SHOWCASE.title}</h2>
          <p>
            <span className="hov">Click the centre screen to open the live site.</span>
            <span className="tch">Tap the centre screen to open the live site.</span>
          </p>
        </div>

        {a && (
          <div className="work-side work-side-l" ref={left} aria-hidden="true">
            <video ref={vl} src={load ? a.video : undefined} poster={a.poster} muted loop playsInline preload="metadata" tabIndex={-1} />
          </div>
        )}
        {b && (
          <div className="work-side work-side-r" ref={right} aria-hidden="true">
            <video ref={vr} src={load ? b.video : undefined} poster={b.poster} muted loop playsInline preload="metadata" tabIndex={-1} />
          </div>
        )}

        <a className="work-card" ref={card} href={item.url} target="_blank" rel="noopener noreferrer"
          data-cursor="Visit site" aria-label={`Open the live site: ${item.title}`}>
          <div className="work-chrome" aria-hidden="true"><i /><i /><i /><span>{host(item.url)}</span></div>
          <div className="work-media">
            <video ref={vid} src={load ? item.video : undefined} poster={item.poster || undefined}
              autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
          </div>
        </a>

        <div className="work-info" ref={info}>
          <div className="wi-main">
            <h3 className="wi-t"><span>{item.title}</span></h3>
            <p className="wi-d" style={{ '--i': 1 }}>{item.blurb}</p>
          </div>
          <div className="wi-side">
            <dl className="wi-meta" style={{ '--i': 2 }}>
              <div><dt>Client</dt><dd>{item.client}</dd></div>
              <div><dt>Project</dt><dd>{item.kind}</dd></div>
              <div><dt>Built by</dt><dd>{SITE.brand}</dd></div>
            </dl>
            <div className="wi-cta" style={{ '--i': 3 }}>
              <Magnetic as="a" strength={0.25} className="btn btn-primary wi-btn" href={item.url} target="_blank" rel="noopener noreferrer">
                <span className="btn-t">Visit live site</span><Arrow />
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Showcase() {
  return <>{WORK.map((w, i) => <Project key={w.url} item={w} first={i === 0} />)}</>
}

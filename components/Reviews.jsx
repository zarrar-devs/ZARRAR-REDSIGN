'use client'
import { useEffect, useRef, useState } from 'react'
import { REVIEWS, SITE } from '../config.js'
import { onScroll } from '../lib/scroll.js'
import Magnetic from './Magnetic.jsx'
import { Arrow } from './Icons.jsx'

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const pad = (n) => String(n).padStart(2, '0')
const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 6.1 6.6.7-4.9 4.5 1.4 6.5L12 17.1 6.1 20.4l1.4-6.5L2.6 9.4l6.6-.7L12 2.6z" /></svg>
)
const Stars = ({ n }) => (
  <span className="rv-stars" role="img" aria-label={`${n} out of 5`}>
    {[0, 1, 2, 3, 4].map((i) => <i key={i} className={i < n ? 'on' : ''}><Star /></i>)}
  </span>
)

/* Normal page scroll. Har review ek sticky card hai — naya card aate hi pichla thoda chhota
   hokar peeche chala jata hai (stack). Left panel sticky hai: title, score, counter + progress.
   Mobile / reduced-motion: simple stack. */
export default function Reviews() {
  const items = REVIEWS.items
  const n = items.length
  const cards = useRef([])
  const bar = useRef(null)
  const actRef = useRef(0)
  const tops = useRef([])
  const [act, setAct] = useState(0)

  const rated = items.filter((r) => r.rating)
  const avg = rated.length ? rated.reduce((s, r) => s + r.rating, 0) / rated.length : 0

  useEffect(() => {
    const measure = () => { tops.current = cards.current.map((el) => (el ? parseFloat(getComputedStyle(el).top) || 0 : 0)) }
    measure()
    addEventListener('resize', measure)

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const off = reduce ? () => {} : onScroll(() => {
      const vh = innerHeight
      const els = cards.current
      let sum = 0, a = 0
      const cs = new Array(n).fill(0)
      for (let i = 0; i < n - 1; i++) {
        const nx = els[i + 1]
        if (!nx) continue
        const stuck = tops.current[i + 1] || 0
        const c = clamp((vh * 0.95 - nx.getBoundingClientRect().top) / Math.max(1, vh * 0.95 - stuck))
        cs[i] = c
        sum += c
        els[i].style.setProperty('--c', c.toFixed(3))
      }
      for (let i = 1; i < n; i++) if (cs[i - 1] >= 0.5) a = i
      if (a !== actRef.current) { actRef.current = a; setAct(a) }
      if (bar.current) bar.current.style.transform = `scaleX(${clamp((sum + 1) / n).toFixed(4)})`
    })
    return () => { off(); removeEventListener('resize', measure) }
  }, [n])

  return (
    <section className="rev" id="reviews" aria-labelledby="rev-h">
      <div className="rev-wrap">
        <aside className="rev-side" style={{ '--n': n }}>
          <p className="rev-kicker" data-inview><i>04</i>{REVIEWS.kicker}</p>

          <h2 className="rev-h" id="rev-h" data-inview style={{ '--d': '.06s' }}>
            {REVIEWS.title.map((w, i) => (
              <span key={w} className="rev-w">{w}{i === REVIEWS.title.length - 1 ? <em>.</em> : <span style={{ fontSize: 0, letterSpacing: 0 }}> </span>}</span>
            ))}
          </h2>

          <p className="rev-sub" data-inview style={{ '--d': '.12s' }}>{REVIEWS.sub}</p>

          <div className="rev-stats" data-inview style={{ '--d': '.16s' }}>
            {avg > 0 && (
              <div className="rev-cell">
                <b className="rev-big">{avg.toFixed(1)}</b>
                <div className="rev-cap"><Stars n={Math.round(avg)} /><span>{rated.length} notes</span></div>
              </div>
            )}
            <div className="rev-cell rev-ctr" aria-hidden="true">
              <span className="rev-big rev-num"><b key={act}>{pad(act + 1)}</b><s>/ {pad(n)}</s></span>
              <div className="rev-cap"><span key={act}>{items[act].name}</span></div>
            </div>
            <div className="rev-prog" aria-hidden="true"><u ref={bar} /></div>
          </div>

          <div className="rev-cta">
            <Magnetic as="a" strength={0.08} className="btn btn-primary" href={SITE.cta.href} target="_blank" rel="noreferrer">
              <span className="btn-t">Start your project</span><Arrow />
            </Magnetic>
          </div>
        </aside>

        <ul className="rev-list">
          {items.map((r, i) => (
            <li
              key={r.name}
              className="rev-card"
              data-tone={r.tone || 'ink'}
              style={{ '--i': i }}
              ref={(el) => (cards.current[i] = el)}
            >
              <article className="rev-in" aria-label={`Review from ${r.name}`}>
                <svg className="rv-mark" viewBox="0 0 64 48" aria-hidden="true">
                  <path d="M0 48V28C0 12 9 2 26 0v10C17 12 14 18 14 24h12v24H0zM36 48V28C36 12 45 2 62 0v10C53 12 50 18 50 24h12v24H36z" />
                </svg>

                <header className="rv-top">
                  {r.project && <span className="rv-tag">{r.project}</span>}
                </header>

                <div className="rv-body">
                  <blockquote className="rv-q"><p>{r.quote}</p></blockquote>
                  {r.text && <p className="rv-t">{r.text}</p>}
                </div>

                <footer className="rv-by">
                  <span className="rv-av" aria-hidden="true">{initials(r.name)}</span>
                  <span className="rv-id">
                    <b>{r.name}</b>
                    <span>{[r.role, r.company].filter(Boolean).join(', ')}</span>
                  </span>
                  {r.rating ? <Stars n={r.rating} /> : null}
                </footer>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

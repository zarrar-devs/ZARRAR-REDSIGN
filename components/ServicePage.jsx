'use client'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { SERVICES, SITE } from '../config.js'
import { gsap } from '../lib/gsap.js'
import { Link } from '../lib/router.jsx'
import Magnetic from './Magnetic.jsx'
import { Arrow } from './Icons.jsx'
import ServiceArt from './ServiceArt.jsx'

const Go = ({ back }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Words = ({ text }) => text.split(' ').map((w, i) => (
  <span className="sp-w" key={i}><span className="sp-wi">{w}</span></span>
))

/* /services/:id — hero (title lafz-lafz upar uthta hai) → What's included → How it works (dark) → More services.
   GSAP: intro timeline (ready hote hi chalti hai) + ScrollTrigger reveals. Text: src/config.js → SERVICES */
export default function ServicePage({ s, ready }) {
  const root = useRef(null)
  const intro = useRef(null)
  const idx = SERVICES.items.findIndex((x) => x.id === s.id)
  const others = SERVICES.items.filter((x) => x.id !== s.id)

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } })
      tl.from('.sp-wi', { yPercent: 118, rotate: 4, duration: 1.2, stagger: 0.08 })
        .from('.sp-fade', { y: 34, opacity: 0, duration: 1, stagger: 0.1 }, '-=0.9')
        .from('.sp-art', { y: 70, opacity: 0, rotate: 3, scale: 0.94, duration: 1.3 }, '-=1.1')
      intro.current = tl

      gsap.to('.sp-art', { yPercent: -9, ease: 'none', scrollTrigger: { trigger: '.sp-hero', start: 'top top', end: 'bottom top', scrub: true } })

      gsap.from('.sp-incl .sp-head > *', { y: 44, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1, scrollTrigger: { trigger: '.sp-incl', start: 'top 78%' } })
      gsap.utils.toArray('.sp-row').forEach((r) => {
        gsap.timeline({ scrollTrigger: { trigger: r, start: 'top 90%' }, defaults: { ease: 'power4.out' } })
          .from(r.querySelector('.sp-line'), { scaleX: 0, duration: 1.2, ease: 'power3.inOut' })
          .from(r.querySelectorAll('.sp-rn, h3, p'), { y: 44, opacity: 0, duration: 1, stagger: 0.08 }, '-=0.9')
      })
      gsap.from('.sp-flow .sp-head > *', { y: 44, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1, scrollTrigger: { trigger: '.sp-flow', start: 'top 75%' } })
      gsap.from('.sp-step', { y: 90, opacity: 0, duration: 1.2, ease: 'power4.out', stagger: 0.14, scrollTrigger: { trigger: '.sp-steps', start: 'top 85%' } })
      gsap.from('.sp-end > *', { y: 40, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1, scrollTrigger: { trigger: '.sp-end', start: 'top 92%' } })
      gsap.from('.sp-next .sp-kicker, .sp-card', { y: 60, opacity: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12, scrollTrigger: { trigger: '.sp-next', start: 'top 80%' } })
    }, root)
    return () => ctx.revert()
  }, [s.id])

  /* loader / curtain ke baad hi hero chalta hai */
  useEffect(() => { if (ready) intro.current?.delay(0.35).play() }, [ready, s.id])

  const num = String(idx + 1).padStart(2, '0')
  return (
    <article className="sp" ref={root}>
      <section className="sp-hero">
        <Link className="sp-back sp-fade" to="/#services"><Go back /> All services</Link>
        <p className="sp-kicker sp-fade"><i>{num}</i>{s.outcome}</p>
        <h1 className="sp-h" aria-label={s.title}><Words text={s.title} /></h1>

        <div className="sp-hero-row">
          <div className="sp-lede">
            <p className="sp-fade">{s.intro}</p>
            <div className="sp-cta sp-fade">
              <Magnetic as="a" strength={0.25} className="btn btn-primary" href={SITE.cta.href} target="_blank" rel="noreferrer">
                <span className="btn-t">{SITE.cta.label}</span><Arrow />
              </Magnetic>
              <a className="sp-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
          </div>
          <div className="sp-art"><ServiceArt kind={s.art} /></div>
        </div>
      </section>

      <section className="sp-incl">
        <div className="sp-head">
          <p className="sp-kicker"><i>—</i>What&rsquo;s included</p>
          <h2 className="sp-h2">Everything you need, nothing you don&rsquo;t.</h2>
        </div>
        <ol className="sp-rows">
          {s.items.map((it, i) => (
            <li className="sp-row" key={it.t}>
              <i className="sp-line" />
              <span className="sp-rn">{String(i + 1).padStart(2, '0')}</span>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sp-flow" data-dark>
        <div className="sp-head">
          <p className="sp-kicker"><i>—</i>How it works</p>
          <h2 className="sp-h2">Three steps, no surprises.</h2>
        </div>
        <ol className="sp-steps">
          {s.steps.map((st, i) => (
            <li className="sp-step" key={st.t}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <h3>{st.t}</h3>
              <p>{st.d}</p>
            </li>
          ))}
        </ol>
        <div className="sp-end">
          <p>Ready to start with {s.title.toLowerCase()}?</p>
          <Magnetic as="a" strength={0.25} className="btn btn-light" href={SITE.cta.href} target="_blank" rel="noreferrer">
            <span className="btn-t">{SITE.cta.label}</span><Arrow />
          </Magnetic>
        </div>
      </section>

      <section className="sp-next">
        <p className="sp-kicker"><i>—</i>More services</p>
        <div className="sp-next-grid">
          {others.map((o) => (
            <Link className="sp-card" to={`/services/${o.id}`} key={o.id} data-cursor="View">
              <span className="sp-card-art"><ServiceArt kind={o.art} /></span>
              <span className="sp-card-t"><small>{o.outcome}</small><b>{o.title}</b><em>{o.tagline}</em></span>
              <span className="sp-go" aria-hidden="true"><Go /></span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  )
}

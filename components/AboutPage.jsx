'use client'
import { useEffect, useRef } from 'react'
import { ABOUT, FOUNDER, SERVICES, SITE } from '../config.js'
import { Link } from '../lib/router.jsx'
import { useSiteReady } from './SiteContext.js'
import Story from './AboutStory.jsx'
import Connect from './AboutConnect.jsx'

/* /about — founder ka vision.
   Hero: andhere mein headline, laal gola us par ghoomta hai aur phir sab roshan ("hidden" se "seen"). */
export default function AboutPage() {
  const ready = useSiteReady()
  const root = useRef(null)

  useEffect(() => {
    /* nav ka rang dark hero ke hisaab se turant set ho */
    const poke = () => setTimeout(() => window.dispatchEvent(new Event('resize')), 60)
    poke()
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target) }
    }), { threshold: 0.5 })
    root.current.querySelectorAll('[data-seen]').forEach((el) => io.observe(el))
    return () => { io.disconnect(); poke() }
  }, [])

  const head = (
    <>
      <span>{FOUNDER.statement}</span>
      <p>The vision of {FOUNDER.name}, founder of {SITE.brand}</p>
    </>
  )

  return (
    <article className="ab" ref={root}>
      <section className={`ab-hero${ready ? ' is-ready' : ''}`} data-dark>
        <div className="ab-hero-in ab-dim" aria-hidden="true">{head}</div>
        <div className="ab-light">
          <h1 className="ab-sr">About ZARRAR and its founder, {FOUNDER.name}</h1>
          <div className="ab-hero-in">{head}</div>
        </div>
      </section>

      <Story />

      <section className="ab-vision" data-dark>
        <h2>{ABOUT.visionTitle}</h2>
        <p className="ab-big">{ABOUT.vision}</p>
        <ol>
          {ABOUT.goals.map((g) => (
            <li key={g.t} data-seen>
              <h3>{g.t}</h3>
              <p>{g.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ab-never">
        <h2>{ABOUT.neverTitle}</h2>
        <ul data-seen>
          {ABOUT.never.map((t, i) => <li key={t} style={{ '--i': i }}><s>{t}</s></li>)}
        </ul>
      </section>

      <Connect />

      <section className="ab-end">
        <h2>{ABOUT.closing}</h2>
        <a className="ab-btn" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>
        <nav aria-label="Services">
          {SERVICES.items.map((s) => (
            <Link key={s.id} to={`/services/${s.id}`}><b>{s.title}</b><span>{s.tagline}</span></Link>
          ))}
        </nav>
      </section>
    </article>
  )
}

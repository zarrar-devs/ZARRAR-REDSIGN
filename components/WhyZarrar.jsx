'use client'
import { useEffect, useRef } from 'react'
import { SITE } from '../config.js'
import { gsap } from '../lib/gsap.js'
import '../styles/why.css'

const LAYERS = ['deck', 'premotio', 'monument']
const POINTS = ['Designed around you, not a template', 'Smooth 3D motion as visitors scroll', 'Made to work on phone and laptop']

export default function WhyZarrar() {
  const root = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scroll = { trigger: '.wz-scene', start: 'top 90%', end: 'center 45%', scrub: 0.6 }
      /* scroll ke saath 3 screens 3D mein khulti hain */
      gsap.fromTo('.wz-stack', { rotateX: 0, rotateY: 0, rotateZ: 0 }, { rotateX: 48, rotateY: 0, rotateZ: -32, ease: 'none', scrollTrigger: { ...scroll } })
      gsap.utils.toArray('.wz-layer').forEach((el, i) => {
        gsap.fromTo(el, { z: i * 2 }, { z: (i - 1) * 110, ease: 'none', scrollTrigger: { ...scroll } })
      })
      gsap.from('.wz-copy>*', { opacity: 0, y: 36, duration: 0.9, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.wz-copy', start: 'top 80%', once: true } })
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="wz" ref={root} aria-labelledby="wz-title">
      <div className="wz-copy">
        <span className="wz-eyebrow">Why ZARRAR</span>
        <h2 id="wz-title">Not another WordPress template.</h2>
        <p>We build custom websites with 3D and motion, so visitors stop, look around and remember you.</p>
        <ul>{POINTS.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="wz-offer">
          <strong>Your first landing page concept is free.</strong>
          <span>No payment. No commitment.</span>
          <a className="ps-btn ps-light" href={SITE.cta.href} target="_blank" rel="noreferrer">Get my free concept</a>
        </div>
      </div>

      <div className="wz-scene" aria-hidden="true">
        <div className="wz-stack">
          {LAYERS.map((n) => <img className="wz-layer" key={n} src={`/personal/${n}.webp`} alt="" loading="lazy" />)}
        </div>
      </div>
    </section>
  )
}

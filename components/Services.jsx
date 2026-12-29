'use client'
import { useLayoutEffect, useRef } from 'react'
import { SERVICES, SITE } from '../config.js'
import { gsap } from '../lib/gsap.js'
import { Link } from '../lib/router.jsx'
import Magnetic from './Magnetic.jsx'
import { Arrow } from './Icons.jsx'

/* "What we do" — 3 cards (white / black / red). Image hamesha dikhti hai.
   Hover: black fill neeche se uthta hai. Click = /services/<id> */
export default function Services() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.sv-item', { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: 'power4.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.sv-list', start: 'top 85%' } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="sv" id="services" aria-labelledby="sv-h" ref={root}>
      <div className="sv-wrap">
        <header className="sv-head">
          <h2 className="sv-h" id="sv-h">{SERVICES.kicker}<em>.</em></h2>
          <p>{SERVICES.sub}</p>
        </header>

        <ul className="sv-list">
          {SERVICES.items.map((s) => (
            <li className="sv-item" key={s.id}>
              <Link to={`/services/${s.id}`} className="sv-card">
                <span className="sv-media">
                  <img src={s.img} alt="" width="1080" height="720" loading="lazy" />
                </span>
                <span className="sv-body">
                  <span className="sv-out">{s.outcome}</span>
                  <span className="sv-title">{s.title}</span>
                  <span className="sv-tag">{s.tagline}</span>
                </span>
                <span className="sv-more">
                  <span>See details</span>
                  <i><Arrow /></i>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="sv-foot">
          <p><b>{SERVICES.foot.text}</b><span>{SERVICES.foot.note}</span></p>
          <Magnetic as="a" strength={0.25} className="btn btn-light" href={SITE.cta.href} target="_blank" rel="noreferrer">
            <span className="btn-t">{SITE.cta.label}</span><Arrow />
          </Magnetic>
        </div>
      </div>
    </section>
  )
}

'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { NAV, SERVICES, SITE } from '../config.js'
import { navigate } from '../lib/router.jsx'
import { onScroll, startScroll, stopScroll } from '../lib/scroll.js'
import Magnetic from './Magnetic.jsx'
import { Arrow } from './Icons.jsx'

/* hover par text upar roll hota hai */
const Roll = ({ children }) => <span className="zn-roll"><span data-text={children}>{children}</span></span>

export default function Nav() {
  const ref = useRef(null)
  const pill = useRef(null)
  const path = usePathname()
  const [mega, setMega] = useState(false)
  const [menu, setMenu] = useState(false)
  const [pick, setPick] = useState(0)
  const close = () => { setMega(false); setMenu(false) }

  useEffect(close, [path])

  useEffect(() => {
    let raf = 0
    const check = () => {
      const nav = ref.current
      if (!nav) return
      nav.toggleAttribute('data-scrolled', window.scrollY > 40)
      nav.toggleAttribute('data-on-dark', [...document.querySelectorAll('[data-dark]')].some((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= 44 && r.bottom >= 44
      }))
    }
    const off = onScroll(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; check() }) })
    const key = (e) => e.key === 'Escape' && close()
    const out = (e) => !ref.current.contains(e.target) && close()
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', out)
    return () => { off(); cancelAnimationFrame(raf); document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', out) }
  }, [])

  useEffect(() => {
    if (!menu) return
    stopScroll()
    return () => startScroll()
  }, [menu])

  const go = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    close()
    navigate(href)
  }
  const link = (href) => ({ href, onClick: (e) => go(e, href), 'aria-current': path === href ? 'page' : undefined })

  /* links ke peeche phisalne wali pill */
  const slide = (e) => Object.assign(pill.current.style, { opacity: 1, width: `${e.currentTarget.offsetWidth}px`, transform: `translateX(${e.currentTarget.offsetLeft}px)` })
  /* bar par mouse ke saath red roshni */
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`)
  }

  return (
    <header className="zn" ref={ref} data-open={mega || menu ? '' : undefined}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setMega(false)}>
      <div data-reveal>
        <div className="zn-bar" onPointerMove={glow}>
          <a className="zn-brand" {...link('/')}>{SITE.brand}<b>.</b></a>

          <nav className="zn-links" aria-label="Primary" onPointerLeave={() => { pill.current.style.opacity = 0 }}>
            <i className="zn-pill" ref={pill} aria-hidden="true" />
            <button type="button" aria-expanded={mega}
              onPointerEnter={(e) => { slide(e); if (e.pointerType === 'mouse') setMega(true) }}
              onClick={(e) => setMega(e.nativeEvent.pointerType === 'mouse' ? true : !mega)}>
              <Roll>Services</Roll><i className="zn-plus" aria-hidden="true" />
            </button>
            {NAV.map((l) => (
              <a key={l.href} {...link(l.href)} onPointerEnter={(e) => { slide(e); setMega(false) }}><Roll>{l.label}</Roll></a>
            ))}
          </nav>

          <Magnetic as="a" strength={0.3} className="zn-cta" href={SITE.cta.href} onClick={close}>
            <Roll>{SITE.cta.label}</Roll><Arrow />
          </Magnetic>
          <button type="button" className="zn-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /></button>
        </div>
      </div>

      <div className={`zn-mega${mega ? ' is-open' : ''}`}>
        <div className="zn-mega-box">
          <ul>
            {SERVICES.items.map((s, i) => (
              <li key={s.id} style={{ '--i': i }}>
                <a {...link(`/services/${s.id}`)} onPointerEnter={() => setPick(i)} onFocus={() => setPick(i)}>
                  <b>{s.title}</b><small>{s.tagline}</small><Arrow />
                </a>
              </li>
            ))}
          </ul>
          <div className="zn-shot" aria-hidden="true">
            {SERVICES.items.map((s, i) => <img key={s.id} src={s.img} alt="" className={pick === i ? 'is-on' : ''} />)}
          </div>
        </div>
      </div>

      <nav className={`zn-sheet${menu ? ' is-open' : ''}`} aria-label="Mobile" data-lenis-prevent>
        {[...SERVICES.items.map((s) => [`/services/${s.id}`, s.title]), ...NAV.map((l) => [l.href, l.label])].map(([href, label], i) => (
          <a key={href} style={{ '--i': i }} {...link(href)}>{label}</a>
        ))}
        <a className="zn-sheet-cta" style={{ '--i': 5 }} href={SITE.cta.href} onClick={close}>{SITE.cta.label}</a>
      </nav>
    </header>
  )
}

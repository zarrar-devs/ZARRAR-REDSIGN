'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Loader from './Loader/Loader.jsx'
import Cursor from './Cursor.jsx'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import ExpertModal from './ExpertModal.jsx'
import { SiteReady } from './SiteContext.js'
import { SITE } from '../config.js'
import { gsap, ScrollTrigger } from '../lib/gsap.js'
import { setNavigator } from '../lib/router.jsx'
import { initScroll, onScroll, smoothScrollTo, startScroll, stopScroll } from '../lib/scroll.js'

export default function Shell({ children }) {
  // runKey badalne se Loader dobara mount hota hai (= replay)
  const [runKey, setRunKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const bar = useRef(null)
  const curtain = useRef(null)
  const pendingHash = useRef(null)
  const busy = useRef(false)
  const firstPath = useRef(true)

  const router = useRouter()
  const path = usePathname()
  const pathRef = useRef(path)
  pathRef.current = path
  const arrived = useRef(null) // naya page render hote hi curtain uthao

  const handleDone = useCallback(() => setLoading(false), [])
  const replay = () => {
    if (path !== '/') router.push('/')
    smoothScrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    setLoading(true)
    setRunKey((k) => k + 1)
  }

  /* Lenis (GSAP ticker par) — poore page par smooth scroll */
  useEffect(() => initScroll(), [])

  /* loader chalte waqt scroll band, khatam hote hi khul jaye */
  useEffect(() => {
    if (loading) { window.scrollTo(0, 0); stopScroll() }
    else { startScroll() }
  }, [loading])

  /* top par patli red progress line */
  useEffect(() => {
    return onScroll((y) => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`
    })
  }, [])

  /* page badalna: curtain neeche se uthta hai → route badalta hai → curtain upar nikal jata hai.
     Same page par #anchor ho to bas smooth scroll. */
  useEffect(() => {
    setNavigator((to) => {
      const [p0, hash] = to.split('#')
      const p = (p0 || '/').replace(/\/+$/, '') || '/'
      if (p === pathRef.current || (p === '/' && hash && document.getElementById(hash))) {
        if (hash) smoothScrollTo('#' + hash); else smoothScrollTo(0)
        return
      }
      if (busy.current) return
      pendingHash.current = hash || null
      const el = curtain.current
      if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) { router.push(p, { scroll: false }); return }
      busy.current = true
      stopScroll()
      gsap.timeline()
        .set(el, { display: 'grid', yPercent: 100 })
        .to(el, { yPercent: 0, duration: 0.7, ease: 'power4.inOut' })
        .add(() => {
          let done = false
          const lift = () => {
            if (done) return
            done = true; arrived.current = null
            gsap.timeline()
              .to(el, { yPercent: -100, duration: 0.8, ease: 'power4.inOut', delay: 0.2 })
              .set(el, { display: 'none' })
              .add(() => { busy.current = false; startScroll() })
          }
          arrived.current = lift
          setTimeout(lift, 4000) // slow network par atke nahi
          router.push(p, { scroll: false })
        })
    })
  }, [])

  /* route badla: top par jao (ya #anchor par), title, inview observers, ScrollTrigger refresh */
  useEffect(() => {
    if (!firstPath.current) {
      smoothScrollTo(0, { immediate: true }); window.scrollTo(0, 0)
      const h = pendingHash.current
      /* curtain ke peeche scroll abhi ruka hota hai, is liye force */
      if (h) setTimeout(() => smoothScrollTo('#' + h, { immediate: true, force: true }), 80)
    }
    firstPath.current = false
    pendingHash.current = null
    arrived.current?.()

    const els = document.querySelectorAll('[data-inview]')
    const io = new IntersectionObserver((list) => {
      list.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target) } })
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    const t = setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [path]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {loading && <Loader key={runKey} onDone={handleDone} config={{ brand: SITE.brand }} />}

      <Cursor />
      <div className="progress" ref={bar} aria-hidden="true" />
      <Nav />

      <main id="site"><SiteReady.Provider value={!loading}>{children}</SiteReady.Provider></main>
      <Footer onReplay={replay} />
      <ExpertModal />

      <div className="curtain" ref={curtain} aria-hidden="true"><span>{SITE.brand}</span></div>
    </>
  )
}

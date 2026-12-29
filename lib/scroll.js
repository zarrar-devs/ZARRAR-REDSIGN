/* ════════════════════════════════════════════════════════════
   Smooth scroll (Lenis) + ek chhota pub/sub.
   Components `onScroll(fn)` se subscribe karte hain — fn(y, velocity)
   har frame par Lenis ke raf ke andar hi chalta hai (1-frame lag nahi).
   prefers-reduced-motion par Lenis band, native scroll.
   ════════════════════════════════════════════════════════════ */
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap.js'

let lenis = null
const subs = new Set()
const emit = (y, v = 0) => subs.forEach((fn) => fn(y, v))

export function initScroll() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

  const onResize = () => emit(window.scrollY, 0)
  window.addEventListener('resize', onResize)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    const onNative = () => emit(window.scrollY, 0)
    window.addEventListener('scroll', onNative, { passive: true })
    return () => {
      window.removeEventListener('scroll', onNative)
      window.removeEventListener('resize', onResize)
    }
  }

  lenis = new Lenis({
    lerp: 0.075,          // chhota = zyada "buttery"
    wheelMultiplier: 0.95,
    touchMultiplier: 1.35,
    smoothWheel: true,
  })
  lenis.on('scroll', (l) => { emit(l.scroll, l.velocity); ScrollTrigger.update() })

  // Lenis GSAP ke ticker par chalta hai: ek hi raf, ScrollTrigger aur Lenis hamesha sync
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    window.removeEventListener('resize', onResize)
    lenis.destroy()
    lenis = null
  }
}

export function onScroll(fn) {
  subs.add(fn)
  fn(window.scrollY, 0)
  return () => subs.delete(fn)
}

export const stopScroll = () => lenis && lenis.stop()
export const startScroll = () => lenis && lenis.start()

export function smoothScrollTo(target, opts = {}) {
  if (lenis && opts.immediate) lenis.resize() // naye page ki height turant naapo
  if (lenis) return lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts })
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: opts.immediate ? 'instant' : 'smooth' })
  else document.querySelector(target)?.scrollIntoView({ behavior: opts.immediate ? 'instant' : 'smooth' })
}

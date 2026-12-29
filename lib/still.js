/* "still" = pinned scroll scenes band: reduced motion, ya screen itni chhoti (landscape phone) ke scene fit na ho. */
import { useEffect, useState } from 'react'
import { ScrollTrigger } from './gsap.js'

const QUERY = '(prefers-reduced-motion: reduce), (max-height: 520px)'

export function useStill() {
  const [still, setStill] = useState(false)
  useEffect(() => {
    const m = window.matchMedia(QUERY)
    const set = () => setStill(m.matches)
    set()
    m.addEventListener('change', set)
    return () => m.removeEventListener('change', set)
  }, [])
  /* page ki height badalti hai, neeche ke triggers dobara naapo */
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 100)
    return () => clearTimeout(t)
  }, [still])
  return still
}

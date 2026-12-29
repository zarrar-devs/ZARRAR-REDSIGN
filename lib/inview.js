/* ════════════════════════════════════════════════════════════
   useReplayInView — element jab screen par aaye to onIn(), jab poora
   bahar nikal jaye to onOut(). Isi wajah se animation HAR BAAR dobara chalti hai
   jab banda footer tak wapas pahunchta hai (data-inview sirf ek baar chalta hai).
   ════════════════════════════════════════════════════════════ */
import { useEffect, useRef } from 'react'

export function useReplayInView(ref, { onIn, onOut, enter = 0.3 } = {}) {
  const cb = useRef({ onIn, onOut })
  cb.current = { onIn, onOut }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let active = false
    const io = new IntersectionObserver(
      (list) => {
        const en = list[list.length - 1]
        if (!active && en.intersectionRatio >= enter) {
          active = true
          cb.current.onIn?.()
        } else if (active && !en.isIntersecting) {
          active = false
          cb.current.onOut?.()
        }
      },
      { threshold: [0, enter] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, enter])
}

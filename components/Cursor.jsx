'use client'
import { useEffect, useRef, useState } from 'react'

/* Custom cursor — red dot; link/button par ring; `data-cursor="Text"` wale element par label bubble.
   Touch devices par render hi nahi hota. */
export default function Cursor() {
  const dot = useRef(null)
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState('')
  const [fine, set_fine] = useState(false)
  useEffect(() => set_fine(matchMedia('(hover:hover) and (pointer:fine)').matches), [])

  useEffect(() => {
    if (!fine) return
    const el = dot.current
    const html = document.documentElement
    html.classList.add('has-cursor')
    let tx = -100, ty = -100, x = -100, y = -100, raf = 0, seen = false

    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY
      if (!seen) { seen = true; x = tx; y = ty; el.classList.add('is-ready') }
    }
    const onOver = (e) => {
      const t = e.target.closest?.('[data-cursor], a, button')
      if (!t) { setMode(''); setLabel(''); return }
      const l = t.getAttribute('data-cursor')
      if (l) { setMode('label'); setLabel(l) } else { setMode('link'); setLabel('') }
    }
    const loop = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerover', onOver, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove); removeEventListener('pointerover', onOver)
      html.classList.remove('has-cursor')
    }
  }, [fine])

  if (!fine) return null
  return (
    <div ref={dot} className="cursor" data-mode={mode} aria-hidden="true">
      <span className="cursor-in"><i>{label}</i></span>
    </div>
  )
}

'use client'
import { useEffect, useRef } from 'react'

/* Cursor ki taraf halka sa khinchne wala wrapper (sirf mouse/trackpad par).
   CSS vars (--mx/--my) set karta hai, transition `.mag` class se aati hai. */
export default function Magnetic({ as: Tag = 'span', strength = 0.3, className = '', children, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      el.classList.add('mag-live')
      el.style.setProperty('--mx', `${((e.clientX - (r.left + r.width / 2)) * strength).toFixed(1)}px`)
      el.style.setProperty('--my', `${((e.clientY - (r.top + r.height / 2)) * strength).toFixed(1)}px`)
    }
    const leave = () => {
      el.classList.remove('mag-live')
      el.style.removeProperty('--mx'); el.style.removeProperty('--my')
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [strength])

  return <Tag ref={ref} className={`mag ${className}`} {...rest}>{children}</Tag>
}

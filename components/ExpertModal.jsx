'use client'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '../config.js'
import { startScroll, stopScroll } from '../lib/scroll.js'
import ContactForm from './ContactForm.jsx'

/* Site par jo bhi link href={SITE.cta.href} use karta hai, woh yeh popup kholta hai */
export default function ExpertModal() {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest?.(`a[href="${SITE.cta.href}"]`)) return
      e.preventDefault()
      setOpen(true)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  useEffect(() => {
    if (!open) return
    ref.current.showModal()
    stopScroll()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = ''; startScroll() }
  }, [open])

  return (
    <dialog ref={ref} className="talk" aria-labelledby="talk-title" data-lenis-prevent
      onClose={() => setOpen(false)} onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
      {open && (
        <div className="talk-box">
          <button type="button" className="talk-x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
          <h2 id="talk-title">{SITE.cta.label}</h2>
          <p>Tell us a little and we’ll take it from there.</p>
          <ContactForm />
        </div>
      )}
    </dialog>
  )
}

'use client'
import { useEffect, useRef, useState } from 'react'
import '../styles/namesearch.css'

/* Hero ki ek line wali pill: naam search hota hai, kharab results reel ki tarah ghoomte hain,
   phir icon se kala rang phail kar pill ko "aap ki website" bana deta hai.
   Click ya type karte hi control visitor ka. */
const DEMO = 'Your Name'
const REEL = ['200+ profiles', 'Wrong person', 'Broken link', 'No website found']

export default function NameSearch({ you, setYou }) {
  const input = useRef(null)
  const [auto, setAuto] = useState(true)
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState('type')

  const name = (!auto && you.trim()) || DEMO
  const domain = `${name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourname'}.com`
  const first = name.split(/\s+/)[0]

  useEffect(() => {
    if (!auto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setAuto(false); setPhase('site'); return }
    let t, i = 0
    /* hero nazar na aa raha ho to ruk jao */
    const wait = (ms, fn) => {
      t = setTimeout(() => (document.hidden || window.scrollY > window.innerHeight * 0.6 ? wait(600, fn) : fn()), ms)
    }
    const start = () => { i = 0; setTyped(''); setPhase('type'); wait(500, type) }
    const type = () => { setTyped(DEMO.slice(0, ++i)); wait(i < DEMO.length ? 75 : 350, i < DEMO.length ? type : none) }
    const none = () => { setPhase('none'); wait(3000, site) }
    const site = () => { setPhase('site'); wait(4500, start) }
    start()
    return () => clearTimeout(t)
  }, [auto])

  /* typing rukte hi website aa jati hai */
  useEffect(() => {
    if (auto || !you.trim()) return
    const t = setTimeout(() => setPhase('site'), 1900)
    return () => clearTimeout(t)
  }, [you, auto])

  const takeOver = (next) => {
    setAuto(false)
    setPhase((p) => next || (p === 'type' ? 'none' : p))
  }

  return (
    <div className={`ns is-${phase}${auto ? ' is-auto' : ''}`}>
      <form className="ns-pill" role="search" onSubmit={(e) => { e.preventDefault(); takeOver('site'); input.current.blur() }}>
        <span className="ns-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" /></svg>
          <b>{name.charAt(0).toUpperCase()}</b>
        </span>

        <label className="ns-field">
          <span className="ns-line">
            <input ref={input} value={auto ? typed : you} maxLength={28} placeholder={auto ? '' : 'Type your name'}
              aria-label="Type your name to preview your search result" autoComplete="off" spellCheck="false" enterKeyHint="search"
              onFocus={() => takeOver()} onChange={(e) => { setYou(e.target.value); takeOver('none') }} />
            {auto && <span className="ns-caret" aria-hidden="true"><i>{typed}</i></span>}
          </span>
          <span className="ns-domain" aria-hidden="true">{domain}</span>
        </label>

        <span className="ns-thumb" aria-hidden="true"><span><b>{first}</b><i /><i /></span></span>

        <button type="button" className="ns-status" aria-label="Compare with and without a website"
          onClick={() => takeOver(phase === 'site' ? 'none' : 'site')}>
          <span className="ns-wait" aria-hidden="true">Searching…</span>
          <span className="ns-bad" aria-hidden="true">
            <span className="ns-reel">{REEL.map((x) => <em key={x}>{x}</em>)}</span>
          </span>
          <span className="ns-good" aria-hidden="true"><i /><span className="ns-long">Your site shows up first</span><span className="ns-short">Shows up first</span></span>
        </button>
      </form>
      <p className="ns-hint">Type your name to try it</p>
      <span className="ns-sr" aria-live="polite">{auto ? '' : phase === 'site' ? `${domain}: your site shows up first` : 'No website found'}</span>
    </div>
  )
}

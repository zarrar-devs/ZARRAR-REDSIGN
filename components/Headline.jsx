'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HEADLINE } from '../config.js'
import { Tile } from './Icons.jsx'

/* "We build your / [icon] <rotating phrase>"
   - `entered` false  → sab kuch chhupa hua (loader chal raha hai)
   - `entered` true   → "We build your" akshar-akshar karke upar uthta hai,
                        phir icon tile spring ke saath aata hai aur phrase ke akshar blur se khulte hain
   - phrase box ki width measure hoti hai, isliye line smoothly re-center hoti hai */
export default function Headline({ cur, prev, entered }) {
  const { lead, items } = HEADLINE
  const [widths, setWidths] = useState([])
  const [ready, setReady] = useState(false)
  const [intro, setIntro] = useState(false)
  const measure = useRef(null)

  useLayoutEffect(() => {
    const run = () => {
      if (!measure.current) return
      setWidths([...measure.current.children].map((n) => Math.ceil(n.offsetWidth) + 3))
    }
    run()
    const raf = requestAnimationFrame(() => setReady(true))
    document.fonts?.ready.then(run)
    addEventListener('resize', run)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', run) }
  }, [])

  /* entry ke dauraan phrase/tile thoda ruk kar aate hain (lead pehle) */
  useEffect(() => {
    if (!entered) { setIntro(false); return }
    setIntro(true)
    const id = setTimeout(() => setIntro(false), 3000)
    return () => clearTimeout(id)
  }, [entered])

  const stateOf = (i) => (!entered ? 'idle' : i === cur ? 'in' : i === prev ? 'out' : 'idle')

  return (
    <h1 className="hl" data-in={entered ? '' : undefined} data-intro={intro ? '' : undefined}
      aria-label={items.map((it) => `${lead} ${it.text}.`).join(' ')}>
      <span className="hl-l1" aria-hidden="true">
        {[...lead].map((ch, k) => (
          <span key={k} className="ch" style={{ '--i': k }}>{ch === ' ' ? '\u00A0' : ch}</span>
        ))}
      </span>{' '}

      <span className="hl-l2" aria-hidden="true">
        <span className="tiles">
          {items.map((it, i) => (
            <Tile key={it.text} name={it.icon} data-state={stateOf(i)} />
          ))}
        </span>

        <span className={`pbox${ready ? ' is-ready' : ''}`} style={widths[cur] ? { '--w': `${widths[cur]}px` } : undefined}>
          {items.map((it, i) => (
            <span key={it.text} className="phrase" data-state={stateOf(i)}>
              {[...it.text].map((ch, k) => (
                <span key={k} className="ch" style={{ '--i': k }}>{ch === ' ' ? '\u00A0' : ch}</span>
              ))}{' '}
            </span>
          ))}
        </span>

        {/* sirf width naapne ke liye */}
        <span className="pmeasure" ref={measure}>
          {items.map((it) => <span key={it.text} data-t={it.text} />)}
        </span>
      </span>
    </h1>
  )
}

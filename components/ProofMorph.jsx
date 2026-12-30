'use client'
import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { MORPH, toSlug } from './proofData.js'

/* Scene 1: bikhre hue search results scroll ke saath palat kar ek website ban jate hain. */

/* har card ka shuruaati thikana: canvas ka x%, y%, ghumao, size */
const SCATTER = [[.39, .13, -6, .74], [.62, .38, 4.5, .7], [.38, .64, -3.5, .72], [.61, .88, 6, .7]]
const BEFORE = 'The visitor has to guess who you are.'
const AFTER = 'The visitor understands you, then gets in touch.'

function Junk({ m, name }) {
  return (
    <div className="pm-face pm-junk">
      <i className="pm-ava">?</i>
      <div>
        <small>{m.url}</small>
        <b>{m.junk}</b>
        <span className="pm-skel" /><span className="pm-skel" />
      </div>
      <em>Is this {name === 'Your Name' ? 'you' : name.split(/\s+/)[0]}?</em>
    </div>
  )
}

function Art({ i, name }) {
  if (i === 0) return <div className="pm-art pm-mono">{name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()}</div>
  if (i === 1) return <div className="pm-art pm-road"><i /><i /><i /><i /></div>
  if (i === 2) return <div className="pm-art pm-tiles"><i /><i /><i /></div>
  return <div className="pm-art pm-call">Contact</div>
}

function Site({ m, i, name }) {
  return (
    <div className={`pm-face pm-site pm-s${i}`}>
      <div className="pm-txt">
        <small>{m.title}</small>
        <b style={i === 0 ? { '--len': Math.max(8, name.length) } : undefined}>{i === 0 ? name : m.sub}</b>
        {i === 0 && <span>{m.sub}</span>}
      </div>
      <Art i={i} name={name} />
    </div>
  )
}

const Search = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" /></svg>
)

export default function ProofMorph({ name, still }) {
  const track = useRef(null)
  const slug = toSlug(name === 'Your Name' ? '' : name)

  useEffect(() => {
    if (still) return
    const ctx = gsap.context((self) => {
      const q = self.selector
      const canvas = q('.pm-canvas')[0]
      const list = q('.pm-slots')[0]
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: track.current, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true },
      })
      q('.pm-card').forEach((card, i) => {
        const slot = card.parentElement
        const [fx, fy, r, s] = SCATTER[i]
        const dx = () => fx * canvas.offsetWidth - (list.offsetLeft + slot.offsetLeft + slot.offsetWidth / 2)
        const dy = () => fy * canvas.offsetHeight - (list.offsetTop + slot.offsetTop + slot.offsetHeight / 2)
        const from = { x: dx, y: dy, rotation: r, scale: s, rotationX: 0 }
        gsap.set(card, from)
        /* pehle halka sa tairna */
        tl.fromTo(card, from, { x: () => dx() + (i % 2 ? -14 : 14), y: () => dy() + (i % 2 ? 8 : -8), rotation: r * 0.45, scale: s, rotationX: 0, duration: 12, ease: 'none', immediateRender: false }, 0)
        tl.to(card, { x: 0, y: 0, rotation: 0, scale: 1, rotationX: 180, duration: 26 }, 12 + i * 10)
      })
      tl.fromTo(q('.pm-frame'), { opacity: 0, scale: 1.14 }, { opacity: 1, scale: 1, duration: 30 }, 16)
        .fromTo(q('.pm-before'), { opacity: 1, yPercent: 0 }, { opacity: 0, yPercent: -40, duration: 9 }, 34)
        .fromTo(q('.pm-after'), { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, duration: 9 }, 43)
        .fromTo(q('.pm-meter i'), { scaleX: 0.03 }, { scaleX: 1, duration: 70, ease: 'none' }, 8)
        .fromTo(q('.pm-glow'), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 36 }, 44)
        .fromTo(q('.pm-win'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 8 }, 68)
        .to({}, { duration: 1 }, 99)
    }, track)
    return () => ctx.revert()
  }, [still])

  if (still) {
    return (
      <div className="pm pm-is-still">
        <div className="pm-panel">
          <h3><small>Without a website</small>{' '}{BEFORE}</h3>
          {MORPH.map((m) => <div className="pm-slot" key={m.junk}><div className="pm-card"><Junk m={m} name={name} /></div></div>)}
        </div>
        <div className="pm-panel">
          <h3><small>With your website</small>{' '}{AFTER}</h3>
          {MORPH.map((m, i) => <div className="pm-slot" key={m.title}><div className="pm-card"><Site m={m} i={i} name={name} /></div></div>)}
        </div>
      </div>
    )
  }

  return (
    <div className="pm" ref={track}>
      <div className="pm-stage">
        <i className="pm-glow" aria-hidden="true" />
        <div className="pm-head">
          <h3 className="pm-before"><small>Without a website</small>{' '}{BEFORE}</h3>
          <h3 className="pm-after"><small>With your website</small>{' '}{AFTER}</h3>
        </div>
        <div className="pm-search"><Search /><span>{name}</span></div>
        <div className="pm-canvas">
          <div className="pm-frame" aria-hidden="true">
            <div className="pf-bar"><i /><i /><i /><span>{slug}.com</span></div>
          </div>
          <div className="pm-slots">
            {MORPH.map((m, i) => (
              <div className="pm-slot" key={m.title}>
                <div className="pm-card"><Junk m={m} name={name} /><Site m={m} i={i} name={name} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="pm-foot">
          <div className="pm-meter" aria-hidden="true"><i /><span>Guessing</span><span>Understands</span><span>Gets in touch</span></div>
          <p className="pm-win">Your site shows up first</p>
        </div>
      </div>
    </div>
  )
}

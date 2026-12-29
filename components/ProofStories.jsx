'use client'
import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '../lib/gsap.js'
import { smoothScrollTo } from '../lib/scroll.js'
import { PARTS, PEOPLE } from './proofData.js'

/* Scene 2: teen examples. Scroll = website ke andar scroll. 3 log × 4 hisse = 12 qadam. */
const STEPS = PEOPLE.length * 4
const LEAD = 0.6 // agli window itna pehle se upar aana shuru karti hai
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t) => t * t * (3 - 2 * t)

function WorkArt({ art }) {
  const n = { lines: 4, books: 5, wave: 14, grid: 9, book: 0 }[art]
  return <span className={`pf-art pf-art-${art}`} aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i }} />)}</span>
}

function Page({ p, part, pageRef }) {
  const on = (i) => (part === null || part === i ? ' on' : '')
  return (
    <div className="pf-page" ref={pageRef}>
      <div className={`pf-sec pf-who${on(0)}`}>
        <em>{PARTS[0]}</em>
        <div className="pf-badge">
          <svg viewBox="0 0 100 100">
            <path id={`ring-${p.id}`} d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0" />
            <text><textPath href={`#ring-${p.id}`} textLength="240">{p.role.toUpperCase()} •</textPath></text>
          </svg>
          <b>{p.initials}</b>
        </div>
        <strong>{p.name}</strong>
        <span>{p.line}</span>
      </div>
      <div className={`pf-sec pf-road${on(1)}`}>
        <em>{PARTS[1]}</em>
        <ol>{p.journey.map(([y, t]) => <li key={y}><b>{y}</b><span>{t}</span></li>)}</ol>
      </div>
      <div className={`pf-sec pf-work${on(2)}`}>
        <em>{PARTS[2]}</em>
        <div>{p.work.map(([t, art], i) => <div key={t} className={`pf-item pf-item-${art}`} style={{ '--i': i }}><WorkArt art={art} /><b>{t}</b></div>)}</div>
      </div>
      <div className={`pf-sec pf-next${on(3)}`}>
        <em>{PARTS[3]}</em>
        <i className="pf-rings" />
        <strong>{p.next}</strong>
        <span>{p.domain}</span>
      </div>
    </div>
  )
}

function Window({ p, part, screenRef, pageRef, winRef, style }) {
  return (
    <div className={`pf-window pf-${p.id}`} ref={winRef} style={style} aria-hidden="true">
      <div className="pf-bar"><i /><i /><i /><span>{p.domain}</span></div>
      <div className="pf-screen" ref={screenRef}><Page p={p} part={part} pageRef={pageRef} /></div>
    </div>
  )
}

const Visit = ({ p }) => (
  <a className="pf-visit" href={p.url} target="_blank" rel="noopener noreferrer">See the real website<span aria-hidden="true"> ↗</span></a>
)

export default function ProofStories({ still }) {
  const track = useRef(null)
  const ghost = useRef(null)
  const wins = useRef([])
  const screens = useRef([])
  const pages = useRef([])
  const fills = useRef([])
  const st = useRef(null)
  const [at, setAt] = useState({ who: 0, part: 0 })
  const p = PEOPLE[at.who]

  useEffect(() => {
    if (still) return
    let offs = []
    const measure = () => {
      offs = pages.current.map((page, i) => {
        const box = screens.current[i].offsetHeight
        const max = Math.max(0, page.offsetHeight - box)
        return Array.from(page.children, (el) => clamp(el.offsetTop - (box - el.offsetHeight) / 2, 0, max))
      })
    }
    const render = (progress) => {
      if (!ghost.current) return // still mode par switch hote waqt DOM hat chuka hota hai
      const s = Math.min(progress * STEPS, STEPS - 0.001)
      const enter = PEOPLE.map((_, i) => (i === 0 ? 1 : ease(clamp((s - (i * 4 - LEAD)) / LEAD))))
      PEOPLE.forEach((_, i) => {
        const win = wins.current[i]
        const above = enter[i + 1] || 0
        const below = enter[i + 2] || 0
        win.style.transform = `translate3d(0,${(1 - enter[i]) * 115}%,0) translateY(${-14 * above - 10 * below}px) scale(${1 - 0.06 * above - 0.05 * below})`
        win.style.visibility = enter[i] > 0 && below < 1 ? 'visible' : 'hidden'
        win.style.setProperty('--dim', (above * 0.6).toFixed(3))
        /* 65% ruko, 35% mein agle hisse tak jao */
        const local = clamp(s - i * 4, 0, 3.999)
        const k = Math.floor(local)
        const o = offs[i]
        const y = o[k] + ((o[k + 1] ?? o[k]) - o[k]) * ease(clamp((local - k - 0.65) / 0.35))
        pages.current[i].style.transform = `translate3d(0,${-y}px,0)`
        win.style.setProperty('--road', clamp((s - i * 4 - 0.7) / 1.1).toFixed(3))
      })
      fills.current.forEach((el, n) => { el.style.transform = `scaleX(${clamp(s - n).toFixed(3)})` })
      ghost.current.style.transform = `translate3d(${-progress * 62}%,0,0)`
      const who = enter.reduce((w, t, i) => (t >= 0.5 ? i : w), 0)
      /* highlight page ke saath hi badle: move 65%→100% hota hai, beech 82.5% par */
      const part = clamp(Math.floor(s - who * 4 + 0.175), 0, 3)
      setAt((a) => (a.who === who && a.part === part ? a : { who, part }))
    }
    measure()
    st.current = ScrollTrigger.create({
      trigger: track.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => { measure(); render(self.progress) },
    })
    render(st.current.progress)
    const ro = new ResizeObserver(() => { measure(); render(st.current.progress) })
    screens.current.forEach((el) => ro.observe(el))
    pages.current.forEach((el) => ro.observe(el))
    return () => { ro.disconnect(); st.current.kill() }
  }, [still])

  const go = (step) => smoothScrollTo(Math.round(st.current.start + (step / STEPS) * (st.current.end - st.current.start)))
  const skip = () => smoothScrollTo(Math.round(st.current.end + window.innerHeight))

  if (still) {
    return (
      <div className="pfs-still">
        {PEOPLE.map((x) => (
          <article key={x.id}>
            <h3>{x.lesson}</h3>
            <p className="pfs-by">{x.name}, {x.role}. {x.note}</p>
            <Window p={x} part={null} />
            <ol>{x.finds.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
            <Visit p={x} />
          </article>
        ))}
      </div>
    )
  }

  const [title, why] = p.finds[at.part]
  return (
    <div className="pfs" ref={track} style={{ '--steps': STEPS }}>
      <div className={`pfs-stage pfs-${p.id}`}>
        <div className="pfs-ghost" aria-hidden="true"><div ref={ghost}>{PEOPLE.map((x) => <span key={x.id}>{x.short}</span>)}</div></div>

        <div className="pfs-tabs" role="group" aria-label="Choose an example">
          {PEOPLE.map((x, i) => (
            <button key={x.id} aria-pressed={i === at.who} onClick={() => go(i * 4 + 0.15)}>
              <b><span className="pf-full">{x.name}</span><span className="pf-short">{x.short}</span></b>
              <span className="pfs-segs" aria-hidden="true">
                {PARTS.map((n, j) => <i key={n}><i ref={(el) => { if (el) fills.current[i * 4 + j] = el }} /></i>)}
              </span>
            </button>
          ))}
        </div>

        <header className="pfs-lesson" key={p.id}>
          <h3>{p.lesson}</h3>
          <p>{p.name}, {p.role}. {p.note}</p>
        </header>

        <div className="pfs-deck">
          {PEOPLE.map((x, i) => (
            <Window key={x.id} p={x} part={i === at.who ? at.part : -1} style={{ zIndex: i + 1 }}
              winRef={(el) => { if (el) wins.current[i] = el }}
              screenRef={(el) => { if (el) screens.current[i] = el }}
              pageRef={(el) => { if (el) pages.current[i] = el }} />
          ))}
        </div>

        <div className="pfs-info">
          <div className="pfs-find" key={`${at.who}-${at.part}`}>
            <span className="pfs-num" aria-hidden="true">0{at.part + 1}</span>
            <h4>{title}</h4>
            <p>{why}</p>
          </div>
          <div className="pfs-dots" role="group" aria-label="What a visitor finds">
            {p.finds.map(([t], j) => <button key={t} aria-label={t} aria-pressed={j === at.part} onClick={() => go(at.who * 4 + j + 0.3)}><span>{PARTS[j]}</span></button>)}
          </div>
          <div className="pfs-links">
            <Visit p={p} />
            <button className="pfs-skip" onClick={skip}>Skip examples ↓</button>
          </div>
          <p className="pfs-note">Simplified illustration, not a screenshot.</p>
        </div>
      </div>
    </div>
  )
}

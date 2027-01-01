'use client'
import { useEffect, useRef, useState } from 'react'
import { ABOUT, FOUNDER, SITE } from '../config.js'

/* "Why ZARRAR exists" — teen chapters, aur saath ek search result jo kahani dikhata hai:
   0 = achha banda sab se neeche, 1 = us ka kaam nazar aata hai, 2 = wo upar aa jata hai.
   Ye sirf misaal hai, kisi asli search ya client ki nahi. */
const ROWS = [
  { id: 'loud', name: 'Posts every day', sub: 'Big claims, little proof' },
  { id: 'neat', name: 'Clear website', sub: 'Half the experience' },
  { id: 'you', name: 'You', sub: 'Years of real work' },
]
const STATES = [
  { order: { neat: 0, loud: 1, you: 2 }, badge: ['neat', 'Gets the call'], tags: ['Old profile', 'No website'] },
  { order: { neat: 0, loud: 1, you: 2 }, badge: ['you', 'Not seen'], tags: ['Real skill', 'Real results', 'Happy clients'] },
  { order: { you: 0, neat: 1, loud: 2 }, badge: ['you', 'Easy to find'], tags: ['Website', 'LinkedIn', 'Email'] },
]

function Results({ step, className }) {
  const st = STATES[step]
  return (
    <div className={`ab-res s${step} ${className}`} aria-hidden="true">
      <div className="ab-query">{ABOUT.story.search}</div>
      <ul>
        {ROWS.map((r) => (
          <li key={r.id} className={r.id} style={{ '--pos': st.order[r.id] }}>
            <i>{r.id === 'you' ? '★' : ''}</i>
            <div><b>{r.name}</b><span>{r.sub}</span></div>
            {st.badge[0] === r.id && <em>{st.badge[1]}</em>}
          </li>
        ))}
      </ul>
      <p className="ab-tags">{st.tags.map((t) => <span key={t}>{t}</span>)}</p>
      <small>{ABOUT.story.note}</small>
    </div>
  )
}

export default function AboutStory() {
  const s = ABOUT.story
  const [step, setStep] = useState(0)
  const list = useRef(null)

  useEffect(() => {
    /* jo chapter screen ke beech mein ho, wahi active */
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setStep(Number(e.target.dataset.i)) }),
      { rootMargin: '-50% 0px -49% 0px' },
    )
    list.current.querySelectorAll('[data-i]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="ab-story">
      <header>
        <div>
          <h2>{s.title}</h2>
          <p>{s.lead}</p>
        </div>
        <figure>
          <div className="ab-disc ab-disc-monogram" role="img" aria-label={`Initials SA, representing ${FOUNDER.name}`}>
            <span>SA</span>
          </div>
          <figcaption><b>{FOUNDER.name}</b>{FOUNDER.role}, {SITE.brand}</figcaption>
        </figure>
      </header>

      <div className="ab-flow">
        <ol ref={list}>
          {s.chapters.map((c, i) => (
            <li key={c.t} data-i={i} className={step === i ? 'is-on' : ''}>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <Results step={i} className="ab-inline" />
            </li>
          ))}
        </ol>
        <div className="ab-stick"><Results step={step} className="ab-live" /></div>
      </div>

      <blockquote>
        <p>{s.promise}</p>
        <footer className="ab-sign">{SITE.brand}</footer>
      </blockquote>
    </section>
  )
}

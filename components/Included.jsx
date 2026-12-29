'use client'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '../config.js'
import { onScroll, smoothScrollTo } from '../lib/scroll.js'
import '../styles/included.css'

/* Personal website page ka aakhri hissa:
   1) scroll par ek sample website 4 roop badalti hai (journey → phone → proof → booking)
   2) Discover → Design → Launch timeline
   Text: config.js → SERVICES → portfolio (items isi tarteeb mein rakho: story, mobile, proof, booking)
   Preview ke andar ka text placeholder hai — ye batata hai ke client apni site par kya share karega. */

const JOURNEY = [
  ['Where you started', 'The first role, and what it taught you.'],
  ['The turning point', 'The moment your direction changed.'],
  ['What you built', 'The work you are proudest of.'],
  ['Where you are now', 'Who you help today, and how.'],
]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const TIMES = ['10:00', '13:30', '16:00']
const clamp = (n) => Math.min(1, Math.max(0, n))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Included({ items, steps }) {
  const track = useRef(null)
  const flow = useRef(null)
  const [ch, setCh] = useState(0)      // chalta hua chapter
  const [lit, setLit] = useState(0)    // kitne steps roshan hain
  const [slot, setSlot] = useState(null)
  const page = ch < 2 ? 0 : ch - 1     // chapter 0 aur 1 ek hi page hai, sirf screen badalti hai
  const phone = ch === 1

  useEffect(() => {
    const still = reduced()
    if (still) setLit(steps.length)
    return onScroll(() => {
      if (still) return
      const vh = window.innerHeight
      const t = track.current
      if (t) {
        const r = t.getBoundingClientRect()
        const at = clamp(-r.top / Math.max(1, r.height - vh)) * items.length
        const i = Math.min(items.length - 1, Math.floor(at))
        t.style.setProperty('--c', clamp(at - i).toFixed(3))
        setCh(i)
      }
      const f = flow.current
      if (f) {
        const r = f.getBoundingClientRect()
        const k = clamp((vh * 0.85 - r.top) / (vh * 0.6))
        f.style.setProperty('--f', k.toFixed(3))
        setLit(k >= 0.96 ? 3 : k >= 0.5 ? 2 : k > 0.04 ? 1 : 0)
      }
    })
  }, [items.length, steps.length])

  const jump = (i) => {
    if (reduced()) return setCh(i)
    const t = track.current
    const top = t.getBoundingClientRect().top + window.scrollY
    smoothScrollTo(Math.round(top + ((i + 0.7) / items.length) * (t.offsetHeight - window.innerHeight)))
  }

  return (
    <>
      <section className="in">
        <header className="in-head">
          <h2>Your story, told on your own website.</h2>
          <p>Share your professional journey, the work you are proud of and why people should talk to you. Here is what your website comes with.</p>
        </header>

        <div className="in-track" ref={track}>
          <div className="in-pin">
            <ul className="in-list">
              {items.map((x, i) => (
                <li key={x.t} className={i === ch ? 'on' : ''}>
                  <button onClick={() => jump(i)} aria-pressed={i === ch}>{x.t}</button>
                  <div className="in-more"><p>{x.d}</p></div>
                  <i aria-hidden="true" />
                </li>
              ))}
            </ul>

            <div className="in-stage">
              <div className={`in-device${phone ? ' is-phone' : ''}`} data-ch={ch}>
                <div className="in-bar" aria-hidden="true"><i /><i /><i /><span>yourname.com</span></div>
                <div className="in-screen">
                  {/* 1 + 2: journey */}
                  <div className={`in-page in-story${page === 0 ? ' on' : ''}`} aria-hidden="true">
                    <div className="in-nav"><b>Your Name</b><span>Story</span><span>Work</span><span>Contact</span></div>
                    <div className="in-name">My journey<br />so far</div>
                    <ol className="in-journey">
                      {JOURNEY.map(([t, d], i) => (
                        <li key={t} style={{ '--n': i }}><b>{t}</b><span>{d}</span></li>
                      ))}
                    </ol>
                  </div>

                  {/* 3: proof */}
                  <div className={`in-page in-proof${page === 1 ? ' on' : ''}`} aria-hidden="true">
                    <div className="in-nav"><b>Your Name</b><span>Story</span><span>Work</span><span>Contact</span></div>
                    <div className="in-title">A project that shows what you can do</div>
                    <div className="in-case">
                      <div><b>The problem</b><span>What your client was stuck on.</span></div>
                      <div><b>Your move</b><span>What you did, in plain words.</span></div>
                      <div className="hot"><b>The result</b><span>What changed because of you.</span></div>
                    </div>
                    <svg className="in-chart" viewBox="0 0 300 80" preserveAspectRatio="none">
                      <path pathLength="1" d="M2 74 C50 70 70 52 110 56 S170 40 200 34 S260 24 298 6" />
                    </svg>
                    <blockquote>
                      <p>&ldquo;Your client&rsquo;s own words about working with you.&rdquo;</p>
                      <span>Client name, role</span>
                    </blockquote>
                  </div>

                  {/* 4: booking + contact */}
                  <div className={`in-page in-book${page === 2 ? ' on' : ''}`} inert={page !== 2}>
                    <div className="in-nav"><b>Your Name</b><span>Story</span><span>Work</span><span>Contact</span></div>
                    <div className="in-title">Let&rsquo;s talk.</div>
                    <div className="in-cols">
                      <div className="in-cal">
                        <b>Pick a time</b>
                        <div className="in-week">
                          {DAYS.map((d) => (
                            <div key={d}>
                              <span>{d}</span>
                              {TIMES.map((t) => {
                                const id = `${d} ${t}`
                                return <button key={t} aria-label={`Preview booking ${id}`} aria-pressed={slot === id} onClick={() => setSlot(id)}>{t}</button>
                              })}
                            </div>
                          ))}
                        </div>
                        <p role="status">{slot ? `${slot} picked. This is how a visitor books you.` : 'Try it: tap any time.'}</p>
                      </div>
                      <div className="in-form" aria-hidden="true">
                        <b>Or send a message</b>
                        <span>Name</span><span>Email</span><span className="tall">How can I help?</span>
                        <em>Send message</em>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="in-flow" data-dark ref={flow}>
        <h2>From first call to live website.</h2>
        <ol>
          {steps.map((x, i) => (
            <li key={x.t} className={i < lit ? 'lit' : ''}>
              <div className={`in-art in-art${i + 1}`} aria-hidden="true">
                {i === 0 && <><span>Your story</span><span>Your offer</span><span>Your people</span></>}
                {i === 1 && <><i /><i /><i /><i /><span>Make the headline warmer</span><span>Done, take a look</span></>}
                {i === 2 && <><div><i />yourname.com</div><span>Own domain</span><span>Hosting</span><span>Clean handover</span></>}
              </div>
              <div className="in-dot"><b>{i + 1}</b></div>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </li>
          ))}
        </ol>
        <div className="in-end">
          <p>Your journey is worth telling properly.</p>
          <a className="ps-btn ps-light" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>
        </div>
      </section>
    </>
  )
}

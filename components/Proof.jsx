'use client'
import { useEffect, useRef } from 'react'
import { SITE } from '../config.js'
import { gsap } from '../lib/gsap.js'
import { useStill } from '../lib/still.js'
import ProofMorph from './ProofMorph.jsx'
import ProofStories from './ProofStories.jsx'
import { MORPH, PEOPLE, toSlug } from './proofData.js'
import '../styles/proof.css'

/* "Proof it works": intro → 1) search se website (ProofMorph) → 2) teen examples (ProofStories) → 3) visitor ka apna naam */

const TITLE = 'Well-known people don’t leave their story to'
const STRUCK = 'search results.'

function Devices({ name, slug }) {
  const screen = (
    <div className="pf-mine-body">
      <small>{slug}.com</small>
      <strong style={{ '--len': Math.max(7, ...name.split(/\s+/).map((w) => w.length)) }}>{name}</strong>
      <ol>{MORPH.map((m, i) => <li key={m.title}><i>{i + 1}</i><b>{m.title}</b><span>{m.sub}</span></li>)}</ol>
    </div>
  )
  return (
    <div className="pf-devices">
      <div className="pf-laptop">
        <div className="pf-window">
          <div className="pf-bar"><i /><i /><i /><span>{slug}.com</span></div>
          {screen}
        </div>
      </div>
      <div className="pf-phone" aria-hidden="true"><i />{screen}</div>
    </div>
  )
}

export default function Proof({ you, setYou }) {
  const root = useRef(null)
  const still = useStill()
  const name = you.trim() || 'Your Name'
  const slug = toSlug(you)

  useEffect(() => {
    if (still) return
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      /* heading ke lafz scroll ke saath roshan hote hain, phir "search results" kat jata hai */
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.pf-intro', start: 'top 82%', end: 'bottom 48%', scrub: 0.4 } })
      tl.fromTo('.pf-word', { opacity: 0.13, y: 14 }, { opacity: 1, y: 0, stagger: 0.5, duration: 1.4, ease: 'none' })
        .fromTo('.pf-strike', { '--strike': 0 }, { '--strike': 1, duration: 2, ease: 'none' })
        .fromTo('.pf-intro p', { opacity: 0.13 }, { opacity: 1, duration: 2 }, '<')

      /* apna naam: peeche bara naam chalta hai, laptop seedha khara hota hai, hisse ek ek karke bante hain */
      gsap.utils.toArray('.pf-marquee>div').forEach((row, i) => {
        gsap.fromTo(row, { xPercent: i ? -45 : 0 }, { xPercent: i ? 0 : -45, ease: 'none', scrollTrigger: { trigger: '.pf-close', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      const build = gsap.timeline({ scrollTrigger: { trigger: '.pf-devices', start: 'top 92%', end: 'center 58%', scrub: 0.5 } })
      build.fromTo('.pf-laptop', { rotateX: 42, scale: 0.84, y: 40 }, { rotateX: 0, scale: 1, y: 0, duration: 10, ease: 'power1.out' })
        .fromTo('.pf-phone', { yPercent: 45, rotate: 14, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 7 }, 3)
        .fromTo('.pf-laptop li', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 1.2, duration: 3 }, 4)
        .fromTo('.pf-phone li', { opacity: 0, x: 24 }, { opacity: 1, x: 0, stagger: 1.2, duration: 3 }, 5)
    })
    return () => mm.revert()
  }, [still])

  return (
    <section className="pf" ref={root} data-dark aria-labelledby="pf-title">
      <header className="pf-intro">
        <span className="pf-eyebrow">Proof it works</span>
        <h2 id="pf-title">
          {TITLE.split(' ').map((w, i) => <span key={i}><span className="pf-word">{w}</span> </span>)}
          <span className="pf-strike">{STRUCK.split(' ').map((w, i) => <span key={i}><span className="pf-word">{w}</span>{i === 0 && ' '}</span>)}</span>
        </h2>
        <p>A social profile shows your latest post. A website shows your whole journey, in the order you choose.</p>
      </header>

      <ProofMorph name={name} still={still} />

      <header className="pf-mid">
        <h2>See how three of them do it.</h2>
        <p>Entrepreneurs and authors you may know. {still ? '' : 'Keep scrolling to walk through their sites.'}</p>
      </header>
      <ProofStories still={still} />

      <div className="pf-close">
        <div className="pf-marquee" aria-hidden="true">
          {[0, 1].map((r) => <div key={r}>{Array.from({ length: 6 }, (_, i) => <span key={i}>{name}</span>)}</div>)}
        </div>
        <h2>Now picture yours.</h2>
        <p>The same four parts, built around your career.</p>
        <label htmlFor="pf-you">Type your name</label>
        <input id="pf-you" value={you} onChange={(e) => setYou(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} placeholder="Your name" maxLength={28} autoComplete="name" enterKeyHint="done" />
        <Devices name={name} slug={slug} />
        <a className="ps-btn ps-light" href={SITE.cta.href} target="_blank" rel="noreferrer">Get my free concept</a>
      </div>

      <footer className="pf-credits">
        <p>Public examples only. These people are not ZARRAR clients, partners or endorsers. The layouts are simplified illustrations, not screenshots of their websites.</p>
        <p>Sources: {[
          ['Virgin.com', PEOPLE[0].url], ['garyvaynerchuk.com', 'https://garyvaynerchuk.com/biography/'], ['simonsinek.com', PEOPLE[2].url],
          ['Wikipedia: Branson', 'https://en.wikipedia.org/wiki/Richard_Branson'], ['Wikipedia: Sinek', 'https://en.wikipedia.org/wiki/Simon_Sinek'],
        ].map(([t, u]) => <a key={t} href={u} target="_blank" rel="noopener noreferrer">{t}</a>)}</p>
      </footer>
    </section>
  )
}

'use client'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '../config.js'
import { gsap } from '../lib/gsap.js'
import { smoothScrollTo } from '../lib/scroll.js'
import Proof from './Proof.jsx'
import WhyZarrar from './WhyZarrar.jsx'
import Included from './Included.jsx'
import NameSearch from './NameSearch.jsx'
import '../styles/personal.css'

/* Projects yahin se badlo. url bharo to "Visit site" button aa jayega. */
const PROJECTS = [
  { id: 'monument', name: 'Monument', kind: 'TV and storytelling', text: 'Bold type, angled cuts and full-screen film.', points: ['Cinematic opening', 'Film inside the layout', 'One strong colour story'], bg: '#6f0000', url: '' },
  { id: 'premotio', name: 'Premotio', kind: 'Design product', text: 'A playful first screen where the work floats around the words.', points: ['Moving work gallery', 'Clear headline first', 'Simple path to sign up'], bg: '#f4f4f6', url: '' },
  { id: 'deck', name: 'Card deck', kind: 'Visual showcase', text: 'Work presented as a stack of cards that shuffles and opens.', points: ['Interactive card stack', 'Art takes centre stage', 'Quiet dark backdrop'], bg: '#2a2a2a', url: '' },
]
/* hero ke floating cards: left%, top%, rotate, depth */
const TILES = [[3, 17, -8, 1.2], [13, 50, 6, .6], [4, 76, -4, 1], [83, 15, 7, .8], [76, 49, -6, .5], [84, 75, 5, 1.3]]

export default function PersonalSite({ s, ready }) {
  const root = useRef(null)
  const videos = useRef([])
  const bars = useRef([])
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [you, setYou] = useState('') // hero demo aur neeche wala section, dono mein ek hi naam
  const p = PROJECTS[active]

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scrub = { start: 0, end: () => window.innerHeight * 0.85, scrub: true }
      gsap.to('.ps-hero-in', { filter: 'blur(22px)', opacity: 0.08, scale: 0.92, ease: 'none', scrollTrigger: { ...scrub } })
      gsap.utils.toArray('.ps-tile').forEach((el, i) => {
        gsap.to(el, { x: (i < 3 ? -160 : 160) * TILES[i][3], y: -220 * TILES[i][3], opacity: 0, ease: 'none', scrollTrigger: { ...scrub } })
      })
      gsap.fromTo('.ps-window', { scale: 0.94, y: 24 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '.ps-stage', start: 'top bottom', end: 'top 45%', scrub: true } })
    })
    /* mouse ke sath cards halka sa hilte hain */
    const move = (e) => {
      root.current?.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
      root.current?.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
    }
    window.addEventListener('pointermove', move)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(root.current.querySelector('.ps-window'))
    return () => { mm.revert(); io.disconnect(); window.removeEventListener('pointermove', move) }
  }, [])

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (i === active && visible) v.play().catch(() => {})
      else v.pause()
    })
  }, [active, visible])

  const show = (i) => {
    videos.current[i].currentTime = 0
    bars.current.forEach((b) => { b.style.transform = 'scaleX(0)' })
    setActive(i)
  }

  return (
    <div className="ps" ref={root}>
      <section className={`ps-hero${ready ? ' is-ready' : ''}`}>
        {TILES.map(([x, y, r, d], i) => (
          <div className="ps-tile" key={i} style={{ left: `${x}%`, top: `${y}%`, '--r': `${r}deg`, '--d': d, '--i': i }} aria-hidden="true">
            <img src={`/personal/t${i + 1}.webp`} alt="" />
          </div>
        ))}
        <div className="ps-hero-in">
          <h1>
            <span className="ps-line">No website</span>
            <span className="ps-line">kills your credibility.</span>
          </h1>
          <p>Personal websites for founders, CEOs and authors. People search your name before they reply. Give them something worth finding.</p>
          <NameSearch you={you} setYou={setYou} />
          <div className="ps-actions">
            <a className="ps-btn" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>
            <button className="ps-btn ps-ghost" onClick={() => smoothScrollTo('.ps-work')}>See the work</button>
          </div>
        </div>
      </section>

      <section className="ps-work" data-dark>
        <header className="ps-head">
          <h2>Sites we built</h2>
          <p>Each one is designed around its own story, so no two look alike.</p>
        </header>

        <div className="ps-tabs">
          {PROJECTS.map((x, i) => (
            <button key={x.id} aria-pressed={i === active} onClick={() => show(i)}>
              <img src={`/personal/${x.id}.webp`} alt="" />
              <span><b>{x.name}</b>{x.kind}</span>
              <i ref={(el) => { bars.current[i] = el }} />
            </button>
          ))}
        </div>

        <div className="ps-stage">
          <div className="ps-window">
            <div className="ps-chrome"><i /><i /><i /><span>{p.name}</span></div>
            <div className="ps-frame" style={{ background: p.bg }}>
              {PROJECTS.map((x, i) => (
                <video key={x.id} ref={(el) => { videos.current[i] = el }} className={i === active ? 'on' : ''}
                  src={`/personal/${x.id}.mp4`} poster={`/personal/${x.id}.webp`} muted playsInline preload="metadata"
                  onTimeUpdate={(e) => { if (i === active) bars.current[i].style.transform = `scaleX(${e.target.currentTime / e.target.duration || 0})` }}
                  onEnded={() => show((i + 1) % PROJECTS.length)} />
              ))}
            </div>
          </div>
          <div className="ps-detail" key={p.id}>
            <h3>{p.name}</h3>
            <span>{p.kind}</span>
            <p>{p.text}</p>
            <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            <a className="ps-btn ps-light" href={p.url || SITE.cta.href} target="_blank" rel="noreferrer">{p.url ? 'Visit site' : 'Get one like this'}</a>
          </div>
        </div>
      </section>

      <Proof you={you} setYou={setYou} />

      <WhyZarrar />

      <Included items={s.items} steps={s.steps} />
    </div>
  )
}

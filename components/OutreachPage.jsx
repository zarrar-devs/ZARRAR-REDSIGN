'use client'
import { useEffect, useRef, useState } from 'react'
import { SERVICES, SITE } from '../config.js'
import { Link } from '../lib/router.jsx'
import { gsap, ScrollTrigger } from '../lib/gsap.js'
import LeadSheet from './LeadSheet.jsx'
import Playbook from './Playbook.jsx'
import OutreachHero from './OutreachHero.jsx'
import '../styles/outreach.css'
import '../styles/outreach-v2.css'
import '../styles/outreach-v3.css'

/* ⚠ Saara data SAMPLE hai. Asli client ka naam ya material yahan mat daalna. */
const BUYERS = ['HR directors', 'Learning and development leads', 'Event planners', 'Conference organisers', 'People and culture directors', 'CEOs']
const STEPS = [
  ['We learn your offer', 'We pick one service to promote, such as a keynote or workshop, and agree who should buy it.', 'Offer chosen', 'Leadership workshop'],
  ['We research each buyer', 'We study the organisation and the person’s role, and note why your service fits them.', 'Researched', 'HR Director, growing team'],
  ['We check the email', 'We find their business address and run it through verification to cut bounces.', 'Verified', 'a.sample@company.example'],
  ['We write and send', 'Each pitch is written for that role and company. You approve the messaging first.', 'Pitched', '“Building trust in new leadership teams”'],
  ['We follow up and reply', 'Many buyers miss the first email. We follow up and handle the first replies.', 'Replied', '“Can you send details?”'],
  ['You take the call', 'When someone is interested, we bring them to you to discuss the booking.', 'Over to you', 'Ready for a conversation'],
]
const PITCH = {
  'To an HR director': ['Helping your managers build trust', 'I noticed your team is growing. New managers often need help with hard conversations. [Your name] runs a workshop on exactly this.', 'May I send a one-page outline?'],
  'To an event organiser': ['A speaker idea for your leadership event', 'I saw you are planning a leadership event. [Your name] speaks on emotional intelligence, with takeaways people can use at work.', 'Are you still filling the agenda?'],
}
/* service overview PDF ke sample pages */
const PAGES = [
  ['Cover', 'Building trust in leadership teams', ['A workshop by [Your name]', 'Prepared for [Company]']],
  ['The challenge', 'Where teams get stuck', ['Hard conversations are avoided', 'New managers lack confidence', 'Change lowers trust']],
  ['Outcomes', 'What people will learn', ['Listen before reacting', 'Give clear, fair feedback', 'Rebuild trust after change']],
  ['Audience', 'Who it is for', ['HR and people teams', 'New and senior managers', 'Leadership groups']],
  ['Format', 'How it runs', ['Half day or full day', 'In person or virtual', 'Exercises using real situations']],
  ['About you', 'Why [Your name]', ['Your background', 'Your credentials', 'Selected experience and next step']],
]
const REPORT = ['Researched', 'Contacted', 'Delivered', 'Replied', 'Interested', 'Opportunities']
const ASK = ['Which service should we promote?', 'What does it cover, and how long is it?', 'What do you usually charge?', 'Which countries do you want to reach?', 'How many prospects a month do you want?']

export default function OutreachPage({ s, ready }) {
  const root = useRef(null)
  const [vol, setVol] = useState(200)
  const [page, setPage] = useState(0)
  const swipe = useRef(0)
  const flip = (d) => setPage((p) => (p + d + PAGES.length) % PAGES.length)
  const [step, setStep] = useState(0)
  const [who, setWho] = useState(Object.keys(PITCH)[0])
  const [subject, body, ask] = PITCH[who]

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    const q = gsap.utils.selector(root)
    q('.og-step').forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top 65%', end: 'bottom 65%', onToggle: (t) => t.isActive && setStep(i) }))
    const triggers = ScrollTrigger.getAll().filter((t) => root.current.contains(t.trigger))
    ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', onUpdate: (t) => gsap.set(q('.og-progress'), { scaleX: t.progress }) })
    triggers.push(ScrollTrigger.getAll().at(-1))
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scrub = (el, from, to, start = 'top 92%', end = 'top 55%') => gsap.fromTo(el, from, { ...to, ease: 'none', scrollTrigger: { trigger: el, start, end, scrub: 0.6 } })
      q('h2').forEach((el) => scrub(el, { clipPath: 'inset(-10% 100% -10% -5%)', x: -24 }, { clipPath: 'inset(-10% -5% -10% -5%)', x: 0 }))
      scrub(q('.og-journey ol')[0], { '--p': 0 }, { '--p': 1 }, 'top 65%', 'bottom 65%')
      gsap.from(q('.og-book'), { y: 80, rotate: -8, scale: 0.9, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: q('.og-pdf')[0], start: 'top 70%', once: true } })
      gsap.from(q('.og-bar'), { scaleY: 0, transformOrigin: 'bottom', stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: q('.og-report')[0], start: 'top 75%', once: true } })
    })
    window.dispatchEvent(new Event('resize'))
    return () => { triggers.forEach((t) => t.kill()); mm.revert() }
  }, [])

  const cta = <a className="og-btn" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>

  return (
    <article className="ot og" ref={root}>
      <i className="og-progress" aria-hidden="true" />
      <OutreachHero ready={ready} />

      <div className="og-ticker" role="group" aria-label={`We reach ${BUYERS.join(', ')}`}>
        <div aria-hidden="true">{[...BUYERS, ...BUYERS].map((b, i) => <span key={i}>{b}</span>)}</div>
      </div>

      <section className="og-process" id="og-process">
        <h2>Follow one lead from stranger to conversation</h2>
        <div className="og-journey">
          <aside className="og-file" aria-hidden="true">
            <header><b>A. Sample</b><span>Example prospect</span></header>
            <div className="og-meter"><i style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} /></div>
            <ul>{STEPS.map(([, , tag, val], i) => (
              <li key={tag} className={i < step ? 'done' : i === step ? 'done now' : ''}><b>{tag}</b><span>{val}</span></li>
            ))}</ul>
          </aside>
          <ol>{STEPS.map(([t, d], i) => (
            <li className={`og-step${i === step ? ' on' : ''}`} key={t}><i>{i + 1}</i><h3>{t}</h3><p>{d}</p></li>
          ))}</ol>
        </div>
      </section>

      <section className="ot-sec ot-find">
        <header><h2>The research you get to see</h2><p>Every prospect has a row in a Google Sheet. Change a status to see how we track it.</p></header>
        <LeadSheet pickKey="hr" role="HR Director" field={0} />
      </section>

      <section className="og-work" data-dark>
        <h2>What we prepare before we send</h2>
        <div className="og-two">
          <div>
            <div className="og-tabs">{Object.keys(PITCH).map((k) => <button key={k} aria-pressed={who === k} onClick={() => setWho(k)}>{k}</button>)}</div>
            <div className="og-mail" key={who}><b>{subject}</b><p>Hi [first name],</p><p>{body}</p><p>{ask}</p><small>Not relevant? Reply “no thanks” and we will stop.</small></div>
          </div>
          <div><h3>You approve it first</h3><p>We write a different pitch for each type of buyer. Nothing is sent until you have seen the messaging.</p></div>
        </div>
        <p className="og-small">Examples only. Client names and materials stay private.</p>
      </section>

      <section className="og-pdf">
        <h2>Your service, ready to send as a PDF</h2>
        <p className="og-lead">When a buyer asks for details, they get a clear presentation of your talk or programme. Tap or swipe to turn the pages.</p>
        <div className="og-viewer">
          <div className="og-book" onPointerDown={(e) => { swipe.current = e.clientX }} onPointerUp={(e) => flip(e.clientX - swipe.current > 40 ? -1 : 1)}>
            {PAGES.map(([tab, title, lines], i) => (
              <div key={tab} className={`og-page${i < page ? ' gone' : ''}${i === 0 ? ' cover' : ''}`} style={{ zIndex: PAGES.length - i, '--d': Math.min(Math.max(i - page, 0), 3) }} aria-hidden={i !== page}>
                <span>{tab}</span><h3>{title}</h3>
                <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul>
                <small>Sample page {i + 1} of {PAGES.length}</small>
              </div>
            ))}
          </div>
          <div className="og-index">{PAGES.map(([tab], i) => <button key={tab} aria-pressed={page === i} onClick={() => setPage(i)}>{tab}</button>)}</div>
        </div>
      </section>

      <section className="og-month" data-dark>
        <div className="og-scale">
          <div className="og-control">
            <h2>You choose the scale</h2>
            <p className="og-lead">There is no fixed package. Tell us the volume you want, and we plan the inboxes and team around it.</p>
            <label className="og-vol" htmlFor="og-vol"><b>{vol.toLocaleString('en-US')}</b> prospects a month</label>
            <input id="og-vol" type="range" min="100" max="2000" step="100" value={vol} style={{ '--f': `${(vol - 100) / 19}%` }} onChange={(e) => setVol(+e.target.value)} />
            <div className="og-presets">{[200, 500, 1000, 2000].map((n) => <button key={n} aria-pressed={vol === n} onClick={() => setVol(n)}>{n.toLocaleString('en-US')}</button>)}</div>
          </div>
          <div className="og-room">
            <p className="og-plan" role="status">About <b>{Math.ceil(vol / 50)} outreach inboxes</b>, with a team sized to match. Each dot is 10 prospects.</p>
            <div className="og-boxes" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <span key={i} className={i < Math.ceil(vol / 50) ? 'lit' : ''} style={{ transitionDelay: `${(i % 8) * 25}ms` }}>{[0, 1, 2, 3, 4].map((d) => <i key={d} />)}</span>)}</div>
            <p>A larger volume reaches more buyers and creates more chances for replies. Results still depend on your offer, market and timing.</p>
          </div>
        </div>
        <div className="og-monthly">
          <h3>A clear report every month</h3>
          <div>
            <p>You see what was sent, what bounced, who replied and who wants to talk. You also get access to the sheet, campaign data and outreach inboxes.</p>
            <p>We increase sending gradually and watch delivery. No one can promise inbox placement or a number of bookings, and we do not.</p>
          </div>
        </div>
        <ol className="og-report" aria-label="Stages tracked in the monthly report">{REPORT.map((r, i) => <li key={r} style={{ '--s': `${100 - i * 14}%` }}><i className="og-bar" /><span>{r}</span></li>)}</ol>
      </section>

      <section className="ot-sec ot-replies"><header><h2>Every reply has a next step</h2><p>Our playbook keeps answers quick and consistent.</p></header><Playbook /></section>

      <section className="og-end" data-dark>
        <h2>Tell us five things. We will draft your plan.</h2>
        <ol>{ASK.map((a, i) => <li key={a} style={{ '--i': i }}>{a}</li>)}</ol>
        {cta}
        <nav aria-label="More services">{SERVICES.items.filter((x) => x.id !== s.id).map((x) => <Link key={x.id} to={`/services/${x.id}`}>{x.title}</Link>)}</nav>
      </section>
    </article>
  )
}

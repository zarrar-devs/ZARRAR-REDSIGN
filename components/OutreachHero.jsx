'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { preload } from 'react-dom'
import { SITE } from '../config.js'
import { Link } from '../lib/router.jsx'
import { onScroll, smoothScrollTo } from '../lib/scroll.js'
import { gsap, ScrollTrigger } from '../lib/gsap.js'
import { useStill } from '../lib/still.js'
import '../styles/outreach-hero.css'

/* Outreach page ki opening screen: "Ek letter ka farq".
   Scroll (ya "Slide to send") → example email headline se takrati hai →
   "not heard" ka t palat kar w banta hai, "yet" kat jata hai, aur reply aata hai.
   ⚠ Card ka saara data SAMPLE hai. */

const STATUS = ['Not contacted yet', 'Researched', 'Email verified', 'Pitch ready', 'Sent', 'Replied']
const AT = [0.7, 1.8, 3, 4, 8.1] // timeline ke kis waqt status badalta hai
const SEND = 0.4 // timeline ka kitna hissa slider khud chalata hai (0–4 of 10)
const SUBJECT = <><em>Subject: </em>Building trust in new leadership teams</>

const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7.5 8 6 8-6" /></svg>
)
const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
)

/* seedha tablet (CSS mein --fit:1): font ka width axis (75–100%) headline ko poori chaurai par bithata hai.
   3.235 = 75% par sab se lambi line ("now heard") ki chaurai em mein, 20.78 = har 1em par stretch.
   ⚠ Headline ke lafz badlein to ye do number dobara naapein.
   Ye function server HTML mein bhi jata hai, is liye bahar ki koi cheez istemal na karein. */
function fitTitle(h1) {
  const css = getComputedStyle(h1)
  const on = css.getPropertyValue('--fit').trim() === '1'
  const stretch = 75 + 20.78 * ((h1.clientWidth - 2) / parseFloat(css.fontSize) - 3.235)
  h1.style.fontStretch = on ? Math.max(75, Math.min(100, stretch)) + '%' : ''
}

export default function OutreachHero({ ready }) {
  const root = useRef(null)
  const stage = useRef(null)
  const tl = useRef(null)
  const st = useRef(null)
  const drag = useRef(null)
  const dragged = useRef(false)
  const heading = useRef(null)
  const still = useStill()
  const [step, setStep] = useState(0)

  /* headline font pehli paint se pehle mangwa lo, warna text baad mein jagah badalta hai */
  preload('/fonts/bricolage-display.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })

  /* site ke andar se is page par aayein to bhi paint se pehle fit; screen ghume to dobara */
  useLayoutEffect(() => {
    const fit = () => fitTitle(heading.current)
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  /* timeline: scroll se chalti hai; still mode (reduced motion / chhoti height) mein button se seedha end */
  useEffect(() => {
    const el = root.current
    const box = stage.current
    const q = (s) => box.querySelector(s)
    const html = document.documentElement
    const theme = document.querySelector('meta[name="theme-color"]')
    let red = false

    /* transforms se azad position, stage ke andar */
    const at = (node) => {
      let x = 0, y = 0
      for (let n = node; n && n !== box; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop }
      return { x, y, w: node.offsetWidth, h: node.offsetHeight }
    }
    const paint = () => {
      const on = red && el.getBoundingClientRect().bottom > 44
      html.classList.toggle('oh-red', on)
      theme?.setAttribute('content', on ? '#e5131d' : '#070707')
    }

    const ctx = gsap.context(() => {
      const no = q('.oh-no'), t = q('.oh-t'), w = q('.oh-wch'), heard = q('.oh-heard'), flip = q('.oh-flip')
      const you = q('.oh-you'), yet = q('.oh-yet'), dot = q('.oh-dot')
      const track = q('.oh-slide'), knob = q('.oh-knob'), fill = q('.oh-fill')
      const flood = q('.oh-flood'), mail = q('.oh-mail')
      const words = gsap.utils.toArray('.oh-w', box)
      const ripple = { each: 0.045, from: words.indexOf(q('.oh-not').parentElement) }

      const max = () => track.clientWidth - knob.offsetWidth - 10
      const hit = () => { const p = at(flip); return { x: p.x + p.w / 2, y: p.y + p.h / 2 } }
      const circle = (r) => { const h = hit(); return `circle(${r}px at ${h.x}px ${h.y}px)` }
      const far = () => { const h = hit(); return Math.ceil(Math.hypot(Math.max(h.x, box.clientWidth - h.x), Math.max(h.y, box.clientHeight - h.y))) + 8 }
      const from = () => { const p = at(track); return { x: p.x + p.w - 30, y: p.y + p.h / 2 } }

      const line = gsap.timeline({
        paused: true,
        defaults: { ease: 'none' },
        onUpdate: () => {
          const now = line.time()
          setStep(AT.filter((v) => now >= v - 0.001).length)
          red = now > 5.75
          paint()
        },
      })
      tl.current = line

      line
        /* research: kala redaction hat-ta hai */
        .to(q('.oh-bar-name'), { scaleX: 0, duration: 0.9, ease: 'power2.inOut' }, 0.15)
        .to(q('.oh-q'), { opacity: 0, scale: 0.4, duration: 0.35 }, 0.55)
        .fromTo(q('.oh-init'), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0.7)
        .to(q('.oh-bar-mail'), { scaleX: 0, duration: 0.8, ease: 'power2.inOut' }, 1.25)
        .fromTo(q('.oh-x-mail'), { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% -2% -10% 0%)', duration: 0.8, ease: 'power2.inOut' }, 1.25)
        .fromTo(q('.oh-bar-sub'), { clipPath: 'inset(-10% -2% -10% 0%)' }, { clipPath: 'inset(-10% -2% -10% 102%)', duration: 1, ease: 'power2.inOut' }, 2.25)
        .fromTo(q('.oh-x-sub'), { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% -2% -10% 0%)', duration: 1, ease: 'power2.inOut' }, 2.25)
        /* send: knob */
        .fromTo(knob, { x: 0 }, { x: max, duration: 4 }, 0)
        .fromTo(fill, { x: () => -max() }, { x: 0, duration: 4 }, 0)
        .fromTo(fill, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0)
        .fromTo(q('.oh-hint'), { opacity: 1 }, { opacity: 0, duration: 1.4 }, 0.1)
        /* email headline ki taraf udti hai */
        .fromTo(mail, { x: () => from().x, y: () => from().y, scale: 0.4, rotation: 0 }, { x: () => hit().x, duration: 1.2, ease: 'power1.in', immediateRender: true }, 4)
        .fromTo(mail, { y: () => from().y }, { y: () => hit().y, duration: 1.2, ease: 'power2.out', immediateRender: false }, 4)
        .to(mail, { scale: 1.25, rotation: -18, duration: 0.7, ease: 'power1.out' }, 4)
        .fromTo(mail, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 4)
        .to(mail, { scale: 0.3, rotation: 0, duration: 0.45, ease: 'power2.in' }, 4.75)
        .to(mail, { autoAlpha: 0, duration: 0.1 }, 5.15)
        /* takkar: lafzon mein "not" se lehar, aur wahin se laal rang */
        .fromTo(words, { y: 0 }, { y: () => -words[0].offsetHeight * 0.065, duration: 0.16, ease: 'power2.out', stagger: ripple, immediateRender: false }, 5.15)
        .to(words, { y: 0, duration: 0.32, ease: 'back.out(3)', stagger: ripple }, 5.31)
        .fromTo(flood, { clipPath: () => circle(0) }, { clipPath: () => circle(far()), duration: 1.2, ease: 'power2.in' }, 5.15)
        /* t → w */
        .to(t, { rotationX: 92, duration: 0.3, ease: 'power1.in' }, 6.1)
        .fromTo(t, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.01, immediateRender: false }, 6.39)
        .fromTo(w, { rotationX: -92, autoAlpha: 0 }, { rotationX: 0, autoAlpha: 1, duration: 0.55, ease: 'back.out(2.4)' }, 6.4)
        .fromTo(heard, { x: 0 }, { x: () => w.offsetWidth - t.offsetWidth, duration: 0.55, ease: 'power2.inOut' }, 6.1)
        .fromTo([no, w], { color: '#fbfaf7' }, { color: '#070707', duration: 0.35, immediateRender: false }, 6.55)
        /* "yet" kat kar gir jata hai */
        .fromTo(q('.oh-strike'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.45, ease: 'power2.inOut' }, 6.8)
        .fromTo(yet, { y: 0, rotation: 0, opacity: 1 }, { y: () => yet.offsetHeight * 0.8, rotation: 16, opacity: 0, duration: 0.65, ease: 'power2.in', immediateRender: false }, 7.35)
        .fromTo(dot, { x: 0 }, { x: () => at(you).x + at(you).w - at(dot).x, duration: 0.55, ease: 'power3.inOut' }, 7.6)
        /* jawab */
        .to(q('.oh-draft'), { autoAlpha: 0, y: -12, duration: 0.3 }, 7.85)
        .fromTo(q('.oh-reply'), { autoAlpha: 0, y: 22, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.8)' }, 8.1)
        .to({}, { duration: 0.8 }, 9.2)

      if (!still) {
        st.current = ScrollTrigger.create({
          trigger: el, start: 'top top', end: () => `+=${el.offsetHeight - box.offsetHeight}`,
          animation: line, scrub: true, invalidateOnRefresh: true,
        })
      }
    }, el)

    const off = onScroll(paint)
    /* still mode mein resize par end state dobara naapo */
    const again = () => {
      const line = tl.current
      if (!still || !line || !line.progress()) return
      const p = line.progress()
      line.progress(0).invalidate().progress(p)
    }
    window.addEventListener('resize', again)
    document.fonts?.ready.then(() => { if (st.current) ScrollTrigger.refresh() })

    return () => {
      off()
      window.removeEventListener('resize', again)
      st.current?.kill()
      st.current = null
      ctx.revert()
      html.classList.remove('oh-red')
      theme?.setAttribute('content', '#070707')
      setStep(0)
    }
  }, [still])

  /* loader ke baad entrance. Headline opacity 0 se shuru nahi hoti (LCP) */
  useEffect(() => {
    if (!ready) return
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.oh-w', { yPercent: 105, rotation: 5, clipPath: 'inset(0% -8% 100% -8%)' }, { yPercent: 0, rotation: 0, clipPath: 'inset(-25% -8% -35% -8%)', stagger: 0.055, duration: 1.15, ease: 'expo.out', clearProps: 'transform,clipPath' })
      gsap.from('.oh-card', { y: 90, rotation: 3, opacity: 0, delay: 0.45, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity' })
      gsap.from('.oh-in', { y: 20, opacity: 0, delay: 0.55, stagger: 0.08, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' })
    })
    return () => mm.revert()
  }, [ready])

  /* ── send ── */
  const range = (p) => st.current.start + (st.current.end - st.current.start) * p
  const finish = () => {
    if (!st.current) { tl.current?.progress(1); return }
    if (tl.current.progress() > 0.9) return
    smoothScrollTo(range(0.95), { duration: 3.4, easing: (x) => -(Math.cos(Math.PI * x) - 1) / 2 })
  }
  const seek = (p) => {
    if (st.current) window.scrollTo(0, range(p))
    else tl.current.progress(p)
  }
  const down = (e) => {
    dragged.current = false
    if (step >= 4 || e.button !== 0) return
    drag.current = { x: e.clientX, k: Math.min(1, tl.current.progress() / SEND), max: e.currentTarget.clientWidth - e.currentTarget.querySelector('.oh-knob').offsetWidth - 10, now: 0 }
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!dragged.current && Math.abs(dx) < 6) return
    if (!dragged.current) { dragged.current = true; e.currentTarget.setPointerCapture(e.pointerId) }
    d.now = Math.min(1, Math.max(0, d.k + dx / d.max))
    seek(d.now * SEND)
    if (d.now >= 1) { drag.current = null; navigator.vibrate?.(14); finish() }
  }
  const up = () => {
    const d = drag.current
    drag.current = null
    if (!d || !dragged.current) return
    if (d.now > 0.55) finish()
    else if (st.current) smoothScrollTo(range(0), { duration: 0.6 })
    else tl.current.progress(0)
  }
  /* tap / Enter = drag ka single-pointer alternative */
  const click = (e) => { if (e.detail === 0 || !dragged.current) finish(); dragged.current = false }

  return (
    <section className="oh" ref={root} data-dark data-step={step} data-still={still ? '' : undefined}>
      <div className="oh-stage" ref={stage}>
        <div className="oh-flood" aria-hidden="true" />
        <div className="oh-inner">
          <Link className="oh-back oh-in" to="/#services">All services</Link>

          {/* text content hamesha asli jumla rehta hai; "w" sirf CSS se aata hai */}
          <h1 className="oh-title" ref={heading} suppressHydrationWarning>
            <span className="oh-w">Your</span> <span className="oh-w">next</span> <br className="oh-bm" />
            <span className="oh-w">client</span> <br className="oh-bd" />
            <span className="oh-w">has</span> <br className="oh-bm" />
            <span className="oh-w"><span className="oh-not" data-cursor={step < 4 ? 'Send' : undefined} onClick={finish}><span className="oh-no">no</span><span className="oh-flip"><span className="oh-wob"><span className="oh-t">t</span></span><span className="oh-wch" aria-hidden="true" /></span></span></span>{' '}
            <span className="oh-w"><span className="oh-heard">heard</span></span> <br />
            <span className="oh-w">of</span> <span className="oh-w"><span className="oh-you">you</span></span>{' '}
            <span className="oh-w"><span className="oh-yet">yet<svg className="oh-strike" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 13C22 8 58 6 100 3L99 10C66 11 32 15 2 19Z" /></svg></span><span className="oh-dot">.</span></span>
          </h1>

          <p className="oh-lead oh-in">We research the people who can hire you, verify their emails and start the conversation for you. <span>Built for speakers, coaches, consultants and B2B teams.</span></p>

          <aside className="oh-card" aria-label="Example prospect">
            <header>
              <span className="oh-ava" aria-hidden="true"><i className="oh-q">?</i><i className="oh-init">AS</i></span>
              <span className="oh-name">A. Sample<i className="oh-bar oh-bar-name" aria-hidden="true" /></span>
              <span className="oh-status" key={step}>{STATUS[step]}</span>
              <span className="oh-role">HR Director, example prospect</span>
            </header>
            <div className="oh-body">
              <div className="oh-draft">
                <span className="oh-to"><span className="oh-x oh-x-mail">a.sample@company.example</span><i className="oh-bar oh-bar-mail" aria-hidden="true" /></span>
                <span className="oh-sub"><span className="oh-x oh-x-sub">{SUBJECT}</span><i className="oh-bar oh-bar-sub" aria-hidden="true"><span>{SUBJECT}</span></i></span>
              </div>
              <div className="oh-reply">
                <b>“Can you send details?”</b>
                <span>Example reply. Then you take the call.</span>
              </div>
            </div>
            <button type="button" className="oh-slide" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={click}
              aria-label={step >= 5 ? 'They replied' : step === 4 ? 'Sent' : 'Slide to send the example email, or press to send'} aria-disabled={step >= 4}>
              <i className="oh-fill" aria-hidden="true" />
              <span className="oh-hint"><span>Slide to send</span></span>
              <span className="oh-done" aria-hidden="true">{step >= 5 ? 'They replied' : 'Sent'}</span>
              <span className="oh-knob" data-cursor={step < 4 ? 'Send' : undefined}>{step >= 4 ? <Check /> : <Mail />}</span>
            </button>
          </aside>

          <div className="oh-actions oh-in">
            <a className="og-btn oh-main" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>
            <button type="button" className="og-btn og-ghost" onClick={() => smoothScrollTo('#og-process')}>Watch a lead move</button>
          </div>
        </div>
        <div className="oh-mail" aria-hidden="true"><Mail /></div>
        <p className="oh-sr" role="status">{step >= 5 ? 'Example reply received: can you send details? Your next client has now heard of you.' : ''}</p>
      </div>
      {/* pehli paint se pehle chale, warna lafz load ke baad hilte hain.
          Poore hero ke BAAD rakha hai, warna browser adhoora hero dikha deta hai */}
      <script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `(${fitTitle})(document.currentScript.parentNode.querySelector('.oh-title'))` }} />
    </section>
  )
}

'use client'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { FOUNDER, SITE } from '../config.js'
import { gsap, ScrollTrigger } from '../lib/gsap.js'
import Magnetic from './Magnetic.jsx'
import { Link } from '../lib/router.jsx'
import { Arrow } from './Icons.jsx'

/* ════════════════════════════════════════════════════════════════════════
   FOUNDER — ek pinned scroll-story. Ek hi cheez hero hai: LAAL GOLA.

   A  Portrait gole ke saamne, peeche bara "FOUNDER" shabd (sar ke peeche se guzarta hai).
   B  Gola poori screen par phail jata hai → statement aata hai → "hidden" par laga
      kala bar hat'ta hai (jo kaam chhupa ho, wo dikhne laga).
   C  Gola wapas portrait ka halo ban jata hai → naam, bio, facts, CTA khulte hain.

   Sab kuch ek scrubbed GSAP timeline (0 → 1) par hai. Section ki height `founder.css` mein.
   ════════════════════════════════════════════════════════════════════════ */

const SMALL = '(max-width: 900px), (max-aspect-ratio: 1/1)'
const LARGE = '(min-width: 901px) and (min-aspect-ratio: 1/1)'

export default function Founder() {
  const root = useRef(null)
  const pid = 'fb' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const [reduce, set_reduce] = useState(false)
  useEffect(() => set_reduce(matchMedia('(prefers-reduced-motion: reduce)').matches), [])

  const cutout = FOUNDER.cutout
  const giant = (FOUNDER.giant || FOUNDER.role).toUpperCase()
  const words = FOUNDER.statement.split(' ')
  const clean = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
  let hideIdx = words.findIndex((w) => clean(w) === clean(FOUNDER.hide || ''))
  if (hideIdx < 0) hideIdx = words.length - 1

  /* ───────── scroll timeline ───────── */
  useLayoutEffect(() => {
    if (reduce) return
    const el = root.current
    const q = (s) => el.querySelector(s)
    const qa = (s) => [...el.querySelectorAll(s)]

    const stage = q('.fd-stage'), person = q('.fd-person'), rise = q('.fd-rise')
    const disc = q('.fd-disc'), discIn = q('.fd-disc-in'), flood = q('.fd-disc-i')
    const giantEl = q('.fd-giant'), letters = qa('.fd-gl')
    const top = q('.fd-top'), cap = q('.fd-cap'), hint = q('.fd-hint')
    const statement = q('.fd-statement'), sw = qa('.fd-sw'), bar = q('.fd-bar')
    const nameLines = qa('.fd-line > span'), bio = q('.fd-bio'), facts = qa('.fd-fact'), cta = q('.fd-cta')
    const badge = q('.fd-badge'), ring = q('.fd-ring')

    /* jin elements ko GSAP chhoota hai — rebuild (StrictMode / breakpoint badalna) se pehle unka purana asar saaf */
    const touched = [stage, person, rise, disc, discIn, flood, giantEl, ...letters, top, cap, hint, statement, ...sw, bar,
      ...nameLines, bio, ...facts, cta, badge, ring]
    const wipe = () => gsap.set(touched, { clearProps: 'all' })

    const mm = gsap.matchMedia()
    mm.add({ small: SMALL, large: LARGE }, (c) => {
      const small = !!c.conditions.small
      wipe()

      /* layout se naap (transforms ka asar nahi padta) */
      const geo = () => {
        const W = stage.clientWidth, H = stage.clientHeight
        const pcx = person.offsetLeft + person.offsetWidth / 2
        const dx = W / 2 - pcx
        const sP = small ? Math.min(H * 0.54, W * 0.94) / person.offsetHeight : 1.1
        const D = disc.offsetWidth
        const dcx = disc.offsetLeft + D / 2
        const dcy = disc.offsetTop + D / 2
        const dxD = W / 2 - dcx
        /* gola A-state mein: stage ke neeche wale point ke gird sP se scale */
        const cyA = H - (H - dcy) * sP
        const rA = (D / 2) * sP
        const R = Math.hypot(W / 2, Math.max(cyA, H - cyA))
        return { dx, sP, dxD, Sf: (R / rA) * 1.05 }
      }

      /* ── intro: section screen mein aate hi (time-based) ── */
      gsap.set(rise, { opacity: 0, yPercent: 14, filter: 'blur(14px)' })
      gsap.set(discIn, { scale: 0 })
      gsap.set(letters, { opacity: 0, yPercent: 34, filter: 'blur(18px)' })
      gsap.set(top, { opacity: 0, y: -14 })
      gsap.set(badge, { scale: 0, rotate: -120 })
      /* aakhri state ke items shuru mein chhupe — har ek ko seedha set karte hain */
      gsap.set(nameLines, { yPercent: 115 })
      gsap.set(bio, { opacity: 0, y: 36, filter: 'blur(10px)' })
      gsap.set(facts, { opacity: 0, y: 24, '--hr': '0%' })
      gsap.set(cta, { opacity: 0, y: 24, filter: 'blur(8px)' })
      gsap.set(sw, { opacity: 0.1, yPercent: 30, filter: 'blur(12px)' })
      const intro = gsap.timeline({
        paused: true,
        onComplete: () => gsap.set([rise, ...letters], { clearProps: 'filter' }),
      })
        .to(discIn, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0)
        .to(letters, { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power4.out', stagger: 0.07 }, 0.05)
        .to(rise, { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power4.out' }, 0.2)
        .to(top, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 0.35)
        .to(badge, { scale: 1, rotate: 0, duration: 1.2, ease: 'back.out(1.7)' }, 0.9)
      const introST = ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => intro.play() })

      /* ── main: scrubbed timeline ── */
      let dark = false
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (self) => {
            const d = self.progress > 0.27 && self.progress < 0.64   /* nav ka rang laal ke upar */
            if (d !== dark) { dark = d; stage.toggleAttribute('data-dark', d) }
          },
        },
      })

      /* A → B: caption jata hai, bara shabd sarakta hai, gola phailta hai, portrait dayen jata hai */
      tl.to([cap, hint], { opacity: 0, y: 12, duration: 0.06, ease: 'power2.in' }, 0.02)
        .fromTo(giantEl, { x: 0 }, { x: () => -innerWidth * (small ? 0.5 : 0.3), duration: 0.3 }, 0)
        .to(giantEl, { opacity: 0, duration: 0.1, ease: 'power2.in' }, 0.11)
        .fromTo(flood, { scale: 1 }, { scale: () => geo().Sf, duration: 0.24, ease: 'power3.inOut' }, 0.06)
        .fromTo(person, { x: () => geo().dx, scale: () => geo().sP }, { x: 0, scale: 1, duration: 0.24, ease: 'power3.inOut' }, 0.08)
        .fromTo(disc, { x: () => geo().dxD, scale: () => geo().sP }, { x: () => geo().dxD, scale: () => geo().sP, duration: 0.48 }, 0.06)
        .fromTo(stage, { color: '#070707' }, { color: '#fbfaf7', duration: 0.03 }, 0.26)

      /* B: statement lafz-lafz saaf hota hai, phir "hidden" ka bar hatta hai */
        .fromTo(statement, { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.16)
        .fromTo(sw, { opacity: 0.1, yPercent: 30, filter: 'blur(12px)' },
          { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 0.05, ease: 'power2.out', stagger: 0.03, immediateRender: false }, 0.2)
        .fromTo(bar, { scaleX: 1 }, { scaleX: 0, duration: 0.07, ease: 'power3.inOut' }, 0.435)
        .to(statement, { yPercent: -14, opacity: 0, filter: 'blur(14px)', duration: 0.08, ease: 'power2.in' }, 0.54)

      /* B → C: gola sikur kar portrait ka halo ban jata hai */
        .fromTo(flood, { scale: () => geo().Sf }, { scale: 1, duration: 0.18, ease: 'power3.inOut', immediateRender: false }, 0.54)
        .fromTo(disc, { x: () => geo().dxD, scale: () => geo().sP }, { x: 0, scale: 1, duration: 0.18, ease: 'power3.inOut', immediateRender: false }, 0.54)
        .fromTo(stage, { color: '#fbfaf7' }, { color: '#070707', duration: 0.04, immediateRender: false }, 0.6)

      /* C: naam, bio, facts, CTA */
        .fromTo(nameLines, { yPercent: 115 }, { yPercent: 0, duration: 0.1, ease: 'power4.out', stagger: 0.03, immediateRender: false }, 0.66)
        .fromTo(bio, { opacity: 0, y: 36, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.08, ease: 'power3.out', immediateRender: false }, 0.72)
        .fromTo(facts, { opacity: 0, y: 24, '--hr': '0%' }, { opacity: 1, y: 0, '--hr': '100%', duration: 0.08, ease: 'power3.out', stagger: 0.025, immediateRender: false }, 0.77)
        .fromTo(cta, { opacity: 0, y: 24, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.07, ease: 'power3.out', immediateRender: false }, 0.83)

      /* poore scroll mein badge ghoomta hai; timeline ki length 1 par fix */
        .to(ring, { rotate: 360, duration: 1 }, 0)
        .to({}, { duration: 0 }, 1)

      return () => { stage.removeAttribute('data-dark'); intro.kill(); introST.kill(); wipe() }
    })

    return () => { mm.revert(); wipe() }
  }, [reduce])

  /* ───────── halka mouse parallax (sirf portrait, sirf mouse) ───────── */
  useEffect(() => {
    if (reduce || !matchMedia('(hover:hover) and (pointer:fine)').matches) return
    const img = root.current?.querySelector('.fd-img')
    if (!img) return
    const xTo = gsap.quickTo(img, 'x', { duration: 1, ease: 'power3' })
    const yTo = gsap.quickTo(img, 'y', { duration: 1, ease: 'power3' })
    const move = (e) => { xTo((e.clientX / innerWidth - 0.5) * -14); yTo((e.clientY / innerHeight - 0.5) * -8) }
    addEventListener('pointermove', move, { passive: true })
    return () => { removeEventListener('pointermove', move); gsap.set(img, { clearProps: 'x,y' }) }
  }, [reduce])

  const ringText = `${FOUNDER.role} · ${SITE.brand} · ${FOUNDER.role} · ${SITE.brand} · `

  return (
    <section
      className={`founder${reduce ? ' is-static' : ''}${cutout ? ' has-cutout' : ' no-cutout'}`}
      id="founder" ref={root} aria-labelledby="founder-name"
    >
      <div className="fd-stage">
        <div className="fd-bg" aria-hidden="true" />

        {/* laal gola: A halo → B poori screen → C halo */}
        <div className="fd-disc" aria-hidden="true"><div className="fd-disc-in"><i className="fd-disc-i" /></div></div>

        {/* bara shabd — portrait ke peeche */}
        <div className="fd-giant" aria-hidden="true">
          {[...giant].map((ch, i) => <span className="fd-gl" key={i}>{ch}</span>)}
        </div>

        <div className="fd-top">
          <p className="fd-kicker"><i>02</i>{FOUNDER.kicker}</p>
          <p className="fd-role">{FOUNDER.role}</p>
        </div>

        <figure className="fd-person">
          <div className="fd-rise">
            {cutout || FOUNDER.photo || FOUNDER.photoWebp ? (
              <picture>
                {!cutout && FOUNDER.photoWebp && <source srcSet={FOUNDER.photoWebp} type="image/webp" />}
                <img className="fd-img" src={cutout || FOUNDER.photo} alt={FOUNDER.alt}
                  width={cutout ? 810 : 1254} height={cutout ? 833 : 1254} loading="eager" decoding="async" />
              </picture>
            ) : (
              <div className="fd-monogram" role="img" aria-label={`Initials SA, representing ${FOUNDER.name}`}>SA</div>
            )}
          </div>
          <div className="fd-badge" aria-hidden="true">
            <svg className="fd-ring" viewBox="0 0 120 120">
              <defs><path id={pid} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
              <text><textPath href={`#${pid}`} textLength="272">{ringText.toUpperCase()}</textPath></text>
            </svg>
            <Arrow />
          </div>
        </figure>

        <div className="fd-cap"><b>{FOUNDER.name}</b><span>{FOUNDER.role}, {SITE.brand}</span></div>
        <div className="fd-hint" aria-hidden="true"><span>Scroll</span><i /></div>

        <p className="fd-statement">
          {words.map((w, i) => (
            <span key={i}>
              {i === hideIdx
                ? <span className="fd-sw fd-hide"><span className="fd-hw">{w}</span><i className="fd-bar" aria-hidden="true" /></span>
                : <span className="fd-sw">{w}</span>}{' '}
            </span>
          ))}
        </p>

        <div className="fd-copy">
          <p className="fd-line fd-title"><span>Founder of {SITE.brand}</span></p>
          <h2 className="fd-name" id="founder-name">
            {FOUNDER.name.split(' ').map((w, i) => <span className="fd-line" key={i}><span>{w}</span></span>)}
          </h2>
          <p className="fd-bio">{FOUNDER.bio}</p>
          <dl className="fd-facts">
            {FOUNDER.facts.map((f) => (
              <div className="fd-fact" key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </dl>
          <div className="fd-cta">
            <Magnetic as="a" strength={0.25} className="btn btn-primary" href={SITE.cta.href} target="_blank" rel="noreferrer">
              <span className="btn-t">Work with me</span><Arrow />
            </Magnetic>
            <Link className="fd-more" to="/about">Read my vision</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

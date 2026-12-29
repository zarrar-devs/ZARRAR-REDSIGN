'use client'
import { useEffect, useRef, useState } from 'react'
import { SERVICES, SITE } from '../config.js'
import { Link } from '../lib/router.jsx'
import { smoothScrollTo } from '../lib/scroll.js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/linkedin.css'
import '../styles/linkedin-v2.css'

/* /services/linkedin — dummy profile (pehle / baad) → content calendar → network → steps.
   ⚠ Profile, posts aur messages SAB SAMPLE hain. "Ayla Sample" koi asli insaan nahi.
   Section headings ka text: config.js → SERVICES → linkedin (items isi tarteeb mein rakho). */

const PARTS = [
  { id: 'banner', name: 'Banner', before: 'The plain default background.', after: 'One line that says what you do for whom.', why: 'It is the biggest space on your profile. Use it to make your offer obvious.' },
  { id: 'photo', name: 'Photo', before: 'Empty, or cropped from a group picture.', after: 'A clear, friendly head-and-shoulders photo.', why: 'People reply to faces they can see.' },
  { id: 'headline', name: 'Headline', before: 'A job title and buzzwords.', after: 'Who you help and what changes for them.', why: 'It follows your name into search, comments and messages.' },
  { id: 'about', name: 'About', before: 'A résumé written in third person.', after: 'Their problem, how you solve it, and what to do next.', why: 'A visitor should know in a few lines whether to talk to you.' },
  { id: 'featured', name: 'Featured', before: 'Nothing pinned.', after: 'Your best proof: a case study, a guide and a way to book.', why: 'It turns a curious visitor into an enquiry.' },
]

const TYPES = {
  Story: 'Something that happened to you, and what it changed.',
  Lesson: 'One thing you know well, taught simply.',
  Proof: 'A problem, what you did and what came of it.',
  Opinion: 'Where you disagree with common advice.',
}
const POSTS = [
  ['Story', 'The shipment that taught me to ask “who decides?”', 'We had the stock, the truck and the driver. What we did not have was one person who could say yes. Here is what I changed the next morning.', 'ok so the truck was there, driver ready, stock ready… and nobody could say yes. drove me mad.', 'could say yes'],
  ['Lesson', 'Three checks before you blame your supplier', ['Three checks before you blame your supplier', 'Was the forecast shared on time?', 'Did the order change after it was placed?', 'Who confirmed the delivery date, and when?'], 'before you blame your supplier, check your own side. did we even send the forecast?', 'blame your supplier'],
  ['Proof', 'From daily firefighting to one weekly plan', 'A client was replanning every morning. We agreed one plan, one owner and one review a week. The team stopped starting each day from zero.', 'that client was replanning every morning, total chaos. we just picked one plan and one owner.', 'replanning every morning'],
  ['Opinion', 'More software will not fix a missing decision', 'Buying a tool feels like progress. If nobody owns the answer, the tool only shows you the problem in colour.', 'everyone wants new software. sure, it feels like progress. mostly it isn’t.', 'feels like progress'],
  ['Lesson', 'How to run a 20-minute planning review', ['How to run a 20-minute planning review', 'Start with what slipped', 'Decide one owner per problem', 'End with next week, not last week'], 'my planning review is 20 minutes, max. start with what slipped, not the wins.', 'what slipped'],
  ['Story', 'My first week running a warehouse', 'I arrived with a plan. The team arrived with reality. The plan lost, and I am glad it did.', 'week one, I had a plan. then the team arrived with reality.', 'arrived with reality'],
  ['Proof', 'What changed when the sales team saw stock', 'One shared view ended a long argument between two teams. Both teams started planning from the same numbers.', 'sales and ops had this long argument for ages, till both could see the same stock.', 'long argument'],
  ['Lesson', 'Read a lead time like a promise', ['Read a lead time like a promise', 'Ask what it assumes', 'Ask what breaks it', 'Write both down'], 'a lead time is basically a promise. always ask what breaks it.', 'what breaks it'],
  ['Opinion', 'Stop calling every delay urgent', 'When everything is urgent, your team stops hearing the word.', 'if everything is urgent, honestly nothing is. the team stops hearing the word.', 'stops hearing the word'],
  ['Story', 'The meeting I cancelled', 'It had run every Friday for two years. Nobody could say why. We cancelled it and nothing broke.', 'that Friday meeting ran two years and nobody could say why. so I killed it.', 'nobody could say why'],
  ['Lesson', 'One page your supplier will actually read', ['One page your supplier will actually read', 'What you need', 'When you need it', 'What happens if it moves'], 'suppliers won’t read ten pages. say what you need, when you need it, done.', 'when you need it'],
  ['Proof', 'A month of fewer surprises', 'Small change, steady habit. The mornings got quieter.', 'nothing dramatic happened. the mornings got quieter, that’s it.', 'mornings got quieter'],
]
const DAYS = ['Tue', 'Wed', 'Thu']
const STAGE = ['Draft', 'Approved by you', 'Published']

const TOUCH = [
  { ring: 'Doesn’t know you', who: 'A stranger who fits your ideal client.', do: 'Comment on their post', text: '“The point about handovers is the one most teams miss. We fixed ours by naming one owner per order.”' },
  { ring: 'Has seen your name', who: 'They have noticed you in their comments.', do: 'Send a connection request', text: '“Hi Omar, I enjoyed your post on handovers. I work on the same problem and would like to follow your thinking.”' },
  { ring: 'Connected', who: 'Your posts now reach their feed.', do: 'Start a conversation', text: '“You mentioned planning is still in spreadsheets. I have a one-page checklist for that. Want it?”' },
  { ring: 'In conversation', who: 'A real exchange. The next step is a call, when they are ready.', do: 'Start over', text: '“Yes please. Could we also talk it through next week?”' },
]

const YOURS = ['Join one short call', 'Approve your posts', 'Talk to the people who reply']
const OURS = ['Rewrite your profile', 'Plan your month', 'Write 12 posts and carousels', 'Publish on schedule', 'Comment where your buyers are', 'Send thoughtful connection requests', 'Report what is working']
const CHECKS = [
  ['Says who you help', (v) => /\b(i help|we help|helping|for \w+)/i.test(v)],
  ['Says what changes for them', (v) => /\b(get|grow|ship|win|sav|cut|build|launch|reduc|increas|book|sell|hir|scal|turn|fix|find)\w*/i.test(v)],
  ['Free of empty buzzwords', (v) => !/passionate|results.?driven|team player|dynamic|synerg|guru|ninja|visionary|motivated|open to/i.test(v)],
  ['Fits LinkedIn’s 220 characters', (v) => v.length <= 220],
]
const FAQ = [
  ['Will it sound like me?', 'That is the point. We start from how you talk and what you have lived through, and you approve every post before it goes out.'],
  ['How much of my time does it take?', 'One short call to begin, then time to approve posts and reply to the people who want to talk.'],
  ['Can you guarantee leads?', 'No, and be careful with anyone who does. We make your offer clear, keep you visible, start real conversations and show you what is working.'],
  ['I have never posted before. Is that a problem?', 'No. Your experience is the raw material. Turning it into posts is our job.'],
]

function HeadlineTest() {
  const [v, setV] = useState('')
  const has = v.trim().length > 0
  const score = has ? CHECKS.filter(([, ok]) => ok(v)).length : 0
  return (
    <section className="li-sec li-test">
      <div>
        <h2>Would your headline make them stop?</h2>
        <p>Paste it here for a quick check. Nothing you type is saved or sent.</p>
      </div>
      <div className="li-box">
        <label htmlFor="li-hl">Your LinkedIn headline</label>
        <textarea id="li-hl" rows="3" value={v} onChange={(e) => setV(e.target.value)} placeholder="I help … get … without …" />
        <ul>
          {CHECKS.map(([name, ok]) => <li key={name} className={has ? (ok(v) ? 'yes' : 'no') : ''}>{name}<span className="li-sr">{has ? (ok(v) ? ': passed' : ': missing') : ''}</span></li>)}
        </ul>
        <p role="status">{!has ? 'Four things a strong headline gets right.' : score === 4 ? 'Strong start. Now the rest of your profile has to back it up.' : `${score} of 4. We can help you close the gap.`}</p>
        <a className="li-btn li-red" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>
      </div>
    </section>
  )
}

/* client ke apne alfaaz highlight karta hai */
function mark(text, keep) {
  const i = text.toLowerCase().indexOf(keep.toLowerCase())
  if (i < 0) return text
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + keep.length)}</mark>{text.slice(i + keep.length)}</>
}

/* dummy profile ki ek layer: after=false purana, true naya */
function Profile({ after, sel, onPick }) {
  const part = (id, extra) => ({ className: `li-part ${extra}${sel === id ? ' on' : ''}`, onClick: () => onPick(id) })
  return (
    <div className={`li-profile ${after ? 'is-after' : 'is-before'}`} aria-hidden="true">
      <div {...part('banner', 'li-banner')}>{after && <span>Helping small manufacturers<br />ship on time.</span>}</div>
      <div {...part('photo', 'li-photo')}>
        <svg viewBox="0 0 100 100">
          {after ? <>
            <rect width="100" height="100" fill="#f2b8a2" />
            <path d="M22 100c2-24 14-34 28-34s26 10 28 34z" fill="#070707" />
            <path d="M28 46c0-20 10-30 23-30 15 0 23 12 22 32 0 10 4 18 6 22-10 4-18 1-20-4H40c-3 6-11 8-19 4 5-6 7-13 7-24z" fill="#3a1f18" />
            <ellipse cx="50" cy="45" rx="16" ry="19" fill="#c98b6b" />
            <path d="M33 40c8-1 19-5 24-13 3 7 7 11 11 12-1-13-8-21-18-21S34 26 33 40z" fill="#3a1f18" />
            <path d="M43 53q7 5 14 0" stroke="#5a2a20" strokeWidth="2" fill="none" strokeLinecap="round" />
          </> : <>
            <rect width="100" height="100" fill="#d5d5d2" />
            <circle cx="50" cy="40" r="18" fill="#fff" />
            <path d="M16 100c0-24 15-36 34-36s34 12 34 36z" fill="#fff" />
          </>}
        </svg>
      </div>
      <div className="li-info">
        <b>Ayla Sample</b>
        <div {...part('headline', 'li-headline')}>
          {after ? 'I help small manufacturers ship on time without hiring a bigger team. Supply chain consultant.' : 'Manager | MBA | Passionate team player | Results-driven | Open to opportunities'}
        </div>
        <span className="li-place">Lahore, Pakistan</span>
        <div className="li-btns"><i>{after ? 'Book a call' : 'Connect'}</i><i>Message</i></div>
      </div>
      <div {...part('about', 'li-block')}>
        <h4>About</h4>
        {after ? <>
          <p>Late orders are rarely a supplier problem. Usually nobody owns the plan.</p>
          <p>I set up one weekly plan your team can actually follow. Message me the word “plan” and I will send the checklist.</p>
        </> : <p>A highly motivated professional with a proven track record in dynamic environments. Seeking to leverage synergies and add value to a forward-thinking organisation.</p>}
      </div>
      <div {...part('featured', 'li-block li-feat')}>
        <h4>Featured</h4>
        {after ? <div className="li-cards">
          <div><i />Case study</div><div><i />Free checklist</div><div><i />Book a call</div>
        </div> : <p className="li-empty">Nothing here yet.</p>}
      </div>
    </div>
  )
}

export default function LinkedinPage({ s, ready }) {
  const root = useRef(null)
  const stage = useRef(null)
  const [x, setX] = useState(100)          // 100 = poora "before", 0 = poora "after"
  const [drag, setDrag] = useState(false)
  const touched = useRef(false)
  const [sel, setSel] = useState('headline')
  const [post, setPost] = useState(0)
  const [filter, setFilter] = useState('All')
  const [slide, setSlide] = useState(0)
  const [state, setState] = useState(() => POSTS.map(() => 0))
  const [touch, setTouch] = useState(0)
  const [rewrite, content, publish, engage] = s.items
  const part = PARTS.find((p) => p.id === sel)
  const [type, title, body, raw, keep] = POSTS[post]
  const slides = Array.isArray(body) ? body : null
  const t = TOUCH[touch]

  useEffect(() => {
    const poke = () => setTimeout(() => window.dispatchEvent(new Event('resize')), 60)
    poke()
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target) }
    }), { threshold: 0.3 })
    root.current.querySelectorAll('[data-seen]').forEach((el) => io.observe(el))
    return () => { io.disconnect(); poke() }
  }, [])

  /* profile screen par aate hi: pehle purana, phir ek baar naya khul jata hai */
  useEffect(() => {
    if (!ready) return
    let id
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      id = setTimeout(() => { if (!touched.current) setX(0) }, 1600)
    }, { threshold: 0.35 })
    io.observe(stage.current)
    return () => { io.disconnect(); clearTimeout(id) }
  }, [ready])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const q = gsap.utils.selector(root)
    const bar = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', onUpdate: (t) => gsap.set(q('.li-progress'), { scaleX: t.progress }) })
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      q('h2').forEach((el) => gsap.fromTo(el, { clipPath: 'inset(-10% 100% -10% -5%)', x: -24 }, { clipPath: 'inset(-10% -5% -10% -5%)', x: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 58%', scrub: 0.6 } }))
    })
    return () => { bar.kill(); mm.revert() }
  }, [])

  const slideTo = (e) => {
    const r = stage.current.getBoundingClientRect()
    setX(Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))))
  }
  const pickPart = (id) => { setSel(id); setX(0) }
  const openPost = (i) => {
    const [, , b, , k] = POSTS[i]
    setPost(i)
    setSlide(Array.isArray(b) ? Math.max(0, b.findIndex((l) => l.toLowerCase().includes(k))) : 0)
  }
  const fromMonth = (i) => {
    openPost(i)
    if (window.matchMedia('(max-width:980px)').matches) smoothScrollTo('#li-desk')
  }
  const pickType = (k) => {
    setFilter(k)
    if (k !== 'All' && k !== type) openPost(POSTS.findIndex((p) => p[0] === k))
  }
  const advance = () => setState(state.map((v, i) => (i === post ? (v + 1) % 3 : v)))

  return (
    <article className="li" ref={root}>
      <i className="li-progress" aria-hidden="true" />
      {/* 1. profile rewrite */}
      <section className={`li-hero${ready ? ' is-ready' : ''}`}>
        <header>
          <Link className="li-back" to="/#services">All services</Link>
          <h1>Be trusted before you ever say <span className="li-hello">hello.</span></h1>
          <div>
            <p>{s.intro}</p>
            <div className="li-actions">
              <a className="li-btn li-red" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>
              <button className="li-btn" onClick={() => smoothScrollTo('#li-content')}>See the content plan</button>
            </div>
          </div>
        </header>

        <div className="li-bench">
          <div className="li-demo" onPointerDown={() => { touched.current = true }} onKeyDown={() => { touched.current = true }}>
            <div className="li-switch">
              <button aria-pressed={x === 100} onClick={() => setX(100)}>Before</button>
              <input type="range" min="0" max="100" value={100 - x} aria-label="Slide from the old profile to the rewritten one" onChange={(e) => setX(100 - e.target.value)} />
              <button aria-pressed={x === 0} onClick={() => setX(0)}>After</button>
            </div>
            <div className={`li-stage${drag ? ' drag' : ''}`} ref={stage} style={{ '--x': `${x}%` }}>
              <Profile sel={sel} onPick={setSel} />
              <Profile after sel={sel} onPick={setSel} />
              <div className="li-divider" role="presentation"
                onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true) }}
                onPointerMove={(e) => drag && slideTo(e)}
                onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}><i /></div>
            </div>
            <p className="li-sample">Sample profile. Drag the red handle to compare.</p>
          </div>

          <div className="li-parts">
            <h2>{rewrite.t}</h2>
            <p>{rewrite.d} Tap a part to see what changes and why.</p>
            <ul>
              {PARTS.map((p) => (
                <li key={p.id}>
                  <button aria-expanded={sel === p.id} onClick={() => pickPart(p.id)}>{p.name}</button>
                  <div className={`li-why${sel === p.id ? ' on' : ''}`}>
                    <div>
                      <p><s>{p.before}</s></p>
                      <p><b>{p.after}</b></p>
                      <p>{p.why}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <span className="li-sr" role="status">{part.name}: {part.after}</span>
          </div>
        </div>
      </section>

      <section className="li-sec li-deal" data-dark>
        <h2>You do three things.<br />We do the rest.</h2>
        <p>You bring the experience. We turn it into a presence people remember.</p>
        <div className="li-ledger" data-seen>
          {[['Your part', YOURS], ['ZARRAR’s part', OURS]].map(([title, list]) => (
            <div key={title}>
              <h3 data-n={list.length}>{title}</h3>
              <ul>{list.map((x2, i) => <li key={x2} style={{ '--i': i }}>{x2}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* 2 + 3. content: kachi baat → tayyar post → mahina */}
      <section className="li-sec li-content" id="li-content" data-dark>
        <header>
          <h2>{content.t}</h2>
          <p>{content.d} Pick a post and see where it came from.</p>
        </header>

        <div className="li-filter">
          {['All', ...Object.keys(TYPES)].map((k) => <button key={k} className={`li-t-${k.toLowerCase()}`} aria-pressed={filter === k} onClick={() => pickType(k)}>{k}</button>)}
          <p>{TYPES[filter] || 'Four kinds of post, mixed so your feed never sounds like an advert.'}</p>
        </div>

        <div className={`li-desk li-t-${type.toLowerCase()}`} id="li-desk">
          <figure className="li-note" key={`n${post}`}>
            <figcaption>You said</figcaption>
            <blockquote>“{mark(raw, keep)}”</blockquote>
            <p>The marked words are yours. They stay in the post.</p>
          </figure>

          <div className="li-post" key={post}>
            <div className="li-author"><i>AS</i><div><b>Ayla Sample</b><span>Supply chain consultant</span></div><em>{type}</em></div>
            {slides ? (
              <div className="li-carousel">
                <div className="li-window">
                  <div className="li-slides" style={{ transform: `translateX(-${slide * 100}%)` }}>
                    {slides.map((line, i) => (
                      <div key={line} className={i === 0 ? 'cover' : ''}>{i > 0 && <b>{i}</b>}<span>{mark(line, keep)}</span></div>
                    ))}
                  </div>
                </div>
                <nav>
                  <button onClick={() => setSlide(Math.max(0, slide - 1))} disabled={slide === 0} aria-label="Previous slide">&#8249;</button>
                  <span>{slide + 1} of {slides.length}</span>
                  <button onClick={() => setSlide(Math.min(slides.length - 1, slide + 1))} disabled={slide === slides.length - 1} aria-label="Next slide">&#8250;</button>
                </nav>
              </div>
            ) : (
              <div className="li-text"><h3>{mark(title, keep)}</h3><p>{mark(body, keep)}</p></div>
            )}
            <div className="li-approve">
              <div><b>{publish.t}</b><span role="status">{['Draft, waiting for you', 'Approved, ready to schedule', 'Published'][state[post]]}</span></div>
              <button className="li-btn li-red" onClick={advance}>{['Approve this post', 'Publish it', 'Reset to draft'][state[post]]}</button>
            </div>
          </div>
        </div>

        <div className="li-monthhead">
          <h3>One month, planned ahead</h3>
          <span>{state.filter(Boolean).length} of {POSTS.length} approved</span>
        </div>
        <div className="li-month">
          {[0, 1, 2, 3].map((w) => (
            <div key={w}>
              <h4>Week {w + 1}</h4>
              {DAYS.map((d, k) => {
                const i = w * 3 + k
                const [kind, name] = POSTS[i]
                return (
                  <button key={i} className={`li-t-${kind.toLowerCase()}${filter !== 'All' && filter !== kind ? ' off' : ''}`} aria-pressed={post === i} onClick={() => fromMonth(i)}>
                    <span>{d}, {kind}</span><b>{name}</b><em data-s={state[i]}>{STAGE[state[i]].split(' ')[0]}</em>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
        <p className="li-fine">Sample client and posts, shown to explain the process.</p>
      </section>

      {/* 4. engagement + network */}
      <section className="li-sec li-net">
        <header>
          <h2>{engage.t}</h2>
          <p>{engage.d} Follow one person from stranger to conversation.</p>
        </header>

        <div className="li-netgrid">
          <div className="li-orbit" data-step={touch} aria-hidden="true">
            {[0, 1, 2].map((i) => <i key={i} className={`r${i}${touch === i ? ' on' : ''}`} />)}
            <div className="li-you">You</div>
            <div className="li-them"><b>OE</b><span>Omar Example</span></div>
          </div>

          <div className="li-touch">
            <div className="li-rings">
              {TOUCH.map((x2, i) => <button key={x2.ring} aria-pressed={touch === i} onClick={() => setTouch(i)}>{x2.ring}</button>)}
            </div>
            <div className="li-msg" key={touch}>
              <p>{t.who}</p>
              <h3>{touch === 3 ? 'Omar replies' : t.do}</h3>
              <blockquote>{t.text}</blockquote>
            </div>
            <button className="li-btn li-dark" onClick={() => setTouch((touch + 1) % 4)}>{touch === 3 ? 'Start over' : t.do}</button>
          </div>
        </div>
      </section>

      <HeadlineTest />

      <section className="li-sec li-faq">
        <h2>Fair questions.</h2>
        <div>{FAQ.map(([q, a]) => <details key={q} name="li-faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      {/* steps + CTA */}
      <section className="li-sec li-flow" data-dark>
        <h2>Live in three steps.</h2>
        <ol data-seen>
          {s.steps.map((x2, i) => (
            <li key={x2.t} style={{ '--i': i }}><b>{x2.t}</b><p>{x2.d}</p></li>
          ))}
        </ol>
        <div className="li-end">
          <h3>Your next client may be looking you up today.<br />Give them a reason to message you.</h3>
          <a className="li-btn li-light" href={SITE.cta.href} target="_blank" rel="noreferrer">{SITE.cta.label}</a>
        </div>
        <nav className="li-more" aria-label="More services">
          {SERVICES.items.filter((o) => o.id !== s.id).map((o) => (
            <Link key={o.id} to={`/services/${o.id}`}><b>{o.title}</b><span>{o.tagline}</span></Link>
          ))}
        </nav>
      </section>
    </article>
  )
}

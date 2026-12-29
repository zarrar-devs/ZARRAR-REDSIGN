'use client'
import { useState } from 'react'
import { SITE, SOCIALS } from '../config.js'
import { smoothScrollTo } from '../lib/scroll.js'
import { Social } from './Icons.jsx'
import Wordmark from './Wordmark.jsx'
import ContactForm from './ContactForm.jsx'

export default function Footer({ onReplay }) {
  const [lead, setLead] = useState({ name: '', service: '' })
  const [copied, setCopied] = useState(false)
  const name = lead.name.trim()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { window.location.href = `mailto:${SITE.email}` }
  }

  return (
    <footer className="foot" id="contact">
      <div className="fc">
        <p className="foot-lede" data-inview>
          Footprint, pipeline, authority. One team, three outcomes. <em>Tell us where you want to be seen.</em>
        </p>

        <div className="fc-grid">
          <ContactForm onChange={setLead} />

          <aside className="fc-side">
            {/* form bharte hi yeh preview live badalta hai */}
            <div className="fc-card" aria-hidden="true">
              <div className="fc-search">
                <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
                <span>{name || 'your name'}</span><i />
              </div>
              <div className="fc-hit">
                <b>{name ? [...name][0].toUpperCase() : '?'}</b>
                <div>
                  <strong>{name || 'Your name'}</strong>
                  <small key={lead.service}>{lead.service && lead.service !== 'Not sure yet' ? lead.service : 'Your next opportunity'}</small>
                </div>
              </div>
              <div className="fc-ghost"><i /><i /></div>
              <p>This is where we start.</p>
            </div>

            <div className="fc-mail">
              <div><small>Prefer email?</small><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
              <button type="button" onClick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button>
              {SOCIALS.filter((s) => s.href && s.name === 'linkedin').map((s) => (
                <a key={s.name} className="fc-soc" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}><Social name={s.name} /></a>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <Wordmark text={SITE.brand} />

      <div className="foot-bar">
        <span>© {SITE.year} {SITE.brand}</span>
        <button type="button" onClick={onReplay}>↻ Replay intro</button>
        <button type="button" onClick={() => smoothScrollTo(0, { duration: 2.2 })}>Back to top ↑</button>
      </div>
    </footer>
  )
}

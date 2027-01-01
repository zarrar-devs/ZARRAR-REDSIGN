'use client'
import { useState } from 'react'
import { ABOUT, FOUNDER, SITE, SOCIALS } from '../config.js'
import { Social } from './Icons.jsx'

/* Social showcase. Card sirf tab banta hai jab config.js mein link ho. */
export default function AboutConnect() {
  const [copied, setCopied] = useState(false)
  const link = (name) => SOCIALS.find((s) => s.name === name && s.href)?.href
  const linkedin = link('linkedin')
  const instagram = link('instagram')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard band ho to address screen par likha hi hai */ }
  }

  return (
    <section className="ab-connect">
      <h2>{ABOUT.connectTitle}</h2>
      <div className="ab-cards">
        {linkedin && (
          <div className="ab-card ab-in">
            <div className="ab-cover"><Social name="linkedin" /></div>
            <div className="ab-founder-monogram" aria-hidden="true">SA</div>
            <h3>{FOUNDER.name}</h3>
            <p>{FOUNDER.role}, {SITE.brand}</p>
            <a href={linkedin} target="_blank" rel="noreferrer">View my LinkedIn</a>
          </div>
        )}
        <div className="ab-card ab-mail">
          <div className="ab-bar"><Social name="mail" />New message</div>
          <p><span>To</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p><span>Subject</span>I want my work to be seen</p>
          <div className="ab-acts">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('I want my work to be seen')}`}>Write to me</a>
            <button type="button" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy address'}</button>
          </div>
        </div>
        {instagram && (
          <a className="ab-card ab-ig" href={instagram} target="_blank" rel="noreferrer">
            <Social name="instagram" /><b>Follow on Instagram</b>
          </a>
        )}
      </div>
    </section>
  )
}

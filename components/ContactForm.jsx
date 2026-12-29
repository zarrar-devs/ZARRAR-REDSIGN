'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { SERVICES, SITE } from '../config.js'

const OPTIONS = [...SERVICES.items.map((s) => s.title), 'Not sure yet']

export default function ContactForm({ onChange }) {
  const path = usePathname()
  /* service page par ho to woh service pehle se chuni hui */
  const [service, setService] = useState(() => SERVICES.items.find((s) => path === `/services/${s.id}`)?.title || '')
  const [open, setOpen] = useState(false)
  const [missing, setMissing] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const [name, setName] = useState('')
  useEffect(() => onChange?.({ name, service }), [name, service, onChange])

  const submit = async (e) => {
    e.preventDefault()
    if (!service) { setMissing(true); setOpen(true); return }
    const body = new FormData(e.currentTarget)
    setStatus('sending')
    try {
      const res = await fetch(SITE.form, { method: 'POST', body, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(res.status)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="cf cf-done" role="status">
        <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l8 8 15-17" /></svg>
        <h3>Thank you. Our expert will contact you shortly.</h3>
      </div>
    )
  }

  return (
    <form className="cf" action={SITE.form} method="POST" onSubmit={submit}>
      <label className="cf-f"><input name="name" autoComplete="name" onInput={(e) => setName(e.currentTarget.value)} placeholder=" " required /><span>Your name</span></label>
      <label className="cf-f"><input name="email" type="email" autoComplete="email" placeholder=" " required /><span>Email</span></label>

      <div className={`cf-wide cf-select${open ? ' is-open' : ''}${missing && !service ? ' is-missing' : ''}`}
        onKeyDown={(e) => { if (open && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false) } }}>
        <button type="button" className="cf-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span>{service || 'Choose a service'}</span><i aria-hidden="true" />
        </button>
        <div className="cf-list"><div>
          {OPTIONS.map((o) => (
            <button type="button" key={o} aria-pressed={service === o} onClick={() => { setService(o); setOpen(false) }}>{o}</button>
          ))}
        </div></div>
        {missing && !service && <p role="alert">Choose a service to continue.</p>}
      </div>
      <input type="hidden" name="service" value={service} />

      <label className="cf-f cf-wide"><textarea name="message" rows={3} placeholder=" " required data-lenis-prevent /><span>Tell us about your goal</span></label>
      <input className="cf-trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="_subject" value="New enquiry from the ZARRAR website" />

      <button type="submit" className="cf-wide cf-send" disabled={status === 'sending'}>
        {status === 'sending' ? <><i aria-hidden="true" />Sending…</> : 'Send message'}
      </button>
      {status === 'error' && <p className="cf-wide cf-err" role="alert">Message not sent. Try again or write to {SITE.email}.</p>}
    </form>
  )
}

'use client'
import { useId } from 'react'

/* Services ke icon-art — sab hand-made SVG (koi screenshot / extra image nahi).
   Teeno ek hi style mein hain: rang ka gradient + safed card + chhota floating badge. 3:2 ratio, container bhar deta hai.
   useId: thumbnail aur panel dono mein same art hota hai, isliye gradient id unique chahiye. */
export default function ServiceArt({ kind }) {
  const id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const svg = (stops, body) => (
    <div className="sv-art" aria-hidden="true">
      <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={stops[0]} /><stop offset="1" stopColor={stops[1]} />
          </linearGradient>
        </defs>
        <rect width="300" height="200" fill={`url(#${id})`} />
        {body}
      </svg>
    </div>
  )

  if (kind === 'linkedin') {
    return svg(['#1f86e6', '#0a4a8c'], (
      <>
        <circle cx="270" cy="20" r="78" fill="#fff" opacity=".07" />
        <rect x="48" y="34" width="204" height="132" rx="14" fill="#fff" />
        <path d="M48 48a14 14 0 0 1 14-14h176a14 14 0 0 1 14 14v26H48z" fill="#cfe3f7" />
        <circle cx="88" cy="76" r="22" fill="#fff" />
        <circle cx="88" cy="76" r="18" fill="#0a66c2" />
        <circle cx="88" cy="70" r="6" fill="#fff" />
        <path d="M76 88a12 9 0 0 1 24 0z" fill="#fff" />
        <rect x="64" y="108" width="92" height="9" rx="4.5" fill="#101820" />
        <rect x="64" y="123" width="124" height="7" rx="3.5" fill="#101820" opacity=".28" />
        <rect x="64" y="136" width="72" height="7" rx="3.5" fill="#101820" opacity=".16" />
        <rect x="192" y="106" width="46" height="18" rx="9" fill="#0a66c2" />
        <rect x="201" y="113" width="28" height="4" rx="2" fill="#fff" />
        <circle cx="252" cy="40" r="17" fill="#e5131d" />
        <path d="M252 48c-6.4-4.6-9.6-7.4-9.6-10.8a4.6 4.6 0 0 1 9.6-1.3 4.6 4.6 0 0 1 9.6 1.3c0 3.4-3.2 6.2-9.6 10.8z" fill="#fff" />
      </>
    ))
  }

  if (kind === 'portfolio') {
    return svg(['#2a2a2e', '#070707'], (
      <>
        <circle cx="34" cy="196" r="88" fill="#e5131d" opacity=".28" />
        <circle cx="272" cy="18" r="60" fill="#fff" opacity=".05" />
        <rect x="40" y="30" width="220" height="140" rx="13" fill="#fff" />
        <path d="M40 43a13 13 0 0 1 13-13h194a13 13 0 0 1 13 13v15H40z" fill="#ece9e3" />
        <circle cx="55" cy="44" r="3.2" fill="#e5131d" /><circle cx="65" cy="44" r="3.2" fill="#070707" opacity=".22" /><circle cx="75" cy="44" r="3.2" fill="#070707" opacity=".22" />
        <rect x="96" y="39" width="110" height="10" rx="5" fill="#fff" />
        <circle cx="64" cy="86" r="13" fill="#070707" />
        <circle cx="64" cy="82" r="4.6" fill="#fff" /><path d="M55 95a9 6.5 0 0 1 18 0z" fill="#fff" />
        <rect x="86" y="74" width="96" height="10" rx="5" fill="#070707" />
        <rect x="86" y="90" width="68" height="7" rx="3.5" fill="#070707" opacity=".28" />
        <rect x="86" y="106" width="50" height="15" rx="7.5" fill="#e5131d" /><rect x="95" y="112" width="32" height="3.6" rx="1.8" fill="#fff" />
        <rect x="196" y="70" width="52" height="52" rx="9" fill="#e5131d" />
        <path d="M216 86l16 10-16 10z" fill="#fff" />
        <rect x="52" y="130" width="62" height="28" rx="7" fill="#f1eee8" />
        <rect x="120" y="130" width="62" height="28" rx="7" fill="#f1eee8" />
        <rect x="188" y="130" width="60" height="28" rx="7" fill="#f1eee8" />
        <g fill="#070707" opacity=".22"><rect x="60" y="138" width="34" height="5" rx="2.5" /><rect x="128" y="138" width="34" height="5" rx="2.5" /><rect x="196" y="138" width="34" height="5" rx="2.5" /></g>
        <g fill="#070707" opacity=".12"><rect x="60" y="148" width="22" height="4" rx="2" /><rect x="128" y="148" width="22" height="4" rx="2" /><rect x="196" y="148" width="22" height="4" rx="2" /></g>
        <path d="M222 122v24l6.5-5.5 4.2 10 5.3-2.2-4.2-9.8 8.7-.5z" fill="#070707" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="262" cy="34" r="16" fill="#e5131d" />
        <path d="M255 34.5l5 5 9-10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ))
  }

  /* outreach — lead generation + cold email */
  return svg(['#ff4a4a', '#b80c15'], (
    <>
      <circle cx="30" cy="196" r="84" fill="#fff" opacity=".08" />
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7"><path d="M22 80h24" /><path d="M12 100h34" /><path d="M26 120h20" /></g>
      <g transform="rotate(-6 132 100)">
        <rect x="62" y="58" width="150" height="100" rx="12" fill="#fff" />
        <path d="M66 70l71 52 71-52" fill="none" stroke="#e5131d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M206 166l-4 14 18-13z" fill="#070707" />
      <rect x="190" y="116" width="86" height="52" rx="14" fill="#070707" />
      <path d="M216 142l9 9 18-19" fill="none" stroke="#46e07a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ))
}

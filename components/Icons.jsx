'use client'
/* App-style icon tiles (headline + floating chips) aur social glyphs (nav/footer).
   Sab hand-made SVG — koi extra package nahi. */

const Foot = ({ flip }) => (
  <g transform={flip ? 'scale(-1 1) translate(-14 0)' : undefined}>
    {/* sole */}
    <ellipse cx="7.2" cy="11.2" rx="6" ry="6.6" />
    <ellipse cx="7.4" cy="17.2" rx="3.7" ry="4.4" />
    <ellipse cx="7.2" cy="23" rx="3.8" ry="3.6" />
    {/* toes */}
    <circle cx="10.4" cy="2.9" r="2.1" />
    <circle cx="6.1" cy="1.9" r="1.45" />
    <circle cx="2.9" cy="3.4" r="1.25" />
    <circle cx="1.1" cy="6.2" r="1.05" />
  </g>
)

export const FootprintGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="#fff">
      <g transform="translate(8.5 19) rotate(-10 7 13) scale(.74)"><Foot /></g>
      <g transform="translate(24.5 5) rotate(10 7 13) scale(.74)"><Foot flip /></g>
    </g>
  </svg>
)

export const LinkedInGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="#fff">
      <rect x="9" y="19" width="6.6" height="20" rx="1" />
      <circle cx="12.3" cy="12.2" r="3.9" />
      <path d="M20.2 19h6.3v2.9h.1c.9-1.7 3-3.4 6.2-3.4 6.6 0 7.8 4.3 7.8 10V39h-6.6v-9.3c0-2.2 0-5.1-3.1-5.1s-3.6 2.4-3.6 4.9V39h-6.6V19z" />
    </g>
  </svg>
)

export const SealGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="#fff">
      <rect x="12" y="12" width="24" height="24" rx="7" />
      <rect x="12" y="12" width="24" height="24" rx="7" transform="rotate(45 24 24)" />
    </g>
    <path d="M17 24.5l5 5 9.2-10.6" fill="none" stroke="#e5131d" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const InstagramGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="none" stroke="#fff" strokeWidth="3.4">
      <rect x="11" y="11" width="26" height="26" rx="8" />
      <circle cx="24" cy="24" r="6.2" />
    </g>
    <circle cx="31.6" cy="16.4" r="2" fill="#fff" />
  </svg>
)

export const GrowthGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M9 34l10-10 7 6.5L39 15" fill="none" stroke="#e5131d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 14.5h9.5V24" fill="none" stroke="#e5131d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChatGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#fff" d="M24 10c-8.8 0-15.5 5.6-15.5 12.8 0 3.6 1.7 6.7 4.4 8.9-.2 2.2-1.2 4.3-2.9 5.8 3.1-.1 5.7-1.3 7.5-2.8 1.9.5 3.9.8 6.5.8 8.8 0 15.5-5.6 15.5-12.7S32.8 10 24 10z" />
  </svg>
)

export const SearchGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="none" stroke="#070707" strokeWidth="4.4" strokeLinecap="round">
      <circle cx="21" cy="21" r="9.5" />
      <path d="M28.5 28.5L37 37" stroke="#e5131d" />
    </g>
  </svg>
)

export const MailGlyph = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="none" stroke="#070707" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
      <rect x="9" y="13" width="30" height="22" rx="5" />
      <path d="M11 17l13 10 13-10" />
    </g>
  </svg>
)

export const TILES = {
  footprint: { cls: 't-red', Glyph: FootprintGlyph },
  linkedin: { cls: 't-li', Glyph: LinkedInGlyph },
  seal: { cls: 't-ink', Glyph: SealGlyph },
  instagram: { cls: 't-ig', Glyph: InstagramGlyph },
  growth: { cls: 't-ink', Glyph: GrowthGlyph },
  chat: { cls: 't-green', Glyph: ChatGlyph },
  search: { cls: 't-white', Glyph: SearchGlyph },
  mail: { cls: 't-white', Glyph: MailGlyph },
}

export function Tile({ name, className = '', ...rest }) {
  const t = TILES[name] || TILES.footprint
  return (
    <span className={`tile ${t.cls} ${className}`} {...rest}>
      <t.Glyph />
    </span>
  )
}

/* ───── plain social glyphs (currentColor) ───── */
export function Social({ name }) {
  const p = { viewBox: '0 0 24 24', 'aria-hidden': true, width: '1em', height: '1em' }
  switch (name) {
    case 'linkedin':
      return (
        <svg {...p} fill="currentColor">
          <path d="M5 3.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM3.2 9h3.6v11.8H3.2V9zm5.8 0h3.4v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6v6.5h-3.6v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.9H9V9z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'x':
      return (
        <svg {...p} fill="currentColor">
          <path d="M18.2 2.3h3.3l-7.2 8.3 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.3 2.3h6.8l4.7 6.2 5.4-6.2zm-1.2 17.5h1.8L7.1 4.1H5.1L17 19.8z" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M4.5 8l7.5 5.5L19.5 8" />
        </svg>
      )
    default:
      return null
  }
}

export const Arrow = () => (
  <svg className="arr" viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

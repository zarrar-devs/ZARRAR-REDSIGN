'use client'
import { useState } from 'react'

/* Playbook: common pitches, replies aur rules. ⚠ Saara text DRAFT hai, apne process ke mutabiq badlo.
   [brackets] wali jagah har client ke liye bhari jati hai. */
const REPLIES = [
  { they: 'Yes, I’m interested.', we: 'Great, thank you. Would [time 1] or [time 2] suit you? You can also pick a slot here: [booking link].', status: 'Replied', next: 'Passed to you. Status becomes Booked once the time is confirmed.' },
  { they: 'Send me more details.', we: 'Happy to. I have attached a one-page overview of [pitch]. Would a 15-minute call help after you read it?', status: 'Replied', next: 'If it goes quiet, one gentle follow-up in three days.' },
  { they: 'What does it cost?', we: 'It depends on [what changes the price]. May I ask two quick questions so I give you an accurate number?', status: 'Replied', next: 'You confirm the price before anything is quoted.' },
  { they: 'Not right now.', we: 'Understood. Would it help if I checked back in [month]?', status: 'Replied', next: 'The follow-up date is noted in the sheet.' },
  { they: 'I’m not the right person.', we: 'Thanks for letting me know. Who would be the best person to ask?', status: 'Replied', next: 'The new contact is added as a fresh row.' },
  { they: 'Not interested.', we: 'Thanks for telling me. I will not email you again.', status: 'Not interested', next: 'Sequence stops for good.' },
]
const PITCHES = [
  { they: 'Keynote talk', use: 'For conference and event teams.', we: 'Hi [first name], I saw [event] is coming up. [Your name] speaks on [topic], and I think your audience would get [one benefit] from it. Are you still filling the agenda?' },
  { they: 'Corporate workshop', use: 'For people, HR and team leads.', we: 'Hi [first name], teams like [company] often want [goal] without losing a full week to training. We run a half-day workshop on exactly that. Shall I send the outline?' },
  { they: 'Coaching program', use: 'For wellbeing leads and founders.', we: 'Hi [first name], I work with [type of team] on [problem]. Is that something [company] is looking at this quarter?' },
]
const RULES = [
  ['A reply stops the sequence', 'Nobody gets an automatic follow-up after writing back.'],
  ['The sheet is updated the same day', 'Status and date always show what really happened.'],
  ['A no is final', 'The person is marked Not interested and left alone.'],
  ['Four emails at most', 'Day 1, 3, 7 and 12. Then we close the loop.'],
  ['You approve new wording', 'No new pitch or reply goes out before you have seen it.'],
]
const TABS = ['Replies', 'Pitches', 'Rules']

export default function Playbook() {
  const [tab, setTab] = useState(0)
  const [sel, setSel] = useState(0)
  const [copied, setCopied] = useState('')
  const list = tab === 0 ? REPLIES : PITCHES
  const item = list[sel] || list[0]

  const copy = async () => {
    try { await navigator.clipboard.writeText(item.we); setCopied(item.they) } catch { setCopied('') }
  }

  return (
    <div className="ot-book">
      <div className="ot-book-tabs" role="group" aria-label="Playbook pages">
        {TABS.map((t, i) => <button key={t} aria-pressed={tab === i} onClick={() => { setTab(i); setSel(0); setCopied('') }}>{t}</button>)}
      </div>

      {tab === 2 ? (
        <ul className="ot-rules">
          {RULES.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
        </ul>
      ) : (
        <div className="ot-pages">
          <div className="ot-index">
            <p>{tab === 0 ? 'When they say' : 'Pick an offer'}</p>
            {list.map((x, i) => <button key={x.they} aria-pressed={sel === i} onClick={() => { setSel(i); setCopied('') }}>{x.they}</button>)}
          </div>
          <div className="ot-answer" key={`${tab}-${sel}`}>
            <p className="ot-answer-h">{tab === 0 ? 'We answer' : item.use}</p>
            <blockquote>{item.we}</blockquote>
            <button className="ot-btn ot-dark" onClick={copy}>{copied === item.they ? 'Copied' : 'Copy text'}</button>
            {tab === 0 && (
              <dl>
                <div><dt>Sheet status</dt><dd>{item.status}</dd></div>
                <div><dt>What happens next</dt><dd>{item.next}</dd></div>
              </dl>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

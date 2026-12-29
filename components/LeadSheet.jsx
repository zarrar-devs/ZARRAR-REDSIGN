'use client'
import { useState } from 'react'

/* Google Sheet jaisa lead tracker. SAARA DATA SAMPLE HAI.
   ⚠ Website par kabhi asli logon ke naam / email / LinkedIn mat daalna. */
const PEOPLE = ['Ayla Sample', 'Daniel Demo', 'Noor Example', 'Marco Sample', 'Priya Demo', 'Sam Example']
const ORGS = [
  ['Brightpath', 'Lumen Labs', 'Stackline', 'Quillsoft', 'Northbeam', 'Orbit Apps'],
  ['Fern & Co', 'Studio Vale', 'Maple Media', 'Kite Agency', 'Bold Harbor', 'Paper Fox'],
  ['Cedar Homes', 'Keystone Realty', 'Harbor Estates', 'Elm Property', 'Summit Living', 'Oakridge Group'],
]
const PITCH = ['Keynote talk', 'Corporate workshop', 'Coaching program']
const DATES = ['—', '02 Nov', '02 Nov', '03 Nov', '03 Nov', '04 Nov']
export const STATUS = {
  New: 'Checked and waiting for the first email.',
  Emailed: 'Sequence is running. Follow-ups go out on schedule.',
  Replied: 'Sequence stops. We answer using the playbook.',
  Booked: 'A call is in your calendar.',
  'Not interested': 'Closed. This person is not emailed again.',
}
const COLS = [
  ['Name', 'The actual person, not a general info@ inbox.'],
  ['Title / role', 'Their job, so we know they can say yes.'],
  ['Organization', 'The company they work for.'],
  ['Email', 'Checked before the first send.'],
  ['LinkedIn', 'Their profile, so the first line can be about them.'],
  ['Pitch / service', 'Which offer from the playbook they receive.'],
  ['Status', 'Where this person is right now. Change any row and see.'],
  ['Date emailed', 'When the last email went out, so follow-ups stay on time.'],
]
const tone = (s) => s.toLowerCase().replace(' ', '-')

export default function LeadSheet({ pickKey, role, field }) {
  const [status, setStatus] = useState(['New', 'Emailed', 'Emailed', 'Replied', 'Emailed', 'Not interested'])
  const [col, setCol] = useState(6)
  const [last, setLast] = useState('Replied')

  const change = (i, v) => {
    setStatus(status.map((s, k) => (k === i ? v : s)))
    setLast(v); setCol(6)
  }

  return (
    <div className="ot-sheet">
      <div className="ot-sheet-top">
        <b>Your lead tracker</b><span>Google Sheet, sample data</span>
      </div>

      <div className="ot-scroll">
        <table>
          <thead>
            <tr>{COLS.map(([t], i) => <th key={t} scope="col"><button aria-pressed={col === i} onClick={() => setCol(i)}>{t}</button></th>)}</tr>
          </thead>
          <tbody key={pickKey}>
            {PEOPLE.map((name, i) => {
              const first = name.split(' ')[0].toLowerCase()
              const org = ORGS[field][i]
              const cells = [name, role, org, `${first}@${org.toLowerCase().replace(/[^a-z]/g, '')}.example`, `in/sample-${first}`, PITCH[i % 3]]
              return (
                <tr key={name} style={{ '--i': i }}>
                  {cells.map((c, k) => <td key={k} className={col === k ? 'sel' : ''}>{c}</td>)}
                  <td className={col === 6 ? 'sel' : ''}>
                    <select className={tone(status[i])} value={status[i]} aria-label={`Status of ${name}`} onChange={(e) => change(i, e.target.value)}>
                      {Object.keys(STATUS).map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className={col === 7 ? 'sel' : ''}>{status[i] === 'New' ? '—' : DATES[i] === '—' ? '05 Nov' : DATES[i]}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="ot-explain" role="status">
        <b>{COLS[col][0]}</b>
        <span>{COLS[col][1]}{col === 6 && <> <em>{last}:</em> {STATUS[last]}</>}</span>
      </div>

      <ul className="ot-count" aria-label="Summary">
        {Object.keys(STATUS).map((s) => (
          <li key={s} className={tone(s)}><b>{status.filter((x) => x === s).length}</b>{s}</li>
        ))}
      </ul>
    </div>
  )
}

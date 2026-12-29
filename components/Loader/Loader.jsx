'use client'
import { useEffect, useRef } from 'react'
import { createLoader } from './engine.js'

export default function Loader({ onDone, config }) {
  const root = useRef(null)
  const done = useRef(onDone)
  done.current = onDone
  useEffect(() => createLoader(root.current, config, () => done.current?.()), []) // eslint-disable-line
  return (
    <div id="loader" ref={root} role="status" aria-label="Loading">
      <div className="ld-hud"><span>Websites that get you chosen</span><b data-n>0</b></div>
    </div>
  )
}

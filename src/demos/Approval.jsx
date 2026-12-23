import { useState } from 'react'
import { motion } from 'motion/react'

const STAGES = ['Draft', 'Team review', 'Legal check', 'Approved']

export default function Approval() {
  const [at, setAt] = useState(0)
  const [note, setNote] = useState('Submit the draft to start.')
  const done = at === STAGES.length - 1

  const go = (next) => {
    setAt(next)
    if (next === STAGES.length - 1) setNote('Email sent: the request is approved.')
    else if (next === 0) setNote('Email sent: changes are needed.')
    else setNote(`Email sent: waiting for the ${STAGES[next].toLowerCase()}.`)
  }

  return (
    <div className="approval">
      <ol>
        {STAGES.map((s, i) => (
          <li key={s} className={i <= at ? 'past' : ''} aria-current={i === at ? 'step' : undefined}>
            {i === at && <motion.span layoutId="approval-here" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <b>{s}</b>
          </li>
        ))}
      </ol>
      <p aria-live="polite">{note}</p>
      <div className="btns">
        {done ? (
          <button type="button" className="btn" onClick={() => { setAt(0); setNote('Submit the draft to start.') }}>Start over</button>
        ) : (
          <>
            <button type="button" className="btn" onClick={() => go(at + 1)}>{at === 0 ? 'Submit' : 'Approve'}</button>
            {at > 0 && <button type="button" className="btn plain" onClick={() => go(0)}>Send back</button>}
          </>
        )}
      </div>
    </div>
  )
}

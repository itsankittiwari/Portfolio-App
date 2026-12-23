import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const PURPOSES = ['Email updates', 'Analytics', 'Sharing with partners']
const time = () => new Date().toLocaleTimeString('en-GB')

export default function Consent() {
  const [on, setOn] = useState([true, false, false])
  const [log, setLog] = useState([])

  const save = (next, action) => {
    setOn(next)
    const agreed = PURPOSES.filter((_, i) => next[i])
    setLog((l) => [{ id: (l[0]?.id ?? 0) + 1, at: time(), action, agreed: agreed.join(', ') || 'nothing' }, ...l].slice(0, 4))
  }

  return (
    <div className="consent">
      <div className="consent-widget">
        <h4>Your data, your choice</h4>
        {PURPOSES.map((p, i) => (
          <button key={p} type="button" role="switch" aria-checked={on[i]} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}>
            <span>{p}</span>
            <i><motion.b layout transition={{ type: 'spring', stiffness: 600, damping: 34 }} /></i>
          </button>
        ))}
        <div className="btns">
          <button type="button" className="btn" onClick={() => save(on, 'Saved')}>Save choices</button>
          <button type="button" className="btn plain" onClick={() => save([false, false, false], 'Withdrawn')}>Withdraw all</button>
        </div>
      </div>
      <div className="consent-log" aria-live="polite">
        <h4>Audit trail</h4>
        {log.length === 0 && <p>Save a choice and it’s recorded here.</p>}
        <ul>
          <AnimatePresence initial={false}>
            {log.map((r) => (
              <motion.li key={r.id} layout initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <time>{r.at}</time> {r.action}: {r.agreed}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  )
}

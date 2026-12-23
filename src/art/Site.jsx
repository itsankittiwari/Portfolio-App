import { useState } from 'react'
import { motion } from 'motion/react'

/** A small site whose support button sends an envelope to the team. */
export default function Site() {
  const [sent, setSent] = useState(0)
  return (
    <div className="art site">
      <div className="site-window">
        <div className="site-bar" aria-hidden="true"><i /><i /><i /></div>
        <div className="site-hero" aria-hidden="true"><b /><i /><i /></div>
        <div className="site-row" aria-hidden="true"><i /><i /><i /></div>
        <button type="button" className="btn" onClick={() => setSent(sent + 1)}>Contact support</button>
        {sent > 0 && (
          <motion.span key={sent} className="envelope" aria-hidden="true" initial={{ x: 0, y: 0, scale: 0.5, opacity: 1 }} animate={{ x: 190, y: -290, scale: 1, rotate: 18, opacity: [1, 1, 0] }} transition={{ duration: 0.9, ease: 'easeIn' }} />
        )}
      </div>
      <p aria-live="polite">Team inbox: {sent} {sent === 1 ? 'message' : 'messages'}</p>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'

const BARS = 32
const IDLE_AFTER = 3000

/** Watches this visitor's own movement, the way the tool does. Nothing leaves the page. */
export default function Activity() {
  const ref = useRef(null)
  const seen = useInView(ref, { amount: 0.5 })
  const [bars, setBars] = useState(() => Array(BARS).fill(0))
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    if (!seen) return
    let moves = 0
    let last = performance.now()
    const note = () => {
      moves += 1
      last = performance.now()
    }
    const events = ['pointermove', 'pointerdown', 'keydown', 'scroll']
    events.forEach((e) => window.addEventListener(e, note, { passive: true }))
    const timer = setInterval(() => {
      const level = Math.min(1, moves / 9)
      moves = 0
      setBars((b) => [...b.slice(1), level])
      setIdle(performance.now() - last > IDLE_AFTER)
    }, 160)
    return () => {
      clearInterval(timer)
      events.forEach((e) => window.removeEventListener(e, note))
    }
  }, [seen])

  return (
    <div ref={ref} className={`art activity ${idle ? 'idle' : ''}`}>
      <div className="activity-state">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.b key={idle ? 'idle' : 'on'} initial={{ y: 30, opacity: 0 }} animate={idle ? { y: 0, opacity: 1, rotate: [0, -4, 4, -3, 3, 0] } : { y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}>
            {idle ? 'Idle!' : 'Active'}
          </motion.b>
        </AnimatePresence>
      </div>
      <div className="activity-bars" aria-hidden="true">
        {bars.map((v, i) => <i key={i} style={{ height: `${4 + v * 96}%` }} />)}
      </div>
      <p>{idle ? 'Move or tap to switch the alarm off.' : 'Stay still for three seconds.'}</p>
    </div>
  )
}

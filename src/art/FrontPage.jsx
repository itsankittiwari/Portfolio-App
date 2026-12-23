import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

const LAYOUTS = [
  ['lead', 'a', 'b', 'c'],
  ['b', 'lead', 'c', 'a'],
  ['c', 'a', 'lead', 'b'],
]

/** A front page whose stories keep moving, faster when you tap it. */
export default function FrontPage() {
  const ref = useRef(null)
  const seen = useInView(ref, { amount: 0.4 })
  const still = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!seen || still) return
    const timer = setInterval(() => setN((v) => v + 1), 2200)
    return () => clearInterval(timer)
  }, [seen, still, n])

  return (
    <div ref={ref} className="art page" aria-hidden="true" onClick={() => setN((v) => v + 1)}>
      {LAYOUTS[n % LAYOUTS.length].map((id) => (
        <motion.div key={id} layout className={`story-${id}`} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
          <motion.b layout />
          <motion.i layout />
          <motion.i layout />
        </motion.div>
      ))}
    </div>
  )
}

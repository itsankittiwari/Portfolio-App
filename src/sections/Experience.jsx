import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'motion/react'
import { jobs } from '../data/profile'

const last = jobs.length - 1

/** Jobs as a staircase. A ball hops up to the current one, and to any step you point at. */
export default function Experience() {
  const stairs = useRef(null)
  const steps = useRef([])
  const seen = useInView(stairs, { once: true, amount: 0.5 })
  const still = useReducedMotion()
  const [at, setAt] = useState(0)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const from = useRef(0)

  // Climb one step at a time when the staircase first appears.
  useEffect(() => {
    if (!seen) return
    const timers = jobs.slice(1).map((_, i) => setTimeout(() => setAt(i + 1), 500 + i * 750))
    return () => timers.forEach(clearTimeout)
  }, [seen])

  useEffect(() => {
    const place = () => {
      const s = steps.current[at]
      return { left: s.offsetLeft + s.offsetWidth - 74, top: s.offsetTop - 52 }
    }
    const { left, top } = place()
    let runs = []
    if (from.current === at || still) {
      x.set(left)
      y.set(top)
    } else {
      const peak = Math.min(y.get(), top) - 90
      runs = [
        animate(x, left, { duration: 0.6, ease: 'linear' }),
        animate(y, [y.get(), peak, top, top - 16, top], { duration: 0.85, times: [0, 0.32, 0.7, 0.84, 1], ease: ['easeOut', 'easeIn', 'easeOut', 'easeIn'] }),
      ]
    }
    from.current = at
    const sizes = new ResizeObserver(() => {
      if (runs.some((r) => r.state === 'running')) return
      const p = place()
      x.set(p.left)
      y.set(p.top)
    })
    sizes.observe(stairs.current)
    return () => {
      sizes.disconnect()
      runs.forEach((r) => r.stop())
    }
  }, [at, still, x, y])

  return (
    <section id="experience" className="experience">
      <h2>How I got here</h2>
      <ol ref={stairs} className="stairs" onPointerLeave={() => setAt(last)}>
        {jobs.map((job, i) => (
          <li key={job.title} ref={(el) => { steps.current[i] = el }} className={at === i ? 'on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)} onClick={() => setAt(i)}>
            <p className="when">{job.when}</p>
            <h3>{job.title}</h3>
            <p className="where">{job.company}</p>
            <p>{job.text}</p>
            {job.tools.length > 0 && <ul aria-label="Tools">{job.tools.map((t) => <li key={t}>{t}</li>)}</ul>}
          </li>
        ))}
        <motion.li className="ball" aria-hidden="true" style={{ x, y }} />
      </ol>
    </section>
  )
}

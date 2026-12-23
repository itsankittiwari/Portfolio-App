import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import DotCanvas from './DotCanvas'
import { profile } from '../data/profile'

const STEPS = [
  {
    title: 'I build consent and data-privacy software.',
    text: `${profile.role} at ${profile.employer}. Push the dots around, then scroll.`,
  },
  { title: 'I started with data.', text: 'SQL and Python, as an Associate Data Analyst at Droisys India.' },
  { title: 'Now I write the software.', text: 'React front ends, Python APIs, and PostgreSQL underneath.' },
]

export default function Story() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const stage = useTransform(scrollYProgress, [0.08, 0.4, 0.58, 0.9], [0, 1, 1, 2])
  const backgroundColor = useTransform(stage, [0.2, 0.8, 1.2, 1.8], ['#ff5a30', '#9fd3ff', '#9fd3ff', '#ffd23d'])

  useMotionValueEvent(stage, 'change', (v) => setStep(Math.round(v)))

  return (
    <section id="top" ref={ref} className="story">
      <motion.div className="story-stage" style={{ backgroundColor }}>
        <h1 className="sr-only">{profile.name}</h1>
        <div className="dots"><DotCanvas stage={stage} /></div>
        <div className="story-text">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <h2>{STEPS[step].title}</h2>
              <p>{STEPS[step].text}</p>
            </motion.div>
          </AnimatePresence>
          <a className="btn" href={profile.resume} download>Download resume</a>
        </div>
      </motion.div>
    </section>
  )
}

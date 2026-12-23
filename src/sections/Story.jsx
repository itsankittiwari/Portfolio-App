import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import DotCanvas from './DotCanvas'
import { profile } from '../data/profile'

const STEPS = [
  {
    title: 'I build consent and privacy software.',
    text: `I’m Ankit, a ${profile.role.toLowerCase()} at ${profile.employer} in Noida. My consent widget is live on 12 client websites.`,
    tools: ['React', 'JavaScript', 'Python', 'PostgreSQL', 'Odoo ERP'],
  },
  {
    title: 'I started with data.',
    text: 'At Droisys India I wrote SQL on ERP data for workforce and timesheet analytics, and Python scripts that cleaned and checked large datasets.',
    tools: ['SQL', 'Python'],
  },
  {
    title: 'Now I write the software.',
    text: 'At DPDP Consultants I build the whole path: the React widget people click, the REST API behind it, and the PostgreSQL record it leaves.',
    tools: ['React', 'REST APIs', 'Python', 'PostgreSQL', 'Odoo ERP'],
  },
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
              <ul className="stack-list" aria-label="Tools">{STEPS[step].tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </motion.div>
          </AnimatePresence>
          <div className="btns">
            <a className="btn" href={profile.resume} download>Download resume</a>
            <a className="btn plain" href="#built">See my work</a>
          </div>
        </div>
        <div className="dots"><DotCanvas stage={stage} /></div>
      </motion.div>
    </section>
  )
}

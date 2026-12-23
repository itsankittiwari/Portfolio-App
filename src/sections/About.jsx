import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { about, figures } from '../data/profile'

// Split into words, keeping each [x:highlight] together.
const words = about.match(/\[\w:[^\]]+\][.,]?|\S+/g).map((w) => {
  const [, tone, text, after = ''] = w.match(/^\[(\w):([^\]]+)\]([.,]?)$/) ?? []
  return tone ? { tone, text, after } : { text: w }
})

function Word({ word, progress, i }) {
  const start = (i / words.length) * 0.92
  const opacity = useTransform(progress, [start, start + 0.08], [0.22, 1])
  const scaleX = useTransform(progress, [start, start + 0.08], [0, 1])
  return (
    <>
      <motion.span className={word.tone ? `mark ${word.tone}` : undefined} style={{ opacity }}>
        {word.tone && <motion.i style={{ scaleX }} />}
        <span>{word.text}</span>
      </motion.span>
      {word.after}{' '}
    </>
  )
}

function Figure({ value, after, text }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.6 })
  const still = useReducedMotion()
  const count = useMotionValue(value)
  const shown = useTransform(count, (v) => Math.round(v) + after)
  useEffect(() => {
    if (!seen || still) return
    const run = animate(count, [0, value], { duration: 1.1, ease: [0.2, 0.7, 0.2, 1] })
    return () => run.stop()
  }, [seen, still, count, value])
  return (
    <li ref={ref}>
      <motion.b>{shown}</motion.b>
      <span>{text}</span>
    </li>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.85'] })
  return (
    <section id="about" className="about">
      <h2 className="sr-only">About me</h2>
      <p ref={ref}>
        {words.map((w, i) => <Word key={i} word={w} i={i} progress={scrollYProgress} />)}
      </p>
      <ul className="figures">
        {figures.map((f) => <Figure key={f.text} {...f} />)}
      </ul>
    </section>
  )
}

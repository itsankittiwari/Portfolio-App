import { useRef, useSyncExternalStore } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { featured } from '../data/projects'
import Activity from '../art/Activity'
import Site from '../art/Site'
import FrontPage from '../art/FrontPage'

const ART = { manotrack: Activity, 'business-website': Site, 'news-app': FrontPage }

// Matches the 900px breakpoint in styles.css, below which panels scroll normally.
const wide = window.matchMedia('(min-width: 901px)')
const isWide = () => wide.matches
const watchWide = (fn) => {
  wide.addEventListener('change', fn)
  return () => wide.removeEventListener('change', fn)
}

function Panel({ project, last }) {
  const ref = useRef(null)
  // Runs from the panel entering at the bottom of the screen to the next one covering it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0.5, 1], [1, last ? 1 : 0.88])
  const stacks = useSyncExternalStore(watchWide, isWide)
  const Art = ART[project.slug]
  return (
    <li ref={ref} className={`panel ${project.slug}`}>
      <motion.article style={{ scale: stacks ? scale : 1 }}>
        <div>
          <h3>{project.name}</h3>
          <div>
            <p>{project.summary}</p>
            {project.points.length > 0 && <ul className="points">{project.points.map((t) => <li key={t}>{t}</li>)}</ul>}
            {project.stack.length > 0 && <ul className="stack-list" aria-label="Made with">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>}
          </div>
        </div>
        {project.image ? <img src={project.image.src} alt={project.image.alt} loading="lazy" /> : Art && <Art />}
      </motion.article>
    </li>
  )
}

export default function Work() {
  return (
    <section id="work" className="work">
      <h2>Projects</h2>
      <ul>
        {featured.map((p, i) => <Panel key={p.slug} project={p} last={i === featured.length - 1} />)}
      </ul>
    </section>
  )
}

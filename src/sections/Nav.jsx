import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience', wide: true },
  { id: 'built', label: 'Work' },
  { id: 'skills', label: 'Skills', wide: true },
  { id: 'work', label: 'Projects' },
  { id: 'play', label: 'Play', wide: true },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [here, setHere] = useState(null)

  useEffect(() => {
    // A section is current while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const id of ['top', ...LINKS.map((l) => l.id)]) observer.observe(document.getElementById(id))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="nav" aria-label="Main">
      <a href="#top" className="nav-name">Ankit Tiwari</a>
      {LINKS.map(({ id, label, wide }) => (
        <a key={id} href={`#${id}`} className={wide ? 'wide' : undefined} aria-current={here === id ? 'true' : undefined}>
          {here === id && <motion.span layoutId="nav-here" className="nav-here" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}

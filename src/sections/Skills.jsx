import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import Matter from 'matter-js'
import { GROUPS, skills } from '../data/skills'

const { Bodies, Body, Composite, Constraint, Engine } = Matter
const WALL = 200

function usePile(box, onTap) {
  const world = useRef(null)
  const tap = useRef(onTap)

  useEffect(() => {
    tap.current = onTap
  })

  useEffect(() => {
    const el = box.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tiles = [...el.querySelectorAll('li')]
    const engine = Engine.create({ enableSleeping: true })
    let walls = []
    let bodies = null
    let frame = 0
    let visible = false
    let last = 0
    let drag = null
    let press = null

    const buildWalls = () => {
      const { clientWidth: w, clientHeight: h } = el
      Composite.remove(engine.world, walls)
      const fixed = { isStatic: true }
      walls = [
        Bodies.rectangle(w / 2, h + WALL / 2, w + WALL * 2, WALL, fixed),
        Bodies.rectangle(-WALL / 2, h / 2 - 1000, WALL, h + 3000, fixed),
        Bodies.rectangle(w + WALL / 2, h / 2 - 1000, WALL, h + 3000, fixed),
      ]
      Composite.add(engine.world, walls)
      bodies?.forEach((b) => {
        Matter.Sleeping.set(b, false)
        Body.setPosition(b, { x: Math.min(Math.max(b.position.x, 60), w - 60), y: Math.min(b.position.y, h - 40) })
      })
    }

    const drop = () => {
      el.classList.add('live')
      bodies = tiles.map((tile, i) => {
        const { offsetWidth: w, offsetHeight: h } = tile
        const x = w / 2 + 8 + Math.random() * Math.max(1, el.clientWidth - w - 16)
        return Bodies.rectangle(x, -80 - i * 90, w, h, {
          chamfer: { radius: Math.min(16, h / 3) },
          restitution: 0.35,
          friction: 0.4,
          angle: (Math.random() - 0.5) * 0.9,
        })
      })
      Composite.add(engine.world, bodies)
    }

    const paint = () =>
      bodies.forEach((b, i) => {
        const t = tiles[i]
        t.style.transform = `translate(${b.position.x - t.offsetWidth / 2}px, ${b.position.y - t.offsetHeight / 2}px) rotate(${b.angle}rad)`
      })

    const loop = (now) => {
      // Fixed steps keep the pile steady at any screen refresh rate.
      if (now - last > 100) last = now - 16
      while (now - last >= 16) {
        Engine.update(engine, 16)
        last += 16
      }
      paint()
      frame = visible ? requestAnimationFrame(loop) : 0
    }

    const point = (e) => {
      const r = el.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const down = (e) => {
      const i = tiles.indexOf(e.target.closest('li'))
      if (i < 0 || !bodies) return
      const body = bodies[i]
      const at = point(e)
      press = { i, x: at.x, y: at.y }
      Matter.Sleeping.set(body, false)
      drag = Constraint.create({
        pointA: at,
        bodyB: body,
        pointB: { x: at.x - body.position.x, y: at.y - body.position.y },
        length: 0,
        stiffness: 0.14,
        damping: 0.1,
      })
      Composite.add(engine.world, drag)
      el.setPointerCapture(e.pointerId)
      el.classList.add('dragging')
    }
    const move = (e) => {
      if (!drag) return
      const at = point(e)
      if (press && Math.hypot(at.x - press.x, at.y - press.y) > 8) press = null
      drag.pointA = at
      Matter.Sleeping.set(drag.bodyB, false)
    }
    const up = (e) => {
      if (!drag) return
      // A press that never moved is a tap, not a throw.
      if (press && e.type === 'pointerup') {
        Body.setVelocity(bodies[press.i], { x: 0, y: -9 })
        tap.current(press.i)
      }
      press = null
      Composite.remove(engine.world, drag)
      drag = null
      el.classList.remove('dragging')
    }

    world.current = {
      toss(match) {
        bodies?.forEach((b, i) => {
          if (!match(skills[i])) return
          Matter.Sleeping.set(b, false)
          Body.setVelocity(b, { x: (Math.random() - 0.5) * 12, y: -13 - Math.random() * 7 })
          Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.3)
        })
      },
    }

    buildWalls()
    const sizes = new ResizeObserver(buildWalls)
    sizes.observe(el)
    const seen = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (!visible) return
        if (!bodies) drop()
        if (!frame) frame = requestAnimationFrame(loop)
      },
      { threshold: 0.15 },
    )
    seen.observe(el)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.classList.remove('live', 'dragging')
      tiles.forEach((t) => (t.style.transform = ''))
      Engine.clear(engine)
      world.current = null
    }
  }, [box])

  return world
}

export default function Skills() {
  const box = useRef(null)
  const [group, setGroup] = useState(null)
  const [chosen, setChosen] = useState(0)
  const world = usePile(box, setChosen)
  const skill = skills[chosen]

  const pick = (g) => {
    setGroup(g)
    if (g && skill.group !== g) setChosen(skills.findIndex((s) => s.group === g))
    world.current?.toss((s) => !g || s.group === g)
  }

  return (
    <section id="skills" className="skills">
      <div className="skills-head">
        <h2>What I work with</h2>
        <div className="filters" role="group" aria-label="Filter skills">
          {[null, ...GROUPS].map((g) => (
            <button key={g ?? 'all'} type="button" aria-pressed={g === group} onClick={() => pick(g)}>
              {g ?? 'Everything'}
            </button>
          ))}
        </div>
      </div>
      <p className="skills-hint">Tap a tile to see what I do with it. Drag one to throw it.</p>
      <div className="skills-body">
        <ul ref={box} className="pile">
          {skills.map((s, i) => (
            <li key={s.name} data-group={s.group} className={`${group && s.group !== group ? 'off' : ''} ${i === chosen ? 'chosen' : ''}`}>
              <button type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>{s.name}</button>
            </li>
          ))}
        </ul>
        <motion.div key={skill.name} className="skill-card" data-group={skill.group} aria-live="polite" initial={{ opacity: 0.2, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }}>
          <h3>{skill.name}</h3>
          <p>{skill.about}</p>
          {skill.used && <p className="used">Used in {skill.used.join(', ')}</p>}
          <pre tabIndex={0} aria-label={`${skill.name} example`}>{skill.code}</pre>
        </motion.div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'

const FONT = '"Funnel Display Variable", Arial, sans-serif'

function fitText(ctx, lines, w, h, gap) {
  ctx.font = `800 100px ${FONT}`
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
  const size = Math.min((w / widest) * 100, h / (lines.length * gap))
  ctx.font = `800 ${size}px ${FONT}`
  return size
}

function text(lines) {
  return (ctx, x, y, w, h) => {
    const size = fitText(ctx, lines, w, h, 0.84)
    const line = size * 0.84
    const top = y + (h - line * lines.length) / 2
    ctx.textBaseline = 'alphabetic'
    lines.forEach((l, i) => ctx.fillText(l, x, top + line * i + size * 0.76))
  }
}

function bars(ctx, x, y, w, h) {
  const heights = [0.3, 0.46, 0.38, 0.6, 0.52, 0.78, 1]
  const step = w / heights.length
  heights.forEach((v, i) => ctx.fillRect(x + i * step, y + h * (1 - v), step * 0.72, h * v))
}

const SHAPES = [text(['Ankit', 'Tiwari']), bars, text(['</>'])]

// Draw a shape off screen, then read back an even grid of dots that covers it.
function toDots(draw, width, height, count) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const side = Math.max(16, width * 0.05)
  const top = 84 // clears the navigation
  const w = width - side * 2
  const room = height - top - 16
  const h = Math.min(room, w * 0.72)
  draw(ctx, side, top + (room - h) / 2, w, h)
  const { data } = ctx.getImageData(0, 0, width, height)
  const filled = (x, y) => data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 120

  let area = 0
  for (let i = 3; i < data.length; i += 16) if (data[i] > 120) area += 4
  const step = Math.sqrt(area / (count * 0.95)) // slightly too few places, so no gaps are left
  const dots = []
  for (let y = step / 2; y < height; y += step) for (let x = step / 2; x < width; x += step) if (filled(x, y)) dots.push([x, y])
  for (let i = dots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[dots[i], dots[j]] = [dots[j], dots[i]]
  }
  return { r: step * 0.44, at: (i) => dots[i % dots.length] }
}

const ease = (t) => t * t * (3 - 2 * t)
const clamp = (t) => Math.min(1, Math.max(0, t))

/** Dots that spell a name, then turn into a chart, then into code. `stage` is a motion value from 0 to 2. */
export default function DotCanvas({ stage }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -999, y: -999 }
    let width, height, shapes, dots
    let frame = 0
    let visible = false
    let live = true

    const build = () => {
      const box = canvas.getBoundingClientRect()
      if (!box.width) return
      width = Math.round(box.width)
      height = Math.round(box.height)
      const dpr = Math.min(2, devicePixelRatio)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width < 700 ? 900 : 1900
      shapes = SHAPES.map((s) => toDots(s, width, height, count))
      dots ??= Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        delay: Math.random() * 0.45,
      }))
    }

    const draw = () => {
      const s = Math.min(1.9999, Math.max(0, stage.get()))
      const from = shapes[Math.floor(s)]
      const to = shapes[Math.floor(s) + 1]
      const t = s % 1
      const reach = width < 700 ? 70 : 130
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#141414'
      ctx.beginPath()
      dots.forEach((d, i) => {
        const k = ease(clamp((t - d.delay) / 0.55))
        const a = from.at(i)
        const b = to.at(i)
        const tx = a[0] + (b[0] - a[0]) * k
        const ty = a[1] + (b[1] - a[1]) * k
        if (still) {
          d.x = tx
          d.y = ty
        } else {
          d.vx += (tx - d.x) * 0.055
          d.vy += (ty - d.y) * 0.055
          const dx = d.x - pointer.x
          const dy = d.y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < reach && dist > 0) {
            const push = ((reach - dist) / reach) * 5.5
            d.vx += (dx / dist) * push
            d.vy += (dy / dist) * push
          }
          d.x += d.vx *= 0.8
          d.y += d.vy *= 0.8
        }
        const r = from.r + (to.r - from.r) * k
        ctx.moveTo(d.x + r, d.y)
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2)
      })
      ctx.fill()
    }

    const loop = () => {
      draw()
      frame = visible ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
    }
    const leave = () => {
      pointer.x = pointer.y = -999
    }

    const sizes = new ResizeObserver(() => shapes && build())
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && shapes && !frame) loop()
    })
    document.fonts.load(`800 100px ${FONT}`).finally(() => {
      if (!live) return
      build()
      sizes.observe(canvas)
      seen.observe(canvas)
    })

    const area = canvas.parentElement
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerdown', move)
    area.addEventListener('pointerleave', leave)
    area.addEventListener('pointercancel', leave)
    return () => {
      live = false
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerdown', move)
      area.removeEventListener('pointerleave', leave)
      area.removeEventListener('pointercancel', leave)
    }
  }, [stage])

  return <canvas ref={ref} aria-hidden="true" />
}

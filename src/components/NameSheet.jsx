import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { featured, projects } from '../data/projects'

const COLS = ['A', 'B', 'C', 'D', 'E', 'F']
const ROWS = ['ANKIT', 'TIWARI']
const STYLES = ['neutral', 'good', 'bad']
const START = [1, 1, 1, 1, 1, 1]
const MIN = 0.4 // narrowest a column may get, in shares of an even column
const WIDTHS = [62, 100, 125] // the range of Archivo's width axis
const HINT = 'Drag a column edge. The letters stretch to fit.'
const total = featured.length + projects.length

// How wide each letter is, per 1px of font size, at each step of the width axis.
function measureLetters() {
  const probe = document.createElement('span')
  probe.className = 'letter-probe'
  document.body.append(probe)
  const sizes = {}
  for (const letter of new Set(ROWS.join(''))) {
    probe.textContent = letter
    sizes[letter] = WIDTHS.map((w) => {
      probe.style.fontStretch = `${w}%`
      return probe.getBoundingClientRect().width / 100
    })
  }
  probe.remove()
  return sizes
}

// Pick the font width that makes a letter fill `room`; squeeze it if even the narrowest is too wide.
function fit([narrow, normal, wide], room) {
  if (room <= narrow) return { fontStretch: '62%', transform: `scaleX(${room / narrow})` }
  if (room >= wide) return { fontStretch: '125%' }
  const stretch =
    room < normal
      ? 62 + (38 * (room - narrow)) / (normal - narrow)
      : 100 + (25 * (room - normal)) / (wide - normal)
  return { fontStretch: `${stretch}%` }
}

export default function NameSheet() {
  const grid = useRef(null)
  const [cols, setCols] = useState(START)
  const [width, setWidth] = useState(0)
  const [letters, setLetters] = useState(null)
  const [fills, setFills] = useState({})
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(grid.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let live = true
    document.fonts.load('800 100px "Archivo Variable"').finally(() => live && setLetters(measureLetters()))
    return () => {
      live = false
    }
  }, [])

  const resize = (i, from, change) => {
    const pair = from[i] + from[i + 1]
    const left = Math.min(pair - MIN, Math.max(MIN, from[i] + change))
    const next = [...from]
    next[i] = left
    next[i + 1] = pair - left
    setCols(next)
    setActive({ box: `${COLS[i]}:${COLS[i]}`, text: `Column width ${Math.round(left * 100)}%` })
  }

  const startDrag = (i) => (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const x = e.clientX
    const handle = e.currentTarget
    const move = (ev) => resize(i, cols, ((ev.clientX - x) / width) * COLS.length)
    const stop = () => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', stop)
      handle.removeEventListener('pointercancel', stop)
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', stop)
    handle.addEventListener('pointercancel', stop)
  }

  const onKey = (i) => (e) => {
    const step = { ArrowLeft: -0.1, ArrowRight: 0.1 }[e.key]
    if (!step) return
    e.preventDefault()
    resize(i, cols, step)
  }

  const reset = () => {
    setCols(START)
    setFills({})
    setActive(null)
  }

  const size = width * 0.19 // matches --size in styles.css
  const pad = Math.max(3, width * 0.007)
  const template = cols.map((c) => `minmax(0, ${c}fr)`).join(' ')
  const showCount = () => setActive({ box: 'F1', text: '=COUNTA(Projects)' })

  return (
    <div className="sheet">
      <div className="formula">
        <span className="namebox">{active?.box ?? 'A1'}</span>
        <span className="fx" aria-hidden="true">fx</span>
        <span className="formula-text">{active?.text ?? HINT}</span>
        <button type="button" onClick={reset}>Reset</button>
      </div>

      <h1 className="sr-only">Ankit Tiwari</h1>

      <div className="colheads" style={{ gridTemplateColumns: template }}>
        {COLS.map((c, i) => (
          <div key={c} className="colhead">
            <span aria-hidden="true">{c}</span>
            {i < COLS.length - 1 && (
              <div
                className="handle"
                role="separator"
                tabIndex={0}
                aria-orientation="vertical"
                aria-label={`Width of column ${c}`}
                aria-valuemin={Math.round(MIN * 100)}
                aria-valuemax={Math.round((cols[i] + cols[i + 1] - MIN) * 100)}
                aria-valuenow={Math.round(cols[i] * 100)}
                onPointerDown={startDrag(i)}
                onKeyDown={onKey(i)}
              />
            )}
          </div>
        ))}
      </div>

      <div className="letters" ref={grid} style={{ gridTemplateColumns: template }}>
        {ROWS.map((word, r) =>
          COLS.map((c, i) => {
            const cell = `${c}${r + 1}`
            const letter = word[i]
            if (!letter)
              return (
                <Link key={cell} to="/projects" className="count" onFocus={showCount} onPointerEnter={showCount}>
                  <b>{total}</b>
                  <span>projects</span>
                </Link>
              )
            const fill = STYLES[((fills[cell] ?? 0) + r) % STYLES.length]
            const room = (width * cols[i]) / COLS.length - pad * 2
            return (
              <div
                key={cell}
                aria-hidden="true"
                className={`letter ${fill} ${active?.box === cell ? 'on' : ''}`}
                style={{ paddingInline: pad }}
                onClick={() => {
                  const next = (fills[cell] ?? 0) + 1
                  const style = STYLES[(next + r) % STYLES.length]
                  setFills({ ...fills, [cell]: next })
                  setActive({ box: cell, text: `"${letter}" with the ${style[0].toUpperCase() + style.slice(1)} cell style` })
                }}
              >
                <span style={letters && size ? fit(letters[letter], room / size) : undefined}>{letter}</span>
              </div>
            )
          }),
        )}
      </div>
    </div>
  )
}

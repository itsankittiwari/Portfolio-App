import { useState } from 'react'
import { motion } from 'motion/react'

const LEVELS = [
  { upTo: 0.2, name: 'Low', key: 'low' },
  { upTo: 0.45, name: 'Moderate', key: 'moderate' },
  { upTo: 0.7, name: 'High', key: 'high' },
  { upTo: 1, name: 'Very High', key: 'very-high' },
]
const rate = (score, size) => LEVELS.find((l) => score / size ** 2 <= l.upTo)

export default function RiskMatrix() {
  const [size, setSize] = useState(5)
  const [[p, i], setCell] = useState([4, 3])
  const level = rate(p * i, size)
  const steps = Array.from({ length: size }, (_, n) => n + 1)

  const resize = (n) => {
    setSize(n)
    setCell(n === 3 ? [2, 3] : [4, 3])
  }

  return (
    <div className="risk">
      <div className="risk-grid">
        <span className="risk-y">Probability</span>
        <div className="risk-cells" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
          {[...steps].reverse().map((row) =>
            steps.map((col) => {
              const l = rate(row * col, size)
              const here = row === p && col === i
              return (
                <button key={`${size}-${row}-${col}`} type="button" className={l.key} aria-pressed={here} aria-label={`Probability ${row}, impact ${col}: ${l.name}`} onClick={() => setCell([row, col])}>
                  {row * col}
                  {here && <motion.span layoutId="risk-here" transition={{ type: 'spring', stiffness: 500, damping: 32 }} />}
                </button>
              )
            }),
          )}
        </div>
        <span className="risk-x">Impact</span>
      </div>
      <div className="risk-side">
        <p aria-live="polite">
          <b>{level.name}</b>
          {p} × {i} scores {p * i} out of {size ** 2}
        </p>
        <div className="btns" role="group" aria-label="Matrix size">
          {[3, 5].map((n) => (
            <button key={n} type="button" className={`btn ${n === size ? '' : 'plain'}`} aria-pressed={n === size} onClick={() => resize(n)}>{n} × {n}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

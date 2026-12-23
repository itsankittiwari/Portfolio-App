import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const COOKIES = [
  { name: 'session_id', kind: 'Necessary' },
  { name: 'theme', kind: 'Preferences' },
  { name: '_ga', kind: 'Analytics' },
  { name: '_fbp', kind: 'Marketing' },
]

export default function CookieScan() {
  const [run, setRun] = useState(0)
  const [found, setFound] = useState(0)
  const scanning = run > 0 && found < COOKIES.length

  useEffect(() => {
    if (!scanning) return
    const timer = setTimeout(() => setFound(found + 1), 550)
    return () => clearTimeout(timer)
  }, [scanning, found])

  const start = () => {
    setFound(0)
    setRun(run + 1)
  }

  return (
    <div className="scan">
      <div className="scan-page" aria-hidden="true">
        <b /><i /><i /><i /><b /><i /><i />
        {scanning && <motion.span key={run} initial={{ top: '0%' }} animate={{ top: '100%' }} transition={{ duration: 2.2, ease: 'linear' }} />}
      </div>
      <div className="scan-side">
        <p className="scan-count" aria-live="polite">
          {run === 0 ? 'What does a site store?' : `${found} ${found === 1 ? 'cookie' : 'cookies'} found`}
        </p>
        <ul>
          {COOKIES.map((c, i) => (
            <li key={c.name}>
              {i < found ? (
                <motion.span key={run} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}><code>{c.name}</code> {c.kind}</motion.span>
              ) : (
                <span>?</span>
              )}
            </li>
          ))}
        </ul>
        <button type="button" className="btn" onClick={start} disabled={scanning}>{run ? 'Scan again' : 'Scan the page'}</button>
      </div>
    </div>
  )
}

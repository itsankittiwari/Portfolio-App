import { useState } from 'react'
import { motion } from 'motion/react'
import { projects, made } from '../data/projects'
import TicTacToe from '../minis/TicTacToe'
import Password from '../minis/Password'
import Weather from '../minis/Weather'
import CashRegister from '../minis/CashRegister'
import Quote from '../minis/Quote'

const MINIS = {
  'tic-tac-toe': TicTacToe,
  'password-generator': Password,
  'weather-app': Weather,
  'cash-register': CashRegister,
  'quote-generator': Quote,
}
const newestFirst = [...projects].reverse()

export default function Playground() {
  const [open, setOpen] = useState(newestFirst[0].slug)
  return (
    <section id="play" className="play">
      <div className="play-head">
        <h2>Try my early projects</h2>
        <p>Five JavaScript builds, remade small so you can use them right here.</p>
      </div>
      <div className="strips">
        {newestFirst.map((p) => {
          const Mini = MINIS[p.slug]
          const isOpen = open === p.slug
          return (
            <article key={p.slug} className={`strip ${p.slug} ${isOpen ? 'open' : ''}`}>
              <h3>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(p.slug)}>
                  <span>{p.name}</span>
                  <span>{made(p)}</span>
                </button>
              </h3>
              {isOpen && (
                <motion.div className="strip-body" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.3 }}>
                  <Mini />
                  <div className="strip-text">
                    <p>{p.summary}</p>
                    <p className="links">
                      {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`Open the ${p.name} demo`}>Open the original</a>}
                      <a href={p.source} target="_blank" rel="noreferrer" aria-label={`Read the ${p.name} code`}>Read the code</a>
                    </p>
                  </div>
                </motion.div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

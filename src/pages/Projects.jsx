import Featured, { ProjectLinks } from '../components/Featured'
import { projects, made } from '../data/projects'
import usePageTitle from '../usePageTitle'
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

export default function Projects() {
  usePageTitle('Projects by Ankit Tiwari')
  return (
    <>
      <header className="page-head">
        <h1>Projects</h1>
      </header>
      <section className="work">
        <h2>Recent work</h2>
        <Featured />
      </section>
      <section className="ledger">
        <div className="ledger-head">
          <h2>Earlier, in JavaScript</h2>
          <p>Each one has a small version you can use right here. The demo links open the originals.</p>
        </div>
        {[...projects].reverse().map((p) => {
          const Mini = MINIS[p.slug]
          return (
            <article key={p.slug} id={p.slug} className={`y${p.year}`}>
              <div className="about">
                <p className="date">{made(p)}</p>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ProjectLinks name={p.name} demo={p.demo} source={p.source} />
              </div>
              <div className="mini">{Mini && <Mini />}</div>
            </article>
          )
        })}
      </section>
    </>
  )
}

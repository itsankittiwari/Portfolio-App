import { useState } from 'react'
import { projects, made, YEARS } from '../data/projects'

const SKILLS = ['Excel', 'Power BI', 'MySQL', 'HTML5', 'CSS3', 'Tailwind', 'Bootstrap', 'JavaScript', 'React', 'Node.js']
const iso = (p) => `${p.year}-${String(p.month).padStart(2, '0')}`

function code(skill, year, space) {
  switch (skill) {
    case 'Excel':
      return year ? `=FILTER(A2:B6, YEAR(B2:B6)=${year})` : '=A2:B6'
    case 'Power BI':
      return `Projects made =\nCALCULATE(\n  COUNTROWS(projects)${year ? `,\n  projects[year] = ${year}` : ''}\n)`
    case 'MySQL':
      return `SELECT name, made\nFROM projects${year ? `\nWHERE YEAR(made) = ${year}` : ''}\nORDER BY made;`
    case 'HTML5':
      return `<table>\n${rowsFor(year).map((p) => `  <tr>\n    <td>${p.name}</td>\n    <td>${made(p)}</td>\n  </tr>`).join('\n')}\n</table>`
    case 'CSS3':
      return `td {\n  padding: ${space * 4}px 12px;\n  border-bottom: 2px solid #006100;\n}\n\ntr:hover {\n  background: #ffeb9c;\n}`
    case 'Tailwind':
      return `<td class="px-3 py-${space}\n  border-b-2 border-green-800">\n\n<tr class="hover:bg-yellow-200">`
    case 'Bootstrap':
      return `<table class="table\n  table-striped\n  table-bordered">`
    case 'JavaScript':
      return `projects\n${year ? `  .filter(p => p.year === ${year})\n` : ''}  .map(p => p.name)`
    case 'React':
      return `const [open, setOpen] = useState(null)\n\nreturn rows.map(p =>\n  <button onClick={() => setOpen(p.name)}>\n    {p.name}\n    {open === p.name && <i>{p.made}</i>}\n  </button>\n)`
    default:
      return `app.get('/projects', (req, res) => {\n  const year = Number(req.query.year)\n  res.json(year\n    ? projects.filter(p => p.year === year)\n    : projects)\n})`
  }
}

const rowsFor = (year) => projects.filter((p) => !year || p.year === year)

function Table({ rows, ...rest }) {
  return (
    <table {...rest}>
      <tbody>
        {rows.map((p) => (
          <tr key={p.slug}><td>{p.name}</td><td>{made(p)}</td></tr>
        ))}
      </tbody>
    </table>
  )
}

function Chart({ year, setYear }) {
  const counts = YEARS.map((y) => projects.filter((p) => p.year === y).length)
  const max = Math.max(...counts)
  return (
    <div className="chart">
      <p>Projects made each year. Click a bar to filter.</p>
      <div className="bars">
        {YEARS.map((y, i) => (
          <button
            key={y}
            type="button"
            aria-pressed={year === y}
            aria-label={`${y}: ${counts[i]} projects`}
            title={projects.filter((p) => p.year === y).map((p) => p.name).join(', ')}
            className={year && year !== y ? 'dim' : ''}
            onClick={() => setYear(year === y ? null : y)}
          >
            <span>{counts[i]}</span>
            <i style={{ height: `${(counts[i] / max) * 150}px` }} />
            <span>{y}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Buttons({ rows }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="out-react">
      {rows.map((p) => (
        <button key={p.slug} type="button" aria-expanded={open === p.name} onClick={() => setOpen(p.name)}>
          {p.name} {open === p.name && <i>{made(p)}</i>}
        </button>
      ))}
    </div>
  )
}

function Result({ skill, year, setYear, space }) {
  const rows = rowsFor(year)
  switch (skill) {
    case 'Excel':
      return (
        <table className="out-excel">
          <thead><tr><th aria-label="Row" /><th>D</th><th>E</th></tr></thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={p.slug}><th>{i + 2}</th><td>{p.name}</td><td>{made(p)}</td></tr>
            ))}
          </tbody>
        </table>
      )
    case 'Power BI':
      return <Chart year={year} setYear={setYear} />
    case 'MySQL': {
      const w = Math.max(...rows.map((p) => p.name.length))
      const line = `+${'-'.repeat(w + 2)}+---------+`
      return (
        <pre>
          {[line, `| ${'name'.padEnd(w)} | made    |`, line, ...rows.map((p) => `| ${p.name.padEnd(w)} | ${iso(p)} |`), line].join('\n')}
          {`\n${rows.length} ${rows.length === 1 ? 'row' : 'rows'} in set`}
        </pre>
      )
    }
    case 'HTML5':
      return <Table rows={rows} className="out-html" />
    case 'CSS3':
    case 'Tailwind':
      return <Table rows={rows} className="out-css" style={{ '--space': `${space * 4}px` }} />
    case 'Bootstrap':
      return <Table rows={rows} className="out-bootstrap" />
    case 'JavaScript':
      return <pre>{JSON.stringify(rows.map((p) => p.name), null, 2)}</pre>
    case 'React':
      return <Buttons rows={rows} />
    default:
      return (
        <pre>
          {`GET /projects${year ? `?year=${year}` : ''}\n200 OK\n\n[\n${rows.map((p) => `  { "name": "${p.name}",\n    "year": ${p.year} }`).join(',\n')}\n]`}
        </pre>
      )
  }
}

export default function SkillBench() {
  const [skill, setSkill] = useState('Excel')
  const [year, setYear] = useState(2023)
  const [space, setSpace] = useState(3)
  const spaced = skill === 'CSS3' || skill === 'Tailwind'

  return (
    <section id="skills" className="skills">
      <div className="skills-head">
        <h2>My projects list, handled ten ways</h2>
        <p>These are the ten tools I know. Pick one and see how it would show the same list of projects.</p>
      </div>

      <div className="picker" role="group" aria-label="Skill">
        {SKILLS.map((s) => (
          <button key={s} type="button" aria-pressed={s === skill} onClick={() => setSkill(s)}>{s}</button>
        ))}
      </div>

      <div className="bench">
        <div className="bench-bar">
          <div className="years" role="group" aria-label="Year">
            {[null, ...YEARS].map((y) => (
              <button key={y ?? 'all'} type="button" aria-pressed={y === year} onClick={() => setYear(y)}>
                {y ?? 'All years'}
              </button>
            ))}
          </div>
          {spaced && (
            <label className="space">
              Row padding
              <input id="row-padding" type="range" min="1" max="6" value={space} onChange={(e) => setSpace(Number(e.target.value))} />
            </label>
          )}
        </div>
        <pre className="bench-code" tabIndex={0} aria-label={`${skill} code`}>{code(skill, year, space)}</pre>
        <div className="bench-out" aria-live="polite">
          <Result skill={skill} year={year} setYear={setYear} space={space} />
        </div>
      </div>
      <p className="fine">Your browser works out every result here. No real database or server is running.</p>
    </section>
  )
}

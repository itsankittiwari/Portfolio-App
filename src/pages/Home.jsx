import { Link } from 'react-router-dom'
import NameSheet from '../components/NameSheet'
import SkillBench from '../components/SkillBench'
import Featured from '../components/Featured'
import { profile } from '../data/profile'
import { projects, made } from '../data/projects'
import usePageTitle from '../usePageTitle'

export default function Home() {
  usePageTitle('Ankit Tiwari, software engineer')
  return (
    <>
      <NameSheet />
      <section className="intro">
        <p className="lede">I went from data analyst to software engineer.</p>
        <div>
          <p>
            I’m an {profile.role} at {profile.employer}. Before that I was a data analyst
            at {profile.previousEmployer}. I’ve been building for the web since {projects[0].year}.
          </p>
          <p className="links">
            <Link to="/projects">See the projects</Link>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a>
          </p>
        </div>
      </section>
      <SkillBench />
      <section className="work">
        <h2>Recent work</h2>
        <Featured />
        <h2 className="earlier">Earlier, in JavaScript</h2>
        <ul className="index">
          {[...projects].reverse().map((p) => (
            <li key={p.slug}>
              <Link to={`/projects#${p.slug}`}>
                <span>{p.name}</span>
                <span>{made(p)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

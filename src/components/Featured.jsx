import { featured } from '../data/projects'

export default function Featured() {
  return (
    <ul className="featured">
      {featured.map(({ slug, name, summary, image, demo, source }) => (
        <li key={slug} id={slug}>
          <h3>{name}</h3>
          {image && <img src={image.src} alt={image.alt} loading="lazy" />}
          <p>{summary}</p>
          {(demo || source) && <ProjectLinks name={name} demo={demo} source={source} />}
        </li>
      ))}
    </ul>
  )
}

export function ProjectLinks({ name, demo, source }) {
  return (
    <p className="links">
      {demo && <a href={demo} target="_blank" rel="noreferrer" aria-label={`Open the ${name} demo`}>Open the demo</a>}
      {source && <a href={source} target="_blank" rel="noreferrer" aria-label={`Read the ${name} code`}>Read the code</a>}
    </p>
  )
}

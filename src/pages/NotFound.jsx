import { Link } from 'react-router-dom'
import usePageTitle from '../usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="missing">
      <h1>#REF!</h1>
      <p>This address points to a page that isn’t here.</p>
      <p className="links"><Link to="/">Go to the home page</Link></p>
    </section>
  )
}

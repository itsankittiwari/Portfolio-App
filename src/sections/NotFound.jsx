import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="missing">
      <title>Page not found</title>
      <h1>Nothing here</h1>
      <p>This address doesn’t match any page on the site.</p>
      <Link to="/" className="btn">Go to the home page</Link>
    </main>
  )
}

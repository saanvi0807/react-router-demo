import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p>There's nothing at this URL.</p>
      <Link to="/">Back to home</Link>
    </section>
  )
}
